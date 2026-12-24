// The first tab and the Export panel of the REC and STD readers. The model comes from
// src/lib/blocks/blocks.mjs.
import { Fragment, useMemo, useState } from 'react';
import { BLOCK_CODES, GROUPS, recordsCsv, standardsCsv, text } from '../lib/blocks/blocks.mjs';
import { downloadCsv } from './SdifViews.tsx';

const COURSE = BLOCK_CODES.COURSE as Record<string, string>;
const STROKES = Object.values(BLOCK_CODES.STROKE);

/** Items gathered by sex and age, youngest first, with each group's events in stroke order. */
function byGroup(items: any[]): [string, any[]][] {
  const groups = new Map<string, any[]>();
  for (const x of items) {
    if (!groups.has(x.group)) groups.set(x.group, []);
    groups.get(x.group)!.push(x);
  }
  const place = (x: any) => (x.stroke === 'Individual medley' ? 4 : STROKES.indexOf(x.stroke));
  const age = (x: any) => [x.ageHigh ?? (x.ageLow == null ? 998 : 999), x.ageLow ?? 0];
  const compare = (a: number[], b: number[]) => a.map((n, i) => n - b[i]).find((n) => n) ?? 0;
  for (const list of groups.values()) list.sort((a, b) => compare([+!!a.relay, place(a), a.distance ?? 0], [+!!b.relay, place(b), b.distance ?? 0]));
  return [...groups].sort(([, [a]], [, [b]]) => a.division.localeCompare(b.division) || compare(age(a), age(b)) || a.sex.localeCompare(b.sex));
}

function GroupPicker({ groups, value, onChange }: { groups: [string, any[]][]; value: string; onChange: (v: string) => void }) {
  if (groups.length < 2) return null;
  return (
    <label>
      Age group{' '}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All ({groups.length})</option>
        {groups.map(([name, list]) => (
          <option key={name} value={name}>
            {name} ({list.length})
          </option>
        ))}
      </select>
    </label>
  );
}

const EventButton = ({ x, onShowRecord }: { x: any; onShowRecord: (line: number) => void }) => (
  <button type="button" className="sdif-link-button" aria-label={`${x.group}, ${x.event}: show block ${x.line}`} onClick={() => onShowRecord(x.line)}>
    {x.event || '?'}
  </button>
);

/* ---------- records ---------- */

