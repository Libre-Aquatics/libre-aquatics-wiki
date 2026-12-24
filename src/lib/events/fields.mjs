// Field tables for Hy-Tek's two event-list files, EV3 and HYV. Both are lines of fields
// separated by semicolons: one line for the meet, then one for each event. Hy-Tek publishes
// no layout; see docs/software/file-formats/ev3.md and hyv.md for how each meaning was found.
// A field is [key, label, type, code table, note]; its position in the list is its number.
// A note marks a meaning that was not confirmed by an export made with known settings.

export const EVENT_CODES = {
  COURSE: { L: 'Long course metres', S: 'Short course metres', Y: 'Yards' },
  ROUND: { P: 'Prelims and finals', F: 'Timed finals' },
  KIND: { I: 'Individual', R: 'Relay' },
  YESNO: { Y: 'Yes', N: 'No' },
  HYV_SEX: { F: 'Female', M: 'Male', X: 'Mixed' },
  HYV_STROKE: { 1: 'Freestyle', 2: 'Backstroke', 3: 'Breaststroke', 4: 'Butterfly', 5: 'Medley', 6: 'Diving' },
  EV3_SEX: { B: 'Boys', G: 'Girls', M: 'Men', W: 'Women', X: 'Mixed' },
  EV3_STROKE: {
    A: 'Freestyle', B: 'Backstroke', C: 'Breaststroke', D: 'Butterfly', E: 'Medley',
    F: 'One-metre diving', G: 'Three-metre diving', H: 'Platform diving',
  },
  EV3_TYPE: { N: 'Standard', T: 'Time trial', S: 'Swim-off', O: 'Open water', D: 'Multi-class' },
  EV3_FORMAT: { A: 'Versions up to 4.0', 3: 'Version 5.0 or later' },
  ID_FORMAT: {
    1: 'USA Swimming', 2: 'New Zealand', 3: 'South Africa', 4: 'Australia', 5: 'British Swimming',
    6: 'Other', 7: 'BCSSA', 8: 'US Masters',
  },
  MEET_CLASS: { A: 'Age group', O: 'Open or senior', C: 'College', H: 'High school', M: 'Masters', Y: 'YMCA', D: 'Para' },
};

const SWIMLIB = "name from swimlib's field list";
const CHECK = ['check', 'Check code', 'CHECK'];

export const HYV_MEET = [
  ['name', 'Meet name', 'TEXT'],
  ['start', 'Start date', 'DATE'],
  ['end', 'End date', 'DATE'],
  ['ageUp', 'Age-up date', 'DATE'],
  ['course', 'Course', 'CODE', 'COURSE'],
  ['facility', 'Facility', 'TEXT'],
  ['unknown7', 'Purpose unknown', 'TEXT', null, 'blank in every file seen'],
  ['maker', 'Software maker', 'TEXT'],
  ['version', 'Meet Manager version', 'TEXT'],
  ['layout', 'Layout letter and converted entries', 'LAYOUT'],
  CHECK,
];

/** Layouts A and B stop after the fee; C adds the other two courses and the division. */
export const HYV_EVENT = [
  ['number', 'Event number', 'TEXT'],
  ['round', 'Format', 'CODE', 'ROUND'],
  ['sex', 'Sex', 'CODE', 'HYV_SEX'],
  ['kind', 'Individual or relay', 'CODE', 'KIND'],
  ['ageLow', 'Lowest age', 'AGE'],
  ['ageHigh', 'Highest age', 'AGE'],
  ['distance', 'Distance, or diving board', 'INT'],
  ['stroke', 'Stroke', 'CODE', 'HYV_STROKE'],
  ['slow1', 'Slower than, meet course', 'LIMIT'],
  ['fast1', 'This or faster, meet course', 'LIMIT'],
  ['comment', 'First event comment', 'TEXT'],
  ['fee', 'Entry fee', 'DEC'],
  ['slow2', 'Slower than, second course', 'LIMIT'],
  ['fast2', 'This or faster, second course', 'LIMIT'],
  ['slow3', 'Slower than, third course', 'LIMIT'],
  ['fast3', 'This or faster, third course', 'LIMIT'],
  ['divisionCode', 'Division code', 'TEXT'],
  ['division', 'Division name', 'TEXT'],
];
export const HYV_SHORT = 12;

