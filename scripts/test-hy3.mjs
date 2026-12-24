// Tests for the HY3 reader library. Run: node --test scripts/test-hy3.mjs
// The corpus tests read every .hy3 under $HY3_CORPUS (default sources/samples/hy3/, which
// is gitignored because real files carry swimmers' personal data) and skip when it is
// absent. Where the CL2 corpus holds the CL2 from the same export, results are compared.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { diffLines, editLines } from './demo-export.mjs';
import { parseHy3, validateHy3, hy3ChecksumDigits, identifyHy3 } from '../src/lib/hy3/hy3.mjs';
import { HY3_RECORDS } from '../src/lib/hy3/records.mjs';
import { parseCl2 } from '../src/lib/cl2/cl2.mjs';
import { parseSeconds, formatSeconds } from '../src/lib/sdif/parse.mjs';
import { rosterRows } from '../src/lib/cl2/cl2.mjs';

const sample = readFileSync(new URL('../public/assets/hy3-sample.hy3', import.meta.url));
const parsed = parseHy3(sample, { fileName: 'hy3-sample.hy3' });
const withSum = (body) => body.padEnd(128) + hy3ChecksumDigits(body.padEnd(128));

test('layouts: HY3 fields lie inside the record and do not overlap', () => {
  for (const [code, { fields }] of Object.entries(HY3_RECORDS)) {
    let end = 2;
    for (const [start, len, key] of fields) {
      assert.ok(start > end, `${code}.${key} starts at ${start}, overlapping up to ${end}`);
      assert.ok(start + len - 1 <= 130, `${code}.${key} runs past column 130`);
      end = start + len - 1;
    }
    assert.deepEqual(fields.at(-1).slice(0, 3), [129, 2, 'checksum']);
  }
});

test('checksum: the worked examples on the HY3 page', () => {
  const c1 = 'C1RVRS Riverside Swim Club           Riverside       NE                                                                         75';
  const d1 = 'D1F    7Wren                Marguerite          Daisy               A082692MARAWREN    708261992 33                             35';
  for (const line of [c1, d1]) {
    assert.equal(line.length, 130);
    assert.equal(hy3ChecksumDigits(line), line.slice(128));
  }
});

test('checksum: Windows-1252 bytes, with even columns counted twice', () => {
  // "Š" is byte 0x8A in Windows-1252 but code point U+0160, so the two sums differ.
  const body = 'D1F    1Šimek'.padEnd(128);
  const digits = (sum) => {
    const n = String(Math.floor(sum / 21) + 205).slice(-2);
    return n[1] + n[0];
  };
  const weighted = (val) => [...body].reduce((n, ch, i) => n + val(ch) * (i % 2 ? 2 : 1), 0);
  const bytes = weighted((ch) => (ch === 'Š' ? 0x8a : ch.charCodeAt(0)));
  const points = weighted((ch) => ch.charCodeAt(0));
  assert.notEqual(digits(bytes), digits(points));
  assert.equal(hy3ChecksumDigits(body), digits(bytes));
});

test('times are total seconds; an hour or more is shown with hours', () => {
  assert.deepEqual(parseSeconds('  114.87'), { text: '1:54.87', seconds: 114.87 });
  assert.equal(parseSeconds('    0.00'), null);
  assert.equal(parseSeconds('       0'), null);
  assert.equal(parseSeconds(' 4175.19').text, '1:09:35.19');
  assert.equal(formatSeconds(59.5), '59.50');
});

test('sample: identified, decoded, and its planted fault found', () => {
  assert.equal(parsed.hy3.kind, 'results');
  assert.equal(parsed.hy3.checksums.lines, 39);
  assert.equal(parsed.hy3.checksums.passed, 38);
  const report = validateHy3(parsed);
  const errors = report.findings.filter((f) => f.level === 'error');
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, /fail the HY3 checksum/);
  const free = [...parsed.model.events.values()].find((e) => e.number === '1');
  assert.equal(free.rounds[0].rows[0].entry.name, 'Foster, Casey');
  const dq = free.entries.find((e) => e.finals?.status === 'DQ');
  assert.equal(dq.dq[0].code, '4K');
  assert.equal(dq.finals.swum.text, '1:02.15');
  const back = [...parsed.model.events.values()].find((e) => e.number === '3').entries[0];
  assert.deepEqual(back.splitInfo, { total: 4, distance: 50, type: 'C' });
  const relay = [...parsed.model.events.values()].find((e) => e.relay).entries[0];
  assert.deepEqual(relay.legs.map((l) => l.finalsLeg), ['1', '2', '3']);
});

