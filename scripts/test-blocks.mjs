// Tests for the REC and STD reader library. Run: node --test scripts/test-blocks.mjs
// Test files are built here from invented values. The last test reads the real files under
// sources/samples/ (gitignored) and skips when they are absent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import zlib from 'node:zlib';
import { decodeTime, encodeTime, parseRec, parseStd, recordsCsv, standardsCsv, stdKind, validateRec, validateStd } from '../src/lib/blocks/blocks.mjs';
import { clueEmail, findClues } from '../src/lib/sdif/clues.mjs';
import { readZipFile, sdifFilesInZip, sniff } from '../src/lib/sdif/input.mjs';
import { recFile, samples, stdFile } from './blocks-make-sample.mjs';
import { SAMPLES, listCorpus, looksRight, readGroup } from './corpus-files.mjs';

const read = (p) => new Uint8Array(readFileSync(new URL(`../${p}`, import.meta.url)));
const messages = (report, level) => report.findings.filter((f) => f.level === level).map((f) => f.message);
const rec = (records, head = {}) => parseRec(recFile({ set: 'Test', ...head }, records));
const swim = { sex: 2, stroke: 1, distance: 100, ages: [11, 12], holder: 'Doe, Ann', date: '010224', time: 61.11 };
const TAGS = (n) => Array.from({ length: n }, (_, i) => [`T${i + 1}`, `Tag number ${i + 1}`]);
const texts = (list) => list.map((x) => x?.text ?? null);
const TAIL = [0x08, 0x00, 0x01, 0x00, 0x1a];

test('stored times: the bytes published in the format articles', () => {
  const at = (hex) => decodeTime(Uint8Array.from(hex.split(' '), (x) => parseInt(x, 16)));
  assert.equal(at('66 66 3C 85'), 23.55);
  assert.equal(at('E1 BA 05 88'), 133.73);
  assert.equal(at('71 0D 6F 8A'), 956.21);
});

test('stored times: every hundredth to two minutes, and longer ones, survive both ways', () => {
  for (let h = 1; h <= 12000; h++) assert.equal(decodeTime(encodeTime(h / 100)), h / 100);
  for (let h = 12001; h < 1000000; h += 997) assert.equal(decodeTime(encodeTime(h / 100)), h / 100);
});

test('stored times: spaces and a zero exponent are no time, nonsense is not a number', () => {
  assert.equal(decodeTime([0, 0, 0, 0]), null);
  assert.equal(decodeTime([0x20, 0x20, 0x20, 0x20]), null);
  assert.equal(decodeTime([0x03, 0x00, 0x1d, 0x00]), null);
  assert.ok(Number.isNaN(decodeTime([0x20, 0x20, 0x20, 0x41])));
  assert.ok(Number.isNaN(decodeTime([0x66, 0x66, 0xbc, 0x85])));
  assert.ok(Number.isNaN(decodeTime([1, 2, 3, 0xff])));
});

test('REC: individual, relay, mixed and empty records', () => {
  const p = rec([
    { ...swim, team: 'Pine Hollow', lsc: 'CO', club: 'PINE' },
    { sex: 0, stroke: 5, distance: 200, ages: [0, 0], relay: true, holder: 'Lakeside', swimmers: 'A, B, C, D', date: '010425', time: 103.58, type: 'R' },
    { sex: 1, stroke: 1, distance: 1650, ages: [15, 0], time: null },
    { ...swim, sex: 1, ages: [0, 8], holder: 'Fran\xe7ois', time: 80 },
  ], { program: 'WIN-MM038.0Gh', course: 'L' });
  const [a, b, c, d] = p.model.items;
  assert.deepEqual([a.group, a.event, a.holder, a.team, a.time.text, a.date.text, a.lsc, a.club, a.timeType], ['Girls, 11–12', '100 freestyle', 'Doe, Ann', 'Pine Hollow', '1:01.11', '2024-01-02', 'CO', 'PINE', 'Actual time']);
  assert.deepEqual([b.group, b.event, b.holder, b.swimmers, b.team, b.timeType], ['Mixed, open', '200 medley relay', 'Lakeside', 'A, B, C, D', '', 'Relay lead-off']);
  assert.deepEqual([c.group, c.event, c.time, c.date], ['Men, 15 and over', '1650 freestyle', null, null]);
  assert.deepEqual([d.group, d.holder], ['Boys, 8 and under', 'François']);
  assert.equal(p.model.course, 'L');
  assert.equal(p.model.title, '2026 Test');
  assert.deepEqual([p.blocks.program, p.blocks.programVersion], ['Hy-Tek Meet Manager', '8.0Gh']);
  assert.deepEqual(messages(validateRec(p), 'warning'), []);
  assert.ok(messages(validateRec(p), 'info').some((m) => /1 event\(s\) have no time/.test(m)));
  assert.ok(messages(validateRec(p), 'info').some((m) => /no checksum/.test(m)));
});

