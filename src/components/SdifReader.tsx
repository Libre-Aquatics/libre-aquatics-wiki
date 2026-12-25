// SDIF and CL2 file reader. Everything happens in the browser: the file is read with the
// File API, parsed by src/lib/sdif/ (and src/lib/cl2/ in CL2 mode), and never sent
// anywhere or stored. Mounted by SdifReaderMount.astro wherever an article places
// <div data-sdif-reader="..." data-format="sdif|cl2|hy3|ev3|hyv|rec|std|gen">. HY3 mode uses
// src/lib/hy3/, which builds the same meet model, so the results views serve all three
// results formats. EV3 and HYV list events and no swims: src/lib/events/ reads them and
// EventViews.tsx shows them. REC (records) and STD (time standards) are binary files read by
// src/lib/blocks/ and shown by BlockViews.tsx. GEN is one race from a timing program, read by
// src/lib/timing/ and shown by TimingViews.tsx.
import { Component, useCallback, useId, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { parseSdif } from '../lib/sdif/parse.mjs';
import { validateSdif } from '../lib/sdif/validate.mjs';
import { sniff, sdifFilesInZip, readZipFile, MAX_BYTES } from '../lib/sdif/input.mjs';
import { parseCl2, validateCl2 } from '../lib/cl2/cl2.mjs';
import { parseHy3, validateHy3 } from '../lib/hy3/hy3.mjs';
import { parseEv3, parseHyv, validateEv3, validateHyv } from '../lib/events/events.mjs';
import { BLOCK_CODES, parseRec, parseStd, validateRec, validateStd } from '../lib/blocks/blocks.mjs';
import { parseGen, validateGen } from '../lib/timing/gen.mjs';
import { MeetView, RecordsView, ValidationView, ExportView } from './SdifViews.tsx';
import { RosterView } from './Cl2Views.tsx';
import { EventsView, EventsExportView } from './EventViews.tsx';
import { RecordSetView, StandardsView, BlocksExportView } from './BlockViews.tsx';
import { RaceView, RaceExportView, raceTitle } from './TimingViews.tsx';
import { findClues } from '../lib/sdif/clues.mjs';
import { ClueNotice } from './ClueNotice.tsx';

/** Keeps one failing view from blanking the whole reader. */
class ViewBoundary extends Component<{ children: ReactNode; resetKey: string }, { error: Error | null; key: string }> {
  state = { error: null as Error | null, key: this.props.resetKey };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  static getDerivedStateFromProps(props: { resetKey: string }, state: { key: string }) {
    return props.resetKey !== state.key ? { error: null, key: props.resetKey } : null;
  }
  render() {
    if (this.state.error) {
      return (
        <p className="sdif-status" role="alert">
          This view could not be shown for this file ({this.state.error.message}). The other tabs may still work.
        </p>
      );
    }
    return this.props.children;
  }
}

type Mode = 'full' | 'compact';
type Format = 'sdif' | 'cl2' | 'hy3' | 'ev3' | 'hyv' | 'rec' | 'std' | 'gen';
type Tab = 'meet' | 'records' | 'validation' | 'export';

const TABS: [Tab, string][] = [
  ['meet', 'Meet'],
  ['records', 'Records'],
  ['validation', 'Validation'],
  ['export', 'Export'],
];

const FORMAT_TEXT = {
  sdif: { tool: 'SDIF file reader', noun: 'SDIF', ext: /\.(sd3|cl2|sdif|sdi)$/i, accept: '.sd3,.cl2,.sdif,.zip,.txt,text/plain,application/zip' },
  cl2: { tool: 'CL2 file reader', noun: 'CL2', ext: /\.cl2$/i, accept: '.cl2,.zip,.txt,text/plain,application/zip' },
  hy3: { tool: 'HY3 file reader', noun: 'HY3', ext: /\.hy3$/i, accept: '.hy3,.zip,.txt,text/plain,application/zip' },
  ev3: { tool: 'EV3 file reader', noun: 'EV3', ext: /\.ev3$/i, accept: '.ev3,.zip,.txt,text/plain,application/zip' },
  hyv: { tool: 'HYV file reader', noun: 'HYV', ext: /\.hyv$/i, accept: '.hyv,.zip,.txt,text/plain,application/zip' },
  rec: { tool: 'REC file reader', noun: 'REC', ext: /\.(rec|bcs)$/i, accept: '.rec,.bcs,.zip,application/zip' },
  std: { tool: 'STD file reader', noun: 'STD', ext: /\.(std|st2|stb)$/i, accept: '.std,.st2,.stb,.zip,application/zip' },
  gen: { tool: 'GEN file reader', noun: 'GEN', ext: /\.(gen|ge2)$/i, accept: '.gen,.ge2,.zip,.txt,text/plain,application/zip' },
};
const PARSE = { sdif: parseSdif, cl2: parseCl2, hy3: parseHy3, ev3: parseEv3, hyv: parseHyv, rec: parseRec, std: parseStd, gen: parseGen };
const VALIDATE = { sdif: validateSdif, cl2: validateCl2, hy3: validateHy3, ev3: validateEv3, hyv: validateHyv, rec: validateRec, std: validateStd, gen: validateGen };

export default function SdifReader({
  mode = 'full',
  format = 'sdif',
  toolHref,
  sampleHref,
}: {
  mode?: Mode;
  format?: Format;
  toolHref?: string;
  sampleHref?: string;
}) {
  const words = FORMAT_TEXT[format];
  const eventList = format === 'ev3' || format === 'hyv';
  const blocks = format === 'rec' || format === 'std';
  const race = format === 'gen';
  // What sniff() may call a file and still have it opened: the HY3 reader opens HY3s, and
  // also lets SDIF-shaped text through so its validator can say which reader to use.
  // The event, record, standards and race readers open their own format only.
  const readable = (kind: string) => (eventList || blocks || race ? kind === format : kind === 'sdif' || (format === 'hy3' && kind === 'hy3'));
  const refusal = (kind: { kind: string; message?: string }, name = '') =>
    race && /\.sch$/i.test(name)
      ? 'an event schedule, which Meet Manager writes for the timing system. Its layout is not published and no reader here opens it. If you can share one, please email info@libreaquatics.org.'
      : race && (kind.kind === 'sdif' || kind.kind === 'unknown')
      ? 'not a GEN file, whose first line gives an event, a heat, a number of splits and a round, separated by semicolons.'
      : blocks && (kind.kind === 'sdif' || kind.kind === 'unknown')
      ? `not a Hy-Tek ${words.noun} file, which begins with the letters ${words.noun}, a count and a date.`
      : eventList && (kind.kind === 'sdif' || kind.kind === 'hy3')
      ? `not a Hy-Tek ${words.noun} file, whose fields are separated by semicolons.${format === 'ev3' && kind.kind === 'sdif' ? ' SDIF also uses the .ev3 extension, for a fixed-width file this reader does not open.' : ''}`
      : kind.message ?? `not ${/^[SHE]/.test(words.noun) ? 'an' : 'a'} ${words.noun} file.`;
  const [state, setState] = useState<{ parsed: any; report: any; name: string; clues: ReturnType<typeof findClues> } | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState<Tab>('meet');
  const [recordLine, setRecordLine] = useState<number | null>(null);
  // A GEN file does not say whether its lanes start at 1 or 0, so the person chooses.
  const [laneZero, setLaneZero] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  // A zip with several SDIF files waits here for the user to pick one.
  const [zipChoice, setZipChoice] = useState<{ zipName: string; bytes: Uint8Array; files: { name: string; entry: any }[] } | null>(null);

  const fail = useCallback((message: string) => {
    setState(null);
    setStatus('');
    setError(message);
  }, []);

  /** Parse SDIF bytes and show them. */
  const show = useCallback((bytes: Uint8Array, name: string, sample = false) => {
    const parse: (input: Uint8Array, opts?: any) => any = PARSE[format];
    const parsed = parse(bytes, { fileName: name });
    const report = VALIDATE[format](parsed);
    // Looking for clues is an extra: it must never stop a file from opening.
    let clues: ReturnType<typeof findClues> = [];
    try {
      clues = findClues(parsed.records, format);
    } catch {
      /* no notice */
    }
    setState({ parsed, report, name, clues });
    setError('');
    setTab('meet');
    setRecordLine(null);
    setLaneZero(false);
    const n = parsed.records.length;
    setStatus(`Read ${name}: ${n} ${blocks ? 'block' : eventList || race ? 'line' : 'record'}${n === 1 ? '' : 's'}, ${report.summary.error} error(s), ${report.summary.warning} warning(s).${clues.length ? ' It holds something new to this reader; see the note below.' : ''}${
      // Each sample has exactly one fault for the validator to find (checked in the tests).
      sample ? ` This sample has one fault planted on purpose; the ${mode === 'compact' ? 'validation report in the full reader' : 'Validation tab'} shows it.` : ''
    }`);
  }, [format, mode]);

  const openZipEntry = useCallback(
    async (bytes: Uint8Array, zipName: string, file: { name: string; entry: any }) => {
      setZipChoice(null);
      setStatus(`Opening ${file.name} from ${zipName}…`);
      const inner = await readZipFile(file);
      const kind = sniff(inner);
      if (!readable(kind.kind)) return fail(`${file.name} (in ${zipName}): ${refusal(kind, file.name)}`);
      show(inner, `${file.name} (from ${zipName})`);
    },
    [fail, show],
  );

  /** Route any dropped file: SDIF text, a zip of them, or something we can explain. */
  const load = useCallback(
    async (buffer: ArrayBuffer, name: string, sample = false) => {
      try {
        const bytes = new Uint8Array(buffer);
        const kind = sniff(bytes);
        if (kind.kind === 'zip') {
          const found = await sdifFilesInZip(bytes, 0, format === 'hy3' || eventList || blocks || race ? words.ext : undefined);
          const files = found.files.filter((f: { name: string }) => words.ext.test(f.name));
          const skipped = [...found.skipped, ...found.files.filter((f: { name: string }) => !words.ext.test(f.name)).map((f: { name: string }) => f.name)];
          if (!files.length) {
            if (format === 'cl2' && found.files.length) {
              return fail(`${name} holds no CL2 file, only ${found.files.map((f: { name: string }) => f.name).join(', ')}. Open it in the SDIF file reader.`);
            }
            const hy3 = skipped.some((s) => /\.hy3$/i.test(s));
            const other = skipped.some((s) => /\.ev3$/i.test(s)) ? 'EV3' : skipped.some((s) => /\.hyv$/i.test(s)) ? 'HYV' : '';
            const block = !blocks ? '' : skipped.some((s) => FORMAT_TEXT.rec.ext.test(s)) ? 'REC' : skipped.some((s) => FORMAT_TEXT.std.ext.test(s)) ? 'STD' : '';
            return fail(
              `${name} holds no ${format === 'sdif' ? 'SDIF or CL2' : words.noun} file${skipped.length ? ` (it contains ${skipped.join(', ')})` : ''}.${hy3 && format !== 'hy3' ? ' HY3 is a different Hy-Tek format, read by the HY3 file reader.' : ''}${other ? ` The ${other} file lists the meet's events; the ${other} file reader opens it.` : ''}${block ? ` Open it in the ${block} file reader.` : ''}`,
            );
          }
          // Prefer one file: a single SDIF/CL2 file opens straight away.
          if (files.length === 1) return openZipEntry(bytes, name, files[0]);
          setState(null);
          setError('');
          setStatus(`${name} contains ${files.length} ${words.noun} files. Choose one below.`);
          setZipChoice({ zipName: name, bytes, files });
          return;
        }
        if (!readable(kind.kind)) return fail(`${name}: ${refusal(kind, name)}`);
        show(bytes, name, sample);
      } catch (e) {
        fail(`Could not read ${name}: ${(e as Error).message}`);
      }
    },
    [fail, show, openZipEntry, format, words],
  );

  const readFile = useCallback(
    async (file: File) => {
      if (file.size > MAX_BYTES) {
        fail(`${file.name} is larger than 20 MB, which is far beyond any meet file; it was not read.`);
        return;
      }
      setZipChoice(null);
      setStatus(`Reading ${file.name}…`);
      await load(await file.arrayBuffer(), file.name);
    },
    [fail, load],
  );

  const loadSample = useCallback(async () => {
    if (!sampleHref) return;
    setStatus('Loading the sample file…');
    try {
      const res = await fetch(sampleHref);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await load(await res.arrayBuffer(), sampleHref.split('/').pop() || 'sample', true);
    } catch (e) {
      fail(`Could not load the sample file: ${(e as Error).message}`);
    }
  }, [fail, load, sampleHref]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) readFile(file);
  };

  const showRecord = useCallback((line: number) => {
    setRecordLine(line);
    setTab('records');
  }, []);

  const summary = useMemo(() => (state ? summarize(state.parsed) : null), [state]);
  const about = state ? (state.parsed.cl2 ?? state.parsed.hy3 ?? state.parsed.events ?? state.parsed.blocks ?? state.parsed.gen ?? null) : null;
  const roster = about?.kind === 'roster';
  const tabs = TABS.filter(([k]) => !(roster && k === 'export')).map(([k, label]): [Tab, string] => [
    k,
    blocks && k === 'records' ? 'Raw data' : k !== 'meet' ? label : format === 'rec' ? 'Records' : format === 'std' ? 'Standards' : roster ? 'Swimmers' : race ? 'Race' : eventList ? 'Events' : label,
  ]);

  const baseName = state ? state.name.replace(/ \(from .*\)$/, '').replace(/\.[^.]+$/, '') : '';

  return (
    <div className={`sdif-app sdif-app--${mode}`}>
      <div
        className={`sdif-drop${dragging ? ' is-dragging' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <p className="sdif-drop__text">
          {blocks ? (
            <>
              Drop {format === 'rec' ? <>a <code>.rec</code> or <code>.bcs</code></> : <>an <code>.std</code>, <code>.st2</code> or <code>.stb</code></>} file, or a <code>.zip</code> with one in it, here, or{' '}
            </>
          ) : race ? (
            <>
              Drop a <code>.gen</code> or <code>.ge2</code> file, or a <code>.zip</code> of them, here, or{' '}
            </>
          ) : format !== 'sdif' ? (
            <>
              Drop {format === 'cl2' ? 'a' : 'an'} <code>.{format}</code> file, or the <code>.zip</code> that {eventList ? 'Meet Manager exports with it' : 'Meet Manager or Team Manager exports'}, here, or{' '}
            </>
          ) : (
            <>
              Drop an <code>.sd3</code> or <code>.cl2</code> file, or a Meet Manager results <code>.zip</code>, here, or{' '}
            </>
          )}
          <button type="button" className="sdif-link-button" onClick={() => inputRef.current?.click()}>
            choose a file
          </button>
          {sampleHref && (
            <>
              {' '}or{' '}
              <button type="button" className="sdif-link-button" onClick={loadSample}>
                load the sample file
              </button>
            </>
          )}
          .
        </p>
        <label htmlFor={`${id}-file`} className="sdif-visually-hidden">
          {words.noun} file
        </label>
        <input
          id={`${id}-file`}
          ref={inputRef}
          type="file"
          accept={words.accept}
          className="sdif-visually-hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) readFile(file);
            e.target.value = '';
          }}
        />
        <p className="sdif-drop__note">The file is read in your browser and is not uploaded or saved.</p>
      </div>

      <p className={`sdif-status${error ? ' is-error' : ''}`} role="status" aria-live="polite">
        {error || status}
      </p>

      {zipChoice && (
        <ul className="sdif-zip-files">
          {zipChoice.files.map((f) => (
            <li key={f.name}>
              <button type="button" className="sdif-link-button" onClick={() => openZipEntry(zipChoice.bytes, zipChoice.zipName, f).catch((e) => fail((e as Error).message))}>
                {f.name}
              </button>
            </li>
          ))}
        </ul>
      )}

      {state && summary && (
        <>
          {state.clues.length > 0 && <ClueNotice key={state.name} clues={state.clues} format={format} about={about} />}
          <dl className="sdif-summary">
            <dt>{format === 'rec' ? 'Record set' : format === 'std' ? 'Tags' : race ? 'Race' : 'Meet'}</dt>
            <dd>{summary.meet || (eventList || blocks || race ? 'Not stated' : 'No B1 meet record')}</dd>
            <dt>File type</dt>
            <dd>{about ? about.kindLabel : summary.fileType || 'Unknown'}</dd>
            {blocks && (
              <>
                {format === 'rec' && (
                  <>
                    <dt>Course</dt>
                    <dd>{BLOCK_CODES.COURSE[state.parsed.model.course as 'L'] ?? 'Not stated'}</dd>
                  </>
                )}
                <dt>File date</dt>
                <dd>{state.parsed.model.made?.text ?? 'Not stated'}</dd>
              </>
            )}
            <dt>Written by</dt>
            <dd>
              {about ? `${about.program}${about.programVersion ? ` ${about.programVersion}` : ''}` : summary.software || 'Not stated'}
            </dd>
            {eventList && (
              <>
                <dt>Course</dt>
                <dd>{state.parsed.model.courseRule}</dd>
                <dt>Check code</dt>
                <dd>{about.check.ok ? 'Right' : 'Wrong; see Validation'}</dd>
              </>
            )}
            {race && state.parsed.model.name && (
              <>
                <dt>From the file name</dt>
                <dd>
                  Data set {state.parsed.model.name.dataSet}, race number {state.parsed.model.name.race}
                </dd>
              </>
            )}
            {about && !eventList && !blocks && !race && (
              <>
                <dt>Checksums</dt>
                <dd>
                  {about.checksums.passed} of {about.checksums.lines} lines pass
                </dd>
              </>
            )}
            <dt>Contents</dt>
            <dd>
              {race
                ? `${state.parsed.model.lanes.filter((l: any) => l.used).length} lane(s) in use, ${state.parsed.model.splitCount} split(s) each`
                : blocks
                ? `${state.parsed.model.items.length} ${format === 'rec' ? 'record(s)' : 'event(s)'}`
                : eventList
                ? `${state.parsed.model.events.length} event line(s)${state.parsed.model.sessions.length ? `, ${state.parsed.model.sessions.length} session(s)` : ''}`
                : `${summary.teams} team(s), ${summary.swims} individual swim(s), ${summary.relays} relay(s), ${summary.splits} split record(s)`}
            </dd>
            <dt>Checks</dt>
            <dd>
              {state.report.summary.error} error(s), {state.report.summary.warning} warning(s), {state.report.summary.info} note(s)
            </dd>
          </dl>

          {mode === 'compact' ? (
            toolHref && (
              <p>
                Open the <a href={toolHref}>{words.tool}</a> for the full results, every record field by field, the
                validation report and CSV export.
              </p>
            )
          ) : (
            <>
              <div className="sdif-tabs" role="tablist" aria-label={`${words.tool} views`}>
                {tabs.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${key}`}
                    aria-selected={tab === key}
                    aria-controls={`${id}-panel-${key}`}
                    tabIndex={tab === key ? 0 : -1}
                    className="sdif-tab"
                    onClick={() => setTab(key)}
                    onKeyDown={(e) => {
                      const i = tabs.findIndex(([k]) => k === tab);
                      const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
                      if (next == null) return;
                      e.preventDefault();
                      const [k] = tabs[(next + tabs.length) % tabs.length];
                      setTab(k);
                      document.getElementById(`${id}-tab-${k}`)?.focus();
                    }}
                  >
                    {label}
                    {key === 'validation' && state.report.summary.error + state.report.summary.warning > 0 && (
                      <span className="sdif-badge">{state.report.summary.error + state.report.summary.warning}</span>
                    )}
                  </button>
                ))}
              </div>
              <div role="tabpanel" id={`${id}-panel-${tab}`} aria-labelledby={`${id}-tab-${tab}`} className="sdif-panel">
                <ViewBoundary resetKey={`${state.name}|${tab}`}>
                  {tab === 'meet' &&
                    (format === 'rec' ? (
                      <RecordSetView model={state.parsed.model} onShowRecord={showRecord} />
                    ) : format === 'std' ? (
                      <StandardsView model={state.parsed.model} onShowRecord={showRecord} />
                    ) : race ? (
                      <RaceView model={state.parsed.model} zero={laneZero} onZero={setLaneZero} onShowRecord={showRecord} />
                    ) : eventList ? (
                      <EventsView parsed={state.parsed} onShowRecord={showRecord} />
                    ) : roster ? (
                      <RosterView model={state.parsed.model} baseName={baseName} onShowRecord={showRecord} />
                    ) : (
                      <MeetView model={state.parsed.model} />
                    ))}
                  {tab === 'records' && eventList && (
                    <p className="sdif-muted">
                      Hy-Tek publishes no layout. A meaning with no remark beside it was checked against Meet Manager's own
                      exports.
                    </p>
                  )}
                  {tab === 'records' && blocks && (
                    <p className="sdif-muted">
                      The position is counted in bytes from 0, followed by the length. Times are stored as numbers, so their four
                      bytes are shown in hexadecimal; {format === 'std' ? 'empty slots are left out, and ' : ''}other bytes that are not
                      text are shown as ▯.
                    </p>
                  )}
                  {tab === 'records' && <RecordsView records={state.parsed.records} focusLine={recordLine} unit={blocks ? 'Block' : 'Line'} />}
                  {tab === 'validation' && <ValidationView report={state.report} onShowRecord={showRecord} unit={blocks ? 'block' : 'line'} />}
                  {tab === 'export' &&
                    (race ? <RaceExportView model={state.parsed.model} baseName={baseName} zero={laneZero} onZero={setLaneZero} /> : blocks ? <BlocksExportView model={state.parsed.model} format={format} baseName={baseName} /> : eventList ? <EventsExportView model={state.parsed.model} baseName={baseName} /> : <ExportView model={state.parsed.model} baseName={baseName} />)}
                </ViewBoundary>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

