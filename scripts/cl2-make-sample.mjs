// Writes public/assets/cl2-sample.cl2: a small, entirely fictional CL2 results file for
// the CL2 reader's "load a sample" button and for scripts/test-cl2.mjs. Every team,
// swimmer and time is invented. Each line carries a real CL2 checksum, except one that
// is altered after its checksum was written, as a fault for the validator to find.
// Run: node scripts/cl2-make-sample.mjs
import { writeFileSync } from 'node:fs';
import { CL2_RECORDS } from '../src/lib/cl2/records.mjs';
import { cl2ChecksumDigits } from '../src/lib/cl2/cl2.mjs';

/** Build one 156-column record body from a {key: value} map using the CL2 layout. */
function body(code, values) {
  const chars = Array(156).fill(' ');
  const put = (start, s) => [...s].forEach((c, i) => (chars[start - 1 + i] = c));
  put(1, code);
  for (const [start, len, key, , type] of CL2_RECORDS[code].fields) {
    if (!(key in values)) continue;
    let s = String(values[key]);
    if (s.length > len) throw new Error(`${code}.${key} "${s}" exceeds ${len}`);
    s = type === 'INT' || type === 'DEC' ? s.padStart(len) : s.padEnd(len);
    put(start, s);
  }
  return chars.join('');
}

/** Append the checksum: "NN" before the digits on a results D0, " N" elsewhere. */
const withChecksum = (code, b) => {
  const prefix = code === 'D0' ? 'NN' : ' N';
  return b + prefix + cl2ChecksumDigits(b);
};

const R = [];
const add = (code, v) => R.push(withChecksum(code, body(code, v)));

add('A0', { org: '1', sdifVersion: 'V3', fileCode: '02', fileLabel: 'Meet Results', software: 'Libre Aquatics Wiki', softwareVersion: 'Sample 1.0', contactName: 'Sample Data', contactPhone: '555-555-0100', created: '06152026', formatTag: 'MM40' });
add('B1', { org: '1', name: 'Lakeside Summer Invitational', city: 'Lakeside', state: 'CO', country: 'USA', meetType: '1', start: '06132026', end: '06142026', course: 'Y' });

const teams = [
  { code: 'COLKSD', name: 'Lakeside Aquatic Club', short: 'Lakeside AC' },
  { code: 'COPNRG', name: 'Pine Ridge Swim Team', short: 'Pine Ridge' },
];
const swimmers = {
  COLKSD: [['Avery, Jordan M', 'F', '14', 'FR'], ['Chen, Robin', 'F', '13', ''], ['Delgado, Sam', 'F', '14', 'FR']],
  COPNRG: [['Foster, Casey', 'F', '14', ''], ['Garcia, Riley A', 'F', '13', ''], ['Hughes, Taylor', 'F', '14', 'SO']],
};
// Fictional finals times per swimmer, and the place each earned.
const free = { COLKSD: ['58.31', '1:01.07', '59.88'], COPNRG: ['57.94', '1:00.42', '1:02.15'] };
const order = ['57.94', '58.31', '59.88', '1:00.42', '1:01.07', '1:02.15'];

let fault = null;
for (const [ti, t] of teams.entries()) {
  add('C1', { org: '1', lsc: 'CO', teamCode: t.code, name: t.name, shortName: t.short, city: 'Lakeside', state: 'CO', country: 'USA' });
  swimmers[t.code].forEach(([name, sex, age, cls], i) => {
    const time = free[t.code][i];
    add('D0', {
      org: '1', lsc: 'CO', classYear: cls, name, birthDate: '01012012', ageClass: age, sex, eventSex: 'F',
      distance: 100, stroke: '1', eventNumber: '1', eventAge: '1314', swimDate: '06132026',
      seedTime: 'NT', finalsTime: time, finalsCourse: 'Y', finalsPlace: order.indexOf(time) + 1, finalsHeat: 1, finalsLane: i + 2 + ti * 3,
    });
    // The fault: Chen's time is changed after the line's checksum was written.
    if (t.code === 'COLKSD' && i === 1) fault = R.length - 1;
    add('D3', { ethnicity: 'V', juniorHigh: 'F', seniorHigh: 'F', ymca: 'F', college: 'F', summerLeague: 'F', masters: 'F', disabledSports: 'F', waterPolo: 'F', none: 'F' });
  });
  add('E0', { org: '1', lsc: 'CO', relayLetter: 'A', teamCode: t.code, legCount: 3, eventSex: 'F', distance: 150, stroke: '7', eventNumber: '2', eventAge: '1314', swimDate: '06142026', finalsTime: ti === 0 ? '1:29.62' : '1:31.08', finalsCourse: 'Y', finalsPlace: ti + 1, finalsHeat: 1, finalsLane: 4 + ti });
  swimmers[t.code].forEach(([name, sex, age, cls], i) => {
    add('F0', { org: '1', lsc: 'CO', classYear: cls, teamCode: t.code, relayLetter: 'A', name, birthDate: '01012012', ageClass: age, sex, prelimLeg: '0', swimOffLeg: '0', finalsLeg: String(i + 1) });
  });
}
add('Z0', { org: '1', fileLabel: 'Meet Res', fileCode: '02', notes: 'Fictional sample data', bCount: 1, meetCount: 1, cCount: 2, teamCount: 2, dCount: 6, swimmerCount: 6, eCount: 2, fCount: 6 });

// The checksum divides by 19, so a small edit can leave it unchanged; take the first
// replacement time that does change it.
const edited = ['1:00.07', '1:09.97', '1:18.88', '1:27.79']
  .map((x) => R[fault].slice(0, 115) + x + R[fault].slice(122))
  .find((line) => cl2ChecksumDigits(line) !== line.slice(158, 160));
R[fault] = edited;

writeFileSync(new URL('../public/assets/cl2-sample.cl2', import.meta.url), R.map((r) => r + '\r\n').join(''), 'latin1');
console.log(`wrote ${R.length} records`);
