// Reading a maintenance block out of an article. Shared by the data endpoint
// (src/pages/maintenance.json.ts), the build check (scripts/check-links.mjs) and
// the copying checks, so they cannot disagree about what a block means.
import { INTERVAL_IDS } from './intervals.mjs';
import { SUPPLY_IDS } from './supplies.mjs';

const withoutComments = (body) => body.replace(/<!--[\s\S]*?-->/g, '');

/** Footnote definitions in an article body: id -> { text, url }. */
export function parseFootnotes(body) {
  const notes = new Map();
  const lines = withoutComments(body).split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\[\^([a-z0-9-]+)\]:\s*(.*)$/i);
    if (!m) continue;
    let raw = m[2];
    while (i + 1 < lines.length && /^\s{2,}\S/.test(lines[i + 1])) raw += ' ' + lines[++i].trim();
    const url = raw.match(/\]\((https?:\/\/[^)\s]+)\)/)?.[1] ?? '';
    const text = raw
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/`([^`]*)`/g, '$1')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\.$/, '');
    notes.set(m[1], { text, url, year: sourceYear(text) });
  }
  return notes;
}

const MONTH = String.raw`(?:January|February|March|April|May|June|July|August|September|October|November|December)`;
const YEAR = String.raw`(?:19[5-9]\d|20[0-4]\d)`;
const AFTER_MONTH = new RegExp(String.raw`${MONTH}(?:[–-]${MONTH})?,? (${YEAR})\b`);
const REV_YEAR = new RegExp(String.raw`\bRev(?:ision)?\.? ?(${YEAR})(?:\d{2}){1,2}\b`, 'i');
const REV_MONTH_YEAR = /\bRev(?:ision)?\.? ?(\d{2})\/?(\d{2})\b/i;
const ALGE_VERSION = /\bE-?(\d{2})-?\d{2}-?\d{2}\b/;
const LONE_YEAR = new RegExp(String.raw`(?:^|[(,;–]\s*|\bdated |© ?)(${YEAR})\b(?![-\w])`);

/**
 * The year a cited document is dated, read from its footnote text, or '' when the
 * text gives none. In order of trust: a revision code (CTS "Rev. 202202", "Rev. 0698"
 * as month and year, "Rev 07/24"; ALGE "E24-08-29", "E-020222"), which beats any other
 * date in the note such as an addendum's; a year after a month name; a year standing
 * alone after a bracket, comma, dash or "dated". A year that is part of a name, as in
 * "OmniSport 2000" or "PC-2001", is not read.
 */
export function sourceYear(text) {
  const full = (yy) => String(Number(yy) >= 50 ? 1900 + Number(yy) : 2000 + Number(yy));
  let m = text.match(REV_YEAR);
  if (m) return m[1];
  m = text.match(REV_MONTH_YEAR);
  if (m && Number(m[1]) >= 1 && Number(m[1]) <= 12) return full(m[2]);
  m = text.match(ALGE_VERSION);
  if (m) return full(m[1]);
  m = text.match(AFTER_MONTH);
  if (m) return m[1];
  m = text.match(LONE_YEAR);
  return m ? m[1] : '';
}

/** Problems with an article's `maintenance:` value, as messages. Empty when it is sound. */
export function maintenanceProblems(maintenance, body) {
  if (maintenance === undefined || maintenance === 'none') return [];
  if (maintenance && typeof maintenance === 'object' && !Array.isArray(maintenance)) {
    return typeof maintenance.needs === 'string' && maintenance.needs.trim()
      ? []
      : ['maintenance must be "none", a list of tasks, or needs: the document wanted'];
  }
  if (!Array.isArray(maintenance) || maintenance.length === 0) {
    return ['maintenance must be "none" or a list of tasks'];
  }
  const notes = parseFootnotes(body);
  // A footnote that no text refers to is dropped from the rendered page, so a
  // task may only cite one the article itself uses.
  const used = new Set(
    [...withoutComments(body).matchAll(/\[\^([a-z0-9-]+)\](?!:)/gi)].map((m) => m[1]),
  );
  const problems = [];
  maintenance.forEach((t, i) => {
    const at = `maintenance task ${i + 1}`;
    const intervals = Array.isArray(t?.intervals) ? t.intervals : [];
    const cites = Array.isArray(t?.cite) ? t.cite : [];
    if (typeof t?.task !== 'string' || !t.task.trim()) problems.push(`${at} has no task text`);
    if (intervals.length === 0) problems.push(`${at} has no intervals list`);
    if (t?.when !== undefined && (typeof t.when !== 'string' || !t.when.trim())) {
      problems.push(`${at} has an empty when`);
    }
    if (cites.length === 0) problems.push(`${at} has no cite list`);
    for (const id of intervals) {
      if (!INTERVAL_IDS.includes(id)) problems.push(`${at} uses unknown interval "${id}"`);
    }
    for (const id of t?.supplies ?? []) {
      if (!SUPPLY_IDS.includes(id)) problems.push(`${at} uses unknown supply "${id}"`);
    }
    for (const id of cites) {
      if (!notes.has(id)) problems.push(`${at} cites [^${id}], which the article does not define`);
      else if (!used.has(id)) problems.push(`${at} cites [^${id}], which the article text never uses`);
    }
  });
  return problems;
}

/**
 * Front matter with everything blanked except maintenance task and note text, for
 * the copying checks: that text is prose and can be lifted from a manual like any
 * other. Blanking rather than deleting keeps character offsets, which
 * triage-copying.mjs needs for line numbers.
 */
export function blankFrontMatter(text) {
  return text.replace(/^---[\s\S]*?^---/m, (block) => {
    const blank = (s) => s.replace(/[^\n\r]/g, ' ');
    let inBlock = false;
    let keep = false;
    return block
      .split('\n')
      .map((line) => {
        if (/^[a-z]/i.test(line)) {
          inBlock = /^maintenance:/i.test(line);
          keep = false;
          return blank(line);
        }
        if (!inBlock) return blank(line);
        const key = line.match(/^(\s*(?:-\s+)?)([a-z]+):/i);
        if (key) {
          keep = /^(task|note|when|needs)$/i.test(key[2]);
          return keep ? ' '.repeat(key[0].length) + line.slice(key[0].length) : blank(line);
        }
        return keep && line.trim() !== '---' ? line : blank(line);
      })
      .join('\n');
  });
}
