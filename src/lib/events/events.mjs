// Reader for Hy-Tek's event-list files, EV3 and HYV. Both parsers give the same model (a
// meet, its sessions and its events), so one set of views serves the two. Runs in the
// browser and in Node; no network.
import { decodeText, toLines, cp1252Byte } from '../sdif/input.mjs';
import { parseDate, formatSeconds } from '../sdif/parse.mjs';
import { done } from '../sdif/validate.mjs';
import { csvCell } from '../sdif/csv.mjs';
import { EVENT_CODES, EV3_EVENT, EV3_MEET, HYV_EVENT, HYV_MEET, HYV_SHORT } from './fields.mjs';

export const COURSE_NAME = EVENT_CODES.COURSE;
/** An HYV gives limits for the meet's course, then the other two in the cycle Y, L, S. */
const courseOfPair = (meetCourse, n) => 'YLS'[('YLS'.indexOf(meetCourse) + n - 1) % 3];
// Meet Manager writes these where no date was set.
const NO_DATE = new Set(['01/01/1970', '12/30/1899']);
const CODE_RULE = { ev3: [9, 45], hyv: [7, 121] };

/* ---------- check code ---------- */

/**
 * The check code a meet line should end with: its bytes up to and including the last
 * semicolon, summed, divided and offset, with the last digit moved to the front and the
 * line's third character added.
 * @param {string} line a meet line, without the *> that ends an EV3 line
 * @param {'ev3'|'hyv'} format
 */
export function eventCheckCode(line, format) {
  const [divisor, offset] = CODE_RULE[format];
  let sum = 0;
  for (const ch of line.slice(0, line.lastIndexOf(';') + 1)) sum += cp1252Byte(ch);
  const digits = String(Math.floor(sum / divisor) + offset).padStart(4);
  return digits.slice(-1) + digits.slice(0, -1) + (line[2] ?? '');
}

/* ---------- values ---------- */

function slashDate(raw) {
  const s = raw.trim();
  if (!s) return null;
  if (NO_DATE.has(s)) return { text: 'not set', unset: true };
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
  return m ? parseDate(m[1].padStart(2, '0') + m[2].padStart(2, '0') + m[3]) : { text: s, invalid: true };
}

/** A qualifying time, h:mm:ss.hh with the leading parts optional. */
export function parseLimit(raw) {
  const s = raw.trim();
  if (!s) return null;
  const m = /^(?:(?:(\d+):)?(\d{1,2}):)?(\d{1,2})\.(\d{2})$/.exec(s);
  if (!m) return { text: s, invalid: true };
  const seconds = Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3]) + Number(m[4]) / 100;
  return { text: formatSeconds(seconds), seconds };
}

function courseRule(raw) {
  const s = raw.trim();
  if (!s) return null;
  if (/^[LSY]$/.test(s)) return { text: `${EVENT_CODES.COURSE[s]}; converted times accepted`, course: s, rule: 'converted' };
  if (/^[LSY]O$/.test(s)) return { text: `${EVENT_CODES.COURSE[s[0]]} only; other courses not accepted`, course: s[0], rule: 'only' };
  if (/^[LSY]{3}$/.test(s) && new Set(s).size === 3) {
    return { text: `Qualifying times for all three courses, listed in the order ${[...s].map((c) => COURSE_NAME[c].toLowerCase()).join(', ')}`, course: null, rule: 'all' };
  }
  if (s === 'O') return { text: 'Only the meet course is accepted, but the course is missing', course: null, rule: 'only', unknown: true };
  return { text: s, course: null, rule: null, unknown: true };
}

function layoutMark(raw) {
  const m = /^([A-Z])([YN]?)$/.exec(raw.trim());
  if (!m) return raw.trim() ? { text: raw.trim(), unknown: true } : null;
  const known = 'ABC'.includes(m[1]);
  const converted = m[2] ? `; converted entries ${m[2] === 'Y' ? 'accepted' : 'not accepted'}` : '';
  return {
    text: `Layout ${m[1]}${known ? (m[1] === 'C' ? ' (18 fields per event)' : ' (12 fields per event)') : ''}${converted}`,
    letter: m[1],
    converted: m[2] || null,
    unknown: !known,
  };
}