test('a swimmer in two rounds is one entry with both results', () => {
  const lines = [
    withSum('A107Meet results'),
    withSum('B1Test Meet                                                                                   0101202601012026'),
    withSum('C1TST  Test Team'),
    withSum('D1F    1Smith               Ann'),
    withSum('E1F    1SmithFG   100A 13 14         1'),
    withSum('E2F   61.00Y       0  1  4  1   1'),
    withSum('E1F    1SmithFG   100A 13 14         1'),
    withSum('E2P   62.00Y       0  2  4  1   3'),
  ];
  const p = parseHy3(lines.join('\r\n') + '\r\n');
  const ev = [...p.model.events.values()][0];
  assert.equal(ev.entries.length, 1);
  assert.equal(ev.entries[0].finals.text, '1:01.00');
  assert.equal(ev.entries[0].prelim.text, '1:02.00');
  assert.deepEqual(ev.rounds.map((r) => r.round), ['Finals', 'Prelims']);
});

/** A one-swimmer results file: `entry` and `result` put values at given 1-based columns. */
function oneSwim(entry = {}, result = {}) {
  const line = (body, at) => {
    const c = [...body.padEnd(128)];
    for (const [col, v] of Object.entries(at)) c.splice(col - 1, v.length, ...v);
    return withSum(c.join(''));
  };
  return parseHy3(
    [
      line('A107Results', { 45: 'MM5 8.0Gh' }),
      line('C1TEST Test Team', {}),
      line('D1F    1Swimmer             Sample', {}),
      line('E1F    1SwimmFF   100A  0109', { 32: 'A', 39: '   1', 80: 'N', ...entry }),
      line('E2F   61.23Y', { 30: '   3', 34: '  0', ...result }),
    ].join('\r\n'),
  );
}
const swimOf = (p) => [...p.model.events.values()][0].entries[0];

test("a judge's decision place replaces the timed place", () => {
  assert.equal(swimOf(oneSwim()).finalsPlace, 3);
  const jd = oneSwim({}, { 34: '  4' });
  assert.equal(swimOf(jd).finalsPlace, 4);
  assert.equal(jd.records.at(-1).values.place, 3, 'the record still shows the timed place');
});

test('a no-show on a scratched entry is a scratch', () => {
  const noTime = { 4: '    0.00', 13: 'R', 30: '   0' };
  assert.equal(swimOf(oneSwim({}, noTime)).finals.status, 'NS');
  assert.equal(swimOf(oneSwim({ 80: 'Y' }, noTime)).finals.status, 'SCR');
  assert.equal(swimOf(oneSwim({ 80: 'Y' }, { ...noTime, 13: 'Q' })).finals.status, 'DQ');
  assert.equal(swimOf(oneSwim({ 80: 'Y' })).finals.seconds, 61.23, 'a time that was swum still stands');
});

test('the qualifying place is read from E1 87-88', () => {
  const v = oneSwim({ 87: '12' }).records.find((r) => r.code === 'E1').values;
  assert.equal(v.qualifyingPlace, 12);
  assert.equal(oneSwim().records.find((r) => r.code === 'E1').values.qualifyingPlace, null);
});

test('citizenship is read from both of its places on D1', () => {
  const at = (col) => `D1M    1${'Alpha'.padEnd(20)}`.padEnd(col - 1) + 'CAN';
  const v = (col) => parseHy3(`${at(col)}\r\n`).records[0].values;
  assert.deepEqual([v(113).citizenship, v(113).citizenshipOld ?? ''], ['CAN', '']);
  assert.deepEqual([v(116).citizenship ?? '', v(116).citizenshipOld], ['', 'CAN']);
});

test('an advancers file is read as entries', () => {
  assert.equal(identifyHy3(parseHy3(withSum('A108Merge Advancer Entries')).records).kind, 'entries');
});

test("a team's alternate abbreviation and name are read from C2 and C8", () => {
  const at = (body, col, v) => withSum(body.padEnd(col - 1) + v);
  const { records } = parseHy3([withSum('A107Results'), withSum('C1TEST Test Team'), at('C2', 113, 'TSTAB'), at('C8', 111, 'Sample Alternate')].join('\r\n'));
  assert.equal(records.find((r) => r.code === 'C2').values.teamCode2, 'TSTAB');
  assert.equal(records.find((r) => r.code === 'C8').values.alternateName, 'Sample Alternate');
});

test('identify: Meet Manager and Team Manager from the A1 record', () => {
  const rec = (values) => [{ code: 'A1', values }];
  assert.equal(identifyHy3(rec({ fileCode: '07', software: 'MM5 8.0Fh' })).program, 'Hy-Tek Meet Manager');
  assert.equal(identifyHy3(rec({ fileCode: '07', software: 'MM5 8.0Fh' })).programVersion, '8.0Fh');
  const tm = identifyHy3(rec({ fileCode: '03', software: 'Win-TM 8.0De' }));
  assert.equal(tm.program, 'Hy-Tek Team Manager');
  assert.equal(tm.kind, 'roster');
  assert.equal(identifyHy3(rec({ fileCode: '02', software: 'Win-TM 8.0De' })).kind, 'entries');
});