const EV3_FIRST_23 = [
  ['name', 'Meet name', 'TEXT'],
  ['facility', 'Facility', 'TEXT'],
  ['start', 'Start date', 'DATE'],
  ['end', 'End date', 'DATE'],
  ['ageUp', 'Age-up date', 'DATE'],
  ['course', 'Course', 'COURSE_RULE'],
  ['teamFee', 'Team surcharge', 'DEC'],
  ['athleteFee', 'Athlete surcharge', 'DEC'],
  ['facilityFee', 'Facility surcharge', 'DEC'],
  ['maker', 'Written by', 'TEXT'],
  ['licensee', 'Licensee', 'TEXT'],
  ['version', 'Meet Manager version', 'TEXT'],
  ['created', 'File date', 'DATE'],
  ['formatMark', 'Format mark', 'CODE', 'EV3_FORMAT', 'probable; purpose not confirmed'],
  ['sanction', 'Sanction number', 'TEXT'],
  ['altitude', 'Altitude', 'INT'],
  ['since', 'Entry times must be from this date or later', 'DATE'],
  ['openAge', 'Lowest age for open events', 'INT'],
  ['maxTotal', 'Most entries per athlete for the meet', 'INT'],
  ['maxIndividual', 'Most individual entries for the meet', 'INT'],
  ['maxRelay', 'Most relay entries for the meet', 'INT'],
  ['idFormat', 'ID format', 'CODE', 'ID_FORMAT'],
  ['meetClass', 'Meet class', 'CODE', 'MEET_CLASS'],
];
const EV3_ADDRESS = [
  ['deadline', 'Entry deadline', 'DATE'],
  ['address1', 'Address', 'TEXT'],
  ['address2', 'Address, second line', 'TEXT'],
  ['city', 'City', 'TEXT'],
  ['state', 'State', 'TEXT'],
  ['postcode', 'Postcode', 'TEXT'],
  ['country', 'Country', 'TEXT'],
  ['lsc', 'LSC', 'TEXT'],
];
const EV3_NO_TIME = [['excludeNoTime', 'Entries without a time excluded', 'CODE', 'YESNO']];
const EV3_MINIMUM = [
  ['minimumTime', 'Entered at the minimum time if qualified in another course', 'CODE', 'YESNO'],
  ['opens', 'Entries open', 'DATE'],
];

/** The EV3 meet line by its number of fields. The check code is always the last one. */
export const EV3_MEET = {
  24: [...EV3_FIRST_23, CHECK],
  32: [...EV3_FIRST_23, ...EV3_ADDRESS, CHECK],
  33: [...EV3_FIRST_23, ...EV3_ADDRESS, ...EV3_NO_TIME, CHECK],
  35: [...EV3_FIRST_23, ...EV3_ADDRESS, ...EV3_NO_TIME, ...EV3_MINIMUM, CHECK],
};

export const EV3_EVENT = [
  ['group', 'Event number without its letter', 'TEXT'],
  ['number', 'Event number', 'TEXT'],
  ['round', 'Format', 'CODE', 'ROUND'],
  ['rounds', 'Number of rounds', 'INT'],
  ['kind', 'Individual or relay', 'CODE', 'KIND'],
  ['sex', 'Sex', 'CODE', 'EV3_SEX'],
  ['ageLow', 'Lowest age', 'AGE'],
  ['ageHigh', 'Highest age', 'AGE'],
  ['distance', 'Distance', 'INT'],
  ['stroke', 'Stroke or diving board', 'CODE', 'EV3_STROKE'],
  ['dives', 'Number of dives', 'INT'],
  ['divisionCode', 'Division code', 'TEXT'],
  ['division', 'Division name', 'TEXT'],
  ['type', 'Event type', 'CODE', 'EV3_TYPE'],
  ['fee', 'Entry fee', 'DEC'],
  ['slowL', 'Slower than, long course metres', 'LIMIT'],
  ['fastL', 'This or faster, long course metres', 'LIMIT'],
  ['slowS', 'Slower than, short course metres', 'LIMIT'],
  ['fastS', 'This or faster, short course metres', 'LIMIT'],
  ['slowY', 'Slower than, yards', 'LIMIT'],
  ['fastY', 'This or faster, yards', 'LIMIT'],
  ['session', 'Session', 'INT'],
  ['place', 'Place in the session', 'INT', null, SWIMLIB],
  ['day', 'Day of the meet', 'INT', null, SWIMLIB],
  ['time', 'Session start time', 'TEXT'],
  ['sessionCourse', 'Session course', 'CODE', 'COURSE'],
  ['sessionTotal', 'Most entries per athlete for the session', 'INT'],
  ['sessionIndividual', 'Most individual entries for the session', 'INT'],
  ['sessionRelay', 'Most relay entries for the session', 'INT'],
  ['relayTeam', 'Swimmers in a relay team', 'INT'],
];
