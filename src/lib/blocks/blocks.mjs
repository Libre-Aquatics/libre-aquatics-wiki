// Reader for Hy-Tek's binary block files: REC (records), with the summer league's .bcs, and
// STD / ST2 (time standards), with .stb. A header block is followed by one block per record
// or event. Runs in the browser and in Node; no network. The layouts are described on
// docs/software/file-formats/rec.md and std.md; positions count from 0, as they do there.
import { parseDate, formatSeconds } from '../sdif/parse.mjs';
import { done } from '../sdif/validate.mjs';
import { csvCell } from '../sdif/csv.mjs';

export const REC_SIZE = 120;
/** Block size and number of tags of each kind of standards file. */
export const STD_LAYOUT = { std: { size: 260, tags: 10, text: 60 }, st2: { size: 320, tags: 12, text: 68 } };

export const BLOCK_CODES = {
  SEX: { 0: 'Mixed', 1: 'Men or boys', 2: 'Women or girls' },
  STROKE: { 1: 'Freestyle', 2: 'Backstroke', 3: 'Breaststroke', 4: 'Butterfly', 5: 'Medley' },
  KIND: { I: 'Individual', R: 'Relay' },
  COURSE: { L: 'Long course metres', S: 'Short course metres', Y: 'Yards' },
  TIME_TYPE: { A: 'Actual time', R: 'Relay lead-off', S: 'Split' },
};
/** The six groups of times in a standards block: slower-than limits first, then the standards. */
export const GROUPS = [
  { course: 'S', limit: true },
  { course: 'L', limit: true },
  { course: 'Y', limit: true },
  { course: 'S', limit: false },
  { course: 'L', limit: false },
  { course: 'Y', limit: false },
];
// What Meet Manager 8.0 leaves after the last block of a standards file.
const TAIL = [0x08, 0x00, 0x01, 0x00, 0x1a];

/* ---------- stored times ---------- */

/**
 * Four bytes in Microsoft Binary Format: a 24-bit number, lowest byte first and its top bit
 * implied, then an exponent.
 * @returns {number | null} seconds to the hundredth; null for an empty slot; NaN if unreadable
 */
export function decodeTime(b) {
  if (b[3] === 0 || (b[0] === 0x20 && b[1] === 0x20 && b[2] === 0x20 && b[3] === 0x20)) return null;
  const digits = ((b[2] | 0x80) << 16) | (b[1] << 8) | b[0];
  const seconds = digits * 2 ** (b[3] - 152);
  const hundredths = Math.round(seconds * 100);
  // A negative sign, a day or more, or a value between hundredths is not a swimming time.
  if (b[2] & 0x80 || hundredths < 1 || seconds >= 86400 || Math.abs(seconds * 100 - hundredths) > 0.6 * Math.max(0.05, seconds / 5000)) return NaN;
  return hundredths / 100;
}

/** The reverse, used by the tests and the sample maker. */
export function encodeTime(seconds) {
  if (seconds == null) return [0x20, 0x20, 0x20, 0x20];
  const bits = new DataView(new ArrayBuffer(4));
  bits.setFloat32(0, seconds);
  const ieee = bits.getUint32(0);
  return [ieee & 0xff, (ieee >>> 8) & 0xff, (ieee >>> 16) & 0x7f, ((ieee >>> 23) + 2) & 0xff];
}

/* ---------- fields ---------- */

const cp1252 = new TextDecoder('windows-1252');
const u8 = (input) => (input instanceof Uint8Array ? input : new Uint8Array(input));
// Control bytes would vanish or upset the page, so they show as a box.
const visible = (s) => s.replace(/[\x00-\x1f\x7f-\x9f]/g, '▯');
const hex = (b) => [...b].map((x) => x.toString(16).toUpperCase().padStart(2, '0')).join(' ');
const TYPE_WORD = { DATE: 'date', TIME: 'time', INT: 'whole number', AGE: 'age' };

