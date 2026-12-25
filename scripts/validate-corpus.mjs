// Run every reader's validator over the whole sample corpus (sources/samples/, gitignored),
// zips included, and tally the findings, to confirm the readers raise no false errors on real
// files.
// Usage: node scripts/validate-corpus.mjs [-v]   (-v lists the files behind each error)
import path from 'node:path';
import { SAMPLES, isMainThread, listCorpus, looksRight, readGroup, runWorkers, serve } from './corpus-files.mjs';
import { parseHy3, validateHy3 } from '../src/lib/hy3/hy3.mjs';
import { parseCl2, validateCl2 } from '../src/lib/cl2/cl2.mjs';
import { parseSdif } from '../src/lib/sdif/parse.mjs';
import { validateSdif } from '../src/lib/sdif/validate.mjs';
import { parseRec, parseStd, validateRec, validateStd } from '../src/lib/blocks/blocks.mjs';
import { parseGen, validateGen } from '../src/lib/timing/gen.mjs';
import { parseEv3, parseHyv, validateEv3, validateHyv } from '../src/lib/events/events.mjs';

// Files altered on purpose: two projects' test files, and our own Team Manager trials.
const EDITED = /[\\/](hytek-parser|lane4|ev3[\\/]tm|ev3[\\/]vm|blocks[\\/]made|gen[\\/]made)[\\/]/;
const REC = [['REC', (b) => validateRec(parseRec(b))]];
const STD = [['STD', (b) => validateStd(parseStd(b))]];
const GEN = [['GEN', (b, f) => validateGen(parseGen(b, { fileName: f }))]];
const SETS = {
  hy3: [['HY3', (b, f) => validateHy3(parseHy3(b, { fileName: f }))]],
  cl2: [
    ['CL2', (b, f) => validateCl2(parseCl2(b, { fileName: f }))],
    ['CL2-in-SDIF-reader', (b, f) => validateSdif(parseSdif(b, { fileName: f }))],
  ],
  ev3: [['EV3', (b) => validateEv3(parseEv3(b))]],
  hyv: [['HYV', (b) => validateHyv(parseHyv(b))]],
  rec: REC,
  bcs: REC,
  std: STD,
  st2: STD,
  stb: STD,
  gen: GEN,
  ge2: GEN,
  sd3: [['SD3', (b, f) => validateSdif(parseSdif(b, { fileName: f }))]],
};

if (isMainThread) {
  const { groups, unreadable } = listCorpus(Object.keys(SETS));
  const results = await runWorkers(import.meta.url, groups);
  const verbose = process.argv.includes('-v');
  for (const name of ['HY3', 'CL2', 'SD3', 'CL2-in-SDIF-reader', 'EV3', 'HYV', 'REC', 'STD', 'GEN']) {
    const mine = results.flatMap((r) => r.rows ?? []).filter((r) => r.set === name);
    const tally = {};
    for (const r of mine) for (const k of r.keys ?? []) (tally[k] ??= new Set()).add(r.file);
    const crashed = mine.filter((r) => r.crash);
    console.log(`\n== ${name}: ${mine.length} files, ${crashed.length} crashed`);
    for (const r of crashed) console.log('  CRASH', r.file, r.crash);
    for (const [k, s] of Object.entries(tally).sort()) {
      console.log(`  [${s.size} files] ${k}`);
      if (verbose && k.startsWith('error')) for (const f of [...s].sort().slice(0, 6)) console.log('       ', f);
    }
  }
  const notText = results.flatMap((r) => r.skipped ?? []);
  if (notText.length) console.log(`\n${notText.length} member(s) skipped: wrong contents for their extension`);
  for (const r of results.filter((x) => x.crash)) console.log('GROUP CRASH', r.crash);
  if (unreadable.length) console.log(`\nUnreadable zips: ${unreadable.join(', ')}`);
} else {
  serve(async (group) => {
    const rows = [];
    const skipped = [];
    for (const m of await readGroup(group)) {
      const file = path.relative(SAMPLES, group.file) + (group.file.endsWith(m.name) ? '' : ` › ${m.name}`);
      if (!looksRight(m.ext, m.bytes) && !EDITED.test(group.file)) {
        skipped.push(file);
        continue;
      }
      for (const [set, run] of SETS[m.ext]) {
        try {
          const keys = run(m.bytes, m.name).findings.map((x) => `${x.level} | ${EDITED.test(group.file) ? 'edited ' : ''}${x.message.replace(/\d+/g, '#').slice(0, 110)}`);
          rows.push({ set, file, keys: [...new Set(keys)] });
        } catch (e) {
          rows.push({ set, file, crash: e.message });
        }
      }
    }
    return { rows, skipped };
  });
}
