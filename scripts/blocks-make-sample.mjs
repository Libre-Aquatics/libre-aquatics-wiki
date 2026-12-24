// Writes public/assets/rec-sample.rec and std-sample.std: invented swimmers, teams and times,
// for the readers' "load the sample file" button and for scripts/test-blocks.mjs, which also
// uses the two builders. Each sample has one fault for the validator to find: a record dated
// 30 February, and a standard faster than the harder one before it.
// Run: node scripts/blocks-make-sample.mjs
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { REC_SIZE, STD_LAYOUT, encodeTime } from '../src/lib/blocks/blocks.mjs';

/** A block of spaces with text and bytes set at given positions. */
function block(size, parts) {
  const b = new Uint8Array(size).fill(0x20);
  for (const [at, value] of parts) {
    b.set(typeof value === 'string' ? Buffer.from(value, 'latin1') : value, at);
  }
  return b;
}
const join = (blocks) => new Uint8Array(Buffer.concat(blocks));
const age = (n) => (n ? String(n) : '').padStart(2);

/** The event code both formats start a block with; `ages` is [low, high] or a division code. */
const eventCode = (e) => `${e.sex}${e.stroke}${String(e.distance).padEnd(4)}${Array.isArray(e.ages) ? e.ages.map(age).join('') : e.ages.padEnd(4)}${e.relay ? 'R' : 'I'}`;

/** Build a record file. `head.count` overrides the true number of blocks. */
export function recFile(head, records) {
  const blocks = records.map((r) =>
    block(REC_SIZE, [
      [0, eventCode(r)],
      [11, r.holder ?? ''],
      [41, r.relay ? r.swimmers ?? '' : r.team ?? ''],
      [91, r.date ?? ''],
      [97, r.bytes ?? encodeTime(r.time)],
      [101, r.lsc ?? ''],
      [103, r.club ?? ''],
      [108, r.type ?? 'A'],
      [109, r.century ?? '20'],
      ...(r.parts ?? []),
    ]),
  );
  const top = `REC${String(head.count ?? records.length + 1).padStart(4)}${head.made ?? '122426'} ${head.course ?? 'Y'}${head.year ?? '2026'}${head.set ?? ''}`;
  return join([block(REC_SIZE, [[0, top], [37, head.program ?? '']]), ...blocks]);
}

/**
 * Build a standards file of 'std' or 'st2' blocks. `tags` is [[tag, description], ...]; an
 * event's `times` gives a list per group, 0 to 5, in the order of GROUPS.
 */
export function stdFile(kind, head, events) {
  const { size, tags, text } = STD_LAYOUT[kind];
  const blocks = events.map((e) => {
    const parts = [[0, eventCode(e)]];
    for (let g = 0; g < 6; g++) for (let i = 0; i < tags; i++) parts.push([20 + 4 * (g * tags + i), encodeTime(e.times[g]?.[i]) ]);
    return block(size, [...parts, ...(e.parts ?? [])]);
  });
  const top = `STD${String(head.count ?? events.length + 1).padStart(4)}${head.made ?? '122426'}`;
  const names = head.tags.flatMap(([tag, name], i) => [[20 + 4 * i, tag], [text + 20 * i, name ?? '']]);
  return join([block(size, [[0, top], ...names]), ...blocks, new Uint8Array(head.tail ?? [])]);
}

