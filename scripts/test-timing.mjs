// Tests for the GEN reader library. Run: node --test scripts/test-timing.mjs
// The last tests read real files under sources/samples/ (gitignored) and skip without them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { genCsv, laneName, parseGen, parseGenName, validateGen } from '../src/lib/timing/gen.mjs';
import { sniff } from '../src/lib/sdif/input.mjs';
import { clueEmail, findClues } from '../src/lib/sdif/clues.mjs';

const NAME = '003-014-02P0021.gen';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url));
const sample = read(`public/assets/${NAME}`);
const bytes = (s) => new Uint8Array(Buffer.from(s, 'latin1'));
const levels = (r, level) => r.findings.filter((f) => f.level === level).map((f) => f.message);
const problems = (text, fileName = NAME) => {
  const r = validateGen(parseGen(text, { fileName }));
  return [...levels(r, 'error'), ...levels(r, 'warning')];
};

/** A right file of one split: 100 m, eight lanes, with changes to its lines by number. */
const EMPTY = '0;;;;;;;;';
const good = (changes = {}) => {
  const lines = ['14;2;1;P;110;Timer;1.0', '3;62.10;62.20;;;+0.70;;;', '1;60.00;60.10;;;+0.68;;;', '2;61.00;61.05;;;+0.71;;;', ...Array(9).fill(EMPTY)];
  for (const [n, v] of Object.entries(changes)) lines[n - 1] = v;
  return lines.filter((l) => l != null).join('\n') + '\n';
};

test('the published sample has exactly the one planted fault', () => {
  const r = validateGen(parseGen(sample, { fileName: NAME }));
  assert.deepEqual([r.summary.error, r.summary.warning], [0, 1]);
  assert.match(levels(r, 'warning')[0], /Split 3 .* not later than the split before/);
  assert.equal(findClues(parseGen(sample).records, 'gen').length, 0);
});

test('the sample decodes: header, lanes, splits, backups, reactions', () => {
  const { model, gen } = parseGen(sample, { fileName: `${NAME} (from session3.zip)` });
  assert.deepEqual([model.event, model.heat, model.round.text, model.splitCount], ['14', 2, 'Prelims', 4]);
  assert.deepEqual([model.name.dataSet, model.name.race], [3, 21]);
  assert.deepEqual([gen.program, gen.programVersion], ['Lakeside Timer', '1.0']);
  const lane4 = model.lanes[3];
  assert.equal(lane4.final.text, '2:03.58');
  assert.deepEqual(lane4.splits.map((s) => s.interval), [28.96, 31.45, 32.32, 30.85]);
  assert.deepEqual(lane4.backups.map((b) => b?.seconds ?? null), [123.66, 123.52, null]);
  assert.equal(lane4.reactions[0].text, '+0.71');
  assert.equal(model.lanes[6].dq, true);
  assert.equal(model.lanes.filter((l) => l.used).length, 6);
  assert.equal(model.lanes[5].splits[2].interval, null);
});

test('a right file has no errors or warnings, with LF, CR LF or no final line end', () => {
  assert.deepEqual(problems(good()), []);
  assert.deepEqual(problems(good().replaceAll('\n', '\r\n')), []);
  assert.deepEqual(problems(good().trimEnd()), []);
});

test('each fault is found', () => {
  const one = (changes, re) => {
    const found = problems(good(changes));
    assert.equal(found.length, 1, JSON.stringify(found));
    assert.match(found[0], re);
  };
  one({ 1: '14;2;1;P;110;Timer' }, /first line has 6 fields/);
  one({ 13: null }, /11 lane line/);
  assert.deepEqual(problems(good({ 12: null, 13: null })), []);
  one({ 3: '1;60.00;60.10;;;+0.68;;' }, /semicolon is missing/);
  one({ 3: '1;60.00;60.10;;;+0.68;;;;' }, /semicolon too many/);
  one({ 3: '1;60.00;1:00.10;;;+0.68;;;' }, /in seconds only/);
  one({ 3: '1;60.00;60.10;;;fast;;;' }, /not a valid reaction time/);
  one({ 3: 'X;60.00;60.10;;;+0.68;;;' }, /not a valid place/);
  one({ 3: '1;;60.10;;;+0.68;;;' }, /no final time/);
  one({ 1: '14;2;1;T;110;Timer;1.0' }, /The round is "T"/);
  one({ 1: '15;2;1;P;110;Timer;1.0' }, /file name says event 14/);
  one({ 1: '14;3;1;P;110;Timer;1.0' }, /file name says heat 2/);
  one({ 1: '14;2;1;F;110;Timer;1.0' }, /file name says round P/);
  assert.equal(problems('').length, 1);
});

