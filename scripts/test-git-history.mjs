// Tests for the one-pass git dates. Run: node --test scripts/test-git-history.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileHistory, parseHistory } from '../src/lib/git-history.mjs';

/** Log text in the form fileHistory() asks git for, newest commit first. */
const log = (...commits) =>
  commits.map(([date, subject, ...changes]) => `\x01${date}\t${subject}\n\n${changes.join('\n')}\n`).join('');

test('a file has the dates of its first and last commits', () => {
  const files = parseHistory(log(['d3', 'Edit', 'M\ta.md'], ['d2', 'Edit', 'M\ta.md'], ['d1', 'Add', 'A\ta.md']));
  assert.deepEqual(files.get('a.md'), { added: 'd1', updated: 'd3' });
});

test('a moved file keeps the dates from its earlier paths', () => {
  const files = parseHistory(
    log(['d4', 'Move', 'R100\tb.md\tc.md'], ['d3', 'Move', 'R090\ta.md\tb.md'], ['d1', 'Add', 'A\ta.md']),
  );
  assert.deepEqual(files.get('c.md'), { added: 'd1', updated: 'd4' });
  assert.equal(files.has('a.md'), false);
});

test('a structural commit is not an update, unless the file has no other', () => {
  const move = 'Reorganize wiki sections by purpose';
  const files = parseHistory(log(['d3', move, 'R100\ta.md\tb.md', 'A\tnew.md'], ['d1', 'Add', 'A\ta.md']));
  assert.deepEqual(files.get('b.md'), { added: 'd1', updated: 'd1' });
  assert.deepEqual(files.get('new.md'), { added: 'd3', updated: 'd3' });
});

test('a new file does not take the history of a moved one that had its path', () => {
  const files = parseHistory(
    log(['d3', 'Add', 'A\ta.md'], ['d2', 'Move', 'R100\ta.md\tb.md'], ['d1', 'Add', 'A\ta.md']),
  );
  assert.deepEqual(files.get('b.md'), { added: 'd1', updated: 'd2' });
});

test('a file removed and put back keeps its oldest date', () => {
  const files = parseHistory(log(['d3', 'Restore', 'A\ta.md'], ['d2', 'Remove', 'D\ta.md'], ['d1', 'Add', 'A\ta.md']));
  assert.deepEqual(files.get('a.md'), { added: 'd1', updated: 'd3' });
});

test('deleted and unknown files have no dates', () => {
  assert.equal(parseHistory(log(['d2', 'Remove', 'D\ta.md'], ['d1', 'Add', 'A\ta.md'])).has('a.md'), false);
  assert.deepEqual(fileHistory('no/such/file.md'), { added: '', updated: '' });
  assert.deepEqual(fileHistory(undefined), { added: '', updated: '' });
});