function decode(type, bytes, s) {
  if (type === 'TIME') {
    const seconds = decodeTime(bytes);
    if (seconds == null) return null;
    return Number.isNaN(seconds) ? { text: hex(bytes), invalid: true } : { text: formatSeconds(seconds), seconds };
  }
  if (!s) return null;
  if (type === 'INT' || type === 'AGE') return /^\d+$/.test(s) ? Number(s) : { text: s, invalid: true };
  if (type === 'DATE') return { text: s, pending: true };
  return s;
}

/** Cut one block into fields: [key, label, start, length, type, code table, note]. */
function readBlock(bytes, line, code, layout) {
  const values = {};
  const fields = layout.map(([key, label, start, len, type, table = null, note = '']) => {
    const part = bytes.subarray(start, start + len);
    const plain = cp1252.decode(part);
    const value = decode(type, part, plain.replace(/\0/g, ' ').trim());
    values[key] = value;
    const meaning = table && typeof value === 'string' ? BLOCK_CODES[table][value] : type === 'AGE' && value === 0 ? 'No limit' : undefined;
    return { start, len, key, label, type: TYPE_WORD[type] ?? type, kind: type, table, mand: '', note, raw: type === 'TIME' ? hex(part) : visible(plain), value, meaning };
  });
  return { line, raw: visible(cp1252.decode(bytes)), length: bytes.length, code, known: true, name: '', fields, values };
}

/** Give a field its finished value once the rest of the block or file is known. */
function settle(rec, key, value, note) {
  const f = rec.fields.find((x) => x.key === key);
  rec.values[key] = f.value = value;
  if (note) f.note = note;
}

const EVENT = [
  ['sex', 'Sex', 0, 1, 'CODE', 'SEX'],
  ['stroke', 'Stroke', 1, 1, 'CODE', 'STROKE'],
  ['distance', 'Distance', 2, 4, 'INT'],
];
const AGES = [
  ['ageLow', 'Lowest age', 6, 2, 'AGE'],
  ['ageHigh', 'Highest age', 8, 2, 'AGE'],
];
const DIVISION = [['division', 'Division', 6, 4, 'TEXT', null, 'in place of the ages']];
const KIND = [['kind', 'Individual or relay', 10, 1, 'CODE', 'KIND']];
// The summer league's files hold a division code such as S1 where others hold two ages.
const eventLayout = (block) => [...EVENT, ...(/^[A-Z]/.test(cp1252.decode(block.subarray(6, 10))) ? DIVISION : AGES), ...KIND];

/* ---------- events in words ---------- */

const num = (v) => (typeof v === 'number' && v > 0 ? v : null);
export const text = (v) => (v == null ? '' : typeof v === 'object' ? v.text : String(v));

function describe(v) {
  const [low, high] = [num(v.ageLow), num(v.ageHigh)];
  const young = high != null && high <= 18;
  const sex = v.sex === '1' ? (young ? 'Boys' : 'Men') : v.sex === '2' ? (young ? 'Girls' : 'Women') : v.sex === '0' ? 'Mixed' : `Sex ${text(v.sex) || 'not given'}`;
  const ages = low == null && high == null ? 'open' : low == null ? `${high} and under` : high == null ? `${low} and over` : low === high ? String(low) : `${low}–${high}`;
  const relay = v.kind === 'R';
  let stroke = BLOCK_CODES.STROKE[v.stroke] ?? `Stroke ${text(v.stroke) || 'not given'}`;
  if (v.stroke === '5' && v.kind === 'I') stroke = 'Individual medley';
  const division = text(v.division);
  return {
    sex,
    ages: division ? '' : ages,
    ageLow: low,
    ageHigh: high,
    division,
    distance: num(v.distance),
    stroke,
    relay: v.kind == null ? null : relay,
    group: `${sex}, ${division ? `division ${division}` : ages}`,
    event: `${text(v.distance)} ${stroke.toLowerCase()}${relay ? ' relay' : ''}`.trim(),
  };
}

/* ---------- dates ---------- */

/** MMDDYY in a header. Hy-Tek's formats date from the 1980s on. */
function headerDate(raw) {
  const s = text(raw);
  if (!s) return null;
  if (!/^\d{6}$/.test(s)) return { text: s, invalid: true };
  const d = parseDate(`${s.slice(0, 4)}${Number(s.slice(4)) < 80 ? '20' : '19'}${s.slice(4)}`);
  return d.invalid ? { text: s, invalid: true } : d;
}