const NUMBER = { INT: /^\d+$/, DEC: /^(\d+\.?\d*|\.\d+)$/, AGE: /^\d+$/ };

function decode(type, raw) {
  const s = raw.trim();
  switch (type) {
    case 'DATE':
      return slashDate(raw);
    case 'LIMIT':
      return parseLimit(raw);
    case 'COURSE_RULE':
      return courseRule(raw);
    case 'LAYOUT':
      return layoutMark(raw);
    case 'INT':
    case 'DEC':
    case 'AGE':
      return s === '' ? null : NUMBER[type].test(s) ? Number(s) : { text: s, invalid: true };
    case 'CHECK':
      return raw;
    default:
      return s === '' ? null : s;
  }
}

const TYPE_WORD = { DATE: 'date', LIMIT: 'time', INT: 'whole number', DEC: 'number', AGE: 'age' };

/** Cut one line into fields and decode each. Fields past the layout are kept as unknown. */
function decodeLine(raw, line, code, layout) {
  const cells = raw.split(';');
  const values = {};
  const fields = cells.map((cell, i) => {
    const [key, label, type, table = null, note = ''] = layout[i] ?? [`extra${i + 1}`, 'Not in the known layout', 'TEXT'];
    const value = decode(type, cell);
    let meaning = table && typeof value === 'string' ? EVENT_CODES[table][value] : undefined;
    if (type === 'AGE' && (value === 0 || value === 109)) meaning = 'No limit';
    values[key] = value;
    return { index: i + 1, start: i + 1, len: cell.length, key, label, type: TYPE_WORD[type] ?? type, kind: type, table, mand: '', note, raw: cell, value, meaning };
  });
  return { line, raw, length: raw.length, code, known: true, name: '', fields, values, expected: layout.length };
}

/* ---------- events ---------- */

const text = (v) => (v == null ? '' : typeof v === 'object' ? v.text : String(v));
const bound = (v) => (typeof v === 'number' && v > 0 && v < 109 ? v : null);

/** Ages in words. No lower limit is 0; no upper limit is 0 in an HYV and 109 in an EV3. */
export function ageText(low, high) {
  const [a, z] = [bound(low), bound(high)];
  if (a == null && z == null) return 'Open';
  if (a == null) return `${z} and under`;
  if (z == null) return `${a} and over`;
  return a === z ? String(a) : `${a}–${z}`;
}

const BOARD = { 1: 'One-metre diving', 2: 'Platform diving', 3: 'Three-metre diving' };

