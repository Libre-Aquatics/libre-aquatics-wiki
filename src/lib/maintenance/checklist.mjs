// Turns the reader's equipment list into the model both outputs are drawn from:
// checklist.typ (PDF) and tex.mjs (LaTeX source). Plain data, no markup.
import { INTERVALS } from './intervals.mjs';
import { listUrl } from './share.mjs';
import { sourceYear } from './source.mjs';
import { SUPPLIES } from './supplies.mjs';

/** Products from the data file that are on the list, in the data file's order. */
export function selectProducts(products, ids) {
  return products.filter((p) => ids.includes(p.id));
}

/** Products matching every word of the query and the chosen maker and category. */
export function filterProducts(products, { query = '', maker = '', category = '' }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (maker && p.manufacturer !== maker) return false;
    if (category && p.category !== category) return false;
    const text = `${p.title} ${p.manufacturer} ${p.category}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

/** @returns {[string, any[]][]} category and its products, in order of first appearance */
export function groupByCategory(products) {
  const groups = new Map();
  for (const p of products) groups.set(p.category, [...(groups.get(p.category) ?? []), p]);
  return [...groups];
}

/** The intervals the given products have tasks at, with task counts, in list order. */
export function availableIntervals(products) {
  return INTERVALS.map((interval) => ({
    ...interval,
    count: products.reduce(
      (n, p) => n + p.tasks.filter((t) => t.intervals.includes(interval.id)).length,
      0,
    ),
  })).filter((i) => i.count > 0);
}

// Sources are numbered over the whole equipment list, not per checklist, so one
// sources sheet serves every checklist made from that list.
function numberSources(products) {
  const sources = [];
  const numbers = new Map();
  for (const p of products) {
    for (const id of new Set(p.tasks.flatMap((t) => t.cite))) {
      const { text, url, year = sourceYear(text) } = p.sources[id];
      let at = sources.findIndex((s) => s.text === text && s.url === url);
      if (at < 0) at = sources.push({ text, url, year, products: [] }) - 1;
      if (!sources[at].products.includes(p.title)) sources[at].products.push(p.title);
      numbers.set(`${p.id}\n${id}`, at + 1);
    }
  }
  return { sources, numberOf: (p, id) => numbers.get(`${p.id}\n${id}`) };
}

const LICENSE = 'Text is available under CC BY-SA 4.0.';

const SITE = 'https://wiki.libreaquatics.org';
/** Past this a code holding the whole list is too dense to scan when printed. */
export const QR_LIST_LIMIT = 40;

// One product's sheet points at its article. Several point at the tool with that list.
function qrTarget(products, site) {
  if (products.length === 1) {
    return { url: new URL(products[0].route, site).href, caption: 'Wiki article' };
  }
  return products.length <= QR_LIST_LIMIT
    ? { url: listUrl(products, site), caption: 'Open this list' }
    : { url: listUrl([], site), caption: 'Checklist tool' };
}

function common(products, { facility = '', paper = 'us-letter', date = '', site }) {
  return {
    facility: facility.trim(),
    paper: paper === 'a4' ? 'a4' : 'us-letter',
    date,
    qr: qrTarget(products, site || SITE),
  };
}

/**
 * The separate sources sheet for an equipment list.
 * @param {any[]} products from selectProducts()
 * @param {{ facility?: string, paper?: string, date?: string, site?: string }} options
 */
export function buildSources(products, options) {
  return {
    kind: 'sources',
    title: 'Maintenance checklist sources',
    ...common(products, options),
    sources: numberSources(products).sources,
    pages: products.map((p) => ({
      text: p.title,
      url: new URL(p.route, options.site || SITE).href,
    })),
    notices: [
      'Numbers match the Source column of checklists made from the same equipment list.',
      LICENSE,
    ],
  };
}

/**
 * @param {any[]} products from selectProducts()
 * @param {{ intervals: string[], facility?: string, paper?: string, date?: string, site?: string }} options
 */
export function buildChecklist(products, options) {
  const { intervals } = options;
  const wanted = availableIntervals(products).filter((i) => intervals.includes(i.id));
  const { sources, numberOf } = numberSources(products);
  const sections = wanted.map((interval) => ({
    id: interval.id,
    label: interval.label,
    products: products.flatMap((p) => {
      const tasks = p.tasks
        .filter((t) => t.intervals.includes(interval.id))
        .map((t) => {
          const cites = [...new Set(t.cite.map((id) => numberOf(p, id)))].sort((a, b) => a - b);
          return {
            text: t.task,
            when: t.when ?? '',
            note: t.note ?? '',
            cites,
            // The year of each cited document, in the order of cites; '' where it gives none.
            years: cites.map((n) => sources[n - 1].year),
          };
        });
      return tasks.length ? [{ title: p.title, tasks }] : [];
    }),
  }));
  return {
    kind: 'checklist',
    title:
      wanted.length === 1
        ? `Maintenance checklist: ${wanted[0].label.toLowerCase()}`
        : 'Maintenance checklists',
    ...common(products, options),
    sections,
    notices: [
      'Source numbers refer to the separate sources sheet.',
      `Compiled by Libre Aquatics Wiki. This is not a manufacturer document; where it differs from the manual for your equipment, follow the manual. ${LICENSE}`,
    ],
  };
}

/**
 * What the picked equipment's tasks need: each item once, with the products and
 * intervals that call for it. `rows` is empty when no source names anything.
 * @param {any[]} products from selectProducts()
 * @param {{ facility?: string, paper?: string, date?: string, site?: string }} options
 */
export function buildSupplies(products, options) {
  const site = options.site || SITE;
  const needed = new Set(products.flatMap((p) => p.tasks.flatMap((t) => t.supplies ?? [])));
  const covered = new Set(SUPPLIES.filter((s) => s.covers && needed.has(s.id)).map((s) => s.covers));
  const rows = SUPPLIES.filter((s) => needed.has(s.id) && !covered.has(s.id)).map((s) => ({
    label: s.label,
    url: s.page ? new URL(`/${s.page.replace(/\.md$/, '/')}`, site).href : '',
    uses: products.flatMap((p) => {
      const ids = new Set(
        p.tasks
          .filter((t) => (t.supplies ?? []).some((id) => id === s.id || id === s.covers))
          .flatMap((t) => t.intervals),
      );
      const when = INTERVALS.filter((i) => ids.has(i.id)).map((i) => i.short.toLowerCase());
      return when.length ? [{ product: p.title, when: when.join(', ') }] : [];
    }),
  }));
  return {
    kind: 'supplies',
    title: 'Maintenance supplies',
    ...common(products, options),
    rows,
    notices: [
      ...(covered.size > 0 ? ['Some of the tasks listed for the stronger alcohol name no strength.'] : []),
      `Compiled by Libre Aquatics Wiki from the tasks on the checklists for this equipment. Only items named by a source are listed. ${LICENSE}`,
    ],
  };
}

/** 'maintenance-monthly', 'maintenance-all', 'maintenance-sources' or 'maintenance-supplies'. */
export function fileStem(model) {
  if (model.kind !== 'checklist') return `maintenance-${model.kind}`;
  return `maintenance-${model.sections.length === 1 ? model.sections[0].id : 'all'}`;
}