test('REC: the century is taken from the file, or worked out when it is blank or impossible', () => {
  const date = (date, century, made) => rec([{ ...swim, date, century }], { made }).model.items[0];
  assert.equal(date('030199', '19').date.text, '1999-03-01');
  assert.equal(date('030126', '19').date.text, '1926-03-01');
  assert.equal(date('030124', '  ').date.text, '2024-03-01');
  assert.equal(date('030189', '  ', '122299').date.text, '1989-03-01');
  assert.equal(date('030189', '20', '122299').date.text, '1989-03-01');
  assert.equal(date('030189', '20', '122299').guessed, true);
  assert.equal(date('030124', '20').guessed, false);
});

test('REC: the oldest layout, with ages of 0 0, nulls for spaces and the name in place of the year', () => {
  const nulls = [101, [0, 0, 0, 0, 0, 0, 0, 0]];
  const p = rec([{ ...swim, ages: '0 0 ', parts: [nulls] }], { year: 'Amer', set: 'ican' });
  assert.equal(p.model.title, 'American');
  assert.equal(p.model.items[0].group, 'Women, open');
  assert.equal(p.model.items[0].lsc, '');
  assert.deepEqual(messages(validateRec(p), 'warning'), []);
  assert.deepEqual(findClues(p.records, 'rec'), []);
});

test('REC: the set name has 18 bytes from Team Manager, and 16 and a century from Meet Manager', () => {
  const title = (head) => parseRec(new TextEncoder().encode(head.padEnd(120))).model.title;
  assert.equal(title('REC   1091923 S2020Canadian Age GroupWIN-TM028.0Fd'), '2020 Canadian Age Group');
  assert.equal(title('REC   1122426 Y2026Club Records Set20WIN-TM028.0Fd'), '2026 Club Records Set20');
  assert.equal(title('REC   1122426 Y2026Lakeside Pool   20WIN-MM038.0Gh'), '2026 Lakeside Pool');
});

test('REC: joint holders written past the team are kept whole', () => {
  const p = rec([{ ...swim, holder: 'Ann Doe - AAA & 25-Jul-03 Samantha Roe - BBB same' }]);
  assert.equal(p.model.items[0].holder, 'Ann Doe - AAA & 25-Jul-03 Samantha Roe - BBB same');
  assert.equal(p.model.items[0].team, '');
  assert.deepEqual(findClues(p.records, 'rec'), []);
});

test('REC: a summer league division stands in place of the ages', () => {
  const p = rec([{ ...swim, ages: 'S1' }]);
  assert.equal(p.model.items[0].group, 'Women, division S1');
  assert.match(p.blocks.kindLabel, /summer league/);
  assert.deepEqual(messages(validateRec(p), 'warning'), []);
});

test('REC: faults are found', () => {
  const report = validateRec(rec([
    { ...swim, date: '023024' },
    { ...swim, distance: 50, sex: 7 },
    { ...swim, distance: 200, ages: [12, 11] },
    { ...swim, distance: 500, date: '010127' },
    { ...swim, distance: 1000 },
    { ...swim, distance: 1000, time: 700 },
    { ...swim, distance: 1000, holder: 'Roe, Sam' },
    { ...swim, distance: 1650, bytes: [1, 2, 3, 0xff] },
  ], { count: 5 }));
  assert.deepEqual(messages(report, 'error').length, 1);
  const all = messages(report, 'warning').join('\n');
  for (const re of [/counts 5 blocks, but the file has 9/, /not a valid date/, /unknown code "7"/, /lowest age \(12\)/, /after the file was made/, /already has a record in block 6/]) assert.match(all, re);
  assert.ok(messages(report, 'info').some((m) => /second holder/i.test(m)));
});

test('REC: a file cut short keeps its whole blocks', () => {
  const p = parseRec(recFile({}, [swim, swim]).subarray(0, 300));
  assert.equal(p.model.items.length, 1);
  assert.ok(messages(validateRec(p), 'error').some((m) => /60 byte\(s\)/.test(m)));
});

for (const [kind, slots] of [['std', 8], ['std', 10], ['st2', 12], ['st2', 3]]) {
  test(`STD: ${slots} tags in ${kind} blocks, a different time in every slot`, () => {
    const times = (n) => Array.from({ length: 6 }, (_, g) => Array.from({ length: slots }, (_, i) => 20 + n + g * 13 + i * 0.37));
    const p = parseStd(stdFile(kind, { tags: TAGS(slots) }, [0, 1].map((n) => ({ sex: 1, stroke: 1 + n, distance: 50, ages: [0, 0], times: times(n) }))));
    assert.equal(p.kind, kind);
    assert.equal(p.model.tags.filter((x) => x.tag).length, slots);
    assert.equal(p.model.tags[slots - 1].description, `Tag number ${slots}`);
    p.model.items.forEach((x, n) => {
      for (let g = 0; g < 6; g++) assert.deepEqual(texts(x.times[g]).slice(0, slots), times(n)[g].map((s) => s.toFixed(2).replace(/^(\d+)/, (d) => (d >= 60 ? `1:${String(d - 60).padStart(2, '0')}` : d))));
    });
  });
}