/** The event model shared by both formats. `limits` holds only the courses that have one. */
function buildEvent(rec, format, meetCourse) {
  const v = rec.values;
  const table = format === 'ev3' ? 'EV3' : 'HYV';
  const diving = format === 'ev3' ? /^[FGH]$/.test(v.stroke ?? '') : v.stroke === '6';
  const relay = v.kind === 'R';
  const sex = EVENT_CODES[`${table}_SEX`][v.sex] ?? text(v.sex);
  let stroke = EVENT_CODES[`${table}_STROKE`][v.stroke] ?? (v.stroke ? `Stroke ${text(v.stroke)}` : '');
  if (format === 'hyv' && diving) stroke = BOARD[v.distance] ?? 'Diving';
  if (v.stroke === '5' || v.stroke === 'E') stroke = relay ? 'Medley' : 'Individual medley';
  const distance = diving ? null : v.distance;
  const pairs =
    format === 'ev3'
      ? ['L', 'S', 'Y'].map((c) => [c, v[`slow${c}`], v[`fast${c}`]])
      : [1, 2, 3].map((n) => [meetCourse ? courseOfPair(meetCourse, n) : null, v[`slow${n}`], v[`fast${n}`]]);
  return {
    line: rec.line,
    number: text(v.number),
    sex,
    ages: ageText(v.ageLow, v.ageHigh),
    ageLow: bound(v.ageLow),
    ageHigh: bound(v.ageHigh),
    distance,
    stroke,
    relay,
    diving,
    label: [sex, ageText(v.ageLow, v.ageHigh), text(distance), stroke.toLowerCase(), relay ? 'relay' : ''].filter(Boolean).join(' '),
    format: EVENT_CODES.ROUND[v.round] ?? text(v.round),
    rounds: v.rounds ?? null,
    type: EVENT_CODES.EV3_TYPE[v.type] ?? (v.type ? text(v.type) : ''),
    dives: diving && v.dives ? v.dives : null,
    relayTeam: relay && v.relayTeam ? v.relayTeam : null,
    fee: v.fee ?? null,
    divisionCode: text(v.divisionCode),
    division: text(v.division),
    comment: text(v.comment),
    limits: pairs.map(([course, slower, faster], i) => ({ course, slot: i + 1, slower: slower ?? null, faster: faster ?? null })).filter((p) => p.slower || p.faster),
    session: v.session ?? null,
    place: v.place ?? null,
  };
}

/** One limit pair in words. Diving limits are shown as written, being scores put in a time field. */
export function limitText({ slower, faster }, diving = false) {
  if (diving) return [slower, faster].filter(Boolean).map((x) => x.text).join(' and ') + ' (as written)';
  const parts = [];
  if (faster) parts.push(`${faster.text} or faster`);
  if (slower) parts.push(`slower than ${slower.text}`);
  return parts.join(', ');
}

/** Group EV3 events by session, in the order the sessions come up in the file. */
function buildSessions(records, events) {
  const sessions = new Map();
  records.forEach((rec, i) => {
    const v = rec.values;
    const key = text(v.session);
    if (!sessions.has(key)) {
      sessions.set(key, {
        number: key,
        day: v.day ?? null,
        time: text(v.time).replace(/^0?(\d{1,2}:\d\d)([AP]M)$/, '$1 $2'),
        course: v.sessionCourse ?? null,
        limits: { total: v.sessionTotal, individual: v.sessionIndividual, relay: v.sessionRelay },
        events: [],
      });
    }
    sessions.get(key).events.push(events[i]);
  });
  const order = (s) => (s.number === '' ? Infinity : Number(s.number));
  return [...sessions.values()].sort((a, b) => order(a) - order(b));
}

/* ---------- parse ---------- */

