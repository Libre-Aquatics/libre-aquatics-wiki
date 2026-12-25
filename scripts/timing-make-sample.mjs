// Writes public/assets/003-014-02P0021.gen: one invented race for the GEN reader's "load the sample
// file" button and for scripts/test-timing.mjs. Lane 6 has the one fault planted for the
// validator to find: its third split is earlier than its second.
// Run: node scripts/timing-make-sample.mjs
import { writeFileSync } from 'node:fs';

const SPLITS = 4;
// place, running splits, backups, start reaction; a lane left out is empty.
const LANES = {
  2: ['5', [31.42, 65.9, 101.37, 136.21], [136.3, 136.18, ''], 0.74],
  3: ['3', [30.18, 63.05, 96.84, 129.77], [129.81, 129.7, ''], 0.69],
  4: ['1', [28.96, 60.41, 92.73, 123.58], [123.66, 123.52, ''], 0.71],
  5: ['2', [29.33, 61.77, 94.2, 125.9], [125.94, '', ''], 0.66],
  6: ['4', [30.75, 64.12, 63.4, 131.06], [131.11, 131.02, ''], 0.78],
  7: ['Q', [31.08, 65.33, 99.9, 134.47], [134.52, 134.4, ''], 0.52],
};
const time = (n) => (n === '' ? '' : n.toFixed(2));
const lines = [`14;2;${SPLITS};P;110;Lakeside Timer;1.0`];
for (let lane = 1; lane <= 12; lane++) {
  const [place, splits, backups, reaction] = LANES[lane] ?? ['0', Array(SPLITS).fill(''), ['', '', ''], ''];
  lines.push([place, ...splits.map(time), ...backups.map(time), reaction === '' ? '' : `+${reaction.toFixed(2)}`, '', '', ''].join(';'));
}
writeFileSync(new URL('../public/assets/003-014-02P0021.gen', import.meta.url), lines.join('\r\n') + '\r\n');