test('an SDIF file is told apart from an HY3', () => {
  const sd3 = readFileSync(new URL('../public/assets/sdif-sample.sd3', import.meta.url));
  const report = validateHy3(parseHy3(sd3));
  assert.ok(report.findings.some((f) => /160 characters long/.test(f.message)));
});

// ---- Corpus of real files, when present -------------------------------------------

const root = (rel) => fileURLToPath(new URL(rel, import.meta.url));
const corpus = process.env.HY3_CORPUS ?? root('../sources/samples/hy3/');
const cl2Corpus = process.env.CL2_CORPUS ?? root('../sources/samples/cl2/');
const walk = (dir, re, out = []) => {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, re, out);
    else if (re.test(name)) out.push(p);
  }
  return out;
};
const files = walk(corpus, /\.hy3$/i);
// Published test fixtures whose authors replaced personal data, so edited lines no
// longer match their checksums.
const edited = /[\\/](hytek-parser|lane4)[\\/]/;

test('corpus: every real file parses, identifies and passes its checksums', { skip: files.length ? false : `no HY3 corpus at ${corpus}` }, () => {
  for (const f of files) {
    const p = parseHy3(readFileSync(f), { fileName: f });
    assert.equal(p.records[0].code, 'A1', `${f}: first record`);
    assert.notEqual(p.hy3.kind, 'other', `${f}: kind not identified`);
    assert.match(p.hy3.program, /Hy-Tek/, `${f}: writer not identified`);
    if (!edited.test(f)) assert.equal(p.hy3Detail.failed.length, 0, `${f}: lines fail the checksum`);
    validateHy3(p);
    if (p.hy3.kind === 'roster') assert.ok(rosterRows(p.model).length > 0, `${f}: roster without swimmers`);
  }
});

test('corpus: results agree with the CL2 from the same export', { skip: files.length ? false : 'no HY3 corpus' }, () => {
  const stem = (p) => basename(p).replace(/^sdi-/, '').replace(/\.(hy3|cl2)$/i, '').toLowerCase();
  const cl2 = new Map(walk(cl2Corpus, /\.cl2$/i).map((p) => [stem(p), p]));
  // Keep digits: the demo exports name their swimmers Last0 to Last3.
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let compared = 0;
  let agreed = 0;
  const fields = { points: [0, 0], exhibition: [0, 0], heatPlace: [0, 0], fee: [0, 0], stroke: [0, 0] };
  const tally = (k, ok) => {
    fields[k][0]++;
    if (ok) fields[k][1]++;
  };
  const STROKE = { A: '1', B: '2', C: '3', D: '4', E: '5' };
  for (const f of files) {
    const c = cl2.get(stem(f));
    if (!c) continue;
    const H = parseHy3(readFileSync(f)).model;
    const C = parseCl2(readFileSync(c)).model;
    const byKey = new Map();
    for (const ev of C.events.values()) for (const e of ev.entries) if (e.kind === 'individual') byKey.set(`${norm(e.name)}|${ev.number}`, e);
    for (const ev of H.events.values()) {
      for (const e of ev.entries) {
        const ce = e.kind === 'individual' ? byKey.get(`${norm(e.name)}|${ev.number}`) : null;
        if (!ce) continue;
        for (const round of ['prelim', 'finals']) {
          if (!ce[round]) continue;
          compared++;
          // CL2 cannot write an hour; HY3 can, so long open-water swims differ by design.
          if (e[round]?.text === ce[round].text || e[round]?.seconds >= 3600) agreed++;
        }
        // The columns decoded by pairing the two formats (see src/lib/cl2/records.mjs).
        const hv = e.record.values;
        const cv = ce.record.values;
        if (e.points != null || ce.points != null) tally('points', Math.abs((e.points ?? 0) - (ce.points ?? 0)) < 0.001);
        tally('exhibition', (hv.exhibition === 'X') === (cv.exhibition === 'X'));
        if (e.finals && STROKE[hv.stroke]) tally('stroke', cv.strokeNumber === STROKE[hv.stroke]);
        if (typeof hv.fee === 'number' && hv.fee > 0) tally('fee', cv.feeCents === Math.round(hv.fee * 100) % 1000);
        const hp = e.record.heatPlaceFinals;
        if (hp != null) tally('heatPlace', cv.heatPlace === String(hp).slice(-1));
      }
    }
  }
  if (!compared) return;
  assert.ok(agreed / compared > 0.999, `only ${agreed} of ${compared} times agree with the CL2`);
  for (const [k, [n, ok]] of Object.entries(fields)) {
    if (n) assert.ok(ok / n > 0.995, `${k}: only ${ok} of ${n} agree with the CL2`);
  }
});