/**
 * MMDDYY and a century. Old files leave the century blank or give 20 for every date, so a
 * date that would fall after the file was made is read a hundred years earlier.
 */
function recordDate(raw, century, made) {
  const s = text(raw);
  if (!s) return { value: null };
  if (!/^\d{6}$/.test(s)) return { value: { text: s, invalid: true } };
  const at = (c) => {
    const d = parseDate(`${s.slice(0, 4)}${c}${s.slice(4)}`);
    return d.invalid ? { text: s, invalid: true } : d;
  };
  const given = /^\d\d$/.test(text(century)) ? text(century) : null;
  const first = at(given ?? '20');
  const late = first?.iso && made?.iso && first.iso > made.iso;
  // Within a couple of years it is more likely that the file's own date is wrong.
  if (late && (!given || Number(first.iso.slice(0, 4)) - Number(made.iso.slice(0, 4)) > 2)) return { value: at('19'), guessed: true };
  return { value: first, guessed: !given };
}

/* ---------- REC ---------- */

// Meet Manager ends the 18-byte name with the century of the file date; Team Manager does not.
const NAME_AND_CENTURY = [
  ['set', 'Name of the set', 19, 16, 'TEXT'],
  ['madeCentury', 'Century of the file date', 35, 2, 'TEXT', null, 'blank in many files'],
];
const NAME_ONLY = [['set', 'Name of the set', 19, 18, 'TEXT']];
const recHead = (b) => [
  ['magic', 'File mark', 0, 3, 'TEXT'],
  ['count', 'Number of blocks', 3, 4, 'INT', null, 'with the header'],
  ['made', 'File date', 7, 6, 'DATE'],
  ['course', 'Course', 14, 1, 'CODE', 'COURSE'],
  ['year', 'Year of the set', 15, 4, 'TEXT'],
  ...(nameFillsField(b) ? NAME_ONLY : NAME_AND_CENTURY),
  ['program', 'Program and version', 37, 13, 'TEXT'],
  ['spare', 'Unused', 50, 70, 'TEXT'],
];
function nameFillsField(b) {
  if (cp1252.decode(b.subarray(37, 43)) === 'WIN-TM') return true;
  return !/^(19|20|[ \0]{2})$/.test(cp1252.decode(b.subarray(35, 37)));
}
const REC_REST = [
  ['date', 'Date', 91, 6, 'DATE'],
  ['time', 'Time', 97, 4, 'TIME', null, 'number, shown byte by byte'],
  ['lsc', 'LSC', 101, 2, 'TEXT'],
  ['club', 'Club code', 103, 5, 'TEXT'],
  ['timeType', 'Type of time', 108, 1, 'CODE', 'TIME_TYPE'],
  ['century', 'Century of the date', 109, 2, 'TEXT'],
  ['spare', 'Unused', 111, 9, 'TEXT'],
];
const HOLDER_I = [
  ['holder', 'Holder', 11, 30, 'TEXT'],
  ['team', 'Team', 41, 16, 'TEXT'],
  ['spareHolder', 'Unused', 57, 34, 'TEXT'],
];
// Joint holders are sometimes written as running text over the whole space.
const HOLDER_LONG = [['holder', 'Holders', 11, 80, 'TEXT', null, 'runs past the team']];
const HOLDER_R = [
  ['holder', 'Relay team', 11, 30, 'TEXT'],
  ['swimmers', 'Swimmers', 41, 50, 'TEXT'],
];

const isBlank = (b) => b.every((x) => x === 0x20 || x === 0);
const holderLayout = (b) => (b[10] === 0x52 ? HOLDER_R : isBlank(b.subarray(57, 91)) ? HOLDER_I : HOLDER_LONG);

/** "WIN-MM038.0Gh" and the like. */
function programOf(raw) {
  const m = /^WIN-(MM|TM)\d\d(\d+\.\d\w*)$/.exec(text(raw));
  return m ? { program: m[1] === 'MM' ? 'Hy-Tek Meet Manager' : 'Hy-Tek Team Manager', version: m[2] } : { program: text(raw) || 'Not stated', version: '' };
}

