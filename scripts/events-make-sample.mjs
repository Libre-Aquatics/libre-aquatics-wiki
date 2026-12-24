// Writes public/assets/ev3-sample.ev3 and hyv-sample.hyv: one small, entirely fictional meet
// in both of Hy-Tek's event-list formats, as Meet Manager exports them side by side, for the
// readers' "load the sample file" button and for scripts/test-events.mjs. Each check code is
// right for the line as first written; the meet's name is then altered, as a fault for the
// validator to find. (The code is a divided sum, so altering one digit of a date often passes.)
// Run: node scripts/events-make-sample.mjs
import { writeFileSync } from 'node:fs';
import { eventCheckCode } from '../src/lib/events/events.mjs';

const NAME = 'Lakeside Winter Invitational';
const ALTERED = 'Lakeside Winter Classic';

// number, format, sex (HYV letter), relay, ages, distance, stroke 1-6, fee, limits by course
// [slower than, this or faster], session, comment, division
const SESSIONS = {
  1: { day: 1, time: '09:00AM', limits: [4, 3, 1] },
  2: { day: 1, time: '04:30PM', limits: [4, 3, 1] },
  3: { day: 2, time: '09:00AM', limits: [3, 3, 0] },
};
const EVENTS = [
  { n: '1A', sex: 'F', ages: [9, 10], d: 100, s: 1, fee: 6.5, Y: ['', '1:32.00'], L: ['', '1:44.50'], S: ['', '1:41.80'], in: 1 },
  { n: '1B', sex: 'F', ages: [11, 12], d: 100, s: 1, fee: 6.5, Y: ['', '1:15.00'], L: ['', '1:24.50'], S: ['', '1:22.00'], in: 1 },
  { n: '2', sex: 'M', ages: [13, 0], d: 200, s: 5, fee: 6.5, prelims: true, Y: ['2:05.00', '2:30.00'], L: ['2:20.00', '2:48.00'], S: ['2:17.00', '2:44.00'], in: 1 },
  { n: '3', sex: 'F', ages: [13, 0], d: 50, s: 4, fee: 6.5, prelims: true, Y: ['', '33.50'], L: ['', '38.00'], S: ['', '37.10'], in: 1, comment: 'Lakeside Swim Shop' },
  { n: '4', sex: 'X', ages: [0, 0], d: 200, s: 5, relay: true, fee: 12, in: 2 },
  { n: '5', sex: 'M', ages: [0, 0], d: 1650, s: 1, fee: 15, Y: ['', '19:30.00'], in: 2 },
  { n: '6', sex: 'F', ages: [0, 0], d: 0, s: 6, board: 1, dives: 6, fee: 8, in: 3 },
  { n: '7', sex: 'M', ages: [0, 14], d: 100, s: 3, fee: 6.5, in: 3, division: ['JV', 'Junior varsity'] },
];

const altered = (line, format) => (line + eventCheckCode(line, format)).replace(NAME, ALTERED);
const pair = (e, course) => e[course] ?? ['', ''];

const hyvMeet = [NAME, '01/16/2027', '01/17/2027', '01/16/2027', 'Y', 'Lakeside Aquatic Center', '', 'Hy-Tek Sports Software', '8.0Gh', 'CN', ''].join(';');
const hyv = [
  altered(hyvMeet, 'hyv'),
  ...EVENTS.map((e) =>
    [
      e.n, e.prelims ? 'P' : 'F', e.sex, e.relay ? 'R' : 'I', ...e.ages, e.board ?? e.d, e.s,
      ...pair(e, 'Y'), e.comment ?? '', e.fee, ...pair(e, 'L'), ...pair(e, 'S'), ...(e.division ?? ['', '']),
    ].join(';'),
  ),
];

const ev3Meet = [
  NAME, 'Lakeside Aquatic Center', '01/16/2027', '01/17/2027', '01/16/2027', 'YLS', 0, 5, 0,
  "Created by Hy-Tek's MEET MANAGER", 'Lakeside Aquatic Club', '8.0Gh', '12/24/2026', 3, 'LK-27-01', 5280, '09/01/2026', 8, 7, 6, 2, 1, 'A',
  '01/08/2027', '1 Pool Lane', '', 'Lakeside', 'CO', '00000', 'USA', 'CO', 'N', 'N', '12/01/2026', '',
].join(';');
const place = {};
const ev3 = [
  altered(ev3Meet, 'ev3'),
  ...EVENTS.map((e) => {
    const s = SESSIONS[e.in];
    const young = e.ages[1] > 0 && e.ages[1] <= 18;
    const sex = e.sex === 'X' ? 'X' : e.sex === 'F' ? (young ? 'G' : 'W') : young ? 'B' : 'M';
    place[e.in] = (place[e.in] ?? 0) + 1;
    return [
      parseInt(e.n, 10), e.n, e.prelims ? 'P' : 'F', e.prelims ? 2 : 1, e.relay ? 'R' : 'I', sex, e.ages[0], e.ages[1] || 109,
      e.d, e.board ? 'F' : 'ABCDE'[e.s - 1], e.dives ?? 0, ...(e.division ?? ['', '']), 'N', e.fee,
      ...pair(e, 'L'), ...pair(e, 'S'), ...pair(e, 'Y'), e.in, place[e.in], s.day, s.time, 'Y', ...s.limits, e.relay ? 4 : 0,
    ].join(';');
  }),
];

const asset = (name) => new URL(`../public/assets/${name}`, import.meta.url);
writeFileSync(asset('hyv-sample.hyv'), hyv.map((l) => `${l}\r\n`).join(''), 'latin1');
writeFileSync(asset('ev3-sample.ev3'), ev3.map((l) => `${l}*>\r\n`).join(''), 'latin1');
console.log(`Wrote ${EVENTS.length} events to both samples`);