test('corpus: relay infraction codes, tie-break places and swim-off events', { skip: files.length ? false : 'no HY3 corpus' }, () => {
  let infractions = 0, tied = 0, jd = 0, swimOffs = 0, swimOffsMatched = 0;
  for (const f of files) {
    const lines = readFileSync(f, 'latin1').split(/\r?\n/);
    const swims = [];
    let entry = '', result = '';
    for (const line of lines) {
      if (/^(E1|F1)/.test(line)) entry = line;
      if (/^(E2|F2)/.test(line)) {
        result = line;
        swims.push({ id: entry.slice(3, 8), event: entry.slice(15, 22), number: entry.slice(38, 42).trim(), type: entry[95], round: line[2], place: line.slice(29, 33).trim(), time: line.slice(3, 11).trim(), tieBreak: line.slice(33, 36).trim() });
      }
      // The H2 detail repeats its code in F2 columns 64-65.
      if (line.startsWith('H2')) {
        assert.equal(result.slice(63, 65), line.slice(2, 4), `${f}: H2 code not in the result's columns 64-65`);
        infractions++;
      }
    }
    const tieAt = (s) => swims.some((o) => o !== s && o.number === s.number && o.round === s.round && o.place === s.place && o.time === s.time);
    // A judge's decision place is mostly set to break a tie, but an official can set one
    // without a tie (as the demo exports and one Texas meet do), so count rather than insist.
    for (const s of swims) if (s.tieBreak && s.tieBreak !== '0' && !edited.test(f)) { jd++; if (tieAt(s)) tied++; }
    for (const s of swims.filter((x) => x.type === 'S')) {
      swimOffs++;
      if (swims.some((o) => o.id === s.id && o.event === s.event && o.type !== 'S' && tieAt(o))) swimOffsMatched++;
    }
  }
  assert.ok(infractions > 0 && tied > 0);
  assert.ok(tied / jd > 0.6, `only ${tied} of ${jd} judge's decision places sit on a tie`);
  // A few S events in one meet have no tie behind them (see docs/tools/hy3-reader.md).
  assert.ok(swimOffsMatched / swimOffs > 0.7, `only ${swimOffsMatched} of ${swimOffs} swim-off swims follow a tie`);
});

// Demo export 004 (Meet Manager 8.0Gh): events 1-4 prelims/finals, 5 prelims/semis/finals,
// 6 timed finals, each swum by the same four swimmers.
const demo4 = join(corpus, 'demo', 'Meet Results-Demo Meet-23Oct2026-004.hy3');
test('demo: column 32 with every round swum, and a semifinal round', { skip: existsSync(demo4) ? false : 'no demo export' }, () => {
  const p = parseHy3(readFileSync(demo4), { fileName: demo4 });
  const rounds = new Map();
  for (const r of p.records.filter((x) => x.code === 'E1')) rounds.set(r.values.eventNumber.trim?.() ?? String(r.values.eventNumber), r.values.roundsFormat);
  assert.deepEqual([...rounds].sort(), [['1', 'B'], ['2', 'B'], ['3', 'B'], ['4', 'B'], ['5', 'C'], ['6', 'A']]);
  const ev5 = [...p.model.events.values()].find((e) => e.entries.some((x) => x.record.values.roundsFormat === 'C'));
  assert.deepEqual(ev5.rounds.map((r) => r.round), ['Finals', 'Semifinals', 'Prelims']);
  assert.deepEqual(ev5.rounds[1].rows.map((r) => r.time.text).sort(), ['34.00', '34.10', '34.20']);
});

// Export 005 is the same meet after events 1-3, 5 and 6 were scored; event 4 is set not to score.
const demo5 = join(corpus, 'demo', 'Meet Results-Demo Meet-23Oct2026-005.hy3');
test('demo: column 32 becomes S once an event is scored', { skip: existsSync(demo5) ? false : 'no demo export' }, () => {
  const p = parseHy3(readFileSync(demo5), { fileName: demo5 });
  const codes = new Map();
  for (const r of p.records.filter((x) => x.code === 'E1')) codes.set(String(r.values.eventNumber).trim(), r.values.roundsFormat);
  assert.deepEqual([...codes].sort(), [['1', 'S'], ['2', 'S'], ['3', 'S'], ['4', 'B'], ['5', 'S'], ['6', 'S']]);
  assert.ok(p.records.some((r) => r.code === 'E1' && r.values.points === 6));
});

// R32 exports (6 November 2026): event 3 is prelims/finals, exported with prelims swum, with
// finals swum, and scored. Column 32 is the event's status, not the Rounds setting.
const r32 = (stage) => join(corpus, 'demo', `R32-${stage}-results.hy3`);
test('demo: column 32 steps through the event status', { skip: existsSync(r32('prelim')) ? false : 'no demo export' }, () => {
  const letters = ['prelim', 'final-unscored', 'final-scored'].map((stage) => {
    const p = parseHy3(readFileSync(r32(stage)), { fileName: r32(stage) });
    return [...new Set(p.records.filter((r) => r.code === 'E1' && String(r.values.eventNumber).trim() === '3').map((r) => r.values.roundsFormat))];
  });
  assert.deepEqual(letters, [['A'], ['B'], ['S']]);
});