function parse(input, format) {
  const { text: body, encoding } = decodeText(input);
  const { lines } = toLines(body);
  const records = [];
  const ends = [];
  lines.forEach((full, i) => {
    if (!full.trim()) return;
    const ended = /\*>\s*$/.test(full);
    const raw = format === 'ev3' ? full.replace(/\*>\s*$/, '') : full;
    const n = raw.split(';').length;
    const meet = records.length === 0;
    let layout;
    if (format === 'hyv') layout = meet ? HYV_MEET : n <= HYV_SHORT ? HYV_EVENT.slice(0, HYV_SHORT) : HYV_EVENT;
    else if (!meet) layout = EV3_EVENT;
    else {
      // An unlisted length keeps the fields that are known and still ends in the check code.
      const longest = EV3_MEET[35].slice(0, -1);
      layout = EV3_MEET[n] ?? Array.from({ length: n }, (_, k) => (k === n - 1 ? EV3_MEET[35].at(-1) : longest[k]));
    }
    const rec = decodeLine(raw, i + 1, meet ? 'Meet' : 'Event', layout);
    if (format === 'ev3' && meet && !EV3_MEET[n]) rec.expected = 35;
    if (format === 'ev3' && !ended) ends.push(rec.line);
    records.push(rec);
  });

  const meet = records[0] ?? null;
  const v = meet?.values ?? {};
  const course = format === 'ev3' ? v.course?.course ?? null : EVENT_CODES.COURSE[v.course] ? v.course : null;
  const eventRecords = records.slice(1);
  const events = eventRecords.map((r) => buildEvent(r, format, course));
  if (meet) meet.name = 'Meet details';
  if (format === 'hyv' && course) {
    // Say which course each pair is for, now that the meet's own is known.
    for (const r of eventRecords) for (const f of r.fields) if (/^(slow|fast)[123]$/.test(f.key)) f.note = COURSE_NAME[courseOfPair(course, Number(f.key[4]))].toLowerCase();
  }
  eventRecords.forEach((r, i) => (r.name = `${events[i].number}: ${events[i].label}`));

  const found = meet?.fields.at(-1)?.raw ?? '';
  const wanted = meet ? eventCheckCode(meet.raw, format) : '';
  const rule =
    format === 'ev3'
      ? text(v.course) || 'Not stated'
      : `${course ? EVENT_CODES.COURSE[course] : 'Course not stated'}${v.layout?.converted ? `; converted times ${v.layout.converted === 'Y' ? 'accepted' : 'not accepted'}` : ''}`;
  return {
    format,
    records,
    encoding,
    unended: ends,
    model: { meet, events, sessions: format === 'ev3' ? buildSessions(eventRecords, events) : [], course, courseRule: rule },
    events: {
      kind: 'events',
      kindLabel: `${format.toUpperCase()} event list`,
      program: /hy-tek/i.test(text(v.maker)) ? 'Hy-Tek Meet Manager' : text(v.maker) || 'Not stated',
      programVersion: text(v.version),
      check: { found, wanted, ok: !!meet && found === wanted },
    },
  };
}

export const parseEv3 = (input) => parse(input, 'ev3');
export const parseHyv = (input) => parse(input, 'hyv');

/* ---------- validate ---------- */