/** The year and name of a set. With no year, the oldest files start the name in its place. */
function setName(head) {
  if (!head) return '';
  const [year, name] = ['year', 'set'].map((key) => head.fields.find((f) => f.key === key).raw.replaceAll('▯', ' '));
  return (/^\d{4}$/.test(year) ? `${year} ${name.trim()}` : year + name).trim();
}

/** The whole blocks of a file, and any bytes left over. */
function cut(b, size) {
  const blocks = [];
  for (let i = 0; i + size <= b.length; i += size) blocks.push(b.subarray(i, i + size));
  return { blocks, rest: b.subarray(blocks.length * size) };
}

export function parseRec(input, { fileName = '' } = {}) {
  const { blocks, rest } = cut(u8(input), REC_SIZE);
  const records = blocks.map((b, i) => (i ? readBlock(b, i + 1, 'Record', [...eventLayout(b), ...holderLayout(b), ...REC_REST]) : readBlock(b, 1, 'Header', recHead(b))));
  const head = records[0];
  const made = head ? headerDate(head.values.made) : null;
  if (head) {
    head.name = 'Record set';
    settle(head, 'made', made);
  }
  const items = records.slice(1).map((rec) => {
    const { value, guessed } = recordDate(rec.values.date, rec.values.century, made);
    settle(rec, 'date', value, guessed ? 'century worked out from the file date' : '');
    const v = rec.values;
    const d = describe(v);
    rec.name = `${d.group}: ${d.event}`;
    return { line: rec.line, ...d, holder: text(v.holder), team: text(v.team), swimmers: text(v.swimmers), date: v.date, time: v.time, lsc: text(v.lsc), club: text(v.club), timeType: BLOCK_CODES.TIME_TYPE[v.timeType] ?? text(v.timeType), guessed: !!guessed };
  });
  const v = head?.values ?? {};
  const { program, version } = programOf(v.program);
  return {
    format: 'rec',
    fileName: fileName.replace(/ \(from .*\)$/, ''),
    records,
    rest,
    model: { header: head ?? null, items, course: BLOCK_CODES.COURSE[v.course] ? v.course : null, title: setName(head), made },
    blocks: { kind: 'records', kindLabel: `REC record set${items.some((x) => x.division) ? ' (summer league)' : ''}`, program, programVersion: version },
  };
}

/* ---------- STD ---------- */

const looksLikeEvent = (b) => /^[0-9][0-9][0-9 ]{4}[A-Z0-9 ]{4}[IR ]$/.test(cp1252.decode(b.subarray(0, 11))) && b[2] !== 0x20;

/** ST2 or STD, by which block size puts an event at the start of every block. */
export function stdKind(input) {
  const b = u8(input);
  const score = (size) => {
    const events = cut(b, size).blocks.slice(1);
    return events.length ? events.filter(looksLikeEvent).length / events.length : 0;
  };
  const [small, large] = [score(260), score(320)];
  if (small !== large) return large > small ? 'st2' : 'std';
  return [0, TAIL.length].includes(b.length % 320) ? 'st2' : 'std';
}