// R33 exports (6 November 2026): event 5 is prelims/semis/finals. With prelims and semifinals
// swum it reads B, the second round done; with finals swum, unscored, it reads C.
const r33 = (stage) => join(corpus, 'demo', `R33-${stage}-results.hy3`);
test('demo: column 32 marks the latest round done in a three-round event', { skip: existsSync(r33('semi')) ? false : 'no demo export' }, () => {
  const letters = ['semi', 'final'].map((stage) => {
    const p = parseHy3(readFileSync(r33(stage)), { fileName: r33(stage) });
    return [...new Set(p.records.filter((r) => r.code === 'E1' && String(r.values.eventNumber).trim() === '5').map((r) => r.values.roundsFormat))];
  });
  assert.deepEqual(letters, [['B'], ['C']]);
});

// R34 export (6 November 2026): event 6 has prelims done and its final seeded, with no times.
const r34 = join(corpus, 'demo', 'R34-2-seeded-results.hy3');
test('demo: column 32 reads 2 with the second round seeded', { skip: existsSync(r34) ? false : 'no demo export' }, () => {
  const p = parseHy3(readFileSync(r34), { fileName: r34 });
  const letters = new Set(p.records.filter((r) => r.code === 'E1' && String(r.values.eventNumber).trim() === '6').map((r) => String(r.values.roundsFormat)));
  assert.deepEqual([...letters], ['2']);
});

// F1-relay-age: event 6 as a mixed 11-14 multi-age relay; team A's relay entered as age 12,
// gender M, special indicator *; team B's as age 14, gender F, bonus.
const relayAge = join(corpus, 'demo', 'F1-relay-age.hy3');
test('demo: relay age, gender, special indicator and bonus', { skip: existsSync(relayAge) ? false : 'no demo export' }, () => {
  const f1 = parseHy3(readFileSync(relayAge)).records.filter((r) => r.code === 'F1').map((r) => r.values);
  assert.deepEqual(
    f1.map((v) => [v.teamCode.trim(), v.relayAge, v.relaySex, v.eventGender, v.special ?? '', v.bonus]),
    [['A', 12, 'M', 'X', '*', 'N'], ['B', 14, 'F', 'X', '', 'Y']],
  );
});

// Merge exports of the Points Test meet (28 October 2026), one scoring rule at a time:
// a limit of one individual scorer per team, then none, then a qualifying time of 52.50
// in event 1, then a limit of one relay per team in event 3. Columns 61-63 read 999 on
// the swim each rule kept from scoring, and 0 everywhere else.
const bars = (name) => {
  const f = join(corpus, 'demo', name);
  if (!existsSync(f)) return null;
  const out = [];
  let ev = null;
  for (const r of parseHy3(readFileSync(f)).records) {
    if (r.code === 'E1' || r.code === 'F1') ev = r.values.eventNumber;
    if ((r.code === 'E2' || r.code === 'F2') && r.values.pointsPlace !== '0') out.push([r.code, ev, r.values.place, r.values.pointsPlace]);
  }
  return out;
};
const barFiles = ['E1-maxscorers-noexh-merge.hy3', 'E1-nolimit-merge.hy3', 'E1-qualtime-merge.hy3', 'E3-relaylimit-merge.hy3'];
test('demo: merge exports mark a swim barred from scoring with 999', { skip: barFiles.every((n) => existsSync(join(corpus, 'demo', n))) ? false : 'no demo export' }, () => {
  assert.deepEqual(bars(barFiles[0]), [['E2', '1', 2, '999'], ['E2', '2', 2, '999']]);
  assert.deepEqual(bars(barFiles[1]), []);
  assert.deepEqual(bars(barFiles[2]), [['E2', '1', 0, '999']]);
  assert.deepEqual(bars(barFiles[3]), [['F2', '3', 3, '999']]);
  const rec = parseHy3(readFileSync(join(corpus, 'demo', barFiles[2]))).records.find((r) => r.code === 'E2' && r.values.pointsPlace === '999');
  assert.match(rec.fields.find((f) => f.key === 'pointsPlace').meaning, /^Not allowed to score/);
});

// C1 exports: team A in the second region, then also in the second division of a
// divisions-by-team meet; team B made an exhibition team (and not eligible for points).
const c1a = join(corpus, 'demo', 'C1-region-points.hy3');
const c1b = join(corpus, 'demo', 'C1-division-exh.hy3');
test('demo: team region, division and status', { skip: existsSync(c1a) && existsSync(c1b) ? false : 'no demo export' }, () => {
  const teams = (f) => parseHy3(readFileSync(f)).records.filter((r) => r.code === 'C1').map((r) => [r.values.teamCode.trim(), r.values.status ?? '', r.values.division, r.values.region]);
  assert.deepEqual(teams(c1a), [['A', '', '0', '2'], ['B', '', '0', '0']]);
  assert.deepEqual(teams(c1b), [['A', '', '2', '2'], ['B', 'x', '0', '0']]);
  const b2 = parseHy3(readFileSync(c1b)).records.find((r) => r.code === 'B2');
  assert.equal(b2.values.meetType, '03');
});

