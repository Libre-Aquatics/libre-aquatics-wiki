// Maintenance checklist tool: pick equipment, then save one checklist per interval as
// a PDF or as LaTeX source. Everything happens in the browser; the list is kept in
// localStorage. Mounted by MaintenanceToolMount.astro.
//
// Built for a catalogue that keeps growing: products are searched and filtered, sit in
// collapsible groups by equipment class inside a box of fixed height, and the picked
// ones are listed apart from it, so the checklists stay in the same place on the page.
import { useEffect, useMemo, useRef, useState } from 'react';
import { availableIntervals, filterProducts, groupByCategory, selectProducts } from '../lib/maintenance/checklist.mjs';
import { CHANGE_EVENT, emptyList, loadList, saveList, withItem } from '../lib/maintenance/storage.mjs';
import { hasSupplies } from '../lib/maintenance/supplies.mjs';
import { currentIds, idsFromHash, listUrl } from '../lib/maintenance/share.mjs';
import { reminderIntervals } from '../lib/maintenance/ics.mjs';
import { download, downloadCalendar, loadProducts } from '../lib/maintenance/client';
import type { Product, Sheet } from '../lib/maintenance/client';

type List = ReturnType<typeof emptyList>;

/** Groups start open while there are few enough products to take in at once. */
const OPEN_ALL_UP_TO = 12;

const unique = (values: string[]) => [...new Set(values)];

/**
 * `initialProducts` skips the loading line: the tool page renders it at build time with
 * the products, and MaintenanceToolMount.astro waits for them before taking over that
 * markup, so the tool never changes size as it starts.
 */
