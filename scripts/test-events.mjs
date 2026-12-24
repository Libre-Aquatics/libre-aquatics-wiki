// Tests for the EV3 and HYV reader library. Run: node --test scripts/test-events.mjs
// The corpus tests read the real files under sources/samples/ (gitignored) and skip when it
// is absent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseEv3, parseHyv, validateEv3, validateHyv, eventCheckCode, eventsCsv, limitText, ageText, parseLimit } from '../src/lib/events/events.mjs';
import { EVENT_CODES, EV3_EVENT, EV3_MEET, HYV_EVENT, HYV_MEET } from '../src/lib/events/fields.mjs';
import { findClues, clueEmail } from '../src/lib/sdif/clues.mjs';
import { sniff, sdifFilesInZip, readZipFile } from '../src/lib/sdif/input.mjs';
import { SAMPLES, listCorpus, looksRight, readGroup } from './corpus-files.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url));
const bytes = (s) => new Uint8Array(Buffer.from(s, 'latin1'));
const samples = { ev3: read('public/assets/ev3-sample.ev3'), hyv: read('public/assets/hyv-sample.hyv') };

// The worked examples published in docs/software/file-formats/.
const example = (page) => /```text\r?\n([\s\S]*?)```/.exec(read(`docs/software/file-formats/${page}.md`).toString('utf8'))[1].replace(/\r?\n/g, '\r\n');
const EV3 = example('ev3');
const HYV = example('hyv');

/** Change the meet line's fields (by number) and give it a right check code again. */
function withMeet(body, format, changes) {
  const [first, ...rest] = body.split('\r\n');
  const cells = first.replace(/\*>$/, '').split(';');
  for (const [n, v] of Object.entries(changes)) cells[n - 1] = v;
  const line = [...cells.slice(0, -1), ''].join(';');
  return [line + eventCheckCode(line, format) + (format === 'ev3' ? '*>' : ''), ...rest].join('\r\n');
}
const levels = (report, level) => report.findings.filter((f) => f.level === level).map((f) => f.message);
const cell = (parsed, line, n) => parsed.records[line - 1].fields[n - 1];

test('field tables: sizes, unique keys and known code tables', () => {
  assert.equal(HYV_MEET.length, 11);
  assert.equal(HYV_EVENT.length, 18);
  assert.equal(EV3_EVENT.length, 30);
  for (const [n, layout] of Object.entries(EV3_MEET)) assert.equal(layout.length, Number(n));
  for (const layout of [HYV_MEET, HYV_EVENT, EV3_EVENT, ...Object.values(EV3_MEET)]) {
    assert.equal(new Set(layout.map(([key]) => key)).size, layout.length);
    for (const [key, , type, table] of layout) if (type === 'CODE') assert.ok(EVENT_CODES[table], `${key} has a table`);
  }
});

test('check code: the published examples', () => {
  assert.equal(parseEv3(EV3).events.check.wanted, '9211v');
  assert.equal(parseEv3(EV3).events.check.ok, true);
  assert.equal(parseHyv(HYV).events.check.wanted, '0142v');
  assert.equal(parseHyv(HYV).events.check.ok, true);
});

test('check code: a one-digit change to a date can pass, as the validator says', () => {
  const p = parseHyv(HYV.replace(';01/16/2027;Y;', ';01/15/2027;Y;'));
  assert.equal(p.events.check.ok, true);
  assert.ok(levels(validateHyv(p), 'info').some((m) => /can still pass/.test(m)));
});

test('check code: a three-digit result keeps its space, and bytes are Windows-1252', () => {
  const line = 'Ab c;1;';
  const sum = Buffer.from(line, 'latin1').reduce((a, b) => a + b, 0);
  const digits = String(Math.floor(sum / 7) + 121);
  assert.equal(digits.length, 3);
  assert.equal(eventCheckCode(line, 'hyv'), `${digits[2]} ${digits.slice(0, 2)} `);
  const short = withMeet('X y;;;;Y;;;;;C;\r\n1;F;F;I;0;0;50;1;;;;;;;;;;', 'hyv', {});
  const parsed = parseHyv(bytes(short));
  assert.match(cell(parsed, 1, 11).raw, /^\d \d\dy$/);
  assert.equal(parsed.events.check.ok, true);
  const accented = withMeet(HYV, 'hyv', { 1: 'Trophée d’Hiver' });
  const encoded = new Uint8Array([...accented].map((c) => (c === '’' ? 0x92 : c.charCodeAt(0))));
  const p = parseHyv(encoded);
  assert.equal(p.events.check.ok, true);
});