export function samples() {
  const lake = { team: 'Lakeside', lsc: 'CO', club: 'LAKE' };
  const pine = { team: 'Pine Hollow', lsc: 'CO', club: 'PINE' };
  const rec = recFile({ set: 'Lakeside Pool', program: 'WIN-MM038.0Gh' }, [
    { sex: 2, stroke: 1, distance: 50, ages: [0, 10], holder: 'Marlow, Tessa', ...lake, date: '021524', time: 29.87 },
    { sex: 2, stroke: 2, distance: 50, ages: [0, 10], holder: 'Marlow, Tessa', ...lake, date: '021524', time: 35.12 },
    { sex: 1, stroke: 1, distance: 50, ages: [0, 10], holder: 'Finch, Rowan', ...pine, date: '030323', time: 29.4 },
    { sex: 1, stroke: 5, distance: 100, ages: [0, 10], time: null },
    { sex: 2, stroke: 1, distance: 100, ages: [11, 12], holder: 'Okada, June', ...pine, date: '121819', time: 58.61 },
    { sex: 2, stroke: 5, distance: 200, ages: [11, 12], holder: 'Okada, June', ...pine, date: '121919', time: 131.94 },
    { sex: 1, stroke: 3, distance: 100, ages: [11, 12], holder: 'Bram, Elliot', ...lake, date: '023025', time: 71.08 },
    { sex: 2, stroke: 1, distance: 50, ages: [0, 0], holder: 'Castellan, Ivy', ...lake, date: '030722', time: 23.76, type: 'R' },
    { sex: 2, stroke: 4, distance: 200, ages: [0, 0], holder: 'Castellan, Ivy', ...lake, date: '030522', time: 122.05 },
    { sex: 1, stroke: 1, distance: 1650, ages: [0, 0], holder: 'Harker, Miles', ...pine, date: '022898', century: '19', time: 956.21 },
    { sex: 1, stroke: 5, distance: 400, ages: [0, 0], holder: 'Harker, Miles', ...pine, date: '030198', century: '19', time: 244.3 },
    { sex: 0, stroke: 5, distance: 200, ages: [0, 0], relay: true, holder: 'Lakeside', swimmers: 'Castellan, Dunmore, Reyes, Stroud', lsc: 'CO', club: 'LAKE', date: '010425', time: 103.58 },
    { sex: 2, stroke: 1, distance: 400, ages: [11, 12], relay: true, holder: 'Pine Hollow', swimmers: 'Okada, Lind, Farrow, Teague', lsc: 'CO', club: 'PINE', date: '121919', time: 246.77 },
  ]);

  // Each standard is a step slower than the one before, and metres are slower than yards.
  const event = (sex, stroke, distance, ages, base, relay = false) => {
    const step = [1, 1.04, 1.09, 1.16, 1.25];
    const to = (k) => step.map((s) => Math.round(base * s * k * 10) / 10 - 0.01);
    return { sex, stroke, distance, ages, relay, times: [[], [], [], to(1.11), to(1.135), to(1)] };
  };
  const events = [
    event(2, 1, 50, [0, 10], 29.5), event(2, 1, 100, [0, 10], 65.2), event(2, 2, 50, [0, 10], 34.6), event(2, 5, 100, [0, 10], 74.8),
    event(1, 1, 50, [0, 10], 28.9), event(1, 1, 100, [0, 10], 63.8), event(1, 2, 50, [0, 10], 34.2), event(1, 5, 100, [0, 10], 73.9),
    event(2, 1, 100, [11, 12], 57.4), event(2, 3, 100, [11, 12], 74.1), event(2, 5, 200, [11, 12], 141.6),
    event(1, 1, 100, [11, 12], 55.9), event(1, 3, 100, [11, 12], 71.7), event(1, 5, 200, [11, 12], 138.3),
    event(0, 5, 200, [11, 12], 124.6, true),
  ];
  events[9].times[5][3] = events[9].times[5][2] - 2;
  const std = stdFile('std', { tags: [['GOLD', 'Gold'], ['SILV', 'Silver'], ['BRNZ', 'Bronze'], ['BLUE', 'Blue'], ['GRN', 'Green']] }, events);
  return { rec, std };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const made = samples();
  writeFileSync(new URL('../public/assets/rec-sample.rec', import.meta.url), made.rec);
  writeFileSync(new URL('../public/assets/std-sample.std', import.meta.url), made.std);
  console.log(`rec-sample.rec ${made.rec.length} bytes, std-sample.std ${made.std.length} bytes`);
}
