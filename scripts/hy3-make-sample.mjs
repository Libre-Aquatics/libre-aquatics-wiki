// Writes public/assets/hy3-sample.hy3: a small, entirely fictional HY3 results file for
// the HY3 reader's "load a sample" button and for scripts/test-hy3.mjs. Every team,
// swimmer and time is invented, as in the SDIF and CL2 samples. Each line carries a real
// HY3 checksum, except one that is altered after its checksum was written, as a fault for
// the validator to find. Run: node scripts/hy3-make-sample.mjs
import { writeFileSync } from 'node:fs';
import { HY3_RECORDS } from '../src/lib/hy3/records.mjs';
import { hy3ChecksumDigits } from '../src/lib/hy3/hy3.mjs';

/** Build one 128-column record body from a {key: value} map using the HY3 layout. */
function body(code, values) {
  const chars = Array(128).fill(' ');
  const put = (start, s) => [...s].forEach((c, i) => (chars[start - 1 + i] = c));
  put(1, code);
  for (const [start, len, key, , type] of HY3_RECORDS[code].fields) {
    if (!(key in values)) continue;
    const raw = values[key];
    let s = type === 'SECONDS' && typeof raw === 'number' ? raw.toFixed(2) : String(raw);
    if (s.length > len) throw new Error(`${code}.${key} "${s}" exceeds ${len}`);
    s = ['INT', 'DEC', 'SECONDS'].includes(type) ? s.padStart(len) : s.padEnd(len);
    put(start, s);
  }
  return chars.join('');
}

const R = [];
const add = (code, v) => {
  const b = body(code, v);
  R.push(b + hy3ChecksumDigits(b));
};
const secs = (t) => (t.includes(':') ? Number(t.split(':')[0]) * 60 + Number(t.split(':')[1]) : Number(t));

add('A1', { fileCode: '07', description: 'Meet results', vendor: 'Libre Aquatics', software: 'Sample 1.0', created: '06152026', createdTime: ' 9:00 AM', licensee: 'Fictional sample data' });
add('B1', { name: 'Lakeside Summer Invitational', facility: 'Lakeside Aquatic Center', start: '06132026', end: '06142026', ageUp: '06132026', altitude: 0 });
add('B2', { course: 'Y' });

const teams = [
  { code: 'LKSD', name: 'Lakeside Aquatic Club', short: 'Lakeside AC' },
  { code: 'PNRG', name: 'Pine Ridge Swim Team', short: 'Pine Ridge' },
];
const swimmers = {
  LKSD: [['Avery', 'Jordan', 'M'], ['Chen', 'Robin', ''], ['Delgado', 'Sam', '']],
  PNRG: [['Foster', 'Casey', ''], ['Garcia', 'Riley', 'A'], ['Hughes', 'Taylor', '']],
};
const free = { LKSD: ['58.31', '1:01.07', '59.88'], PNRG: ['57.94', '1:00.42', '1:02.15'] };
const order = ['57.94', '58.31', '59.88', '1:00.42', '1:01.07', '1:02.15'];
const back = { LKSD: ['2:21.40', '', ''], PNRG: ['2:19.83', '', '2:25.10'] };

let id = 0;
let fault = null;
for (const [ti, t] of teams.entries()) {
  add('C1', { teamCode: t.code, name: t.name, shortName: t.short, lsc: 'CO' });
  const ids = [];
  swimmers[t.code].forEach(([last, first, mi], i) => {
    id++;
    ids.push(id);
    add('D1', { sex: 'F', id, lastName: last, firstName: first, middleInitial: mi, birthDate: '01012012', age: 14 });
    const time = free[t.code][i];
    const entry = { sex: 'F', id, abbr: last.slice(0, 5), eventGender: 'F', eventSex: 'G', distance: 100, stroke: 'A', ageMin: 13, ageMax: 14, eventNumber: '1' };
    add('E1', { ...entry, seedTime: 0 });
    // One swimmer is disqualified, with the reason written in an H1 record.
    if (t.code === 'PNRG' && i === 2) {
      add('E2', { round: 'F', time: secs(time), course: 'Y', status: 'Q', dqCode: '4K', heat: 1, lane: 6, place: 0, swimDate: '06132026' });
      add('H1', { dqCode: '4K', text: 'Freestyle: no touch on the turn' });
    } else {
      add('E2', { round: 'F', time: secs(time), course: 'Y', heat: 1, lane: i + 2 + ti * 3, place: order.indexOf(time) + 1, swimDate: '06132026' });
      if (t.code === 'LKSD' && i === 1) fault = R.length - 1;
    }
    const b = back[t.code][i];
    if (b) {
      add('E1', { ...entry, distance: 200, stroke: 'B', eventNumber: '3', seedTime: 0 });
      add('E2', { round: 'F', time: secs(b), course: 'Y', heat: 1, lane: i + 3 + ti, place: ['2:19.83', '2:21.40', '2:25.10'].indexOf(b) + 1, swimDate: '06132026' });
      const total = secs(b);
      const blocks = [0.235, 0.49, 0.755, 1].map((f, k) => ({ [`round${k + 1}`]: 'F', [`counter${k + 1}`]: (k + 1) * 2, [`time${k + 1}`]: Math.round(total * f * 100) / 100 }));
      add('G1', Object.assign({}, ...blocks));
    }
  });
  add('F1', { teamCode: t.code, relayLetter: 'A', eventSex: 'G', distance: 150, stroke: 'E', ageMin: 13, ageMax: 14, eventNumber: '2', seedTime: 0, swimmers: 3 });
  add('F2', { round: 'F', time: ti === 0 ? 89.62 : 91.08, course: 'Y', heat: 1, lane: 4 + ti, place: ti + 1, swimDate: '06142026' });
  const legs = Object.assign({}, ...ids.map((sid, k) => ({ [`sex${k + 1}`]: 'F', [`id${k + 1}`]: sid, [`abbr${k + 1}`]: swimmers[t.code][k][0].slice(0, 5), [`round${k + 1}`]: 'F', [`leg${k + 1}`]: String(k + 1) })));
  add('F3', legs);
}

// The fault: a time changed after the line's checksum was written. The checksum divides
// by 21, so a small edit can leave it unchanged; take the first that does change it.
const line = R[fault];
const edited = ['   61.97', '   63.88', '   65.79', '   67.66']
  .map((x) => line.slice(0, 3) + x + line.slice(11))
  .find((l) => hy3ChecksumDigits(l) !== l.slice(128, 130));
R[fault] = edited;

writeFileSync(new URL('../public/assets/hy3-sample.hy3', import.meta.url), R.map((r) => r + '\r\n').join(''), 'latin1');
console.log(`wrote ${R.length} records`);
