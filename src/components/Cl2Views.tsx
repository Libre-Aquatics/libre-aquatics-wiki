// Views the CL2 reader adds to the SDIF reader's: a swimmer list for Team Manager
// roster files ("Swimmers Only"), which carry swimmers but no events.
import { useMemo } from 'react';
import { rosterRows, rosterCsv } from '../lib/cl2/cl2.mjs';

export function RosterView({ model, baseName, onShowRecord }: { model: any; baseName: string; onShowRecord: (line: number) => void }) {
  const rows = useMemo(() => rosterRows(model), [model]);
  const download = () => {
    // Byte-order mark so spreadsheet programs read accented names correctly.
    const blob = new Blob(['﻿', rosterCsv(model)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseName || 'cl2'}-swimmers.csv`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };
  if (!rows.length) return <p>This file lists no swimmers (no D0 records).</p>;
  return (
    <div>
      <p>
        {rows.length} swimmer{rows.length === 1 ? '' : 's'}.{' '}
        <button type="button" className="sdif-link-button" onClick={download}>
          Download as CSV
        </button>
      </p>
      <div className="sdif-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Swimmer</th>
              <th scope="col">Team</th>
              <th scope="col">Birth date</th>
              <th scope="col">Age</th>
              <th scope="col">Sex</th>
              <th scope="col">Class</th>
              <th scope="col">Record</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.line}>
                <td>
                  {r.name}
                  {r.preferredName && <span className="sdif-muted"> ({r.preferredName})</span>}
                </td>
                <td>
                  <code>{r.team}</code>
                </td>
                <td>{r.birthDate}</td>
                <td>{r.age}</td>
                <td>{r.sex}</td>
                <td>{r.classYear}</td>
                <td>
                  <button type="button" className="sdif-link-button" onClick={() => onShowRecord(r.line)}>
                    line {r.line}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
