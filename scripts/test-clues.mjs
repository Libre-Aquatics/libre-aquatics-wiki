// Tests for the notes the readers show above a file: the "please email us" one and its clue
// finder, and the line saying a sample file has one planted fault.
// Run: node --test scripts/test-clues.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findClues, clueEmail, clueLine, CLUE_EMAIL } from '../src/lib/sdif/clues.mjs';
import { parseHy3, validateHy3, hy3ChecksumDigits } from '../src/lib/hy3/hy3.mjs';
import { parseCl2, validateCl2, cl2ChecksumDigits } from '../src/lib/cl2/cl2.mjs';
import { parseSdif } from '../src/lib/sdif/parse.mjs';
import { validateSdif } from '../src/lib/sdif/validate.mjs';

const asset = (name) => readFileSync(new URL(`../public/assets/${name}`, import.meta.url)).toString('latin1');
const hy3 = asset('hy3-sample.hy3').split(/\r?\n/).filter(Boolean);
const cl2 = asset('cl2-sample.cl2').split(/\r?\n/).filter(Boolean);
const FORMAT = { hy3: [128, 128, hy3ChecksumDigits], cl2: [156, 158, cl2ChecksumDigits] };

/** Copy the lines with `value` put at a column of the first record of one type. */
function put(lines, format, code, column, value, { keepChecksum = false } = {}) {
  const i = lines.findIndex((l) => l.startsWith(code));
  assert.ok(i >= 0, `the sample has a ${code}`);
  const [, body, digits] = FORMAT[format];
  const l = lines[i];
  let next = l.slice(0, column - 1) + value + l.slice(column - 1 + value.length);
  if (!keepChecksum) next = next.slice(0, body) + digits(next);
  return lines.with(i, next);
}
const cluesOf = (lines, format, as = format) => {
  const parse = { hy3: parseHy3, cl2: parseCl2, sdif: parseSdif }[as];
  return findClues(parse(lines.join('\r\n')).records, as);
};

test('clues: the sample files give none', () => {
  assert.deepEqual(cluesOf(hy3, 'hy3'), []);
  assert.deepEqual(cluesOf(cl2, 'cl2'), []);
  assert.deepEqual(findClues(parseSdif(asset('sdif-sample.sd3')).records, 'sdif'), []);
  assert.deepEqual(findClues([], 'hy3'), []);
});

test('clues: a value in each open column is one, and the usual values are not', () => {
  for (const [code, column, value, usual] of [['E2', 17, '  12', '   0'], ['D1', 103, '  7', '  0'], ['D1', 125, 'Y', 'N']]) {
    const [c, ...rest] = cluesOf(put(hy3, 'hy3', code, column, value), 'hy3');
    assert.equal(rest.length, 0);
    assert.equal(c.kind, 'open');
    assert.match(clueLine(c), new RegExp(`^${code} columns? ${column}\\b.*"${value.trim()}".*on 1 line$`));
    assert.deepEqual(cluesOf(put(hy3, 'hy3', code, column, usual), 'hy3'), []);
  }
  assert.match(cluesOf(put(cl2, 'cl2', 'E0', 153, 'F'), 'cl2')[0].text, /^E0 column 153 holds "F"/);
  assert.deepEqual(cluesOf(put(cl2, 'cl2', 'E0', 153, 'X'), 'cl2'), []);
});

test('clues: a CL2 opened in the SDIF reader is checked as a CL2', () => {
  assert.equal(cluesOf(put(cl2, 'cl2', 'E0', 153, 'F'), 'cl2', 'sdif').length, 1);
});

test('clues: a line that fails its checksum is ignored', () => {
  assert.deepEqual(cluesOf(put(hy3, 'hy3', 'D1', 125, 'Y', { keepChecksum: true }), 'hy3'), []);
});

test('clues: unlabelled columns, new record types and new Hy-Tek codes', () => {
  const [c] = cluesOf(put(hy3, 'hy3', 'D1', 107, 'SMITH'), 'hy3');
  assert.equal(c.kind, 'column');
  assert.match(c.text, /^D1 columns 107-111 are filled in/);
  const added = (body) => [...hy3, body.padEnd(128) + hy3ChecksumDigits(body.padEnd(128))];
  assert.equal(cluesOf(added('X9 something'), 'hy3')[0].kind, 'record');
  assert.deepEqual(cluesOf(added('B3'), 'hy3'), [], 'a blank B3 is nothing new');
  assert.equal(cluesOf(put(hy3, 'hy3', 'B2', 95, '88'), 'hy3')[0].kind, 'code');
  assert.deepEqual(cluesOf(put(hy3, 'hy3', 'B2', 97, 'AG'), 'hy3'), []);
});

test('clues: the email goes to the site address and carries nothing personal', () => {
  const lines = put(put(hy3, 'hy3', 'D1', 107, 'SMITH'), 'hy3', 'D1', 125, 'Y');
  const parsed = parseHy3(lines.join('\r\n'), { fileName: 'Secret Meet.hy3' });
  const about = { ...parsed.hy3, program: 'Jane Smith Timing', programVersion: 'Jane Smith' };
  const mail = clueEmail(findClues(parsed.records, 'hy3'), 'hy3', about);
  assert.ok(mail.href.startsWith(`mailto:${CLUE_EMAIL}?subject=`));
  assert.match(mail.text, /D1 column 125 holds "Y"/);
  for (const s of parsed.model.swimmers.values()) assert.ok(!mail.text.includes(s.record.values.lastName), 'no swimmer name');
  for (const word of ['SMITH', 'Smith', 'Secret', parsed.model.meet.values.name]) assert.ok(!mail.text.includes(word), word);
  assert.equal(decodeURIComponent(mail.href.split('&body=')[1]), mail.text);
});

test('clues: a long list is cut so the link stays short enough for mail programs', () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ kind: 'column', text: `D1 column ${i + 3} is filled in, and the reader has no meaning for it`, lines: 9, line: 1 }));
  const mail = clueEmail(many, 'hy3', null);
  assert.match(mail.text, /and 32 more/);
  assert.ok(mail.href.length < 2000, `${mail.href.length} characters`);
});

test('samples: each has exactly one fault, as the reader says when it opens one', () => {
  for (const [name, parse, validate] of [['sdif-sample.sd3', parseSdif, validateSdif], ['cl2-sample.cl2', parseCl2, validateCl2], ['hy3-sample.hy3', parseHy3, validateHy3]]) {
    const { summary } = validate(parse(asset(name)));
    assert.equal(summary.error + summary.warning, 1, name);
  }
});
