// File a Meet Manager test export under a name and report what it changed, field by field, so
// a one-setting test is read in one short listing instead of two files compared by eye.
//   node scripts/demo-export.mjs take <name> [--against <name>] [--from <folder or file>]
//       copy the newest .hy3/.zip export into sources/samples/{hy3,cl2}/demo/ as <name>
//   node scripts/demo-export.mjs diff <name> <name>
//   node scripts/demo-export.mjs show <name> <record> [field or start-length ...]
//   node scripts/demo-export.mjs open <name ...>
//       count the values in the open columns, without printing any swimmer
//   node scripts/demo-export.mjs edit <name> <new file> <record>:<column>=<text> ...
//       copy an export with columns changed and the checksums put right, for an import test;
//       <record>#2 changes only the second such record. Edited copies stay out of the demo folders.
// A name is a file in the demo folders without its extension, or a path. The export folder is
// C:/swmeets8, Meet Manager 8's default, unless --from says otherwise. Nothing is overwritten,
// only .hy3 and .cl2 are read out of a zip, and the program's databases are never opened.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { OPEN_COLUMNS, SAMPLES } from './corpus-files.mjs';
import { HY3_RECORDS } from '../src/lib/hy3/records.mjs';
import { CL2_RECORDS } from '../src/lib/cl2/records.mjs';
import { hy3ChecksumDigits } from '../src/lib/hy3/hy3.mjs';
import { cl2ChecksumDigits } from '../src/lib/cl2/cl2.mjs';
import { decodeText, toLines, zipEntries, zipRead } from '../src/lib/sdif/input.mjs';

const EXTS = ['hy3', 'cl2'];
const layoutOf = (ext) => (ext === 'hy3' ? HY3_RECORDS : CL2_RECORDS);
const linesOf = (bytes) => toLines(decodeText(bytes).text).lines.filter((l) => l.trim());
const demoPath = (name, ext) => join(SAMPLES, ext, 'demo', `${name}.${ext}`);
// The time of export and the checksums differ in every pair of exports.
const VOLATILE = /^(created|createdTime|checksum\w*)$/;

/** Give each line a key that stays put when other lines come and go. */
export function keyed(lines, ext) {
  let context = '';
  const seen = new Map();
  return lines.map((raw) => {
    const code = raw.slice(0, 2);
    const col = (start, len) => raw.slice(start - 1, start - 1 + len).trim();
    let own = null;
    if (ext === 'hy3') {
      if (code === 'C1') own = col(3, 5);
      else if (code === 'D1') own = `${col(4, 5)} ${col(9, 20)}`;
      else if (code === 'E1') own = `${col(4, 5)} ${col(9, 5)} event ${col(39, 4)}`;
      else if (code === 'F1') own = `${col(3, 5)} ${col(8, 1)} event ${col(39, 4)}`;
    } else if (code === 'C1') own = col(12, 6);
    else if (code === 'D0') own = `${col(12, 28)} event ${col(73, 4)}`;
    if (own != null) context = own;
    // Results are told apart by round, everything else by its order under the same parent.
    const base = `${code} ${context}${ext === 'hy3' && /^[EF]2$/.test(code) ? ` round ${col(3, 1)}` : ''}`.trim();
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { key: n > 1 ? `${base} (${n})` : base, code, raw };
  });
}

/** Changed columns of two versions of a line, by field; columns no field covers are listed too. */
export function changedFields(a, b, layout) {
  const width = Math.max(a.length, b.length);
  const [x, y] = [a.padEnd(width), b.padEnd(width)];
  const left = new Set();
  for (let i = 0; i < width; i++) if (x[i] !== y[i]) left.add(i + 1);
  const out = [];
  for (const [start, len, key, label] of layout?.fields ?? []) {
    const cut = (s) => s.slice(start - 1, start - 1 + len);
    let hit = false;
    for (let c = start; c < start + len; c++) hit = left.delete(c) || hit;
    if (hit && !VOLATILE.test(key)) out.push({ start, len, label, from: cut(x), to: cut(y) });
  }
  const loose = [...left].sort((p, q) => p - q);
  for (let i = 0, j; i < loose.length; i = j) {
    for (j = i + 1; loose[j] === loose[j - 1] + 1; ) j++;
    const [start, len] = [loose[i], j - i];
    out.push({ start, len, label: 'no field covers this', from: x.substr(start - 1, len), to: y.substr(start - 1, len) });
  }
  return out.sort((p, q) => p.start - q.start);
}