// E1-division: a divisions-by-event meet with event 1 put in the second division, QRS.
const division = join(corpus, 'demo', 'E1-division.hy3');
test('demo: an event division by place and by code', { skip: existsSync(division) ? false : 'no demo export' }, () => {
  const e1 = parseHy3(readFileSync(division)).records.filter((r) => r.code === 'E1').map((r) => r.values);
  for (const v of e1) {
    const inDivision = String(v.eventNumber).trim() === '1';
    assert.equal(v.eventDivision, inDivision ? '2' : '0');
    assert.equal(v.divisionCode ?? '', inDivision ? 'QRS' : '');
  }
});

// TM-E1-92-*: Team Manager Lite entries with no time, then a typed custom time for swimmer 1,
// then the same with Do not include Entry Times, then a custom time for swimmer 2 as well.
const customFiles = ['baseline', 'custom', 'custom-notimes', 'custom-b'].map((n) => join(corpus, 'demo', `TM-E1-92-${n}.hy3`));
test('demo: Team Manager marks a custom entry time with C at E1 92', { skip: customFiles.every(existsSync) ? false : 'no demo export' }, () => {
  const marks = (f) => parseHy3(readFileSync(f)).records.filter((r) => r.code === 'E1').map((r) => (r.values.divisionCode ?? '').trim());
  assert.deepEqual(customFiles.map(marks), [['', '', ''], ['C', '', ''], ['', '', ''], ['C', 'C', '']]);
});

// D1-athlete-fields: Citizen Of set to CAN on one swimmer (and --- on another), and a
// competitor number of 777 on a third.
const athletes = join(corpus, 'demo', 'D1-athlete-fields.hy3');
test('demo: citizenship and competitor number', { skip: existsSync(athletes) ? false : 'no demo export' }, () => {
  const d1 = parseHy3(readFileSync(athletes)).records.filter((r) => r.code === 'D1').map((r) => [r.values.lastName.trim(), r.values.teamNumber, r.values.citizenship ?? '']);
  assert.deepEqual(d1.map((x) => x[0].slice(0, 5)), ['Last0', 'Last1', 'Last2', 'Last3']);
  assert.deepEqual(d1.map((x) => [x[1], x[2]]), [[1, '---'], [2, 'CAN'], [777, ''], [4, '']]);
});

// BCS-roster: a BCSSA meet with four swimmers, whose divisions the program works out from
// birth date and category. FMT-*: the same meet set to each national ID format in turn.
const bcs = join(corpus, 'demo', 'BCS-roster.hy3');
test('demo: BCSSA divisions and the national ID formats', { skip: existsSync(bcs) ? false : 'no demo export' }, () => {
  const recs = parseHy3(readFileSync(bcs)).records;
  assert.deepEqual(recs.filter((r) => r.code === 'D1').map((r) => r.values.leagueDivision), ['S4', 'O2', 'S6', 'O8']);
  assert.equal(recs.find((r) => r.code === 'B2').values.idFormat, '07');
  // Meet Manager 4.0Cf and 5.0Ca, the same four birth dates and categories
  for (const n of ['BC4', 'BC5']) {
    const d1 = parseHy3(readFileSync(join(corpus, 'demo', `${n}-roster.hy3`))).records.filter((r) => r.code === 'D1');
    assert.deepEqual(d1.map((r) => r.values.leagueDivision), ['S4', 'O2', 'S6', 'O8']);
  }
  const fmt = (n) => parseHy3(readFileSync(join(corpus, 'demo', `FMT-${n}.hy3`))).records.find((r) => r.code === 'B2').values.idFormat;
  assert.deepEqual(['SNZ', 'SSA', 'AUS', 'GBR'].map(fmt), ['02', '03', '04', '05']);
});

// E1-scr-alt: event 3 reset, then Last2's entry marked Alt and Last0's marked SCR. The
// scratched entry has no result and is left out of the export altogether.
const scrAlt = join(corpus, 'demo', 'E1-scr-alt.hy3');
test('demo: the alternate flag', { skip: existsSync(scrAlt) ? false : 'no demo export' }, () => {
  const p = parseHy3(readFileSync(scrAlt));
  const flagged = p.records.filter((r) => r.code === 'E1' && r.values.alternate === 'Y').map((r) => [r.values.abbr.trim(), String(r.values.eventNumber).trim()]);
  assert.deepEqual(flagged, [['Last2', '3']]);
  assert.ok(!p.records.some((r) => r.code === 'E1' && r.values.abbr.startsWith('Last0') && String(r.values.eventNumber).trim() === '3'));
});

