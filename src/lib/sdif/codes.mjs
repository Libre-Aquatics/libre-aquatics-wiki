// Code tables from the SDIF v3 specification (United States Swimming, 28 April 1998).
// Codes are the spec's; descriptions are short glosses. The long LSC and country tables
// are generated into codes-geo.json by scripts/sdif-gen-codes.py from the local copy
// of the specification.
import geo from './codes-geo.json' with { type: 'json' };

/** @type {Record<string, Record<string, string>>} */
export const CODES = {
  ORG: {
    1: 'USA Swimming',
    2: 'Masters',
    3: 'NCAA',
    4: 'NCAA Division I',
    5: 'NCAA Division II',
    6: 'NCAA Division III',
    7: 'YMCA',
    8: 'FINA (World Aquatics)',
    9: 'High school',
  },
  LSC: geo.lsc,
  FILE: {
    '01': 'Meet registrations',
    '02': 'Meet results',
    '03': 'OVC',
    '04': 'National age group record',
    '05': 'LSC age group record',
    '06': 'LSC motivational list',
    '07': 'National records and rankings',
    '08': 'Team selection',
    '09': 'LSC best times',
    10: 'USS registration',
    16: 'Top 16',
    20: 'Vendor-defined',
  },
  COUNTRY: geo.country,
  MEET: {
    1: 'Invitational',
    2: 'Regional',
    3: 'LSC championship',
    4: 'Zone',
    5: 'Zone championship',
    6: 'National championship',
    7: 'Juniors',
    8: 'Seniors',
    9: 'Dual',
    0: 'Time trials',
    A: 'International',
    B: 'Open',
    C: 'League',
  },
  REGION: Object.fromEntries(
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E'].map((c, i) => [c, `Region ${i + 1}`]),
  ),
  CITIZEN: { '2AL': 'Dual (USA and another country)', FGN: 'Foreign', ...geo.country },
  SEX: { M: 'Male', F: 'Female' },
  EVENT_SEX: { M: 'Men', F: 'Women', X: 'Mixed' },
  STROKE: {
    1: 'Freestyle',
    2: 'Backstroke',
    3: 'Breaststroke',
    4: 'Butterfly',
    5: 'Individual medley',
    6: 'Freestyle relay',
    7: 'Medley relay',
  },
  COURSE: {
    1: 'SCM',
    S: 'SCM',
    2: 'SCY',
    Y: 'SCY',
    3: 'LCM',
    L: 'LCM',
    X: 'Disqualified',
  },
  SPLIT: { C: 'Cumulative', I: 'Interval' },
  ATTACH: { A: 'Attached', U: 'Unattached' },
  ZONE: { E: 'Eastern', S: 'Southern', C: 'Central', W: 'Western' },
  COLOR: { GOLD: 'Gold', SILV: 'Silver', BRNZ: 'Bronze', BLUE: 'Blue', 'RED ': 'Red', WHIT: 'White' },
  PRELIMS_FINALS: { P: 'Prelims', F: 'Finals', S: 'Swim-off' },
  TIME: { NT: 'No time', NS: 'No swim', DNF: 'Did not finish', DQ: 'Disqualified', SCR: 'Scratch' },
  MEMBER: { R: 'Renewal', N: 'New', C: 'Change', D: 'Delete' },
  SEASON: { 1: 'Season 1', 2: 'Season 2', N: 'Year-round' },
  ORDER: { 0: 'Not swimming', 1: 'Leg 1', 2: 'Leg 2', 3: 'Leg 3', 4: 'Leg 4', A: 'Alternate' },
  ETHNICITY: {
    Q: 'African American',
    R: 'Asian or Pacific Islander',
    S: 'Caucasian',
    T: 'Hispanic',
    U: 'Native American',
    V: 'Other',
    W: 'Declined',
  },
};

// Characters allowed in an event time class code (Code 014). The left character is the
// lower bound and may be U (none); the right is the upper bound and may be O (none).
const TIME_CLASS = { 1: 'Novice', 2: 'B', P: 'BB', 3: 'A', 4: 'AA', 5: 'AAA', 6: 'AAAA', J: 'Junior', S: 'Senior' };

/** Describe an event age code (Code 025): lower age in the first two bytes, upper in the last two. */
export function describeEventAge(code) {
  if (!/^(\d\d|UN)(\d\d|OV)$/.test(code)) return undefined;
  const lo = code.slice(0, 2);
  const hi = code.slice(2);
  if (lo === 'UN' && hi === 'OV') return 'Open';
  if (lo === 'UN') return `${Number(hi)} and under`;
  if (hi === 'OV') return `${Number(lo)} and over`;
  return lo === hi ? `${Number(lo)}` : `${Number(lo)}–${Number(hi)}`;
}

/** Describe an event time class code (Code 014). */
export function describeTimeClass(code) {
  if (code.length !== 2) return undefined;
  const [a, b] = code;
  const lo = a === 'U' ? 'no lower limit' : TIME_CLASS[a];
  const hi = b === 'O' ? 'no upper limit' : TIME_CLASS[b];
  if (!lo || !hi) return undefined;
  return `${lo} to ${hi}`;
}

/**
 * Code tables of Hy-Tek's HY3 format, which has no published specification. Each value
 * was checked against real files, against the paired CL2 in the same export where one
 * exists, and against the community and open-source write-ups named on the wiki's HY3
 * page; see src/lib/hy3/records.mjs.
 * @type {Record<string, Record<string, string>>}
 */