function summarize(parsed: any) {
  const m = parsed.model;
  if (parsed.gen) return { meet: raceTitle(m), fileType: '', software: '', teams: 0, swims: 0, relays: 0, splits: 0 };
  if (parsed.blocks) {
    const tags = (m.tags ?? []).filter((x: any) => x.tag).map((x: any) => (x.description && x.description !== x.tag ? `${x.tag} (${x.description})` : x.tag));
    return { meet: m.title ?? tags.join(', '), fileType: '', software: '', teams: 0, swims: 0, relays: 0, splits: 0 };
  }
  if (parsed.events) {
    const v = m.meet?.values ?? {};
    const dates = [v.start?.text, v.end?.text].filter(Boolean).join(' to ');
    return { meet: `${[v.name, v.facility].filter(Boolean).join(', ')}${dates ? ` (${dates})` : ''}`, fileType: '', software: '', teams: 0, swims: 0, relays: 0, splits: 0 };
  }
  const field = (rec: any, key: string) => rec?.fields.find((f: any) => f.key === key);
  const meet = m.meet?.values;
  const dates = meet ? [meet.start?.text, meet.end?.text].filter(Boolean).join(' to ') : '';
  const fileType = field(m.file, 'fileCode');
  const sw = m.file?.values;
  return {
    meet: meet ? `${meet.name ?? ''}${meet.city || meet.facility ? `, ${meet.city || meet.facility}` : ''}${dates ? ` (${dates})` : ''}` : '',
    fileType: fileType ? fileType.meaning ?? fileType.raw.trim() : '',
    software: sw ? [sw.software, sw.softwareVersion].filter(Boolean).join(' ') : '',
    teams: m.teams.length,
    swims: m.exportCounts?.individual ?? m.counts.D0 ?? 0,
    relays: m.exportCounts?.relay ?? m.counts.E0 ?? 0,
    splits: m.exportCounts?.splits ?? m.counts.G0 ?? 0,
  };
}