export default function MaintenanceTool({ initialProducts }: { initialProducts?: Product[] } = {}) {
  const [products, setProducts] = useState<Product[]>(initialProducts ?? []);
  const [loading, setLoading] = useState(!initialProducts);
  const [list, setList] = useState<List>(loadList);
  const [query, setQuery] = useState('');
  const [maker, setMaker] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  /** The download button at work, if any. */
  const [busy, setBusy] = useState('');
  /** Products named by a link, waiting for the reader to say what to do with them. */
  const [offered, setOffered] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  /** The link, shown to copy by hand when the clipboard is not available. */
  const [linkText, setLinkText] = useState('');

  useEffect(() => {
    loadProducts()
      .then(
        (all) => {
          setProducts(all);
          const stored = loadList();
          const items = currentIds(stored.items, all);
          if (String(items) !== String(stored.items)) saveList({ ...stored, items });
          openLink(all);
        },
        (e: Error) => setError(e.message),
      )
      .finally(() => setLoading(false));
    // A link followed while the tool is already open changes only the fragment.
    const onHash = () => loadProducts().then(openLink, () => {});
    window.addEventListener('hashchange', onHash);
    // Keeps this page in step with a change made in another tab.
    const reload = () => setList(loadList());
    window.addEventListener('storage', reload);
    window.addEventListener(CHANGE_EVENT, reload);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('storage', reload);
      window.removeEventListener(CHANGE_EVENT, reload);
    };
  }, []);

  const update = (next: List) => {
    setList(next);
    setError(saveList(next) ? '' : 'This browser is blocking storage, so the list is lost when the page closes.');
  };

  // Takes a list from the address. An empty list is filled; a different one is never
  // replaced without asking.
  const openLink = (all: Product[]) => {
    const ids = idsFromHash(window.location.hash, all);
    if (!ids) return;
    history.replaceState(null, '', window.location.pathname + window.location.search);
    const mine = loadList();
    const has = new Set(mine.items);
    if (ids.length === 0 || ids.every((id) => has.has(id))) return;
    if (has.size === 0) update({ ...mine, items: ids });
    else setOffered(ids);
  };
  const accept = (items: string[]) => {
    update({ ...list, items: [...new Set(items)] });
    setOffered([]);
  };

  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copyLink = async () => {
    const link = listUrl(picked, window.location.origin, import.meta.env.BASE_URL.replace(/\/$/, ''));
    try {
      await navigator.clipboard.writeText(link);
      setLinkText('');
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setLinkText(link);
    }
  };

  const picked = useMemo<Product[]>(() => selectProducts(products, list.items), [products, list.items]);
  const intervals = useMemo(() => availableIntervals(picked), [picked]);
  const reminders = useMemo(() => reminderIntervals(picked), [picked]);
  const makers = useMemo(() => unique(products.map((p) => p.manufacturer)).sort(), [products]);
  const categories = useMemo(() => unique(products.map((p) => p.category)), [products]);
  const matches = useMemo(
    () => filterProducts(products, { query, maker, category }),
    [products, query, maker, category],
  );
  const groups = useMemo(() => groupByCategory(matches), [matches]);
  const filtering = Boolean(query.trim() || maker || category);
  const open = filtering || products.length <= OPEN_ALL_UP_TO;

  const make = async (what: Sheet) => {
    if (busy) return;
    setBusy(String(what));
    setError('');
    try {
      const { facility, paper, format } = list;
      await download(picked, what, { facility, paper }, format);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy('');
    }
  };

  if (loading) return <p>Loading the equipment list.</p>;

  return (
    <div>
      {offered.length > 0 && (
        <div className="maint-offer" role="group" aria-label="List from a link">
          <p>
            This link holds {offered.length} {offered.length === 1 ? 'product' : 'products'}. You already have a list.
          </p>
          <div className="maint-row">
            <button type="button" className="maint-button" onClick={() => accept(offered)}>
              Replace mine
            </button>
            <button type="button" className="maint-button" onClick={() => accept([...list.items, ...offered])}>
              Add to mine
            </button>
            <button type="button" className="maint-button" onClick={() => setOffered([])}>
              Ignore
            </button>
          </div>
        </div>
      )}
      <h2 className="maint-step" id="maint-pick">
        Pick equipment
      </h2>
      <div className="maint-row maint-filters">
        <label className="maint-field maint-field--grow">
          Search
          <input
            type="search"
            value={query}
            autoComplete="off"
            placeholder="Product, maker or type"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {makers.length > 1 && (
          <Filter label="Maker" all="All makers" options={makers} value={maker} onChange={setMaker} />
        )}
        {categories.length > 1 && (
          <Filter label="Type" all="All types" options={categories} value={category} onChange={setCategory} />
        )}
      </div>
      <p className="maint-count" role="status">
        {filtering ? `${matches.length} of ${products.length} products` : `${products.length} products`}
      </p>
      <div className="maint-catalogue" role="region" aria-labelledby="maint-pick" tabIndex={0}>
        {groups.length === 0 && <p className="maint-empty">No supported product matches.</p>}
        {groups.map(([name, members]) => {
          const on = members.filter((p) => list.items.includes(p.id)).length;
          return (
            // The key remounts the group when a filter starts or stops, so `open`
            // applies again without fighting what the reader opened by hand.
            <details className="maint-group" key={`${name}:${open}`} open={open}>
              <summary>
                {name}{' '}
                <span className="maint-muted">
                  ({members.length}
                  {on > 0 && `, ${on} picked`})
                </span>
              </summary>
              <ul className="maint-options">
                {members.map((p) => (
                  <li key={p.id}>
                    <label className="maint-pick">
                      <input
                        type="checkbox"
                        checked={list.items.includes(p.id)}
                        onChange={(e) => update(withItem(list, p.id, e.target.checked))}
                      />
                      <span>
                        {p.name} <span className="maint-muted">{p.manufacturer}</span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>

      <h2 className="maint-step">My equipment{picked.length > 0 && ` (${picked.length})`}</h2>
      {picked.length === 0 ? (
        <p className="maint-empty">Nothing picked yet.</p>
      ) : (
        <>
          <ul className="maint-chips">
            {picked.map((p) => (
              <li key={p.id}>
                <a href={p.route}>{p.title}</a>
                <button type="button" onClick={() => update(withItem(list, p.id, false))}>
                  <span aria-hidden="true">×</span>
                  <span className="sdif-visually-hidden">Remove {p.title}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="maint-row">
            <button type="button" className="maint-button maint-copy" onClick={copyLink}>
              <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
            </button>
            <button type="button" className="maint-button" onClick={() => update({ ...list, items: [] })}>
              Clear the list
            </button>
          </div>
          {linkText && (
            <label className="maint-field maint-link">
              Link to this list
              <input type="text" readOnly value={linkText} onFocus={(e) => e.target.select()} />
            </label>
          )}
        </>
      )}

      <h2 className="maint-step">Download checklists</h2>
      {intervals.length === 0 ? (
        <p className="maint-empty">Pick at least one product to make a checklist.</p>
      ) : (
        <>
          <div className="maint-row maint-filters">
            <label className="maint-field maint-field--grow">
              Facility name (optional)
              <input
                type="text"
                maxLength={120}
                autoComplete="off"
                value={list.facility}
                onChange={(e) => update({ ...list, facility: e.target.value })}
              />
            </label>
            <label className="maint-field">
              Paper
              <select value={list.paper} onChange={(e) => update({ ...list, paper: e.target.value })}>
                <option value="us-letter">US Letter</option>
                <option value="a4">A4</option>
              </select>
            </label>
            <label className="maint-field">
              File
              <select
                value={list.format}
                onChange={(e) => update({ ...list, format: e.target.value === 'tex' ? 'tex' : 'pdf' })}
              >
                <option value="pdf">PDF</option>
                <option value="tex">LaTeX</option>
              </select>
            </label>
          </div>
          <ul className="maint-files">
            {intervals.map((i) => (
              <li key={i.id}>
                <span>
                  {i.label}{' '}
                  <span className="maint-muted">
                    {i.count} {i.count === 1 ? 'task' : 'tasks'}
                  </span>
                </span>
                <button
                  type="button"
                  className="maint-button"
                  aria-busy={busy === i.id}
                  onClick={() => make([i.id])}
                >
                  Download<span className="sdif-visually-hidden">, {i.label}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="maint-row maint-more">
            {intervals.length > 1 && (
              <button
                type="button"
                className="maint-button"
                aria-busy={busy === String(intervals.map((i) => i.id))}
                onClick={() => make(intervals.map((i) => i.id))}
              >
                All in one file
              </button>
            )}
            {hasSupplies(picked.flatMap((p) => p.tasks)) && (
              <button
                type="button"
                className="maint-button"
                aria-busy={busy === 'supplies'}
                onClick={() => make('supplies')}
              >
                Supplies
              </button>
            )}
            <button
              type="button"
              className="maint-button"
              aria-busy={busy === 'sources'}
              onClick={() => make('sources')}
            >
              Sources
            </button>
          </p>
        </>
      )}
      {reminders.length > 0 && (
        <>
          <h2 className="maint-step">Calendar reminders</h2>
          <p className="maint-empty">
            Choose a first date for each reminder you want, then open the downloaded file to add the repeating events
            to Outlook, Google Calendar or Apple Calendar.
          </p>
          <ul className="maint-files">
            {reminders.map((r) => (
              <li key={r.id}>
                <label htmlFor={`maint-date-${r.id}`}>
                  {r.label} <span className="maint-muted">repeats {r.every}</span>
                </label>
                <input
                  id={`maint-date-${r.id}`}
                  type="date"
                  value={list.dates[r.id] ?? ''}
                  onChange={(e) => update({ ...list, dates: { ...list.dates, [r.id]: e.target.value } })}
                />
              </li>
            ))}
          </ul>
          <p className="maint-row maint-more">
            <button
              type="button"
              className="maint-button"
              disabled={!reminders.some((r) => list.dates[r.id])}
              onClick={() => downloadCalendar(picked, list.dates, list.facility)}
            >
              Download calendar file
            </button>
          </p>
        </>
      )}
      <p className="maint-error" role="alert">
        {error}
      </p>
    </div>
  );
}

function Filter({
  label,
  all,
  options,
  value,
  onChange,
}: {
  label: string;
  all: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="maint-field">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