test('places are compared with times, and ties pass', () => {
  assert.equal(problems(good({ 2: '1;62.10;62.20;;;+0.70;;;', 3: '3;60.00;60.10;;;+0.68;;;' })).length, 2);
  assert.deepEqual(problems(good({ 2: '2;61.00;61.00;;;+0.70;;;' })), []);
  // A disqualified lane is not ranked, however fast.
  assert.deepEqual(problems(good({ 5: 'Q;55.00;55.00;;;+0.70;;;' })), []);
});

test('notes: a distant backup, a blank split, a missing reaction', () => {
  const info = (text) => levels(validateGen(parseGen(text, { fileName: NAME })), 'info');
  assert.ok(info(good({ 3: '1;60.00;60.31;60.30;;+0.68;;;' })).some((m) => /^1 backup time/.test(m)));
  assert.deepEqual(problems(good({ 3: '1;60.00;60.10;;;+;;;' })), []);
  assert.ok(info(good()).some((m) => /first line is lane 0/.test(m)));
  assert.ok(info(good({ 13: '4;70.00;;;;;;;' })).some((m) => /not numbered 0 to 9/.test(m)));
});

test('a relay is told by its exchanges, which can be negative', () => {
  const { model } = parseGen(good({ 3: '1;60.00;60.10;;;+0.68;+0.18;-0.02;+0.22' }));
  assert.equal(model.relay, true);
  assert.deepEqual(model.lanes[1].reactions.map((r) => r.text), ['+0.68', '+0.18', '-0.02', '+0.22']);
  assert.match(genCsv(model), /,0\.68,0\.18,-0\.02,0\.22\r\n/);
  assert.equal(parseGen(good()).model.relay, false);
});

test('an unusable split count is worked out from the lane lines', () => {
  const p = parseGen(good({ 1: '14;2;;P;110;Timer;1.0' }));
  assert.equal(p.model.splitCount, 1);
  assert.equal(p.model.lanes[1].final.text, '1:00.00');
});

test('file names', () => {
  assert.deepEqual(parseGenName('007-012A03F0002.ge2'), { dataSet: 7, event: '12A', heat: 3, round: 'F', race: 2, ext: 'ge2' });
  assert.equal(parseGenName('007_012_03F0002.gen').event, '12');
  assert.equal(parseGenName('meet.zip › 007-012-03F0002.gen').race, 2);
  assert.equal(parseGenName('results.gen'), null);
  assert.deepEqual(problems(good({ 1: '14A;2;1;P;110;Timer;1.0' }), '003-014A02P0021.gen'), []);
});

test('lane numbers and CSV', () => {
  assert.deepEqual([laneName(1), laneName(1, true), laneName(10, true), laneName(11, true)], ['1', '0', '9', 'line 11']);
  const rows = genCsv(parseGen(sample, { fileName: NAME }).model, true).trimEnd().split('\r\n');
  assert.equal(rows.length, 7);
  assert.equal(new Set(rows.map((r) => r.split(',').length)).size, 1);
  assert.ok(rows[1].startsWith('3,21,14,2,Prelims,1,5,No,2:16.21,136.21,'));
});

test('sniffing: GEN is told from the other formats', () => {
  assert.equal(sniff(sample).kind, 'gen');
  assert.equal(sniff(bytes(good())).kind, 'gen');
  assert.equal(sniff(bytes(good({ 1: '021A;03;4;F;110;Timer Name;1.0.0.0' }))).kind, 'gen');
  for (const f of ['ev3-sample.ev3', 'hyv-sample.hyv', 'rec-sample.rec', 'std-sample.std']) assert.notEqual(sniff(read(`public/assets/${f}`)).kind, 'gen');
  assert.notEqual(sniff(bytes('Smith;John;12')).kind, 'gen');
});

test('clues name the place and no value that could be text', () => {
  const clues = findClues(parseGen(good({ 1: '14;2;1;T;200;Some Person;1.0' })).records, 'gen');
  assert.deepEqual(clues.map((c) => c.kind), ['open', 'code']);
  const mail = clueEmail(clues, 'gen', parseGen(good({ 1: '14;2;1;T;200;Some Person;1.0' })).gen);
  assert.doesNotMatch(mail.text, /Some Person/);
});

const WEB = 'sources/samples/gen/web/';
const held = existsSync(new URL(`../${WEB}`, import.meta.url));

test('real files and Hy-Tek\'s own example raise no false errors', { skip: !held }, () => {
  for (const f of ['005-021-03F0002.gen', '024-102-06F0008.gen', '024-103-01F0019.gen']) {
    const b = read(WEB + f);
    assert.equal(sniff(b).kind, 'gen');
    assert.deepEqual(problems(b, f), [], f);
    assert.equal(findClues(parseGen(b).records, 'gen').length, 0);
  }
});
