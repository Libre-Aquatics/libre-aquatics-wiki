// Reader for GEN files: one race's results, written by a timing program for Hy-Tek Meet
// Manager's generic network file sharing interface. The layout is Hy-Tek's own (revised
// 10 October 2011): a header of seven fields, then twelve lines, one for each lane, with
// semicolons between the fields. Runs in the browser and in Node; no network.
import { decodeText, toLines } from '../sdif/input.mjs';
import { formatSeconds } from '../sdif/parse.mjs';
import { done } from '../sdif/validate.mjs';
import { csvCell } from '../sdif/csv.mjs';

export const LANES = 12;
export const BACKUPS = 3;
export const REACTIONS = 4;
export const ROUNDS = { F: 'Finals', P: 'Prelims', S: 'Semifinals' };
/** File versions seen: 110 in Hy-Tek's example, 100 from Gen7 Swimming. */
export const FILE_VERSIONS = ['100', '110'];
/** A backup this far from the final time is pointed out, in seconds. */
const BACKUP_GAP = 0.3;

const HEADER = [
  ['event', 'Event number', 'TEXT'],
  ['heat', 'Heat', 'INT'],
  ['splits', 'Number of splits', 'INT'],
  ['round', 'Round', 'ROUND'],
  ['version', 'File version', 'TEXT'],
  ['program', 'Written by', 'TEXT'],
  ['programVersion', 'Program version', 'TEXT'],
];

/** The fields of a lane line, which depend on the number of splits in the header. */
function laneLayout(splits) {
  return [
    ['place', 'Place', 'PLACE'],
    ...Array.from({ length: splits }, (_, i) => [`split${i + 1}`, i + 1 === splits ? (splits > 1 ? `Split ${i + 1}, the final time` : 'Final time') : `Split ${i + 1}`, 'TIME']),
    ...Array.from({ length: BACKUPS }, (_, i) => [`backup${i + 1}`, `Backup time ${i + 1}`, 'TIME']),
    ...Array.from({ length: REACTIONS }, (_, i) => [`reaction${i + 1}`, i ? `Reaction ${i + 1}, relay exchange ${i}` : 'Reaction 1, the start', 'REACTION']),
  ];
}

const TYPE_WORD = { INT: 'whole number', TIME: 'time in seconds', REACTION: 'reaction time', PLACE: 'place', ROUND: 'round', TEXT: 'text' };

export const reactionText = (n) => `${n < 0 ? '-' : '+'}${Math.abs(n).toFixed(2)}`;

function decodeField(type, raw) {
  const s = raw.trim();
  if (!s) return null;
  if (type === 'INT') return /^\d+$/.test(s) ? Number(s) : { text: s, invalid: true };
  if (type === 'TIME') {
    if (!/^\d+(\.\d{1,3})?$/.test(s)) return { text: s, invalid: true };
    return Number(s) === 0 ? null : { text: formatSeconds(Number(s)), seconds: Number(s) };
  }
  if (type === 'REACTION') {
    if (s === '+' || s === '-') return { text: 'not recorded', missing: true };
    if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(s)) return { text: s, invalid: true };
    return { text: reactionText(Number(s)), seconds: Number(s) };
  }
  if (type === 'PLACE') {
    if (/^q$/i.test(s)) return { text: 'Q, disqualified', dq: true };
    if (!/^\d+$/.test(s)) return { text: s, invalid: true };
    return Number(s) === 0 ? { text: '0, no place', none: true } : { text: s, number: Number(s) };
  }
  if (type === 'ROUND') return ROUNDS[s.toUpperCase()] ? { text: ROUNDS[s.toUpperCase()], letter: s.toUpperCase() } : { text: s, unknown: true };
  return s;
}

function decodeLine(raw, line, code, name, layout) {
  const values = {};
  const fields = raw.split(';').map((cell, i) => {
    const [key, label, type] = layout[i] ?? [`extra${i + 1}`, 'Not in the known layout', 'TEXT'];
    const value = decodeField(type, cell);
    values[key] = value;
    return { index: i + 1, start: i + 1, len: cell.length, key, label, type: TYPE_WORD[type], kind: type, table: null, mand: '', note: '', raw: cell, value };
  });
  return { line, raw, length: raw.length, code, known: true, name, fields, values, expected: layout.length };
}

/**
 * Take a file name apart: DDD-EEE-HHRNNNN, where a letter may stand in place of the second
 * dash (021A) and some programs are documented with underscores.
 */
export function parseGenName(fileName) {
  // The reader shows a file from an archive as "name (from archive.zip)".
  const base = String(fileName ?? '').replace(/ \(from .*\)$/, '').split(/[\\/›]/).pop().trim();
  const m = /^(\d{3})[-_](\d{1,4})([-_A-Za-z])(\d{2})([A-Za-z])(\d{4})\.(gen|ge2)$/i.exec(base);
  if (!m) return null;
  return {
    dataSet: Number(m[1]),
    event: `${Number(m[2])}${/[A-Za-z]/.test(m[3]) ? m[3].toUpperCase() : ''}`,
    heat: Number(m[4]),
    round: m[5].toUpperCase(),
    race: Number(m[6]),
    ext: m[7].toLowerCase(),
  };
}