export function parseStd(input) {
  const b = u8(input);
  const kind = stdKind(b);
  const { size, tags: slots, text: descriptions } = STD_LAYOUT[kind];
  const { blocks, rest } = cut(b, size);
  const each = (n, make) => Array.from({ length: n }, (_, i) => make(i));
  const pad = kind === 'st2' ? [['pad', 'Unused', 308, 12, 'TEXT']] : [];
  const headLayout = [
    ['magic', 'File mark', 0, 3, 'TEXT'],
    ['count', 'Count of events or blocks', 3, 4, 'INT'],
    ['made', 'File date', 7, 6, 'DATE'],
    ['spareHead', 'Unused', 13, 7, 'TEXT'],
    ...each(slots, (i) => [`tag${i + 1}`, `Tag ${i + 1}`, 20 + 4 * i, 4, 'TEXT']),
    ...each(slots, (i) => [`text${i + 1}`, `Description ${i + 1}`, descriptions + 20 * i, 20, 'TEXT']),
    ...pad,
  ];
  const head = blocks[0] ? readBlock(blocks[0], 1, 'Header', headLayout) : null;
  const tags = each(slots, (i) => ({ slot: i, tag: text(head?.values[`tag${i + 1}`]), description: text(head?.values[`text${i + 1}`]) }));
  const tagName = (i) => tags[i].tag || `Slot ${i + 1}`;
  const timeLayout = GROUPS.flatMap(({ course, limit }, g) =>
    each(slots, (i) => [`t${g}_${i}`, `${tagName(i)}, ${limit ? 'slower than, ' : ''}${BLOCK_CODES.COURSE[course].toLowerCase()}`, 20 + 4 * (g * slots + i), 4, 'TIME', null, '']),
  );
  if (head) {
    head.name = 'Tags';
    settle(head, 'made', headerDate(head.values.made));
  }
  const records = head ? [head] : [];
  const items = blocks.slice(1).map((block, n) => {
    const rec = readBlock(block, n + 2, 'Event', [...eventLayout(block), ['spare', 'Unused', 11, 9, 'TEXT'], ...timeLayout, ...pad]);
    // Empty slots would bury the times: a block has up to 72.
    const all = rec.fields;
    rec.fields = all.filter((f) => f.kind !== 'TIME' || f.value != null);
    const d = describe(rec.values);
    rec.name = `${d.group}: ${d.event}`;
    records.push(rec);
    return { line: rec.line, ...d, times: GROUPS.map((_, g) => each(slots, (i) => rec.values[`t${g}_${i}`])) };
  });
  const used = GROUPS.map((_, g) => tags.filter(({ slot }) => items.some((x) => x.times[g][slot])).map((x) => x.slot));
  const extra = rest.length === TAIL.length && TAIL.every((x, i) => rest[i] === x) ? 0 : rest.length;
  return {
    format: 'std',
    kind,
    records,
    rest,
    leftover: extra,
    model: { header: head, items, tags, tagName, used, made: head?.values.made ?? null },
    blocks: {
      kind: 'standards',
      kindLabel: `${kind === 'st2' ? 'ST2' : 'STD'} time standards, room for ${slots} tags${items.some((x) => x.division) ? ' (summer league)' : ''}`,
      program: 'Not stated',
      programVersion: '',
    },
  };
}

/* ---------- validate ---------- */

const NO_CHECKSUM = 'The format has no checksum, so this reader cannot tell whether the file was altered after it was made.';

/** Checks shared by the two formats. */
function begin(parsed) {
  const out = [];
  const add = (level, rec, message) => out.push({ level, line: rec?.line ?? 0, code: rec?.code ?? '', message });
  for (const rec of parsed.records) {
    for (const f of rec.fields) {
      if (f.value == null) continue;
      if (f.value.invalid) add(f.kind === 'TIME' ? 'error' : 'warning', rec, `${f.label} (position ${f.start}) is "${f.raw.trim()}", which is not a valid ${f.type}.`);
      else if (f.kind === 'CODE' && f.meaning === undefined) add('warning', rec, `${f.label} (position ${f.start}) holds the unknown code "${f.raw.trim()}".`);
    }
    if (rec === parsed.records[0]) continue;
    const { ageLow, ageHigh } = rec.values;
    if (num(ageLow) && num(ageHigh) && ageLow > ageHigh) add('warning', rec, `The lowest age (${ageLow}) is above the highest (${ageHigh}).`);
    if (rec.values.distance == null) add('warning', rec, 'The event has no distance.');
  }
  return { out, add };
}

const eventKey = (x) => [x.group, x.event].join('|');

