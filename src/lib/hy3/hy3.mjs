// Hy-Tek HY3 reader library: the per-line checksum, parsing with the HY3 layouts into
// the same meet model the SDIF reader builds (so its views and CSV exports work as they
// are), working out what kind of file it is and what wrote it, and the HY3 checks.
// Browser and Node both; no network.
import { decodeRecord, buildRounds } from '../sdif/parse.mjs';
import { decodeText, toLines, cp1252Byte } from '../sdif/input.mjs';
import { done } from '../sdif/validate.mjs';
import { lookup } from '../sdif/codes.mjs';
import { HY3_RECORDS, HY3_CONTENT_LENGTH, HY3_RECORD_LENGTH } from './records.mjs';

const finding = (level, line, code, message, field) => ({ level, line, code, field: field ?? null, message });
const text = (v) => (v == null ? '' : typeof v === 'object' ? v.text : String(v));

/**
 * Checksum digits of an HY3 record, per the algorithm published in 2010 and written up
 * on the wiki's HY3 page: over the first 128 columns, sum the Windows-1252 byte values,
 * counting the even columns (second, fourth, ...) twice; divide by 21 discarding the
 * remainder, add 205, and write the last two digits in reverse.
 */
export function hy3ChecksumDigits(raw) {
  const chars = [...raw.padEnd(HY3_CONTENT_LENGTH, ' ')].slice(0, HY3_CONTENT_LENGTH);
  let sum = 0;
  chars.forEach((ch, i) => (sum += cp1252Byte(ch) * (i % 2 ? 2 : 1)));
  const n = String(Math.floor(sum / 21) + 205).padStart(2, '0').slice(-2);
  return n[1] + n[0];
}

const SEX_LABEL = { W: 'Women', M: 'Men', G: 'Girls', B: 'Boys', X: 'Mixed', F: 'Women' };
const DIVING = new Set(['F', 'G', 'H']);
const POOL = { Y: 25, S: 25, L: 50 };

function ageLabel(min, max) {
  const lo = typeof min === 'number' ? min : 0;
  const hi = typeof max === 'number' ? max : 109;
  if (lo === 0 && hi >= 109) return 'Open';
  if (lo === 0) return `${hi} & under`;
  if (hi >= 109) return `${lo} & over`;
  return lo === hi ? `${lo}` : `${lo}-${hi}`;
}

/** Event key and label from an E1 or F1 record, in the shape the SDIF model uses. */
function eventOf(v, relay) {
  const stroke = lookup('HY3_STROKE', text(v.stroke)) ?? (v.stroke ? `stroke ${text(v.stroke)}` : '');
  const strokeLabel = relay ? (v.stroke === 'E' ? 'Medley relay' : v.stroke === 'A' ? 'Freestyle relay' : `${stroke} relay`) : stroke;
  const dives = DIVING.has(text(v.stroke));
  const label = [SEX_LABEL[text(v.eventSex)] ?? text(v.eventSex), ageLabel(v.ageMin, v.ageMax), dives ? `${v.distance ?? ''} dives,` : v.distance, strokeLabel]
    .filter((x) => x !== '' && x != null)
    .join(' ');
  const key = [text(v.eventNumber), text(v.eventSex), v.ageMin, v.ageMax, v.distance, text(v.stroke), relay ? 'R' : 'I'].join('|');
  return { key, number: text(v.eventNumber), label, relay };
}

/** A result time as the views expect: a time, a diving score, or a status code. */
function resultTime(v, diving, scratched) {
  const status = text(v.status);
  // The entry's scratch flag turns a no-show into a scratch, as the CL2 writes it; a DQ
  // or a time that was swum stands.
  if (scratched && (status === 'R' || status === 'F')) return { text: 'SCR', status: 'SCR' };
  if (status === 'R' || status === 'F') return { text: 'NS', status: 'NS' };
  if (status === 'D') return { text: 'DNF', status: 'DNF' };
  if (status === 'Q') return { text: 'DQ', status: 'DQ', swum: v.time ?? null };
  if (!v.time) return null;
  if (diving && v.time.seconds != null) return { text: v.time.seconds.toFixed(2), score: v.time.seconds };
  return v.time;
}