export function diffLines(before, after, ext) {
  const [a, b] = [keyed(before, ext), keyed(after, ext)];
  const old = new Map(a.map((r) => [r.key, r]));
  const now = new Set(b.map((r) => r.key));
  const groups = new Map();
  const add = (text, key) => groups.set(text, [...(groups.get(text) ?? []), key]);
  for (const r of b) {
    const was = old.get(r.key);
    if (!was) add(`added    ${r.raw.trimEnd()}`, r.key);
    else
      for (const f of changedFields(was.raw, r.raw, layoutOf(ext)[r.code])) {
        const cols = f.len > 1 ? `${f.start}-${f.start + f.len - 1}` : `${f.start}`;
        add(`${r.code} ${cols}  [${f.from}] -> [${f.to}]  ${f.label}`, r.key);
      }
  }
  for (const r of a) if (!now.has(r.key)) add(`removed  ${r.raw.trimEnd()}`, r.key);
  return [...groups].map(([text, keys]) => ({ text, keys }));
}

function printDiff(from, to) {
  let compared = 0;
  for (const ext of EXTS) {
    const [p, q] = [locate(from, ext), locate(to, ext)];
    if (!p || !q) continue;
    compared++;
    const rows = diffLines(linesOf(readFileSync(p)), linesOf(readFileSync(q)), ext);
    console.log(`${ext.toUpperCase()}: ${basename(p)} -> ${basename(q)}${rows.length ? '' : ': no change'}`);
    for (const { text, keys } of rows) console.log(`  ${text}\n      ${keys.length > 4 ? `${keys.slice(0, 3).join('; ')} and ${keys.length - 3} more` : keys.join('; ')}`);
  }
  if (!compared) fail(`${from} and ${to} have no file type in common`);
}