/** @param {Uint8Array|ArrayBuffer|string} input @param {{fileName?: string}} [opts] */
export function parseGen(input, opts = {}) {
  const { text } = decodeText(input);
  const lines = toLines(text).lines;
  const header = lines.length ? decodeLine(lines[0], 1, 'Header', 'Race', HEADER) : null;
  const n = header?.values.splits;
  const counted = typeof n === 'number' && n >= 1 && n <= 200;
  // With no usable count, the first lane line's own length gives one.
  const splits = counted ? n : Math.max(1, (lines[1]?.split(';').length ?? 0) - 1 - BACKUPS - REACTIONS);
  const layout = laneLayout(splits);
  const laneRecords = lines.slice(1).map((raw, i) => decodeLine(raw, i + 2, 'Lane', `Lane line ${i + 1}`, layout));

  const v = header?.values ?? {};
  const pick = (values, key, count) => Array.from({ length: count }, (_, i) => values[`${key}${i + 1}`] ?? null);
  const lanes = laneRecords.map((rec, i) => {
    const times = pick(rec.values, 'split', splits);
    let before = 0;
    let gap = false;
    const cumulative = times.map((time) => {
      // No interval across a blank split, or where the times run backwards.
      const interval = time?.seconds > before && !gap ? Math.round((time.seconds - before) * 1000) / 1000 : null;
      gap = time?.seconds == null;
      if (!gap) before = time.seconds;
      return { time, interval };
    });
    const backups = pick(rec.values, 'backup', BACKUPS);
    const reactions = pick(rec.values, 'reaction', REACTIONS);
    const place = rec.values.place;
    const timed = times.some((x) => x?.seconds != null) || backups.some((x) => x?.seconds != null);
    return {
      line: rec.line,
      position: i + 1,
      place: place?.number ?? null,
      dq: !!place?.dq,
      splits: cumulative,
      final: times.at(-1)?.seconds != null ? times.at(-1) : null,
      backups,
      reactions,
      used: timed || !!place?.dq || !!place?.number || reactions.some((x) => x?.seconds != null),
    };
  });

  const event = typeof v.event === 'string' ? v.event : '';
  return {
    format: 'gen',
    records: header ? [header, ...laneRecords] : [],
    model: {
      event,
      heat: v.heat ?? null,
      round: v.round ?? null,
      splitCount: splits,
      lanes,
      name: parseGenName(opts.fileName),
      relay: lanes.some((l) => l.reactions.slice(1).some((x) => x?.seconds != null)),
    },
    gen: {
      kind: 'race',
      kindLabel: `Results of one race${v.version ? `, file version ${v.version}` : ''}`,
      program: v.program ?? 'Not stated',
      programVersion: v.programVersion ?? '',
      splitsStated: counted,
    },
  };
}

/** The lane a line belongs to. Hy-Tek puts lane 0 first when a pool is numbered 0 to 9. */
export function laneName(position, zeroBased = false) {
  if (!zeroBased) return String(position);
  return position <= 10 ? String(position - 1) : `line ${position}`;
}

/* ---------- validate ---------- */

const same = (a, b) => String(a).replace(/^0+(?=\d)/, '').toUpperCase() === String(b).replace(/^0+(?=\d)/, '').toUpperCase();