const ROUND_KEYS = {
  P: { time: 'prelim', place: 'prelimPlace', course: 'prelimCourse' },
  F: { time: 'finals', place: 'finalsPlace', course: 'finalsCourse' },
  // HY3's S round is a semifinal (swim-offs are events of their own); it uses the meet
  // model's middle-round slot, which SDIF fills with swim-offs.
  S: { time: 'swimOff', place: 'swimOffPlace', course: 'swimOffCourse' },
};

function resultOf(entry) {
  for (const [key, round] of [['finals', 'Finals'], ['swimOff', 'Semifinals'], ['prelim', 'Prelims']]) {
    if (entry[key]) return { time: entry[key], course: entry.record.values[`${key}Course`] ?? null, round };
  }
  return null;
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/**
 * Turn the G1 blocks gathered for one swim into the split records the SDIF views read.
 * HY3 stores a length counter, not a distance; the distance per counter is the pool
 * length, halved until the furthest counter fits within the event distance, as some
 * timing systems count half lengths.
 */
function finishSplits(entry, course) {
  const blocks = entry.hy3Splits;
  delete entry.hy3Splits;
  if (!blocks?.length) return;
  const distance = entry.record.values.distance ?? 0;
  const counters = blocks.map((b) => b.counter).filter((c) => c > 0);
  if (!counters.length || !distance) return;
  let unit = POOL[course] ?? 25;
  const maxCounter = Math.max(...counters);
  while (unit > 1 && maxCounter * unit > distance) unit /= 2;
  const step = counters.reduce((g, c) => gcd(g, c), 0) || 1;
  const total = Math.round(distance / (unit * step));
  entry.splitInfo = { total, distance: unit * step, type: 'C' };
  for (const round of [...new Set(blocks.map((b) => b.round))]) {
    const slots = Array(total).fill(null);
    for (const b of blocks.filter((x) => x.round === round)) {
      const i = Math.round(b.counter / step) - 1;
      if (i >= 0 && i < total) slots[i] = b.time;
    }
    for (let s = 0; s * 10 < total; s++) {
      entry.splits.push({ sequence: s + 1, round, times: slots.slice(s * 10, s * 10 + 10), line: blocks[0].line, leg: null });
    }
  }
}

/**
 * Parse a whole HY3 file into records and the SDIF reader's meet model.
 * @param {ArrayBuffer|Uint8Array|string} input
 * @param {{fileName?: string}} [opts]
 */
export function parseHy3(input, opts = {}) {
  const decoded = decodeText(input);
  const split = toLines(decoded.text);
  const records = split.lines
    .map((line, i) => ({ line: i + 1, raw: line, length: line.length, code: line.slice(0, 2) }))
    .map((rec) => decodeRecord(rec, HY3_RECORDS));
  const model = {
    fileName: opts.fileName ?? '',
    input: { encoding: decoded.encoding, bom: decoded.bom, unbroken: split.unbroken },
    file: null,
    meet: null,
    host: null,
    teams: [],
    events: new Map(),
    swimmers: new Map(),
    counts: {},
    terminator: null,
  };
  const swimmerById = new Map();
  const entryByKey = new Map();
  let team = null;
  let entry = null; // the E1 or F1 that results, splits and DQs belong to
  let relay = null;
  let lastResult = null;
  let resultCourse = null;
  let scratched = false; // the scratch flag of the entry record a result follows
  const all = [];

  for (const rec of records) {
    model.counts[rec.code] = (model.counts[rec.code] ?? 0) + 1;
    if (!rec.known) continue;
    const v = rec.values;
    switch (rec.code) {
      case 'A1':
        model.file = rec;
        break;
      case 'B1':
        model.meet = rec;
        break;
      case 'B2':
        model.host = rec;
        break;
      case 'C1':
        team = { code: text(v.teamCode), name: text(v.name), shortName: text(v.shortName), record: rec, entry: null, swims: [], relays: [] };
        model.teams.push(team);
        break;
      case 'C2':
      case 'C3':
        if (team) team[rec.code] = rec;
        break;
      case 'D1': {
        const name = [text(v.lastName), [text(v.firstName), text(v.middleInitial)].filter(Boolean).join(' ')].filter(Boolean).join(', ');
        const swimmer = { name, ussNumber: text(v.ussNumber), team: team?.code ?? '', swims: [], record: rec };
        swimmerById.set(v.id, swimmer);
        model.swimmers.set(`${name}|${swimmer.ussNumber}|${v.id}`, swimmer);
        break;
      }
      case 'E1':
      case 'F1': {
        const isRelay = rec.code === 'F1';
        scratched = text(v.scratch) === 'Y';
        const event = eventOf(v, isRelay);
        // A swimmer or relay in more than one round gets a further entry record for each
        // round (Meet Manager writes the finals first, then the prelims). They are one swim
        // entry in the meet, as in SDIF, so later rounds are added to the first.
        const entryKey = `${isRelay ? `${team?.code ?? text(v.teamCode)}|${text(v.relayLetter)}` : v.id}|${event.key}`;
        const earlier = entryByKey.get(entryKey);
        if (earlier) {
          entry = earlier;
          relay = isRelay ? earlier : null;
          lastResult = null;
          break;
        }
        const swimmer = isRelay ? null : swimmerById.get(v.id);
        const d1 = swimmer?.record?.values ?? {};
        entry = {
          kind: isRelay ? 'relay' : 'individual',
          line: rec.line,
          name: isRelay ? `${team?.shortName || team?.name || text(v.teamCode)} ${text(v.relayLetter)}`.trim() : swimmer?.name ?? `swimmer ${v.id}`,
          ussNumber: swimmer?.ussNumber ?? '',
          ageClass: text(d1.age),
          sex: text(d1.sex),
          team: team?.code ?? text(v.teamCode),
          teamName: team?.name ?? '',
          letter: text(v.relayLetter),
          event,
          seed: v.seedTime ?? (v.seedTime === null && v.distance ? { text: 'NT', status: 'NT' } : null),
          prelim: null,
          swimOff: null,
          finals: null,
          result: null,
          prelimPlace: null,
          finalsPlace: null,
          points: null,
          heat: null,
          lane: null,
          exhibition: text(v.exhibition) === 'X',
          legs: [],
          splits: [],
          splitInfo: null,
          extra: {},
          dq: [],
          // The views read course codes and the distance from the entry's record values.
          record: { ...rec, values: { ...v, prelimCourse: null, finalsCourse: null, swimOffCourse: null } },
        };
        entry.hy3Splits = [];
        if (isRelay) {
          relay = entry;
          team?.relays.push(entry);
        } else {
          relay = null;
          team?.swims.push(entry);
          swimmer?.swims.push(entry);
        }
        all.push(entry);
        entryByKey.set(entryKey, entry);
        if (!model.events.has(event.key)) model.events.set(event.key, { ...event, entries: [] });
        model.events.get(event.key).entries.push(entry);
        lastResult = null;
        break;
      }
      case 'E2':
      case 'F2': {
        if (!entry) break;
        const keys = ROUND_KEYS[text(v.round)];
        if (!keys) break;
        const diving = DIVING.has(text(entry.record.values.stroke));
        if (diving && v.time?.seconds != null) {
          // Diving carries the score in the time field; show it as a score.
          const f = rec.fields.find((x) => x.key === 'time');
          f.value = { text: v.time.seconds.toFixed(2), score: v.time.seconds };
          v.time = f.value;
        }
        entry[keys.time] = resultTime(v, diving, scratched);
        // A judge's decision place replaces the place the times gave, as the CL2 applies it.
        const place = v.tieBreakPlace > 0 ? v.tieBreakPlace : v.place;
        if (keys.place) entry[keys.place] = typeof place === 'number' && place > 0 ? place : null;
        if (keys.time === 'finals') entry.record.heatPlaceFinals = typeof v.heatPlace === 'number' ? v.heatPlace : null;
        // Points sit on the entry record in results files (E1/F1 columns 61-68). Points set by a
        // judge's decision (69-76) override them, -1 standing for zero, as the CL2 applies them.
        const { points, jdPoints } = entry.record.values;
        if (typeof jdPoints === 'number' && jdPoints !== 0) entry.points = jdPoints > 0 ? jdPoints : null;
        else if (typeof points === 'number' && points > 0) entry.points = points;
        entry.record.values[keys.course] = text(v.course) || null;
        if (keys.time === 'finals' || entry.heat == null) {
          entry.heat = v.heat || entry.heat;
          entry.lane = v.lane || entry.lane;
        }
        resultCourse = text(v.course) || resultCourse;
        lastResult = { entry, round: text(v.round), rec };
        break;
      }
      case 'F3':
        if (relay) {
          for (let n = 1; n <= 8; n++) {
            const id = v[`id${n}`];
            if (id == null) continue;
            const round = text(v[`round${n}`]) || 'F';
            const key = ROUND_KEYS[round]?.time ?? 'finals';
            const swimmer = swimmerById.get(id);
            let leg = relay.legs.find((l) => l.id === id);
            if (!leg) {
              leg = { id, name: swimmer?.name ?? `swimmer ${id}`, ussNumber: swimmer?.ussNumber ?? '', prelimLeg: '', swimOffLeg: '', finalsLeg: '', legTime: null, takeOff: null, record: rec };
              relay.legs.push(leg);
            }
            leg[`${key}Leg`] = text(v[`leg${n}`]);
            swimmer?.swims.includes(relay) || swimmer?.swims.push(relay);
          }
        }
        break;
      case 'G1':
        if (entry) {
          for (let n = 1; n <= 11; n++) {
            const counter = v[`counter${n}`];
            if (counter == null) continue;
            entry.hy3Splits.push({ round: text(v[`round${n}`]), counter, time: v[`time${n}`] ?? null, line: rec.line });
          }
        }
        break;
      case 'H1':
      case 'H2':
        if (lastResult) lastResult.entry.dq.push({ round: lastResult.round, code: text(v.dqCode), text: text(v.text), detail: rec.code === 'H2', line: rec.line });
        break;
    }
  }

  // HY3 split counters wrap at 100 on very long swims; undo the wrap before building.
  for (const e of all) {
    let highest = -1;
    let lastRound = null;
    for (const b of e.hy3Splits ?? []) {
      if (b.round !== lastRound) {
        highest = -1;
        lastRound = b.round;
      }
      while (b.counter <= highest) b.counter += 100;
      highest = b.counter;
    }
    finishSplits(e, e.record.values.finalsCourse ?? e.record.values.prelimCourse ?? resultCourse);
    e.result = resultOf(e);
  }

  const rank = (e) => {
    const p = e.finalsPlace ?? e.prelimPlace;
    return typeof p === 'number' && p > 0 ? p : 9999;
  };
  const secs = (e) => e.result?.time?.seconds ?? e.result?.time?.score ?? Infinity;
  for (const ev of model.events.values()) {
    ev.entries.sort((a, b) => rank(a) - rank(b) || secs(a) - secs(b));
    ev.rounds = buildRounds(ev.entries, 'Semifinals');
  }
  model.exportCounts = { individual: model.counts.E1 ?? 0, relay: model.counts.F1 ?? 0, splits: model.counts.G1 ?? 0 };

  const parsed = { records, model };
  parsed.hy3 = identifyHy3(records);
  const sums = checkHy3Checksums(records);
  parsed.hy3.checksums = { lines: sums.lines, passed: sums.lines - sums.failed.length };
  parsed.hy3Detail = sums;
  return parsed;
}

/** What an HY3 file is and what wrote it, from its A1 record. */
export function identifyHy3(records) {
  const a1 = records.find((r) => r.code === 'A1');
  const v = a1?.values ?? {};
  const fileCode = text(v.fileCode);
  const description = text(v.description);
  const software = text(v.software);
  let kind = 'other';
  if (fileCode === '07' || fileCode === '04') kind = 'results';
  else if (fileCode === '02' || fileCode === '01' || fileCode === '08') kind = 'entries';
  else if (fileCode === '03') kind = 'roster';
  else if (fileCode === '17') kind = 'times';
  let program = software ? software : 'Unknown program';
  let version = '';
  const mm = /^MM\d?\s+(\S+)/.exec(software);
  const tm = /^Win-TM\s+(\S+)/i.exec(software);
  if (mm) {
    program = 'Hy-Tek Meet Manager';
    version = mm[1];
  } else if (tm) {
    program = 'Hy-Tek Team Manager';
    version = tm[1];
  } else if (text(v.vendor) && !/hy-?tek/i.test(text(v.vendor))) {
    program = text(v.vendor);
    version = software;
  }
  const kindLabel = { results: 'Meet results', entries: 'Meet entries', roster: 'Roster', times: 'Club times', other: 'Other' }[kind];
  return { kind, kindLabel, fileCode, description, program, programVersion: version, vendor: text(v.vendor), licensee: text(v.licensee) };
}

/** Check every line's length and checksum. */
export function checkHy3Checksums(records) {
  const failed = [];
  let lines = 0;
  for (const rec of records) {
    lines++;
    if (rec.raw.length < HY3_RECORD_LENGTH || rec.raw.slice(128, 130) !== hy3ChecksumDigits(rec.raw)) failed.push(rec);
  }
  return { lines, failed };
}

/**
 * Validate a parsed HY3 file.
 * @param {ReturnType<typeof parseHy3>} parsed
 */
export function validateHy3(parsed) {
  const out = [];
  const { records, model } = parsed;
  if (!records.length) {
    out.push(finding('error', 0, '', 'The file is empty.'));
    return done(out);
  }
  if (records[0].code !== 'A1') out.push(finding('error', records[0].line, records[0].code, 'The first record of an HY3 file is the A1 file description.'));
  const id = parsed.hy3 ?? identifyHy3(records);

  // Line width. An HY3 line is 128 characters and a two-digit checksum.
  const short = records.filter((r) => r.length < HY3_RECORD_LENGTH);
  const long = records.filter((r) => r.length > HY3_RECORD_LENGTH);
  if (short.length) out.push(finding('error', short[0].line, short[0].code, `${short.length} line(s) are shorter than ${HY3_RECORD_LENGTH} characters; the first is on line ${short[0].line}. An HY3 line is 128 characters followed by a two-digit checksum.`));
  if (long.length) out.push(finding('warning', long[0].line, long[0].code, `${long.length} line(s) are longer than ${HY3_RECORD_LENGTH} characters; the first is on line ${long[0].line}.`));
  if (long.length && long.every((r) => r.length === 160)) {
    out.push(finding('error', 1, '', 'Lines are 160 characters long, which is the width of SDIF and CL2. Open the file in the SDIF or CL2 file reader instead.'));
  }

  // Checksums.
  const sums = parsed.hy3Detail ?? checkHy3Checksums(records);
  const failed = sums.failed.filter((r) => r.length >= HY3_RECORD_LENGTH);
  if (failed.length) {
    out.push(
      finding(
        'error',
        failed[0].line,
        failed[0].code,
        `${failed.length} of ${records.length} lines fail the HY3 checksum (columns 129-130)${failed.length > 1 ? `; the first is on line ${failed[0].line}` : ''}. A line changed after it was exported, or saved again with different characters, fails this way.`,
        'checksum',
      ),
    );
  } else if (!short.length) {
    out.push(finding('info', 0, '', 'Every line passes the HY3 checksum (columns 129-130).'));
  }

  // Record types, fields and codes.
  const unknown = new Map();
  const badCodes = new Map();
  const badValues = new Map();
  const blankM1 = new Map();
  const group = (map, key, rec, f) => {
    const g = map.get(key) ?? { rec, f, n: 0 };
    g.n++;
    map.set(key, g);
  };
  for (const rec of records) {
    if (!rec.known) {
      group(unknown, rec.code, rec, null);
      continue;
    }
    for (const f of rec.fields) {
      if (f.key === 'checksum') continue;
      const blank = f.raw.trim() === '';
      if (blank) {
        if (f.mand === 'M1') group(blankM1, `${rec.code}|${f.key}`, rec, f);
        continue;
      }
      if (f.value && typeof f.value === 'object' && f.value.invalid) group(badValues, `${rec.code}|${f.key}`, rec, f);
      else if (f.type === 'CODE' && f.table && f.meaning === undefined) group(badCodes, `${rec.code}|${f.key}|${f.raw.trim()}`, rec, f);
    }
  }
  const where = (g) => (g.n > 1 ? ` in ${g.n} ${g.rec.code} records; the first is on line ${g.rec.line}` : '');
  for (const [code, g] of unknown) {
    out.push(finding('info', g.rec.line, code, `Record type "${code}" is not decoded by this reader${where(g)}. Hy-Tek writes several rarer record types whose layout no source documents.`));
  }
  for (const g of blankM1.values()) out.push(finding('error', g.rec.line, g.rec.code, `"${g.f.label}" (${g.f.start}/${g.f.len}) is blank${where(g)}.`, g.f.key));
  for (const g of badValues.values()) out.push(finding('warning', g.rec.line, g.rec.code, `"${g.f.label}" holds "${g.f.raw.trim()}", which is not a valid ${g.f.type.toLowerCase()}${where(g)}.`, g.f.key));
  for (const g of badCodes.values()) {
    // LSC codes are checked against SDIF's 1998 table, which lacks later codes.
    const level = g.f.table === 'LSC' ? 'info' : 'warning';
    out.push(finding(level, g.rec.line, g.rec.code, `"${g.f.label}" code "${g.f.raw.trim()}" is not one this reader knows${where(g)}.`, g.f.key));
  }

  // Order and pairing: results follow an entry, splits and DQ text follow a result, and
  // entries and relay swimmers refer to swimmers listed in the file.
  const ids = new Set(records.filter((r) => r.code === 'D1').map((r) => r.values.id));
  let prev = null;
  let orphanResults = 0;
  let orphanSplits = 0;
  let missingSwimmer = 0;
  let firstOrphan = null;
  for (const rec of records) {
    if ((rec.code === 'E2' && !['E1', 'E2', 'G1', 'H1', 'H2'].includes(prev)) || (rec.code === 'F2' && !['F1', 'F2', 'G1', 'F3', 'H1', 'H2'].includes(prev))) {
      orphanResults++;
      firstOrphan ??= rec;
    }
    if (rec.code === 'G1' && !['E2', 'F2', 'G1', 'F3', 'H1', 'H2'].includes(prev)) {
      orphanSplits++;
      firstOrphan ??= rec;
    }
    if (rec.code === 'E1' && !ids.has(rec.values.id)) missingSwimmer++;
    if (rec.code === 'F3') for (let n = 1; n <= 8; n++) if (rec.values[`id${n}`] != null && !ids.has(rec.values[`id${n}`])) missingSwimmer++;
    prev = rec.code;
  }
  if (orphanResults) out.push(finding('warning', firstOrphan.line, firstOrphan.code, `${orphanResults} result record(s) do not follow an entry record.`));
  if (orphanSplits) out.push(finding('warning', firstOrphan.line, 'G1', `${orphanSplits} split record(s) do not follow a result.`));
  if (missingSwimmer) out.push(finding('warning', 0, '', `${missingSwimmer} entries or relay legs refer to a swimmer number with no D1 swimmer record in the file.`));
  if (id.kind === 'results' && !model.counts.E2 && !model.counts.F2 && (model.counts.E1 || model.counts.F1)) {
    out.push(finding('warning', 0, '', 'The file says it holds results but has no result records (E2 or F2).'));
  }
  if (model.meet == null && id.kind !== 'roster') out.push(finding('warning', 0, 'B1', 'The file has no B1 meet record.'));

  out.push(
    finding(
      'info',
      model.file?.line ?? 1,
      'A1',
      `Identified as ${id.kindLabel.toLowerCase()} written by ${id.program}${id.programVersion ? ` ${id.programVersion}` : ''}${id.description ? ` ("${id.description}")` : ''}.`,
    ),
  );
  const dqs = [...model.events.values()].flatMap((e) => e.entries).filter((e) => e.dq.length).length;
  if (dqs) out.push(finding('info', 0, 'H1', `${dqs} swim(s) carry a written disqualification reason (H1/H2).`));
  return done(out);
}
