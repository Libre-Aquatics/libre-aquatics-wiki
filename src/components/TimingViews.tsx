// The Race and Export panels of the GEN reader. A GEN file has one race, one line for each
// lane, and names nobody; src/lib/timing/gen.mjs reads it.
import { useState } from 'react';
import { genCsv, laneName, reactionText } from '../lib/timing/gen.mjs';
import { formatSeconds } from '../lib/sdif/parse.mjs';
import { downloadCsv } from './SdifViews.tsx';

/** Data set and race number come from the file name; the rest is in the file. */
export function raceTitle(model: any) {
  const heat = model.heat && typeof model.heat === 'object' ? model.heat.text : model.heat;
  return [model.event && `Event ${model.event}`, heat != null && `heat ${heat}`, model.round?.text?.toLowerCase()].filter(Boolean).join(', ');
}

export function LaneSwitch({ zero, onChange, disabled }: { zero: boolean; onChange: (zero: boolean) => void; disabled: boolean }) {
  return (
    <label>
      Lane numbers{' '}
      <select value={zero ? '0' : '1'} disabled={disabled} onChange={(e) => onChange(e.target.value === '0')}>
        <option value="1">Start at 1</option>
        <option value="0">Start at 0</option>
      </select>
    </label>
  );
}

const usesLast = (model: any) => model.lanes.slice(10).some((l: any) => l.used);

export function RaceView({ model, zero, onZero, onShowRecord }: { model: any; zero: boolean; onZero: (zero: boolean) => void; onShowRecord: (line: number) => void }) {
  const [order, setOrder] = useState<'lane' | 'place'>('lane');
  const used = model.lanes.filter((l: any) => l.used);
  const empty = model.lanes.length - used.length;
  const lanes = order === 'lane' ? used : [...used].sort((a: any, b: any) => (a.dq ? 1e6 : a.place ?? 1e5) - (b.dq ? 1e6 : b.place ?? 1e5) || a.position - b.position);
  const has = (key: 'backups' | 'reactions') => used.some((l: any) => l[key].some((x: any) => x?.seconds != null));
  const splits = Array.from({ length: Math.max(0, model.splitCount - 1) }, (_, i) => i);
  if (!used.length) return <p>No lane in this file has a place or a time.</p>;
  return (
    <div>
      <p className="sdif-controls">
        <label>
          Order{' '}
          <select value={order} onChange={(e) => setOrder(e.target.value as 'lane' | 'place')}>
            <option value="lane">By lane</option>
            <option value="place">By place</option>
          </select>
        </label>{' '}
        <LaneSwitch zero={zero} onChange={onZero} disabled={usesLast(model)} />
      </p>
      <div className="sdif-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Lane</th>
              <th scope="col">Place</th>
              <th scope="col">Final time</th>
              {splits.map((i) => (
                <th key={i} scope="col">Split {i + 1}</th>
              ))}
              {splits.length > 0 && <th scope="col">Last interval</th>}
              {has('backups') && <th scope="col">Backups</th>}
              {has('reactions') && <th scope="col">{model.relay ? 'Start and exchanges' : 'Reaction'}</th>}
            </tr>
          </thead>
          <tbody>
            {lanes.map((l: any) => (
              <tr key={l.line}>
                <td>
                  <button type="button" className="sdif-link-button" aria-label={`Lane ${laneName(l.position, zero)}: show line ${l.line}`} onClick={() => onShowRecord(l.line)}>
                    {laneName(l.position, zero)}
                  </button>
                </td>
                <td>{l.dq ? 'DQ' : l.place ?? ''}</td>
                <td>{l.final ? l.final.text : <span className="sdif-muted">No time</span>}</td>
                {splits.map((i) => (
                  <td key={i}>
                    {l.splits[i].time?.text}
                    {i > 0 && l.splits[i].interval != null && <div className="sdif-muted">({formatSeconds(l.splits[i].interval)})</div>}
                  </td>
                ))}
                {splits.length > 0 && <td>{l.splits.at(-1).interval != null && formatSeconds(l.splits.at(-1).interval)}</td>}
                {has('backups') && (
                  <td>
                    {l.backups.map((b: any, i: number) => (b ? <div key={i}>{b.text}</div> : null))}
                  </td>
                )}
                {has('reactions') && <td>{l.reactions.filter((r: any) => r?.seconds != null).map((r: any) => reactionText(r.seconds)).join(', ')}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sdif-muted">
        {splits.length > 0 && 'Splits are running times, with the interval since the split before in brackets. '}
        {empty > 0 && `${empty} empty lane line(s) are left out. `}
        The file gives no names, distance or stroke.
      </p>
    </div>
  );
}

export function RaceExportView({ model, baseName, zero, onZero }: { model: any; baseName: string; zero: boolean; onZero: (zero: boolean) => void }) {
  const used = model.lanes.filter((l: any) => l.used).length;
  return (
    <div>
      <p>The CSV file is built in your browser from the file you opened.</p>
      <p className="sdif-controls">
        <LaneSwitch zero={zero} onChange={onZero} disabled={usesLast(model)} />
      </p>
      <ul className="sdif-exports">
        <li>
          <button type="button" onClick={() => downloadCsv(genCsv(model, zero), `${baseName || 'race'}.csv`)} disabled={!used}>
            Race
          </button>{' '}
          <span className="sdif-muted">one row per lane in use ({used})</span>
        </li>
      </ul>
    </div>
  );
}
