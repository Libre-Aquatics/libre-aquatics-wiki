// Match every HY3 in the corpus (sources/samples/, gitignored) to the CL2 from the same export
// and compare them swim by swim through the readers, so a misread column in either shows up as
// a difference. Differences are tallied by field and by the version that wrote the file.
// Usage: node scripts/compare-pairs.mjs [-v]   (-v adds examples: file, line and values, no names)
import path from 'node:path';
import { SAMPLES, isMainThread, listCorpus, looksRight, readGroup, runWorkers, serve } from './corpus-files.mjs';
import { parseHy3 } from '../src/lib/hy3/hy3.mjs';
import { parseCl2 } from '../src/lib/cl2/cl2.mjs';
import { splitTable } from '../src/lib/sdif/parse.mjs';

if (isMainThread) {
  const all = listCorpus(['hy3', 'cl2']).groups;
  // A zip holds its own pairs; loose files pair with the file of the same name beside them.
  const loose = new Map();
  const groups = [];
  for (const g of all) {
    if (/\.zip$/i.test(g.file)) groups.push(g);
    else {
      const key = g.file.replace(/\.\w+$/, '').replace(/([\\/])(hy3|cl2)([\\/])/i, '$1*$3').toLowerCase();
      loose.set(key, [...(loose.get(key) ?? []), g]);
    }
  }
  for (const gs of loose.values()) if (gs.length === 2) groups.push({ file: gs[0].file, members: gs[0].members, twin: gs[1] });
  const results = await runWorkers(import.meta.url, groups);
  for (const r of results.filter((x) => x.crash)) console.log('CRASH', r.crash);
  const pairs = results.flatMap((r) => r.pairs ?? []);
  const sum = (k) => pairs.reduce((a, p) => a + p[k], 0);
  console.log(`${pairs.length} pairs; ${sum('swims')} swims matched, ${sum('onlyCl2')} only in the CL2, ${sum('onlyHy3')} only in the HY3`);
  const by = {};
  for (const p of pairs) for (const [k, d] of Object.entries(p.diffs)) ((by[k] ??= []).push({ ...d, p }));
  for (const [k, ds] of Object.entries(by).sort((a, b) => b[1].reduce((x, d) => x + d.n, 0) - a[1].reduce((x, d) => x + d.n, 0))) {
    const versions = [...new Set(ds.map((d) => d.p.version))].sort();
    console.log(`${String(ds.reduce((x, d) => x + d.n, 0)).padStart(7)}  ${k}  (${ds.length} files; ${versions.slice(0, 8).join(', ')}${versions.length > 8 ? ', ...' : ''})`);
    if (process.argv.includes('-v')) for (const d of ds.slice(0, 5)) console.log(`           ${d.p.file} ${d.eg}`);
  }
} else {
  const plain = (s) => s.toUpperCase().replace(/[^A-Z]/g, '');
  const num = (v) => (typeof v === 'number' ? v : 0);
  const time = (t) => (t == null ? '' : t.status ?? (t.score != null ? t.score.toFixed(2) : t.seconds != null ? t.seconds.toFixed(2) : t.text));
  const keyOf = (e) => {
    const v = e.record.values;
    const event = [e.event.number.trim(), v.distance].join('|');
    if (e.kind === 'relay') return `R|${event}|${e.team.trim()}|${e.letter}|${plain(e.teamName).slice(0, 12)}`;
    const [last, first = ''] = e.name.split(',');
    return `I|${event}|${plain(last).slice(0, 12)}|${plain(first).slice(0, 4)}|${plain(e.teamName).slice(0, 12)}`;
  };
  const index = (model) => {
    const m = new Map();
    const dup = new Set();
    for (const ev of model.events.values()) for (const e of ev.entries) {
      const k = keyOf(e);
      if (m.has(k)) dup.add(k);
      m.set(k, e);
    }
    for (const k of dup) m.delete(k); // two swimmers no key separates: leave both out
    return m;
  };
  // A swim-off is an event of its own in HY3, with a finals result; the CL2 writes that result
  // in SDIF's swim-off columns.
  const asSwimOff = (h, c) => (h.record.values.eventType === 'S' && c.swimOff && !c.finals ? { ...c, finals: c.swimOff, finalsPlace: h.finalsPlace } : c);
  const compare = (h, cl2) => {
    const c = asSwimOff(h, cl2);
    const out = [];
    const put = (field, a, b) => String(a) !== String(b) && out.push([field, `HY3 ${a || '-'} CL2 ${b || '-'}`]);
    const hv = h.record.values;
    const cv = c.record.values;
    for (const r of ['prelim', 'finals']) {
      const a = time(h[r]);
      const b = time(c[r]);
      const hour = h[r]?.seconds >= 3600 && Math.abs((h[r].seconds % 3600) - (c[r]?.seconds ?? -1)) < 0.005;
      if (hour) out.push([`${r} time (hour dropped)`, '']);
      else put(`${r} time${a && !b ? ' missing from CL2' : b && !a ? ' missing from HY3' : ''}`, a, b);
      if (a && b && !/[A-Z]/.test(a + b)) {
        put(`${r} place`, num(h[`${r}Place`]), num(c[`${r}Place`]));
        put(`${r} course`, hv[`${r}Course`] ?? '', cv[`${r}Course`] === '1' ? 'S' : cv[`${r}Course`] === '2' ? 'Y' : cv[`${r}Course`] === '3' ? 'L' : (cv[`${r}Course`] ?? ''));
      }
    }
    if (h.finals && c === cl2 && c.finals) {
      put('finals heat', num(h.heat) % 100, num(cv.finalsHeat));
      put('finals lane', num(h.lane) % 100, num(cv.finalsLane));
    }
    put('seed', time(h.seed).replace('NT', ''), time(c.seed).replace('NT', ''));
    put('points', num(h.points).toFixed(2), num(c.points).toFixed(2));
    put('exhibition', h.exhibition ? 'X' : '', cv.exhibition ?? '');
    put('fee', Math.round(num(hv.fee) * 100) % (h.kind === 'relay' ? 10000 : 1000), num(cv.feeCents));
    for (const r of ['Prelims', 'Finals']) {
      const st = (e) => splitTable(e, r).filter((s) => s.cumulative != null).map((s) => String(Math.round(s.cumulative * 100) / 100));
      const a = st(h);
      const b = st(c);
      if (a.length && b.length && h.kind === 'individual') {
        const n = Math.min(a.length, b.length);
        put(`${r} splits`, a.slice(0, n).join(' '), b.slice(0, n).join(' '));
        put(`${r} split count`, a.length, b.length);
      }
    }
    return out;
  };
  serve(async (group) => {
    const members = await readGroup(group);
    if (group.twin) members.push(...(await readGroup(group.twin)));
    const good = members.filter((m) => looksRight(m.ext, m.bytes));
    const stem = (m) => m.name.replace(/\.\w+$/, '').toLowerCase();
    const pairs = [];
    for (const h3 of good.filter((m) => m.ext === 'hy3')) {
      const cl = good.find((m) => m.ext === 'cl2' && stem(m) === stem(h3)) ?? (good.length === 2 ? good.find((m) => m.ext === 'cl2') : null);
      if (!cl) continue;
      const h = parseHy3(h3.bytes);
      const hs = index(h.model);
      const cs = index(parseCl2(cl.bytes).model);
      const p = { file: path.relative(SAMPLES, group.file), version: h.model.file?.values.software?.replace(/\s+/g, ' ') ?? '', swims: 0, onlyCl2: 0, onlyHy3: 0, diffs: {} };
      for (const [k, c] of cs) {
        const e = hs.get(k);
        if (!e) {
          p.onlyCl2++;
          continue;
        }
        p.swims++;
        for (const [field, eg] of compare(e, c)) {
          const d = (p.diffs[`${field}${e.kind === 'relay' ? ', relay' : ''}`] ??= { n: 0, eg: '' });
          d.n++;
          d.eg ||= `HY3 line ${e.line}, CL2 line ${c.line}: ${eg}`.slice(0, 240);
        }
      }
      for (const k of hs.keys()) if (!cs.has(k)) p.onlyHy3++;
      pairs.push(p);
    }
    return { pairs };
  });
}
