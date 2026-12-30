// First and last commit dates of every file, read from git in one pass. Asking git
// about each article separately took over half the build. Plain JavaScript because
// astro.config.mjs uses it for the sitemap, before Astro's TypeScript pipeline exists.
// CI must check out with fetch-depth: 0, or the history is cut short.
import { execFileSync } from 'node:child_process';

// Commits that only move pages and rewrite their links. They touch hundreds of
// articles without changing what any of them says, so they do not count as an
// update; otherwise one would fill the Recent changes page, the feed and the
// Main Page. Matched by subject prefix.
const STRUCTURAL_COMMIT = /^Reorganize wiki sections\b/;

/**
 * Dates by current path from `git log --name-status` output, newest commit first,
 * where each commit starts with \x01, its ISO date, a tab and its subject. Renames
 * are followed backwards, so a moved file keeps the dates from its earlier paths.
 * @param {string} log
 * @returns {Map<string, { added: string, updated: string }>}
 */
export function parseHistory(log) {
  /** @type {Map<string, { added: string, updated: string, latest: string }>} */
  const files = new Map();
  // The path a file had at this point in the history, to its current path. null marks
  // a path whose file was later deleted.
  const current = new Map();
  let date = '';
  let structural = false;
  for (const line of log.split('\n')) {
    if (line.startsWith('\x01')) {
      const tab = line.indexOf('\t');
      date = line.slice(1, tab);
      structural = STRUCTURAL_COMMIT.test(line.slice(tab + 1));
      continue;
    }
    if (!line) continue;
    const [status, ...paths] = line.split('\t');
    const path = paths[paths.length - 1];
    if (!current.has(path)) current.set(path, status === 'D' ? null : path);
    const now = current.get(path);
    if (now === null) continue;
    const entry = files.get(now) ?? { added: '', updated: '', latest: date };
    files.set(now, entry);
    if (!entry.updated && !structural) entry.updated = date;
    // The oldest addition wins, for a file that was removed and put back.
    if (status === 'A') entry.added = date;
    if (status.startsWith('R')) {
      current.delete(path);
      current.set(paths[0], now);
    }
  }
  // A file touched only by structural commits still needs a date.
  return new Map(
    [...files].map(([path, { added, updated, latest }]) => [path, { added, updated: updated || latest }]),
  );
}

let history;

/**
 * Commit dates of a file, given its path from the repository root. Both are ''
 * when git is unavailable or has no commit for the file. The history is read once
 * per process.
 * @param {string | undefined} filePath
 * @returns {{ added: string, updated: string }}
 */
export function fileHistory(filePath) {
  if (!history) {
    try {
      history = parseHistory(
        execFileSync(
          'git',
          // -l raises the rename limit, which a bulk move could otherwise exceed.
          ['-c', 'core.quotepath=off', 'log', '-M', '-l10000', '--name-status', '--format=%x01%cI%x09%s'],
          { encoding: 'utf8', maxBuffer: 1024 ** 3 },
        ),
      );
    } catch {
      history = new Map();
    }
  }
  return history.get((filePath ?? '').replaceAll('\\', '/')) ?? { added: '', updated: '' };
}