function locate(name, ext) {
  if (/\.\w+$/.test(name) && existsSync(name)) return extname(name).toLowerCase() === `.${ext}` ? resolve(name) : null;
  return existsSync(demoPath(name, ext)) ? demoPath(name, ext) : null;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

async function take(name, from) {
  if (!/^[\w-]+$/.test(name)) fail('name the test with letters, digits, - and _ only');
  let file = from;
  if (statSync(from).isDirectory()) {
    // Backups are zips too, but hold a database; only exports are listed.
    const found = readdirSync(from)
      .filter((f) => /\.(hy3|zip)$/i.test(f) && !/bkup|backup/i.test(f))
      .map((f) => join(from, f))
      .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
    if (!found.length) fail(`no export in ${from}`);
    file = found[0];
  }
  const bytes = readFileSync(file);
  const members = [];
  if (/\.zip$/i.test(file)) {
    for (const e of zipEntries(bytes)) {
      const ext = extname(e.name).slice(1).toLowerCase();
      if (EXTS.includes(ext)) members.push([ext, await zipRead(bytes, e)]);
    }
  } else members.push([extname(file).slice(1).toLowerCase(), bytes]);
  if (!members.length) fail(`${file} holds no .hy3 or .cl2`);
  for (const [ext] of members) if (existsSync(demoPath(name, ext))) fail(`${name}.${ext} is already in the demo folder; choose another name`);
  for (const [ext, data] of members) {
    mkdirSync(join(SAMPLES, ext, 'demo'), { recursive: true });
    writeFileSync(demoPath(name, ext), data);
  }
  console.log(`${basename(file)} (${statSync(file).mtime.toLocaleString()}) -> ${name}.{${members.map(([ext]) => ext).join(',')}}`);
}

function show(name, code, wanted) {
  for (const ext of EXTS) {
    const p = locate(name, ext);
    if (!p) continue;
    const fields = layoutOf(ext)[code]?.fields ?? [];
    for (const r of keyed(linesOf(readFileSync(p)), ext).filter((x) => x.code === code)) {
      const cells = wanted.map((w) => {
        const range = /^(\d+)-(\d+)$/.exec(w);
        const f = range ? [Number(range[1]), Number(range[2])] : fields.find((x) => x[2] === w);
        return `${w}=[${f ? r.raw.padEnd(160).substr(f[0] - 1, f[1]) : '?'}]`;
      });
      console.log(`${ext} ${r.key}  ${cells.join(' ') || r.raw.trimEnd()}`);
    }
  }
}

function openColumns(name) {
  for (const ext of EXTS) {
    const p = locate(name, ext);
    if (!p) continue;
    const lines = linesOf(readFileSync(p));
    const cells = OPEN_COLUMNS[ext].map(([label, codes, start, len]) => {
      const count = {};
      for (const l of lines) if (codes.includes(l.slice(0, 2))) count[l.substr(start - 1, len)] = (count[l.substr(start - 1, len)] ?? 0) + 1;
      return `${label} ${Object.entries(count).map(([v, n]) => `[${v}] ${n}`).join(' ') || '-'}`;
    });
    console.log(`${basename(p)}: ${cells.join('; ')}`);
  }
}

/** Overwrite columns of chosen records and rebuild the checksum of each line changed. */
export function editLines(lines, ext, edits) {
  const seen = {};
  return lines.map((line) => {
    const code = line.slice(0, 2);
    seen[code] = (seen[code] ?? 0) + 1;
    let out = line;
    for (const { record, nth, column, text } of edits) {
      if (record === code && (!nth || nth === seen[code])) out = out.slice(0, column - 1) + text + out.slice(column - 1 + text.length);
    }
    if (out === line) return line;
    return ext === 'hy3' ? out.slice(0, 128) + hy3ChecksumDigits(out) : out.slice(0, 158) + cl2ChecksumDigits(out);
  });
}

function edit(name, target, specs) {
  const ext = extname(target).slice(1).toLowerCase();
  const from = EXTS.includes(ext) && locate(name, ext);
  if (!from) fail(`no .${ext} export called ${name}`);
  if (existsSync(target)) fail(`${target} exists; choose another name`);
  if (resolve(target).startsWith(resolve(SAMPLES))) fail('keep edited copies out of sources/samples, where the surveys would count them');
  const edits = specs.map((spec) => {
    const m = /^(\w\d)(?:#(\d+))?:(\d+)=(.+)$/.exec(spec) ?? fail(`cannot read ${spec}`);
    return { record: m[1].toUpperCase(), nth: Number(m[2] ?? 0), column: Number(m[3]), text: m[4] };
  });
  const before = linesOf(readFileSync(from));
  const after = editLines(before, ext, edits);
  writeFileSync(target, Buffer.from(after.join('\r\n') + '\r\n', 'latin1'));
  console.log(`${target}: ${after.filter((l, i) => l !== before[i]).length} of ${after.length} lines changed`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const option = (flag) => {
    const i = args.indexOf(flag);
    return i < 0 ? null : args.splice(i, 2)[1];
  };
  const [against, from] = [option('--against'), option('--from') ?? 'C:/swmeets8'];
  const [command, ...rest] = args;
  if (command === 'take' && rest.length === 1) {
    await take(rest[0], from);
    if (against) printDiff(against, rest[0]);
  } else if (command === 'diff' && rest.length === 2) printDiff(...rest);
  else if (command === 'show' && rest.length >= 2) show(rest[0], rest[1].toUpperCase(), rest.slice(2));
  else if (command === 'open' && rest.length) rest.forEach(openColumns);
  else if (command === 'edit' && rest.length >= 3) edit(rest[0], rest[1], rest.slice(2));
  else fail('usage: demo-export.mjs take <name> [--against <name>] [--from <path>] | diff <a> <b> | show <name> <record> [field or start-length ...] | open <name ...> | edit <name> <file> <record>:<column>=<text> ...');
}
