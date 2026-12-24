// Tally, across every HY3 and CL2 in the corpus (sources/samples/, gitignored, zips included):
// the values of the columns whose use is still open, by the program version that wrote them;
// the first version showing a value in each named field; and any column no layout covers that
// is not blank, to spot fields nobody has named.
// Usage: node scripts/hy3-column-survey.mjs [open|versions|uncovered]   (default: all three)
//        node scripts/hy3-column-survey.mjs column D1:116-118 [E1:77-79 ...] [cl2]
//          every value of any columns, with its records, files and versions; add cl2 for that format
//        node scripts/hy3-column-survey.mjs clues
//          every file on which the readers would ask the user to email (src/lib/sdif/clues.mjs)
import path from 'node:path';
import { SAMPLES, isMainThread, listCorpus, looksRight, OPEN_COLUMNS as OPEN, readGroup, runWorkers, serve } from './corpus-files.mjs';
import { HY3_RECORDS } from '../src/lib/hy3/records.mjs';
import { CL2_RECORDS } from '../src/lib/cl2/records.mjs';
import { parseHy3 } from '../src/lib/hy3/hy3.mjs';
import { parseCl2 } from '../src/lib/cl2/cl2.mjs';
import { findClues, clueLine } from '../src/lib/sdif/clues.mjs';

const LAYOUTS = { hy3: HY3_RECORDS, cl2: CL2_RECORDS };
const WIDTH = { hy3: 128, cl2: 156 };

/** Software and version as the file header gives it, with the demo exports told apart. */
function versionOf(ext, head, file) {
  const v = ext === 'hy3' ? head.slice(44, 58) : head.slice(43, 73);
  return `${v.trim().replace(/\s+/g, ' ') || '(none)'}${/[\\/]demo[\\/]|hytek-\w+-2026-11/.test(file) ? ' (test export)' : ''}`;
}