export function RecordSetView({ model, onShowRecord }: { model: any; onShowRecord: (line: number) => void }) {
  const groups = useMemo(() => byGroup(model.items), [model]);
  const [group, setGroup] = useState('');
  if (!model.items.length) return <p>This file holds no records.</p>;
  return (
    <div>
      <p className="sdif-controls">
        <GroupPicker groups={groups} value={group} onChange={setGroup} />
      </p>
      {groups
        .filter(([name]) => !group || name === group)
        .map(([name, list]) => (
          <section key={name}>
            <h3>{name}</h3>
            <div className="sdif-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Event</th>
                    <th scope="col">Time</th>
                    <th scope="col">Holder</th>
                    <th scope="col">Team</th>
                    <th scope="col">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((x) => (
                    <tr key={x.line}>
                      <td>
                        <EventButton x={x} onShowRecord={onShowRecord} />
                      </td>
                      <td>
                        {x.time ? text(x.time) : <span className="sdif-muted">No record</span>}
                        {x.time && x.timeType && x.timeType !== 'Actual time' && <div className="sdif-muted">{x.timeType}</div>}
                      </td>
                      <td>
                        {x.relay ? x.swimmers || <span className="sdif-muted">Swimmers not named</span> : x.holder}
                      </td>
                      <td>
                        {x.relay ? x.holder : x.team || x.club}
                        {x.lsc && <span className="sdif-muted"> {x.lsc}</span>}
                      </td>
                      <td>{text(x.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
    </div>
  );
}

/* ---------- standards ---------- */

export function StandardsView({ model, onShowRecord }: { model: any; onShowRecord: (line: number) => void }) {
  const groups = useMemo(() => byGroup(model.items), [model]);
  const [group, setGroup] = useState('');
  // Courses with times in either half of the block, the one with the most events first.
  const courses = useMemo(() => {
    const events = (c: string) => model.items.filter((x: any) => GROUPS.some((g, i) => g.course === c && x.times[i].some(Boolean))).length;
    return ['Y', 'S', 'L'].filter(events).sort((a, b) => events(b) - events(a));
  }, [model]);
  const [picked, setPicked] = useState('');
  const course = picked || courses[0];
  if (!model.items.length) return <p>This file holds no events.</p>;
  if (!course) return <p>None of the events in this file has a time.</p>;
  const shown = groups.filter(([name]) => !group || name === group);
  const at = (limit: boolean) => GROUPS.findIndex((g) => g.course === course && g.limit === limit);
  const [main, other] = [at(false), at(true)];
  return (
    <div>
      <p className="sdif-controls">
        <label>
          Course{' '}
          <select value={course} onChange={(e) => setPicked(e.target.value)}>
            {courses.map((c) => (
              <option key={c} value={c}>
                {COURSE[c]}
              </option>
            ))}
          </select>
        </label>{' '}
        <GroupPicker groups={groups} value={group} onChange={setGroup} />
      </p>
      {model.used[main].length > 0 ? (
        <StandardsTable model={model} slot={main} groups={shown} caption={COURSE[course]} onShowRecord={onShowRecord} />
      ) : (
        <p>The file has no standards for this course.</p>
      )}
      {model.used[other].length > 0 && (
        <details className="sdif-details">
          <summary>Slower-than times for this course</summary>
          <p>
            A swim must also be slower than the time here to earn the tag. Team Manager uses these limits, and Meet Manager 8.0
            leaves them out when it imports the file.
          </p>
          <StandardsTable model={model} slot={other} groups={shown} caption={`${COURSE[course]}, slower than`} onShowRecord={onShowRecord} />
        </details>
      )}
    </div>
  );
}

function StandardsTable({ model, slot, groups, caption, onShowRecord }: { model: any; slot: number; groups: [string, any[]][]; caption: string; onShowRecord: (line: number) => void }) {
  const columns: number[] = model.used[slot];
  const rows = groups.map(([name, list]): [string, any[]] => [name, list.filter((x) => columns.some((i) => x.times[slot][i]))]).filter(([, list]) => list.length);
  if (!rows.length) return <p>No times for this age group in this course.</p>;
  return (
    <div className="sdif-scroll">
      <table>
        <caption className="sdif-visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Event</th>
            {columns.map((i) => {
              const { tag, description } = model.tags[i];
              return (
                <th key={i} scope="col">
                  {model.tagName(i)}
                  {description && description !== tag && <div className="sdif-muted">{description}</div>}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, list]) => (
            <Fragment key={name}>
              <tr>
                <th scope="rowgroup" colSpan={columns.length + 1}>
                  {name}
                </th>
              </tr>
              {list.map((x) => (
                <tr key={x.line}>
                  <td>
                    <EventButton x={x} onShowRecord={onShowRecord} />
                  </td>
                  {columns.map((i) => (
                    <td key={i}>{text(x.times[slot][i])}</td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- export ---------- */

export function BlocksExportView({ model, format, baseName }: { model: any; format: 'rec' | 'std'; baseName: string }) {
  const rec = format === 'rec';
  return (
    <div>
      <p>The CSV file is built in your browser from the file you opened.</p>
      <ul className="sdif-exports">
        <li>
          <button
            type="button"
            onClick={() => downloadCsv(rec ? recordsCsv(model) : standardsCsv(model), `${baseName || format}-${rec ? 'records' : 'standards'}.csv`)}
            disabled={!model.items.length}
          >
            {rec ? 'Records' : 'Time standards'}
          </button>{' '}
          <span className="sdif-muted">{rec ? `one row per record (${model.items.length})` : 'one row per event and course, one column per tag'}</span>
        </li>
      </ul>
    </div>
  );
}