export const HY3_CODES = {
  HY3_FILE: {
    '01': 'Merged meet entries',
    '02': 'Meet entries',
    '03': 'Rosters only',
    '04': 'Merged meet results',
    '07': 'Meet results',
    '08': 'Entries for swimmers advancing to another meet',
    17: 'Club times export',
  },
  HY3_SEX: { M: 'Male', F: 'Female', X: 'Mixed' },
  HY3_EVENT_SEX: { W: 'Women', M: 'Men', G: 'Girls', B: 'Boys', X: 'Mixed', F: 'Female (Team Manager)' },
  HY3_STROKE: {
    A: 'Freestyle',
    B: 'Backstroke',
    C: 'Breaststroke',
    D: 'Butterfly',
    E: 'Individual medley',
    F: '1 m springboard diving',
    G: '3 m springboard diving',
    H: 'Platform diving',
  },
  HY3_COURSE: { Y: 'Short course yards', S: 'Short course meters', L: 'Long course meters' },
  // S is a semifinal, shown by a Meet Manager export of a prelims/semis/finals event; a
  // swim-off is an event of its own (E1 column 96 S) whose result is round F.
  HY3_ROUND: { P: 'Prelims', F: 'Finals', S: 'Semifinals' },
  // D1 column 102: the athlete status symbols Hy-Tek prints on results (its Flags help
  // article), confirmed by a Meet Manager export with one status set per swimmer.
  HY3_SWIMMER_STATUS: { '%': 'Disabled', '#': 'Rookie', '*': 'Foreign', x: 'Exhibition' },
  // E2 column 96 and F2 column 111: Meet Manager's AdjStat (adjustment status) column.
  HY3_ADJ_STATUS: {
    '?': 'Backup times suggest the pad time may need adjusting',
    A: 'Pad time adjusted from the original',
    K: 'Pad time kept despite the backup times',
  },
  // E2/F2 columns 61-63, written only by Meet Manager's merge export. Hy-Tek
  // calls it the finals points place, but it is not the place scored: a swim that finished
  // 3rd and took 2nd-place points read 0. Demo exports (28 October 2026) wrote 999 when the
  // per-team scoring limit (individual and relay) or the qualifying-time rule kept a swim
  // from scoring, and 0 under score-fastest-heat-only and in every other case.
  HY3_POINTS_PLACE: {
    '0': 'No scoring bar',
    999: 'Not allowed to score (over the team scoring limit, or slower than the qualifying time)',
  },
  // E1 column 96: the Type set for the event in Meet Manager, checked one type per event in
  // a Meet Manager 8.0Gh export. Blank is Standard.
  HY3_EVENT_TYPE: { T: 'Time trial', S: 'Swim-off', D: 'Multi-class (para)', O: 'Open water' },
  // E1/F1 column 32: the event's status. So a prelims/finals event reads A until its final is
  // swum, and a three-round event reads B with prelims and semifinals swum. Every
  // value has been seen in an export.
  HY3_EVENT_ROUNDS: {
    U: 'Unseeded',
    1: 'Round 1 seeded',
    A: 'Round 1 done, not scored',
    2: 'Round 2 seeded',
    B: 'Round 2 done, not scored',
    3: 'Round 3 seeded',
    C: 'Round 3 done, not scored',
    S: 'Scored',
  },
  // B2 columns 93-100: the Meet Set-up screen. Each code was checked by a demo export with
  // that one setting changed, except where noted. The numbers are Hy-Tek's own, not the
  // order of the options on screen (ID format proves it), so unseen codes are not guessed.
  HY3_ID_FORMAT: {
    '01': 'USA Swimming',
    '02': 'Swimming New Zealand',
    '03': 'Swimming South Africa',
    '04': 'Australian Swimming',
    '05': 'British Swimming',
    '06': 'Other',
    '07': 'BCSSA (British Columbia summer league)',
    '08': 'US Masters Swimming',
  },
  HY3_MEET_TYPE: { '01': 'Standard', '02': 'Divisions by event', '03': 'Divisions by team', '04': 'Divisions by entry', '05': 'Flighted', '06': 'Divisions by time standard' },
  // C1 column 116, from a demo export with one team's status set to Exhibition.
  HY3_TEAM_STATUS: { x: 'Exhibition' },
  HY3_MEET_CLASS: {
    '01': 'Age group',
    '02': 'Senior / open',
    '03': 'High school',
    '04': 'College', // every college meet in the real files
    '05': 'YMCA', // the 2013 YMCA nationals file
    '06': 'Masters',
    '07': 'Para swimming',
  },
  // Column 100, from real files: 2 on every two-team dual meet, 3 on three-team meets.
  // Meet Manager would not switch the demo meet, whose events are not all timed finals.
  HY3_MEET_STYLE: { '1': 'Standard', '2': 'Two-team dual', '3': 'Double dual (three or more teams)' },
  HY3_STATUS: {
    Q: 'Disqualified',
    R: 'No show',
    F: 'No show (written as NS in the paired CL2)',
    D: 'Did not finish',
    S: 'Scratched from the next round',
  },
};

/**
 * Look up a code. Returns the description, or undefined when the value is not in the
 * table. Rule-built tables (event age, time class) are computed rather than listed.
 */
export function lookup(table, value) {
  if (table === 'EVENT_AGE') return describeEventAge(value);
  if (table === 'TIME_CLASS') return describeTimeClass(value);
  if (table === 'ETHNICITY') {
    const first = CODES.ETHNICITY[value[0]];
    if (!first) return undefined;
    const second = value[1] && value[1] !== ' ' ? CODES.ETHNICITY[value[1]] : undefined;
    return second ? `${first}; ${second}` : first;
  }
  const t = CODES[table] ?? HY3_CODES[table];
  if (!t) return undefined;
  // COLOR keeps its trailing space ("RED "); everything else is matched trimmed.
  return table === 'COLOR' ? t[value] : t[value.trim()];
}