export function validateRec(parsed) {
  const { records, model, rest } = parsed;
  const { out, add } = begin(parsed);
  if (!records.length) {
    add('error', null, 'The file is too short to hold a header.');
    return done(out);
  }
  add('info', null, NO_CHECKSUM);
  if (rest.length && [...rest].some((x) => x > 0x20)) add('error', null, `The file ends with ${rest.length} byte(s) that do not make a whole block of ${REC_SIZE}. It may have been cut short.`);
  const count = records[0].values.count;
  if (typeof count === 'number' && count !== records.length) add('warning', records[0], `The header counts ${count} blocks, but the file has ${records.length}. All of them were read.`);
  if (/\.rec$/i.test(parsed.fileName) && !/-[LSY]\.rec$/i.test(parsed.fileName)) add('info', null, 'Team Manager 8.0 imports a record file only if its name ends in a dash and the course letter, as in POOL-Y.rec.');
  if (!model.course && !records[0].values.course) add('warning', records[0], 'The header does not name a course.');
  if (!model.items.length) add('warning', null, 'The file holds no records.');

  const seen = new Map();
  let empty = 0;
  let guessed = 0;
  model.items.forEach((x, i) => {
    const rec = records[i + 1];
    if (x.guessed && x.date?.iso) guessed++;
    if (!x.time) {
      empty++;
      return;
    }
    if (x.date?.iso && model.made?.iso && x.date.iso > model.made.iso) add('warning', rec, `The record is dated ${x.date.text}, after the file was made (${model.made.text}).`);
    const before = seen.get(eventKey(x));
    if (before && before.time.text === x.time.text) add('info', rec, `A second holder of the record in block ${before.line}, with the same time.`);
    else if (before) add('warning', rec, `The event already has a record in block ${before.line}, with the time ${before.time.text}.`);
    else seen.set(eventKey(x), x);
  });
  if (empty) add('info', null, `${empty} event(s) have no time, so no record is set for them.`);
  if (guessed) add('info', null, `${guessed} date(s) have no century, or one that would put them after the file was made. The century shown was worked out from the date of the file.`);
  return done(out);
}

/** Pairs of neighbouring tags whose times nearly always run one way, for spotting a stray one. */
function orderOf(items, g, slots) {
  const pairs = [];
  for (let k = 1; k < slots.length; k++) {
    const [a, z] = [slots[k - 1], slots[k]];
    const both = items.filter((x) => x.times[g][a]?.seconds && x.times[g][z]?.seconds);
    const rising = both.filter((x) => x.times[g][a].seconds < x.times[g][z].seconds).length;
    const falling = both.filter((x) => x.times[g][a].seconds > x.times[g][z].seconds).length;
    if (Math.max(rising, falling) >= 4 * Math.min(rising, falling) && Math.max(rising, falling) > 2) pairs.push([a, z, rising > falling ? 1 : -1]);
  }
  return pairs;
}