// E2-dq-official: three officials set up, one DQ in event 4 called by the third.
const dqOfficial = join(corpus, 'demo', 'E2-dq-official.hy3');
test('demo: the official who made a DQ call', { skip: existsSync(dqOfficial) ? false : 'no demo export' }, () => {
  const e2 = parseHy3(readFileSync(dqOfficial)).records.filter((r) => r.code === 'E2').map((r) => r.values);
  const called = e2.filter((v) => (v.dqOfficial ?? '0') !== '0');
  assert.equal(called.length, 1);
  assert.equal(called[0].dqOfficial, '3');
  assert.equal(called[0].status, 'Q');
});

// ADV-*: one meet, 24 December 2026. 1 scored; 2 its Advancers file (top four); 3 one time
// cleared and typed again, not rescored; 4 a DQ by the official added last but first by name.
const adv = ['1-scored', '2-advancers', '3-unscored', '4-official'].map((n) => join(corpus, 'demo', `ADV-${n}.hy3`));
test('demo: advancers, alternate team fields, a lagging event status and the official ID', { skip: adv.every((f) => existsSync(f)) ? false : 'no demo export' }, () => {
  const [scored, advancers, unscored, official] = adv.map((f) => parseHy3(readFileSync(f)).records);
  const of = (records, code) => records.filter((r) => r.code === code).map((r) => r.values);
  assert.equal(identifyHy3(advancers).kind, 'entries');
  assert.deepEqual(of(advancers, 'E1').map((v) => [v.id, v.roundsFormat, v.qualifyingPlace]), [[1, 'U', 3], [2, 'U', 4], [3, 'U', 2], [5, 'U', 1]]);
  assert.deepEqual(of(scored, 'C2').map((v) => v.teamCode2), ['TSTAB']);
  assert.deepEqual(of(scored, 'C8').map((v) => v.alternateName), ['Sample Alternate']);
  assert.deepEqual([scored, unscored].map((r) => [...new Set(of(r, 'E1').map((v) => v.roundsFormat))]), [['S'], ['A']]);
  assert.deepEqual(of(unscored, 'E1').map((v) => v.points), of(scored, 'E1').map((v) => v.points));
  assert.deepEqual(of(official, 'E2').filter((v) => v.status === 'Q').map((v) => v.dqOfficial), ['3']);
});

// Event 2 has prelims, semifinals and finals; the second export has one finals time cleared.
const trials = ['HT-Trials-04', 'HT-Trials-04-final-seeded'].map((n) => join(corpus, 'demo', `${n}.hy3`));
test('demo: a seeded final in a three-round event reads 3', { skip: trials.every((f) => existsSync(f)) ? false : 'no demo export' }, () => {
  const status = trials.map((f) => new Set(parseHy3(readFileSync(f)).records.filter((r) => r.code === 'E1' && String(r.values.eventNumber).trim() === '2').map((r) => r.values.roundsFormat)));
  assert.deepEqual(status.map((s) => [...s]), [['C'], ['3']]);
});

test('demo-export: an edited copy keeps its length and passes the checksum', () => {
  const before = [withSum('A107Results'), withSum('D1M    1Test'), withSum('D1M    2Test')];
  const after = editLines(before, 'hy3', [{ record: 'D1', nth: 2, column: 125, text: 'Y' }]);
  assert.deepEqual(after.slice(0, 2), before.slice(0, 2));
  assert.equal(after[2][124], 'Y');
  assert.equal(after[2].length, 130);
  assert.equal(after[2].slice(128), hy3ChecksumDigits(after[2]));
});

test('demo-export: a diff names the field, ignores checksums and reports added lines', () => {
  const at = (body, col, v) => body.padEnd(col - 1) + v;
  const before = [withSum('A107Results'), withSum('C1TEST Test Team')];
  const after = [...before, withSum(at('C2', 113, 'TSTAB'))];
  assert.deepEqual(diffLines(before, before, 'hy3'), []);
  assert.match(diffLines(before, after, 'hy3')[0].text, /^added    C2 .*TSTAB/);
  const changed = [...before, withSum(at('C2', 113, 'OTHER'))];
  assert.deepEqual(diffLines(after, changed, 'hy3').map((d) => d.text), ["C2 113-117  [TSTAB] -> [OTHER]  Team's alternate abbreviation (rarely filled)"]);
});

// E2-dq2-*: event 6 as a 200 IM under the UK-ASA code set; 6A (medley relay order) on Pb1
// opened the Secondary DQ Code dialog and took 2F; 1D on Pa1 opened nothing.
const dq2 = ['baseline', '6a', 'control'].map((n) => join(corpus, 'demo', `E2-dq2-${n}.hy3`));
test('demo: a second infraction code on an individual swim', { skip: dq2.every(existsSync) ? false : 'no demo export' }, () => {
  const codes = (f) => {
    const recs = parseHy3(readFileSync(f)).records;
    return recs.filter((r) => r.code === 'E2' && String(recs[recs.indexOf(r) - 1].values.eventNumber).trim() === '6')
      .map((r) => [(r.values.dqCode ?? '').trim(), (r.values.dqCode2 ?? '').trim()]);
  };
  assert.deepEqual(dq2.map(codes), [[['', ''], ['', '']], [['', ''], ['6A', '2F']], [['1D', ''], ['6A', '2F']]]);
});