test('examples: both formats describe the same events', () => {
  const [a, b] = [parseEv3(EV3), parseHyv(HYV)];
  assert.equal(validateEv3(a).summary.error + validateEv3(a).summary.warning, 0);
  assert.equal(validateHyv(b).summary.error + validateHyv(b).summary.warning, 0);
  assert.deepEqual(a.model.events.map(shared), b.model.events.map(shared));
  assert.equal(a.model.sessions.length, 2);
  assert.equal(a.model.sessions[0].time, '9:00 AM');
  assert.equal(a.model.sessions[0].events.length, 2);
});

/** What an EV3 and an HYV of one meet should agree on. */
function shared(e) {
  const limits = Object.fromEntries(e.limits.map((p) => [p.course, [p.slower?.text ?? '', p.faster?.text ?? '']]));
  const sex = { Boys: 'Male', Men: 'Male', Girls: 'Female', Women: 'Female' }[e.sex] ?? e.sex;
  return {
    number: e.number, sex, ages: e.ages, distance: e.distance, stroke: e.stroke, relay: e.relay, format: e.format, fee: e.fee || 0,
    L: limits.L ?? null, S: limits.S ?? null, Y: limits.Y ?? null,
  };
}

test('limits: the first time is slower-than, the second is this-or-faster', () => {
  for (const e of [parseEv3(EV3).model.events[1], parseHyv(HYV).model.events[1]]) {
    const y = e.limits.find((p) => p.course === 'Y');
    assert.equal(y.slower.text, '2:05.00');
    assert.equal(y.faster.text, '2:30.00');
    assert.equal(limitText(y), '2:30.00 or faster, slower than 2:05.00');
  }
  assert.equal(parseLimit('1:02:03.45').seconds, 3723.45);
  assert.equal(parseLimit('59.99').seconds, 59.99);
  assert.equal(parseLimit('1:2').invalid, true);
  assert.equal(parseLimit('  '), null);
});

test('limits: an HYV starts at the meet course and follows yards, long, short', () => {
  const order = (course) => parseHyv(withMeet(HYV, 'hyv', { 5: course })).model.events[1].limits.map((p) => p.course).join('');
  assert.equal(order('Y'), 'YLS');
  assert.equal(order('L'), 'LSY');
  assert.equal(order('S'), 'SYL');
  assert.equal(cell(parseHyv(withMeet(HYV, 'hyv', { 5: 'L' })), 3, 13).note, 'short course metres');
});

test('a blank HYV course is reported and the pairs are not guessed', () => {
  const p = parseHyv(withMeet(HYV, 'hyv', { 5: '' }));
  assert.deepEqual(p.model.events[1].limits.map((x) => x.course), [null, null, null]);
  assert.ok(levels(validateHyv(p), 'warning').some((m) => /course is missing/.test(m)));
  assert.match(p.model.courseRule, /^Course not stated/);
  assert.match(eventsCsv(p.model).split('\r\n')[0], /Course 1 \(not stated\) slower than/);
});