function validate(parsed) {
  const { format, records, model, unended } = parsed;
  const out = [];
  const add = (level, rec, message) => out.push({ level, line: rec?.line ?? 0, code: rec?.code ?? '', message });
  const meet = records[0];
  if (!meet) {
    add('error', null, 'The file is empty.');
    return done(out);
  }

  const { found, wanted, ok } = parsed.events.check;
  if (ok) add('info', meet, 'The check code is right. It is a coarse check, so a small change to the meet line, such as one digit of a date, can still pass.');
  else {
    add('error', meet, `The check code is "${found}", but this line works out to "${wanted}". The line was changed after it was exported, or saved with different characters. Team Manager 8.0 Lite refuses a file like this.`);
  }
  add('info', null, 'The check code covers the meet line only, so no change to an event line can be detected.');
  if (unended.length) add('warning', records.find((r) => r.line === unended[0]), `${unended.length} line(s) do not end in *>, which closes every EV3 line.`);

  const letter = meet.values.layout?.letter;
  for (const rec of records) {
    const n = rec.fields.length;
    if (n !== rec.expected) add('error', rec, `This line has ${n} fields where ${rec.expected} are expected${rec === meet && format === 'ev3' ? ' (or 24, 32 or 33 in older versions)' : ''}.`);
    else if (format === 'hyv' && rec !== meet && 'ABC'.includes(letter ?? '-') && n !== (letter === 'C' ? 18 : HYV_SHORT)) {
      add('warning', rec, `Layout ${letter} has ${letter === 'C' ? 18 : HYV_SHORT} fields per event, but this line has ${n}.`);
    }
    for (const f of rec.fields) {
      const v = f.value;
      if (v == null) continue;
      if (v.invalid) add(f.kind === 'DATE' ? 'error' : 'warning', rec, `${f.label} (field ${f.index}) is "${f.raw.trim()}", which is not a valid ${f.type}.`);
      else if (v.unknown) add('warning', rec, `${f.label} (field ${f.index}) is "${f.raw.trim()}", a value not seen from Meet Manager's own settings.`);
      else if (f.kind === 'CODE' && f.meaning === undefined) add('warning', rec, `${f.label} (field ${f.index}) holds the unknown code "${f.raw.trim()}".`);
    }
  }

  const m = meet.values;
  if (!m.start) add('warning', meet, 'The meet has no start date.');
  if (m.start?.iso && m.end?.iso && m.end.iso < m.start.iso) add('warning', meet, 'The meet ends before it starts.');
  if (format === 'hyv' && !model.course) add('warning', meet, 'The meet course is missing, so the file does not say which course each qualifying time is for.');
  if (format === 'ev3' && m.course?.rule === 'all') add('info', meet, "Three course letters give an order chosen at export, so this file does not state the meet's own course. The HYV from the same export does.");
  if (!model.events.length) add('warning', null, 'The file lists no events.');

  const seen = new Map();
  model.events.forEach((ev, i) => {
    const rec = records[i + 1];
    if (!ev.number) add('warning', rec, 'The event has no number.');
    else if (seen.has(ev.number)) add('warning', rec, `Event number ${ev.number} was already used on line ${seen.get(ev.number)}.`);
    else seen.set(ev.number, rec.line);
    if (ev.ageLow != null && ev.ageHigh != null && ev.ageLow > ev.ageHigh) add('warning', rec, `The lowest age (${ev.ageLow}) is above the highest (${ev.ageHigh}).`);
    if (ev.diving) return;
    for (const p of ev.limits) {
      if (p.slower?.seconds != null && p.faster?.seconds != null && p.slower.seconds >= p.faster.seconds) {
        add('warning', rec, `No entry can meet these limits: it would have to be slower than ${p.slower.text} and also ${p.faster.text} or faster${p.course ? ` (${COURSE_NAME[p.course].toLowerCase()})` : ''}.`);
      }
    }
  });
  return done(out);
}

export const validateEv3 = validate;
export const validateHyv = validate;

/* ---------- CSV ---------- */

const LIMIT_COLUMNS = [['L', 'LCM'], ['S', 'SCM'], ['Y', 'Yards']];

/** One row per event line. */
export function eventsCsv(model) {
  // With no meet course the HYV pairs cannot be named, so they are numbered.
  const unnamed = model.events.some((e) => e.limits.some((p) => !p.course));
  const pairs = unnamed ? [1, 2, 3].map((n) => [n, `Course ${n} (not stated)`]) : LIMIT_COLUMNS;
  const sessionOf = new Map(model.sessions.flatMap((s) => s.events.map((e) => [e, s])));
  const rows = [[
    'Event', 'Event name', 'Sex', 'Lowest age', 'Highest age', 'Distance', 'Stroke', 'Relay', 'Format', 'Rounds', 'Type', 'Dives',
    'Fee', 'Division code', 'Division', ...pairs.flatMap(([, name]) => [`${name} slower than`, `${name} this or faster`]),
    'Comment', 'Session', 'Place in session', 'Day', 'Start time', 'Session course',
  ]];
  for (const e of model.events) {
    const s = sessionOf.get(e);
    rows.push([
      e.number, e.label, e.sex, e.ageLow, e.ageHigh, text(e.distance), e.stroke, e.relay ? 'Yes' : 'No', e.format, text(e.rounds), e.type, text(e.dives),
      text(e.fee), e.divisionCode, e.division,
      ...pairs.flatMap(([key]) => {
        const p = e.limits.find((x) => (unnamed ? x.slot : x.course) === key);
        return [text(p?.slower), text(p?.faster)];
      }),
      e.comment, s?.number, text(e.place), text(s?.day), s?.time, s?.course ? COURSE_NAME[s.course] ?? s.course : '',
    ]);
  }
  return rows.map((r) => r.map(csvCell).join(',') + '\r\n').join('');
}