const one = (over = {}) => ({ sex: 2, stroke: 1, distance: 100, ages: [11, 12], times: [[], [], [], [66.1], [67.2], [60.3]], ...over });

test('STD: either way of counting, and Meet Manager\'s five closing bytes, keep every event', () => {
  const events = [one(), one({ stroke: 2 }), one({ stroke: 3 })];
  for (const count of [3, 4]) {
    for (const tail of [[], TAIL]) {
      const p = parseStd(stdFile('st2', { tags: TAGS(1), count, tail }, events));
      assert.equal(p.model.items.length, 3);
      const report = validateStd(p);
      assert.equal(report.summary.error + report.summary.warning, 0);
      assert.equal(messages(report, 'info').some((m) => /not itself/.test(m)), count === 3);
    }
  }
  const off = validateStd(parseStd(stdFile('std', { tags: TAGS(1), count: 2 }, events)));
  assert.ok(messages(off, 'warning').some((m) => /counts 2, but/.test(m)));
  const cut = validateStd(parseStd(stdFile('std', { tags: TAGS(1) }, events).subarray(0, 900)));
  assert.ok(messages(cut, 'error').some((m) => /120 byte\(s\)/.test(m)));
});

test('STD: the block size is found from the contents, not the length', () => {
  // 13 blocks of 320 bytes and 16 of 260 are both 4160 bytes long.
  const many = (n) => Array.from({ length: n }, (_, i) => one({ distance: 50 + i }));
  const [large, small] = [stdFile('st2', { tags: TAGS(12) }, many(12)), stdFile('std', { tags: TAGS(10) }, many(15))];
  assert.equal(large.length, small.length);
  assert.deepEqual([stdKind(large), stdKind(small)], ['st2', 'std']);
  assert.equal(stdKind(stdFile('st2', { tags: TAGS(1), tail: TAIL }, [])), 'st2');
  assert.equal(stdKind(stdFile('std', { tags: TAGS(1) }, [])), 'std');
});

test('STD: old leftovers in empty slots are no time, and a blank I/R is accepted', () => {
  const p = parseStd(stdFile('std', { tags: TAGS(1) }, [one({ parts: [[10, ' '], [13, [0]], [24, [0x24, 0x35, 0x1d, 0x00]]] })]));
  assert.equal(p.model.items[0].relay, null);
  assert.equal(p.model.items[0].times[0][1], null);
  assert.equal(validateStd(p).summary.warning, 0);
  assert.deepEqual(findClues(p.records, 'std'), []);
});