test('EV3 course rule', () => {
  const rule = (v) => parseEv3(withMeet(EV3, 'ev3', { 6: v })).model;
  assert.match(rule('Y').courseRule, /^Yards; converted times accepted/);
  assert.match(rule('LO').courseRule, /^Long course metres only/);
  assert.equal(rule('LO').course, 'L');
  assert.equal(rule('SLY').course, null);
  assert.match(rule('SLY').courseRule, /short course metres, long course metres, yards/);
  assert.ok(levels(validateEv3(parseEv3(EV3)), 'info').some((m) => /does not state the meet's own course/.test(m)));
  assert.ok(levels(validateEv3(parseEv3(withMeet(EV3, 'ev3', { 6: 'O' }))), 'warning').some((m) => /Course \(field 6\) is "O"/.test(m)));
});

test('EV3 meet lines of 24, 32, 33 and 35 fields', () => {
  const cells = EV3.split('\r\n')[0].replace(/\*>$/, '').split(';');
  const events = EV3.split('\r\n').slice(1).join('\r\n');
  for (const n of [24, 32, 33, 35]) {
    const body = withMeet([[...cells.slice(0, n - 1), 'x'].join(';') + '*>', events].join('\r\n'), 'ev3', {});
    const p = parseEv3(body);
    assert.equal(p.records[0].fields.length, n);
    assert.equal(p.records[0].fields.at(-1).key, 'check');
    assert.equal(p.events.check.ok, true, `${n} fields`);
    assert.equal(validateEv3(p).summary.error, 0);
    assert.equal('deadline' in p.records[0].values, n > 24);
    assert.equal('opens' in p.records[0].values, n === 35);
    assert.equal(sniff(bytes(body)).kind, 'ev3');
  }
  const odd = parseEv3(withMeet([[...cells.slice(0, 29), 'x'].join(';') + '*>', events].join('\r\n'), 'ev3', {}));
  assert.equal(odd.records[0].fields.at(-1).key, 'check');
  assert.ok(levels(validateEv3(odd), 'error').some((m) => /30 fields where 35/.test(m)));
  const long = parseEv3(withMeet([[...cells.slice(0, 34), 'new', 'more', 'x'].join(';') + '*>', events].join('\r\n'), 'ev3', {}));
  assert.equal(long.events.check.ok, true);
  assert.equal(long.records[0].fields[34].key, 'extra35');
});

test('HYV layouts of 12 and 18 fields', () => {
  const old = withMeet(HYV, 'hyv', { 10: 'BY' }).split('\r\n').map((l, i) => (i && l ? l.split(';').slice(0, 12).join(';') : l)).join('\r\n');
  const p = parseHyv(old);
  assert.equal(validateHyv(p).summary.error + validateHyv(p).summary.warning, 0);
  assert.equal(p.model.events[1].limits.length, 1);
  assert.match(p.model.courseRule, /converted times accepted/);
  const mixed = parseHyv(old.replace(/^.*\r\n/, (l) => withMeet(l, 'hyv', { 10: 'CN' })));
  assert.ok(levels(validateHyv(mixed), 'warning').some((m) => /Layout C has 18/.test(m)));
});

test('ages, unset dates and diving', () => {
  assert.equal(ageText(0, 0), 'Open');
  assert.equal(ageText(0, 109), 'Open');
  assert.equal(ageText(13, 109), '13 and over');
  assert.equal(ageText(0, 8), '8 and under');
  assert.equal(ageText(11, 12), '11–12');
  assert.equal(ageText(10, 10), '10');
  for (const d of ['01/01/1970', '12/30/1899']) {
    const p = parseEv3(withMeet(EV3, 'ev3', { 17: d }));
    assert.equal(p.records[0].values.since.unset, true);
    assert.equal(validateEv3(p).summary.warning, 0);
  }
  const hyv = parseHyv(samples.hyv).model.events.find((e) => e.diving);
  const ev3 = parseEv3(samples.ev3).model.events.find((e) => e.diving);
  assert.equal(hyv.stroke, 'One-metre diving');
  assert.equal(ev3.stroke, 'One-metre diving');
  assert.equal(hyv.distance, null);
  assert.equal(ev3.dives, 6);
});

test('validation: each kind of problem is found', () => {
  const change = (line, n, v) => HYV.split('\r\n').map((l, i) => (i === line - 1 ? l.split(';').with(n - 1, v).join(';') : l)).join('\r\n');
  const warns = (body) => levels(validateHyv(parseHyv(body)), 'warning').join('\n');
  assert.match(levels(validateHyv(parseHyv(change(1, 1, 'Riverside Winter Classic'))), 'error').join(), /check code is/);
  assert.match(levels(validateHyv(parseHyv(withMeet(HYV, 'hyv', { 2: '02/31/2027' }))), 'error').join(), /not a valid date/);
  assert.match(warns(withMeet(HYV, 'hyv', { 3: '01/10/2027' })), /ends before it starts/);
  assert.match(warns(withMeet(HYV, 'hyv', { 10: 'DN' })), /field 10/);
  assert.match(warns(change(2, 8, '9')), /unknown code "9"/);
  assert.match(warns(change(2, 10, '1:15')), /not a valid time/);
  assert.match(warns(change(3, 9, '2:40.00')), /No entry can meet these limits/);
  assert.match(warns(change(2, 5, '14')), /lowest age \(14\) is above/);
  assert.match(warns(change(3, 1, '1A')), /already used on line 2/);
  assert.match(levels(validateHyv(parseHyv(HYV.replace(';6.5;;1:24.50;', ';6.5;1:24.50;'))), 'error').join(), /17 fields where 18/);
  assert.match(levels(validateEv3(parseEv3(EV3.replace(/0\*>/, '0'))), 'warning').join(), /do not end in \*>/);
  assert.match(levels(validateHyv(parseHyv('')), 'error').join(), /empty/);
  assert.match(levels(validateEv3(parseEv3(EV3)), 'info').join(), /covers the meet line only/);
});

test('samples: the same meet in both, with exactly one planted fault', () => {
  const [a, b] = [parseEv3(samples.ev3), parseHyv(samples.hyv)];
  for (const report of [validateEv3(a), validateHyv(b)]) {
    assert.deepEqual([report.summary.error, report.summary.warning], [1, 0]);
    assert.match(levels(report, 'error')[0], /check code/);
  }
  assert.deepEqual(a.model.events.map(shared), b.model.events.map(shared));
  assert.deepEqual(findClues(a.records, 'ev3'), []);
  assert.deepEqual(findClues(b.records, 'hyv'), []);
  // Putting the altered name back makes the code right.
  assert.equal(parseEv3(samples.ev3.toString('latin1').replace('Classic', 'Invitational')).events.check.ok, true);
  assert.equal(parseHyv(samples.hyv.toString('latin1').replace('Classic', 'Invitational')).events.check.ok, true);
});

test('CSV: one row per event, every row as wide as the heading', () => {
  for (const p of [parseEv3(samples.ev3), parseHyv(samples.hyv)]) {
    const rows = eventsCsv(p.model).trimEnd().split('\r\n');
    assert.equal(rows.length, p.model.events.length + 1);
    assert.equal(new Set(rows.map((r) => r.split(',').length)).size, 1);
  }
  const [head, , , two] = eventsCsv(parseEv3(samples.ev3).model).split('\r\n').map((r) => r.split(','));
  const row = Object.fromEntries(head.map((h, i) => [h, two[i]]));
  assert.equal(row['Yards slower than'], '2:05.00');
  assert.equal(row['LCM this or faster'], '2:48.00');
  assert.equal(row.Session, '1');
  assert.equal(row['Start time'], '9:00 AM');
});

test('file recognition', () => {
  assert.equal(sniff(samples.ev3).kind, 'ev3');
  assert.equal(sniff(samples.hyv).kind, 'hyv');
  assert.match(sniff(samples.ev3).message, /EV3 file reader/);
  // A meet name that looks like a record code must not send the file to the SDIF reader.
  assert.equal(sniff(bytes(HYV.replace('Riverside', 'A1verside'))).kind, 'hyv');
  assert.equal(sniff(bytes('"Demo Meet";"*";"";11/07/2026;11/07/2026;11/07/2026;0.00;0.00;O;N;I;"DEMO";6.0Fb;12/24/2026;A;0;0;0;2 97o;*>\r\n')).kind, 'track');
  for (const [name, kind] of [['sdif-sample.sd3', 'sdif'], ['cl2-sample.cl2', 'sdif'], ['hy3-sample.hy3', 'hy3']]) assert.equal(sniff(read(`public/assets/${name}`)).kind, kind);
});

/** A zip with stored (uncompressed) members, enough for the reader's own zip code. */
function zipOf(files) {
  const parts = [];
  const central = [];
  let at = 0;
  for (const [name, data] of files) {
    const n = Buffer.from(name);
    const sizes = (h, o) => (h.writeUInt32LE(data.length, o), h.writeUInt32LE(data.length, o + 4), h.writeUInt16LE(n.length, o + 8));
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    sizes(local, 18);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    sizes(entry, 20);
    entry.writeUInt32LE(at, 42);
    parts.push(local, n, data);
    central.push(entry, n);
    at += 30 + n.length + data.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(at, 16);
  return new Uint8Array(Buffer.concat([...parts, dir, end]));
}

test('zip: each reader finds its own file in a Meet Events export', async () => {
  const zip = zipOf([['Meet Events-001.ev3', samples.ev3], ['Meet Events-001.hyv', samples.hyv]]);
  for (const [ext, kind] of [[/\.ev3$/i, 'ev3'], [/\.hyv$/i, 'hyv']]) {
    const found = await sdifFilesInZip(zip, 0, ext);
    assert.equal(found.files.length, 1);
    assert.equal(found.skipped.length, 1);
    assert.equal(sniff(await readZipFile(found.files[0])).kind, kind);
  }
});

test('clues: open questions are noticed, and only while the check code is right', () => {
  const ev3 = (changes) => findClues(parseEv3(withMeet(EV3, 'ev3', changes)).records, 'ev3').map((c) => c.text).join('\n');
  const hyv = (changes) => findClues(parseHyv(withMeet(HYV, 'hyv', changes)).records, 'hyv').map((c) => c.text).join('\n');
  assert.equal(ev3({}), '');
  assert.equal(hyv({}), '');
  assert.equal(ev3({ 14: 'A' }), '');
  assert.match(ev3({ 14: '4' }), /field 14 .*"4"/);
  assert.match(ev3({ 6: 'O' }), /field 6 .*"O"/);
  assert.match(ev3({ 22: '9' }), /field 22/);
  assert.match(hyv({ 10: 'DN' }), /field 10/);
  assert.equal(hyv({ 7: 'Pat Smith' }), 'Meet line field 7 is filled in, and its purpose is unknown');
  const edited = withMeet(HYV, 'hyv', { 7: 'x' }).replace('Riverside W', 'Riverside w');
  assert.deepEqual(findClues(parseHyv(edited).records, 'hyv'), []);
  assert.match(findClues(parseHyv(HYV.replace(';100;1;', ';100;7;')).records, 'hyv')[0].text, /Event line field 8 \(Stroke\) holds the code "7"/);
});

test('clues: the email names fields and nothing about the meet', () => {
  const p = parseHyv(withMeet(HYV, 'hyv', { 7: 'Pat Smith', 10: 'DN' }));
  const mail = clueEmail(findClues(p.records, 'hyv'), 'hyv', p.events);
  assert.equal(mail.subject, 'Unusual HYV file');
  assert.match(mail.text, /Hy-Tek Meet Manager 8\.0Gh/);
  assert.doesNotMatch(mail.text, /Riverside|Pat|Smith|2027/);
});

const have = existsSync(path.join(SAMPLES, 'ev3'));
test('corpus: an EV3 and the HYV exported with it agree on every event', { skip: !have && 'no corpus' }, async () => {
  const { groups } = listCorpus(['ev3', 'hyv']);
  let pairs = 0;
  let events = 0;
  for (const g of groups.filter((x) => x.members.length > 1)) {
    const files = (await readGroup(g)).filter((f) => looksRight(f.ext, f.bytes));
    for (const e of files.filter((f) => f.ext === 'ev3')) {
      const h = files.find((f) => f.ext === 'hyv' && f.name.replace(/\.hyv$/i, '') === e.name.replace(/\.ev3$/i, ''));
      if (!h) continue;
      const [a, b] = [parseEv3(e.bytes), parseHyv(h.bytes)];
      // The older HYV layouts carry the meet course's limits only.
      const strip = b.records[0].values.layout?.letter === 'C' ? (x) => x : ({ L, S, Y, ...x }) => x;
      assert.deepEqual(a.model.events.map((x) => strip(shared(x))), b.model.events.map((x) => strip(shared(x))), path.basename(g.file));
      pairs++;
      events += a.model.events.length;
    }
  }
  assert.ok(pairs > 0 && events > 0, 'found pairs to compare');
});