export function validateGen({ records, model, gen }) {
  const out = [];
  const add = (level, rec, message) => out.push({ level, line: rec?.line ?? 0, code: rec?.code ?? '', message });
  const head = records[0];
  if (!head) {
    add('error', null, 'The file is empty.');
    return done(out);
  }

  if (head.fields.length !== HEADER.length) add('error', head, `The first line has ${head.fields.length} fields where Hy-Tek's layout has ${HEADER.length}.`);
  if (!gen.splitsStated) add('error', head, 'The first line gives no usable number of splits, so the reader took it from the length of the next line.');
  const lanes = records.slice(1);
  // ALGE's help describes a standard form for up to 10 lanes beside the published version 2.
  if (lanes.length === 10) add('info', null, `The file has 10 lane lines. Hy-Tek's published layout, version 2, has ${LANES}; an older form for pools of up to 10 lanes may have fewer.`);
  else if (lanes.length !== LANES) add('error', null, `The file has ${lanes.length} lane line(s). Hy-Tek's layout has ${LANES} whatever the size of the pool.`);
  if (head.values.event == null) add('error', head, 'The event number is missing.');
  if (head.values.heat == null) add('error', head, 'The heat number is missing.');
  if (head.values.round == null) add('error', head, 'The round is missing.');

  for (const rec of records) {
    if (rec !== head && rec.fields.length !== rec.expected) {
      const off = rec.fields.length - rec.expected;
      add('error', rec, `This line has ${rec.fields.length} fields where ${rec.expected} are expected, so ${off > 0 ? 'there is a semicolon too many' : 'a semicolon is missing'} and the times after it may be read as something else.`);
    }
    for (const f of rec.fields) {
      if (f.value?.invalid) add('error', rec, `${f.label} (field ${f.index}) is "${f.raw.trim()}", which is not a valid ${f.type}.${f.kind === 'TIME' && f.raw.includes(':') ? ' Times in this format are in seconds only, without minutes.' : ''}`);
      else if (f.value?.unknown) add('warning', rec, `The round is "${f.raw.trim()}". Hy-Tek's layout has F, P and S.`);
    }
  }

  const { name } = model;
  if (name) {
    const pairs = [['event', name.event, model.event], ['heat', name.heat, typeof model.heat === 'number' ? model.heat : ''], ['round', name.round, head.values.round?.letter ?? '']];
    for (const [what, inName, inFile] of pairs) {
      if (inFile !== '' && !same(inName, inFile)) add('warning', head, `The file name says ${what} ${inName}, but the first line says ${what} ${inFile}.`);
    }
  } else add('info', null, 'The file name does not follow the pattern data set, event, heat, round and race number, so those were not compared with the contents.');

  const recOf = (lane) => records.find((r) => r.line === lane.line);
  for (const lane of model.lanes) {
    const rec = recOf(lane);
    let last = 0;
    lane.splits.forEach(({ time }, i) => {
      if (time?.seconds == null) return;
      if (time.seconds <= last) add('warning', rec, `Split ${i + 1} (${time.text}) is not later than the split before it (${formatSeconds(last)}).`);
      last = time.seconds;
    });
    const missing = lane.splits.slice(0, -1).filter(({ time }) => time == null).length;
    if (lane.final && missing) add('info', rec, `${missing} split(s) before the final time are blank.`);
    if (!lane.final && (lane.place || lane.splits.some(({ time }) => time?.seconds != null))) add('warning', rec, 'This lane has a place or a split but no final time, which is the last split.');
    if (lane.final) {
      const far = lane.backups.filter((b) => b?.seconds != null && Math.abs(b.seconds - lane.final.seconds) > BACKUP_GAP + 1e-9);
      if (far.length) add('info', rec, `${far.length} backup time(s) differ from the final time by more than ${BACKUP_GAP.toFixed(2)} s: ${far.map((b) => b.text).join(', ')} against ${lane.final.text}.`);
      if (lane.place == null && !lane.dq && !rec.values.place?.invalid) add('warning', rec, 'This lane has a final time and no place.');
    }
  }

  // Each place should be one more than the number of faster lanes, which also allows ties. A
  // lane with a time and no place, such as an exhibition swim, may or may not have been counted.
  const timed = model.lanes.filter((l) => l.final && !l.dq);
  const placed = timed.filter((l) => l.place);
  const untimed = model.lanes.filter((l) => l.place && !l.final).length;
  for (const lane of placed) {
    const rankIn = (list) => 1 + list.filter((o) => o.final.seconds < lane.final.seconds).length;
    const rank = rankIn(placed);
    if (lane.place < rank || lane.place > rankIn(timed) + untimed) add('warning', recOf(lane), `This lane is given place ${lane.place}, but its time of ${lane.final.text} is number ${rank} among the lanes with a place.`);
  }

  if (!model.lanes.some((l) => l.used)) add('warning', null, 'No lane has a place or a time.');
  add('info', null, `The file does not say how the lanes are numbered. ${model.lanes.slice(10).some((l) => l.used) ? 'Line 11 or 12 is in use, so the pool is not numbered 0 to 9.' : 'In a pool numbered 0 to 9 the first line is lane 0.'}`);
  return done(out);
}

/* ---------- CSV ---------- */

const cell = (v) => (typeof v === 'number' ? String(v) : csvCell(v));

/** One row for each lane in use; times are given in minutes and in seconds. */
export function genCsv(model, zeroBased = false) {
  const splitHeads = Array.from({ length: Math.max(0, model.splitCount - 1) }, (_, i) => `Split ${i + 1}`);
  const rows = [[
    'Data set', 'Race', 'Event', 'Heat', 'Round', 'Lane', 'Place', 'Disqualified', 'Final time', 'Final time (s)', ...splitHeads,
    ...Array.from({ length: BACKUPS }, (_, i) => `Backup ${i + 1}`), 'Start reaction (s)', ...Array.from({ length: REACTIONS - 1 }, (_, i) => `Exchange ${i + 1} (s)`),
  ]];
  const text = (v) => (typeof v === 'object' && v ? v.text : v ?? '');
  for (const l of model.lanes.filter((x) => x.used)) {
    rows.push([
      model.name?.dataSet, model.name?.race, model.event, text(model.heat), text(model.round), laneName(l.position, zeroBased), l.place, l.dq ? 'Yes' : 'No',
      l.final?.text, l.final?.seconds, ...l.splits.slice(0, -1).map((s) => s.time?.text), ...l.backups.map((b) => b?.text), ...l.reactions.map((r) => r?.seconds),
    ]);
  }
  return rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}
