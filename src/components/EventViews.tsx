// The Events and Export panels of the EV3 and HYV readers. Both formats give the model built
// by src/lib/events/events.mjs; an HYV has no sessions, so its events come as one list.
import { Fragment } from 'react';
import { COURSE_NAME, eventsCsv, limitText } from '../lib/events/events.mjs';
import { EVENT_CODES } from '../lib/events/fields.mjs';
import { downloadCsv } from './SdifViews.tsx';

const t = (v: any) => (v == null ? '' : typeof v === 'object' ? v.text : String(v));
const courseName = (c: string | null) => (c ? (COURSE_NAME as Record<string, string>)[c] ?? c : 'Course not stated');

/** "7 in all, 5 individual, 2 relay", leaving out limits that are not set. */
function entryLimits(total: any, individual: any, relay: any) {
  return [
    total ? `${t(total)} in all` : '',
    individual ? `${t(individual)} individual` : '',
    relay ? `${t(relay)} relay` : '',
  ]
    .filter(Boolean)
    .join(', ');
}

/** Meet facts worth reading at a glance; every field is on the Records tab. */
function meetDetails(v: any, format: 'ev3' | 'hyv'): [string, string][] {
  const codes = EVENT_CODES as Record<string, Record<string, string>>;
  const fees = [
    [v.teamFee, 'team'],
    [v.athleteFee, 'athlete'],
    [v.facilityFee, 'facility'],
  ]
    .filter(([n]) => n)
    .map(([n, who]) => `${t(n)} per ${who === 'facility' ? 'athlete for the facility' : who}`);
  const rows: [string, string][] = [['Age-up date', t(v.ageUp)]];
  if (format === 'ev3') {
    rows.push(
      ['Entries open', t(v.opens)],
      ['Entry deadline', t(v.deadline)],
      ['Entry times from', v.since?.unset ? '' : t(v.since)],
      ['Most entries per athlete', entryLimits(v.maxTotal, v.maxIndividual, v.maxRelay)],
      ['Surcharges', fees.join(', ')],
      ['Entries without a time', v.excludeNoTime === 'Y' ? 'Not accepted' : v.excludeNoTime === 'N' ? 'Accepted' : ''],
      ['Lowest age, open events', v.openAge ? t(v.openAge) : ''],
      ['Meet class', codes.MEET_CLASS[t(v.meetClass)] ?? t(v.meetClass)],
      ['ID format', codes.ID_FORMAT[t(v.idFormat)] ?? t(v.idFormat)],
      ['Sanction', t(v.sanction)],
      ['Altitude', v.altitude ? t(v.altitude) : ''],
      ['Address', [v.address1, v.address2, v.city, v.state, v.postcode, v.country].map(t).filter(Boolean).join(', ')],
      ['LSC', t(v.lsc)],
      ['File made', t(v.created)],
    );
  } else rows.push(['Layout', t(v.layout)]);
  return rows.filter(([, value]) => value);
}

export function EventsView({ parsed, onShowRecord }: { parsed: any; onShowRecord: (line: number) => void }) {
  const { model, format } = parsed;
  const details = meetDetails(model.meet?.values ?? {}, format);
  return (
    <div>
      {details.length > 0 && (
        <details className="sdif-details" open>
          <summary>Meet details</summary>
          <dl className="sdif-summary">
            {details.map(([label, value]) => (
              <Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </dl>
        </details>
      )}
      {!model.events.length && <p>This file lists no events.</p>}
      {model.sessions.length > 0
        ? model.sessions.map((s: any) => (
            <section key={s.number}>
              <h3>{s.number ? `Session ${s.number}` : 'No session given'}</h3>
              <p className="sdif-muted">
                {[
                  s.day ? `Day ${t(s.day)}` : '',
                  s.time,
                  s.course ? courseName(s.course) : '',
                  entryLimits(s.limits.total, s.limits.individual, s.limits.relay) &&
                    `most entries per athlete: ${entryLimits(s.limits.total, s.limits.individual, s.limits.relay)}`,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
              <EventTable events={s.events} onShowRecord={onShowRecord} />
            </section>
          ))
        : model.events.length > 0 && <EventTable events={model.events} onShowRecord={onShowRecord} />}
    </div>
  );
}

function EventTable({ events, onShowRecord }: { events: any[]; onShowRecord: (line: number) => void }) {
  const divisions = events.some((e) => e.division || e.divisionCode);
  return (
    <div className="sdif-scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">No.</th>
            <th scope="col">Event</th>
            <th scope="col">Format</th>
            <th scope="col">Entry times</th>
            <th scope="col">Fee</th>
            {divisions && <th scope="col">Division</th>}
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.line}>
              <td>
                <button type="button" className="sdif-link-button" aria-label={`Event ${e.number || 'without a number'}: show line ${e.line}`} onClick={() => onShowRecord(e.line)}>
                  {e.number || '?'}
                </button>
              </td>
              <td>
                {e.label}
                {[
                  e.type && e.type !== 'Standard' ? e.type : '',
                  e.dives ? `${t(e.dives)} dives` : '',
                  e.relayTeam && t(e.relayTeam) !== '4' ? `${t(e.relayTeam)} swimmers per team` : '',
                  e.comment,
                ]
                  .filter(Boolean)
                  .map((note) => (
                    <div key={note} className="sdif-muted">{note}</div>
                  ))}
              </td>
              <td>
                {e.format}
                {typeof e.rounds === 'number' && e.rounds > 2 && <div className="sdif-muted">{e.rounds} rounds</div>}
              </td>
              <td>
                {e.limits.length
                  ? e.limits.map((p: any) => (
                      <div key={p.slot}>
                        {courseName(p.course)}: {limitText(p, e.diving)}
                      </div>
                    ))
                  : <span className="sdif-muted">No limit</span>}
              </td>
              <td>{e.fee ? t(e.fee) : ''}</td>
              {divisions && <td>{[e.divisionCode, e.division].filter(Boolean).join(' ')}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EventsExportView({ model, baseName }: { model: any; baseName: string }) {
  return (
    <div>
      <p>The CSV file is built in your browser from the file you opened.</p>
      <ul className="sdif-exports">
        <li>
          <button type="button" onClick={() => downloadCsv(eventsCsv(model), `${baseName || 'meet'}-events.csv`)} disabled={!model.events.length}>
            Events
          </button>{' '}
          <span className="sdif-muted">one row per event line ({model.events.length})</span>
        </li>
      </ul>
    </div>
  );
}