// E1-jd-points: event 1 finals scored, then JD points of 7 for Last2 and -1 (zero) for Last0.
const jdPoints = join(corpus, 'demo', 'E1-jd-points.hy3');
test("demo: judge's decision points override the scored points", { skip: existsSync(jdPoints) ? false : 'no demo export' }, () => {
  const p = parseHy3(readFileSync(jdPoints));
  const jd = Object.fromEntries(p.records.filter((r) => r.code === 'E1' && String(r.values.eventNumber).trim() === '1').map((r) => [r.values.abbr.trim(), [r.values.points, r.values.jdPoints]]));
  assert.deepEqual(jd.Last2, [4, 7]);
  assert.deepEqual(jd['Last0,'] ?? jd.Last0, [6, -1]);
  const ev1 = [...p.model.events.values()].find((e) => String(e.number).trim() === '1');
  const pts = Object.fromEntries(ev1.entries.map((e) => [e.name.split(',')[0], e.points]));
  assert.equal(pts.Last2, 7);
  assert.equal(pts.Last0, null);
  assert.equal(pts.Last1, 6);
});

// E1-flags: export 005 with one entry made a bonus entry and two given special indicators.
const flags = join(corpus, 'demo', 'E1-flags.hy3');
test('demo: bonus entries and special indicators', { skip: existsSync(flags) ? false : 'no demo export' }, () => {
  const e1 = parseHy3(readFileSync(flags)).records.filter((r) => r.code === 'E1');
  const marked = e1.filter((r) => r.values.bonus === 'Y' || r.values.special).map((r) => [String(r.values.eventNumber).trim(), r.values.bonus, r.values.special ?? '']);
  assert.deepEqual(marked, [['1', 'Y', ''], ['1', 'Y', ''], ['2', 'N', '*'], ['2', 'N', '*'], ['3', 'N', '#'], ['3', 'N', '#']]);
});

// E2-watch-*: a heat of a meet with timer results, exported before, after a watch time was
// typed and rejected on the Heat Malfunction screen, and after two were typed and accepted.
const heatWatch = ['baseline', 'reject', 'accept'].map((n) => join(corpus, 'demo', `E2-watch-${n}.hy3`));
test('demo: a heat adjustment keeps the pad time and the typed watch time', { skip: heatWatch.every(existsSync) ? false : 'no demo export' }, () => {
  const rows = (f) => parseHy3(readFileSync(f)).records
    .filter((r) => r.code === 'E2' && r.values.heatWatch)
    .map((r) => [r.values.time.seconds, r.values.padTime.seconds, r.values.heatWatch.seconds, r.values.adjStatus ?? ''])
    .sort((a, b) => a[0] - b[0]);
  const [baseline, rejected, accepted] = heatWatch.map(rows);
  assert.deepEqual(baseline, []);
  assert.deepEqual(rejected, [[1176.23, 1176.23, 1177, '']]);
  assert.deepEqual(accepted, [[1177, 1176.23, 1177, 'A'], [1218.12, 1217.35, 1218.13, 'A']]);
});

// F2-watch-*: the same three steps on a relay heat, where AdjStat sits at column 111.
const relayWatch = ['baseline', 'reject', 'accept'].map((n) => join(corpus, 'demo', `F2-watch-${n}.hy3`));
test('demo: a heat adjustment on a relay keeps the pad time and the typed watch time', { skip: relayWatch.every(existsSync) ? false : 'no demo export' }, () => {
  const rows = (f) => parseHy3(readFileSync(f)).records
    .filter((r) => r.code === 'F2' && r.values.heatWatch)
    .map((r) => [r.values.time.seconds, r.values.padTime.seconds, r.values.heatWatch.seconds, r.values.adjStatus ?? ''])
    .sort((a, b) => a[0] - b[0]);
  const [baseline, rejected, accepted] = relayWatch.map(rows);
  assert.deepEqual(baseline, []);
  assert.deepEqual(rejected, [[256.76, 256.76, 257.5, '']]);
  assert.deepEqual(accepted, [[257.5, 256.76, 257.5, 'A'], [270.49, 269.75, 270.5, 'A']]);
});

// E0-gen-*: a plain mixed relay, then a multi-age mixed relay with Gen M, then changed to X.
const genExports = ['m', 'x'].map((n) => join(corpus, 'demo', `E0-gen-${n}.hy3`));
test('demo: the event letter on a mixed relay follows its gender', { skip: genExports.every(existsSync) ? false : 'no demo export' }, () => {
  const relay = (f) => {
    const line = parseHy3(readFileSync(f)).records.filter((r) => r.code === 'F1').at(-1).raw;
    return [line[12], line.slice(38, 42).trim()];
  };
  assert.deepEqual(genExports.map(relay), [['M', '2B'], ['X', '2C']]);
});