export function validateStd(parsed) {
  const { records, model, leftover, kind } = parsed;
  const { out, add } = begin(parsed);
  if (!records.length) {
    add('error', null, 'The file is too short to hold a header.');
    return done(out);
  }
  add('info', null, NO_CHECKSUM);
  if (leftover) add('error', null, `The file ends with ${leftover} byte(s) that do not make a whole block of ${STD_LAYOUT[kind].size}. It may have been cut short.`);
  const count = records[0].values.count;
  const blocks = records.length;
  if (count === blocks - 1) add('info', records[0], `The header counts the ${count} events and not itself. Some programs expect it to be included and would leave out the last event.`);
  else if (typeof count === 'number' && count !== blocks) add('warning', records[0], `The header counts ${count}, but the file has ${blocks - 1} events and a header. All of them were read.`);
  if (!model.items.length) add('warning', null, 'The file holds no events.');

  const { tags, tagName, used, items } = model;
  const names = tags.filter((x) => x.tag).map((x) => x.tag);
  for (const name of new Set(names.filter((x, i) => names.indexOf(x) !== i))) add('warning', records[0], `The tag ${name} is used more than once.`);
  if (used.slice(0, 3).some((x) => x.length)) add('info', null, 'Some tags have a slower-than time as well as a standard. Team Manager uses both; Meet Manager 8.0 leaves the slower-than times out when it imports the file.');
  const untagged = [...new Set(used.slice(3).flat())].filter((i) => !tags[i].tag).sort((a, z) => a - z);
  if (untagged.length) add('info', records[0], `There are times in ${untagged.map((i) => `slot ${i + 1}`).join(', ')}, which the header gives no tag.`);

  const seen = new Map();
  items.forEach((x, i) => {
    // The oldest files do not say which events are relays, so two may look alike.
    if (x.relay == null) return;
    if (seen.has(eventKey(x))) add('warning', records[i + 1], `The event was already listed in block ${seen.get(eventKey(x))}.`);
    else seen.set(eventKey(x), records[i + 1].line);
  });
  for (let g = 3; g < 6; g++) {
    const course = BLOCK_CODES.COURSE[GROUPS[g].course].toLowerCase();
    const pairs = orderOf(items, g, used[g].filter((i) => tags[i].tag));
    items.forEach((x, i) => {
      for (const [a, z, way] of pairs) {
        const [p, q] = [x.times[g][a], x.times[g][z]];
        if (p?.seconds && q?.seconds && (q.seconds - p.seconds) * way < 0) {
          add('warning', records[i + 1], `Out of order: ${tagName(a)} is ${p.text} and ${tagName(z)} is ${q.text} (${course}), the reverse of most events.`);
        }
      }
    });
  }
  // A tag covers times slower than one limit and no slower than the other.
  items.forEach((x, i) => {
    for (let g = 0; g < 3; g++) {
      for (const { slot } of tags) {
        const [slower, standard] = [x.times[g][slot], x.times[g + 3][slot]];
        if (slower?.seconds && standard?.seconds && slower.seconds >= standard.seconds) {
          add('warning', records[i + 1], `No time can earn ${tagName(slot)}: it would have to be slower than ${slower.text} and also ${standard.text} or faster (${BLOCK_CODES.COURSE[GROUPS[g].course].toLowerCase()}).`);
        }
      }
    }
  });
  // The same swim takes a similar time in either metre course.
  items.forEach((x, i) => {
    const apart = used[3].find((s) => {
      const [sc, lc] = [x.times[3][s]?.seconds, x.times[4][s]?.seconds];
      return sc && lc && (lc / sc > 1.25 || lc / sc < 0.8);
    });
    if (apart != null) add('warning', records[i + 1], `The short course and long course times are far apart (${tagName(apart)}: ${x.times[3][apart].text} and ${x.times[4][apart].text}). One of them may belong to another event.`);
  });
  return done(out);
}

/* ---------- CSV ---------- */

const csv = (rows) => rows.map((r) => r.map(csvCell).join(',') + '\r\n').join('');
const relayWord = (x) => (x.relay == null ? '' : x.relay ? 'Yes' : 'No');

/** One row per record. */
export function recordsCsv(model) {
  const course = model.course ? BLOCK_CODES.COURSE[model.course] : '';
  return csv([
    ['Record set', 'Course', 'Sex', 'Lowest age', 'Highest age', 'Division', 'Distance', 'Stroke', 'Relay', 'Time', 'Seconds', 'Holder', 'Team', 'Relay swimmers', 'Date', 'LSC', 'Club', 'Type of time'],
    ...model.items.map((x) => [
      model.title, course, x.sex, x.ageLow, x.ageHigh, x.division, x.distance, x.stroke, relayWord(x), text(x.time), x.time?.seconds,
      x.holder, x.team, x.swimmers, x.date?.iso ?? text(x.date), x.lsc, x.club, x.timeType,
    ]),
  ]);
}

/** One row per event and course, one column per tag. */
export function standardsCsv(model) {
  const slots = [...new Set(model.used.flat())].sort((a, z) => a - z);
  const rows = [['Course', 'Limit', 'Sex', 'Lowest age', 'Highest age', 'Division', 'Distance', 'Stroke', 'Relay', ...slots.map((i) => model.tagName(i))]];
  for (const g of [3, 4, 5, 0, 1, 2]) {
    if (!model.used[g].length) continue;
    for (const x of model.items) {
      if (!x.times[g].some(Boolean)) continue;
      rows.push([BLOCK_CODES.COURSE[GROUPS[g].course], GROUPS[g].limit ? 'Slower than' : 'This or faster', x.sex, x.ageLow, x.ageHigh, x.division, x.distance, x.stroke, relayWord(x), ...slots.map((i) => text(x.times[g][i]))]);
    }
  }
  return csv(rows);
}