if (isMainThread) {
  const want = process.argv[2];
  const ext = process.argv.includes('cl2') ? 'cl2' : 'hy3';
  const columns = want === 'column' ? process.argv.slice(3).flatMap((a) => {
    const m = /^(\w\d):(\d+)(?:-(\d+))?$/.exec(a);
    return m ? [[m[1], Number(m[2]), Number(m[3] ?? m[2])]] : [];
  }) : [];
  if (want === 'column' && !columns.length) throw new Error('name the columns, as in D1:116-118');
  const { groups } = listCorpus(want === 'column' ? [ext] : ['hy3', 'cl2']);
  const results = await runWorkers(import.meta.url, groups, { columns, clues: want === 'clues' });
  for (const r of results.filter((x) => x.crash)) console.log('CRASH', r.crash);
  const files = results.flatMap((r) => r.files ?? []);
  const merge = (pick) => {
    const all = {};
    for (const f of files) for (const [k, n] of Object.entries(f[pick])) ((all[k] ??= new Map()).set(f, n));
    return all;
  };
  const total = (m) => [...m.values()].reduce((a, b) => a + b, 0);
  if (want === 'clues') {
    const hits = files.filter((f) => f.clues.length);
    console.log(`${hits.length} of ${files.length} files would prompt; ${hits.filter((f) => !f.version.includes('test')).length} of them real exports`);
    for (const f of hits) console.log(`${f.ext} ${f.version} ${f.file}\n${f.clues.slice(0, 6).map((c) => `    ${c}`).join('\n')}`);
  }
  if (!want || want === 'open') {
    for (const [k, m] of Object.entries(merge('open')).sort()) {
      const versions = [...new Set([...m.keys()].map((f) => f.version))].sort();
      console.log(`${k}: ${total(m)} records, ${m.size} files${versions.length <= 6 || !/"( *0?)"$/.test(k) ? `; ${versions.slice(0, 14).join(', ')}` : ''}`);
    }
  }
  if (want === 'column') {
    for (const [k, m] of Object.entries(merge('column')).sort()) {
      const versions = [...new Set([...m.keys()].map((f) => f.version))].sort();
      console.log(`${k}: ${total(m)} records, ${m.size} files; ${versions.slice(0, 8).join(', ')}${versions.length > 8 ? `, and ${versions.length - 8} more` : ''}`);
    }
  }
  if (!want || want === 'uncovered') {
    console.log('\nColumns no layout covers that are not blank:');
    for (const [k, m] of Object.entries(merge('uncovered')).sort()) console.log(`  ${k}: ${total(m)} records, ${m.size} files, e.g. ${[...m.keys()][0].version}`);
  }
  if (!want || want === 'versions') {
    console.log('\nEarliest version with a value, by real file date (Meet Manager files only):');
    const mm = files.filter((f) => f.ext === 'hy3' && /^MM/.test(f.version) && !f.version.includes('test'));
    const field = {};
    for (const f of mm) for (const k of Object.keys(f.fields)) (field[k] ??= []).push(f);
    const num = (v) => /^MM\d? (\d+)\.(\d+)(\w*)/.exec(v.version)?.slice(1).join('.') ?? '~';
    const present = (code) => mm.filter((f) => f.codes.includes(code)).sort((a, b) => (num(a) < num(b) ? -1 : 1))[0];
    for (const [k, fs] of Object.entries(field).sort()) {
      const first = fs.sort((a, b) => (num(a) < num(b) ? -1 : 1))[0];
      const base = present(k.slice(0, 2));
      if (num(first) !== num(base)) console.log(`  ${k}: ${first.version} (${fs.length} files; ${k.slice(0, 2)} itself from ${base.version})`);
    }
    const count = {};
    for (const f of mm) count[f.version] = (count[f.version] ?? 0) + 1;
    console.log('  versions:', Object.entries(count).sort().map(([v, n]) => `${v} ${n}`).join(', '));
  }
} else {
  const covered = {};
  for (const [ext, layout] of Object.entries(LAYOUTS)) {
    for (const [code, r] of Object.entries(layout)) {
      const cols = new Uint8Array(WIDTH[ext] + 1);
      for (const [s, l] of r.fields) cols.fill(1, s, s + l);
      covered[ext + code] = cols;
    }
  }
  serve(async (group, { columns, clues }) => {
    const files = [];
    for (const m of await readGroup(group)) {
      if (!looksRight(m.ext, m.bytes)) continue;
      const file = path.relative(SAMPLES, group.file);
      const lines = Buffer.from(m.bytes).toString('latin1').split(/\r?\n/).filter((l) => l.trim());
      const f = { file: `${file} › ${m.name}`, ext: m.ext, version: versionOf(m.ext, lines[0], group.file), open: {}, column: {}, uncovered: {}, fields: {}, codes: [] };
      if (clues) {
        const parsed = (m.ext === 'hy3' ? parseHy3 : parseCl2)(m.bytes);
        files.push({ ...f, clues: findClues(parsed.records, m.ext).map(clueLine) });
        continue;
      }
      const add = (o, k) => (o[k] = (o[k] ?? 0) + 1);
      const codes = new Set();
      for (const line of lines) {
        const code = line.slice(0, 2);
        codes.add(code);
        for (const [c, a, z] of columns) if (c === code) add(f.column, `${c} ${a}-${z} "${line.slice(a - 1, z)}"`);
        if (columns.length) continue;
        for (const [name, on, start, len] of OPEN[m.ext]) if (on.includes(code)) add(f.open, `${name} ${on.join('/')} ${start} "${line.slice(start - 1, start - 1 + len)}"`);
        const cols = covered[m.ext + code];
        if (!cols) {
          add(f.uncovered, `${m.ext} ${code} (whole record)`);
          continue;
        }
        for (let c = 3; c <= WIDTH[m.ext]; c++) if (!cols[c] && line[c - 1] && line[c - 1] !== ' ') add(f.uncovered, `${m.ext} ${code} ${c}`);
        if (m.ext === 'hy3') {
          for (const [s, l, key] of HY3_RECORDS[code].fields) {
            const raw = line.slice(s - 1, s - 1 + l).trim();
            if (raw && !/^0+(\.0+)?$/.test(raw)) add(f.fields, `${code} ${s} ${key}`);
          }
        }
      }
      f.codes = [...codes];
      files.push(f);
    }
    return { files };
  });
}
