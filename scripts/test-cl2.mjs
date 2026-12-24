// Tests for the CL2 reader library. Run: node --test scripts/test-cl2.mjs
// The corpus tests read every .cl2 under $CL2_CORPUS (default sources/samples/cl2/, which
// is gitignored because real files carry swimmers' personal data) and skip when it is
// absent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCl2, validateCl2, cl2ChecksumDigits, expectedPrefixes, identifyCl2, rosterCsv } from '../src/lib/cl2/cl2.mjs';
import { CL2_RECORDS } from '../src/lib/cl2/records.mjs';
import { cp1252Byte } from '../src/lib/sdif/input.mjs';

const sample = readFileSync(new URL('../public/assets/cl2-sample.cl2', import.meta.url));
const parsed = parseCl2(sample, { fileName: 'cl2-sample.cl2' });

test('layouts: CL2 fields lie inside the record and do not overlap', () => {
  for (const [code, { fields }] of Object.entries(CL2_RECORDS)) {
    let end = 2;
    for (const [start, len, key] of fields) {
      assert.ok(start > end, `${code}.${key} starts at ${start}, overlapping up to ${end}`);
      assert.ok(start + len - 1 <= 160, `${code}.${key} runs past column 160`);
      end = start + len - 1;
    }
    assert.deepEqual(fields.at(-1).slice(0, 3), [159, 2, 'checksum']);
  }
});

test('checksum: the worked example published in 2010 gives " N42"', () => {
  // The A0 line from the 2010 post, restored to 160 characters (docs/software/file-formats/cl2.md).
  const line =
    'A01V3      02Meet Results                  Hy-Tek, Ltd         WMM 3.0Cl Hy-Tek, Ltd         866-456-511112052009                                    MM40    N42';
  assert.equal(line.length, 160);
  assert.equal(cl2ChecksumDigits(line), '42');
});

test('checksum: sums Windows-1252 bytes, not Unicode code points', () => {
  assert.equal(cp1252Byte('€'), 0x80);
  assert.equal(cp1252Byte('Š'), 0x8a);
  assert.equal(cp1252Byte('ñ'), 0xf1);
  assert.equal(cp1252Byte('A'), 0x41);
  // A line with "Š" (U+0160, byte 0x8A) must be summed as 0x8A.
  const base = 'D01  ' + 'Šimić, Ana'.padEnd(151);
  const bytes = [...base].reduce((n, c) => n + cp1252Byte(c), 0);
  const n = String(Math.floor(bytes / 19) + 211).slice(-2);
  assert.equal(cl2ChecksumDigits(base), n[1] + n[0]);
});

test('prefix rule: D0 in results "NN" (or "YN"), everything else " N"', () => {
  assert.deepEqual(expectedPrefixes('results', 'D0'), ['NN', 'YN']);
  assert.deepEqual(expectedPrefixes('results', 'G0'), [' N']);
  assert.deepEqual(expectedPrefixes('entries', 'D0'), [' N']);
  assert.deepEqual(expectedPrefixes('roster', 'D0'), [' N']);
});

test('sample: identified, decoded and checked', () => {
  assert.equal(parsed.cl2.kind, 'results');
  assert.equal(parsed.cl2.tag, 'MM40');
  assert.equal(parsed.cl2.checksums.lines, 25);
  assert.equal(parsed.cl2.checksums.passed, 24);
  const d0 = parsed.records.find((r) => r.code === 'D0');
  assert.equal(d0.values.lsc, 'CO');
  assert.equal(d0.values.classYear, 'FR');
  assert.equal(d0.fields.find((f) => f.key === 'classYear').note, 'CL2 extension');
  const report = validateCl2(parsed);
  const errors = report.findings.filter((f) => f.level === 'error');
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, /fail the CL2 checksum/);
  assert.equal(errors[0].line, 6);
  assert.ok(!report.findings.some((f) => /future use/.test(f.message)), 'CL2 columns are not reported as future use');
});

test('a plain SDIF file is told apart from a CL2', () => {
  const sd3 = readFileSync(new URL('../public/assets/sdif-sample.sd3', import.meta.url));
  const p = parseCl2(sd3, { fileName: 'sdif-sample.sd3' });
  assert.ok(validateCl2(p).findings.some((f) => f.level === 'error' && /plain SDIF/.test(f.message)));
});

test('identify: writers and kinds from the A0 record', () => {
  const rec = (values) => [{ code: 'A0', values }];
  assert.equal(identifyCl2(rec({ fileCode: '02', softwareVersion: 'WMM 8.0Fh', formatTag: 'MM40' })).program, 'Hy-Tek Meet Manager');
  assert.equal(identifyCl2(rec({ fileCode: '02', contactName: 'swimcloud.com, LLC', formatTag: 'MM40' })).program, 'SwimCloud');
  const tm = identifyCl2(rec({ fileCode: '20', fileLabel: 'Swimmers Only', softwareVersion: '8.0D', formatTag: 'TM43' }));
  assert.equal(tm.program, 'Hy-Tek Team Manager');
  assert.equal(tm.kind, 'roster');
  assert.equal(identifyCl2(rec({ fileCode: '20', fileLabel: 'Meet Entries', formatTag: 'TM41' })).kind, 'entries');
});

// ---- Corpus of real files, when present -------------------------------------------

const corpus = process.env.CL2_CORPUS ?? fileURLToPath(new URL('../sources/samples/cl2/', import.meta.url));
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.cl2$/i.test(name)) files.push(p);
  }
};
if (existsSync(corpus)) walk(corpus);

test('corpus: every real file parses, identifies and passes its checksums', { skip: files.length ? false : `no CL2 corpus at ${corpus}` }, () => {
  for (const f of files) {
    const p = parseCl2(readFileSync(f), { fileName: f });
    assert.ok(p.records.length > 2, `${f}: no records`);
    assert.equal(p.records[0].code, 'A0', `${f}: first record`);
    assert.notEqual(p.cl2.kind, 'other', `${f}: kind not identified`);
    assert.notEqual(p.cl2.program, 'Unknown program', `${f}: writer not identified`);
    const { lines, passed } = p.cl2.checksums;
    // Published test fixtures had their A0 contact details replaced, so their A0 line
    // no longer matches its checksum; every other line must.
    const failed = p.cl2Detail.digitsFailed.filter((r) => r.code !== 'A0');
    assert.equal(failed.length, 0, `${f}: ${lines - passed} of ${lines} lines fail the checksum`);
    assert.equal(p.cl2Detail.prefixFailed.length, 0, `${f}: checksum prefixes break the rule`);
    validateCl2(p);
    if (p.cl2.kind === 'roster') assert.ok(rosterCsv(p.model).split('\r\n').length > 2);
  }
});

test('corpus: F0 columns 13-14 repeat the relay event number', { skip: files.length ? false : 'no CL2 corpus' }, () => {
  let seen = 0;
  for (const f of files) {
    let event = '';
    for (const line of readFileSync(f, 'latin1').split(/\r?\n/)) {
      if (line.startsWith('E0')) event = line.slice(26, 29).trim();
      if (line.startsWith('F0') && line.slice(12, 14).trim()) {
        assert.equal(line.slice(12, 14).trim(), event, `${f}: ${line.slice(0, 40)}`);
        seen++;
      }
    }
  }
  assert.ok(seen > 0);
});