test('STD: a time out of order, a misplaced course and a repeated event are found', () => {
  const row = (base, over) => one({ times: [[], [], [], [base * 1.1, base * 1.2], [base * 1.12, base * 1.22], [base, base * 1.1]], ...over });
  const events = [50, 100, 200, 400, 500].map((distance) => row(distance * 0.6, { distance }));
  events[2].times[5] = [150, 120];
  events[3].times[4] = [33, 36];
  const report = validateStd(parseStd(stdFile('std', { tags: TAGS(2) }, [...events, events[0]])));
  const all = messages(report, 'warning');
  assert.equal(all.length, 3);
  assert.ok(all.some((m) => /Out of order: T1 is 2:30\.00 and T2 is 2:00\.00 \(yards\)/.test(m)));
  assert.ok(all.some((m) => /far apart \(T1: /.test(m)));
  assert.ok(all.some((m) => /already listed in block 2/.test(m)));
});

test('STD: slower-than limits are named, exported and compared with the standard', () => {
  const p = parseStd(stdFile('std', { tags: TAGS(2) }, [one({ times: [[], [], [55.01, 62], [], [], [57.5, 60]] })]));
  assert.ok(p.records[1].fields.some((f) => f.label === 'T1, slower than, yards' && f.value.text === '55.01'));
  assert.deepEqual(messages(validateStd(p), 'warning'), ['No time can earn T2: it would have to be slower than 1:02.00 and also 1:00.00 or faster (yards).']);
  assert.match(standardsCsv(p.model), /Yards,Slower than,Girls,.*,55\.01,1:02\.00/);
  assert.deepEqual(findClues(p.records, 'std'), []);
});

test('REC: a name Team Manager would refuse is noted', () => {
  const noted = (fileName) => messages(validateRec(parseRec(recFile({}, [swim]), { fileName })), 'info').some((m) => /course letter/.test(m));
  assert.deepEqual(['POOL.rec', 'POOL-Y.REC', 'POOL-y.rec (from a.zip)', 'POOL.bcs', undefined].map(noted), [true, false, false, false, false]);
});

test('sniff: both formats, and text from other files', () => {
  const made = samples();
  assert.equal(sniff(made.rec).kind, 'rec');
  assert.equal(sniff(made.std).kind, 'std');
  assert.match(sniff(made.rec).message, /REC file reader/);
  assert.equal(sniff(new TextEncoder().encode('RECORD OF SWIMS\r\n'.repeat(20))).kind, 'sdif');
  assert.equal(sniff(new TextEncoder().encode('WOMEN,18-24  ,50   M.  FREE,Doe Ann,07-26-09,   26.22\r\n')).kind, 'masters');
});

test('zip: a standards file is found by any of its extensions', async () => {
  const data = samples().std;
  const name = Buffer.from('POOL.st2');
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(name.length, 26);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt32LE(zlib.crc32(data), 16);
  central.writeUInt32LE(data.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(name.length, 28);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(30 + name.length + data.length, 16);
  const zip = new Uint8Array(Buffer.concat([local, name, data, central, name, end]));
  const { files } = await sdifFilesInZip(zip, 0, /\.(std|st2|stb)$/i);
  assert.equal(files.length, 1);
  assert.deepEqual(await readZipFile(files[0]), data);
});

test('CSV: one row per record, and one per event and course', () => {
  const records = recordsCsv(rec([{ ...swim, holder: '=Doe, "Ann"' }]).model).split('\r\n');
  assert.equal(records.length, 3);
  assert.match(records[1], /^2026 Test,Yards,Girls,11,12,,100,Freestyle,No,1:01\.11,61\.11,"'=Doe, ""Ann""",/);
  const standards = standardsCsv(parseStd(stdFile('std', { tags: TAGS(1) }, [one(), one({ stroke: 2, times: [[], [], [], [], [], [70]] })])).model).trim().split('\r\n');
  assert.equal(standards.length, 5);
  assert.match(standards[0], /,T1$/);
  assert.equal(standards.at(-1), 'Yards,This or faster,Girls,11,12,,100,Backstroke,No,1:10.00');
});

test('samples: committed as made, one fault each, nothing for the email note', () => {
  const made = samples();
  for (const [format, file, parse, validate] of [['rec', 'rec-sample.rec', parseRec, validateRec], ['std', 'std-sample.std', parseStd, validateStd]]) {
    assert.deepEqual(read(`public/assets/${file}`), made[format]);
    const p = parse(made[format]);
    const { summary } = validate(p);
    assert.equal(summary.error + summary.warning, 1, format);
    assert.deepEqual(findClues(p.records, format), []);
  }
});

test('clues: unexplained bytes are named by position, with no contents', () => {
  const odd = rec([{ ...swim, stroke: 9, parts: [[111, 'Secret']] }], { program: 'Hidden' });
  const clues = findClues(odd.records, 'rec');
  assert.deepEqual(clues.map((c) => c.kind), ['column', 'code']);
  const mail = clueEmail(clues, 'rec', odd.blocks);
  assert.equal(mail.subject, 'Unusual REC file');
  assert.match(mail.text, /Record positions 111-119 are filled in.*in 1 block\r\n/);
  assert.match(mail.text, /the code "9"/);
  for (const secret of ['Secret', 'Hidden', 'Doe', 'Test']) assert.ok(!mail.text.includes(secret));
  const std = findClues(parseStd(stdFile('std', { tags: TAGS(1) }, [one({ parts: [[11, 'Secret']] })])).records, 'std');
  assert.deepEqual(std.map((c) => c.text), ['Event positions 11-19 are filled in, and the reader knows no use for them']);
});

test('corpus: real files give no errors', { skip: !existsSync(SAMPLES) && 'no sources/samples' }, async () => {
  for (const g of listCorpus(['rec', 'bcs', 'std', 'st2', 'stb']).groups) {
    if (/[\\/]made[\\/]/.test(g.file)) continue;
    for (const m of await readGroup(g)) {
      if (!looksRight(m.ext, m.bytes)) continue;
      const isRec = m.ext === 'rec' || m.ext === 'bcs';
      const p = isRec ? parseRec(m.bytes) : parseStd(m.bytes);
      assert.equal((isRec ? validateRec(p) : validateStd(p)).summary.error, 0, m.name);
      assert.deepEqual(findClues(p.records, isRec ? 'rec' : 'std'), [], m.name);
    }
  }
});
