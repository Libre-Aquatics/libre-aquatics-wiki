// Record layouts for Hy-Tek HY3 files, in the same tuple shape as the SDIF layouts
// (src/lib/sdif/records.mjs): [start, length, key, label, type, codeTable, mandatory,
// note]. Columns are counted from 1. Hy-Tek has published no HY3 specification; these
// come from the community notes of 2012-13 (DeLano and Walsh), the open-source readers
// tunas and hytek-parser, and checks against real files. Where a field was confirmed by
// matching it to the same swim in the CL2 from the same export, the note says so; where
// only one source names a field, the note names that source; columns no source explains
// are labelled as undocumented. See docs/tools/hy3-reader.md and docs/software/file-formats/hy3.md.
//
// Times are total seconds ("114.87"), type SECONDS. Columns 129-130 are the checksum.

const CL2 = 'checked against the paired CL2';
const SEEN = 'consistent across real files';
const TUNAS = 'named by tunas';
const HP = 'named by hytek-parser';
const SWIMLIB = 'named by swimlib';
const DEMO = 'checked against a Meet Manager export made with known settings';
const HYTEK = "Hy-Tek's own definition, checked against a Meet Manager export";
const NOTES = 'named in the 2012-13 community notes';
const UNDOC = 'meaning not documented';
const FEEDER = 'checked against an Advancers export, and matched to the qualifying meet in real files that hold both meets';
const TMX = 'checked against a Team Manager export made with known settings';
const NAMED = "Hy-Tek's own name for the field; not yet checked against an export";

const CHECKSUM = [129, 2, 'checksum', 'Checksum', 'ALPHA', null, '', SEEN];

/** A 13-column relay swimmer slot in F3, starting at `at`. */
const slot = (at, n) => [
  [at, 1, `sex${n}`, `Swimmer ${n} sex`, 'CODE', 'HY3_SEX', '', SEEN],
  [at + 1, 5, `id${n}`, `Swimmer ${n} number`, 'INT', null, '', SEEN],
  [at + 6, 5, `abbr${n}`, `Swimmer ${n} surname, first five letters`, 'ALPHA', null, '', SEEN],
  [at + 11, 1, `round${n}`, `Swimmer ${n} round`, 'CODE', 'HY3_ROUND', '', SEEN],
  [at + 12, 1, `leg${n}`, `Swimmer ${n} leg (5-8 alternates)`, 'ALPHA', null, '', CL2],
];

/** An 11-column split block in G1: round, length counter, cumulative time. */
const split = (at, n) => [
  [at, 1, `round${n}`, `Split ${n} round`, 'CODE', 'HY3_ROUND', '', SEEN],
  [at + 1, 2, `counter${n}`, `Split ${n} length count`, 'INT', null, '', DEMO],
  [at + 3, 8, `time${n}`, `Split ${n} cumulative time`, 'SECONDS', null, '', DEMO],
];

/** The result fields E2 and F2 share. */
const RESULT = [
  [3, 1, 'round', 'Round', 'CODE', 'HY3_ROUND', 'M1', CL2],
  [4, 8, 'time', 'Time', 'SECONDS', null, '', CL2],
  [12, 1, 'course', 'Course', 'CODE', 'HY3_COURSE', '', CL2],
  [13, 1, 'status', 'Status', 'CODE', 'HY3_STATUS', '', CL2],
  [14, 2, 'dqCode', 'Disqualification code', 'ALPHA', null, '', CL2],
  [16, 1, 'exhibition', 'Exhibition (X)', 'ALPHA', null, '', CL2],
  [17, 4, 'roundPoints', 'Purpose unknown; Hy-Tek names it points for the round', 'INT', null, '', "Hy-Tek's own name for the field; 0 or blank in every file held, and no screen in the evaluation editions was found to fill it"],
  [21, 3, 'heat', 'Heat', 'INT', null, '', CL2],
  [24, 3, 'lane', 'Lane', 'INT', null, '', CL2],
  [27, 3, 'heatPlace', 'Place in heat', 'INT', null, '', CL2],
  [30, 4, 'place', 'Place', 'INT', null, '', CL2],
  [34, 3, 'tieBreakPlace', "Place set by a judge's decision or tie-breaker (0 none)", 'INT', null, '', DEMO],
  [37, 8, 'watch1', 'Backup time 1 (a watch; tunas: watch time 1)', 'SECONDS', null, '', DEMO],
  [45, 8, 'watch2', 'Backup time 2 (a watch; tunas: watch time 2)', 'SECONDS', null, '', DEMO],
  [53, 8, 'watch3', 'Backup time 3 (a watch; tunas: watch time 3)', 'SECONDS', null, '', DEMO],
  [61, 3, 'pointsPlace', 'Scoring bar (merge exports only; blank in a results export)', 'CODE', 'HY3_POINTS_PLACE', '', DEMO],
  [66, 8, 'padTime', 'Touchpad time as first recorded; an adjustment changes the official time, not this', 'SECONDS', null, '', DEMO],
  [75, 8, 'heatWatch', 'Watch time typed on the Heat Malfunction screen (0.00 if none); kept even if the adjustment is rejected', 'SECONDS', null, '', DEMO],
];

/** The entry fields E1 and F1 share, from the event sex onward. */
const ENTRY = [
  [15, 1, 'eventSex', 'Event sex and age category', 'CODE', 'HY3_EVENT_SEX', 'M1', CL2],
  [16, 6, 'distance', 'Distance (dives, for diving)', 'INT', null, 'M1', CL2],
  [22, 1, 'stroke', 'Stroke', 'CODE', 'HY3_STROKE', 'M1', CL2],
  [23, 3, 'ageMin', 'Event minimum age (0 = no limit)', 'INT', null, '', DEMO],
  [26, 3, 'ageMax', 'Event maximum age (109 = no limit)', 'INT', null, '', DEMO],
  [30, 2, 'eventDivision', "Event's division, by its place in the meet's division list (0 none)", 'ALPHA', null, '', DEMO],
  [32, 1, 'roundsFormat', "Event status: the latest round seeded or done, or S once scored", 'CODE', 'HY3_EVENT_ROUNDS', '', DEMO],
  [33, 6, 'fee', 'Entry fee', 'DEC', null, '', CL2],
  [39, 4, 'eventNumber', 'Event number', 'ALPHA', null, 'M1', CL2],
  [43, 8, 'seedConverted', 'Seed time, converted to the meet course', 'SECONDS', null, '', TUNAS],
  [51, 1, 'seedConvertedCourse', 'Course of the converted seed', 'CODE', 'HY3_COURSE', '', TUNAS],
  [52, 8, 'seedTime', 'Seed time as entered', 'SECONDS', null, '', CL2],
  [60, 1, 'seedCourse', 'Course of the seed as entered', 'CODE', 'HY3_COURSE', '', CL2],
  [61, 8, 'points', 'Points (results files)', 'DEC', null, '', CL2],
  [69, 8, 'jdPoints', "Judge's decision points (0 none; -1 means zero points)", 'SDEC', null, '', DEMO],
];

/** @type {Record<string, {name: string, fields: any[][]}>} */
export const HY3_RECORDS = {
  A1: {
    name: 'File description',
    fields: [
      [3, 2, 'fileCode', 'File type', 'CODE', 'HY3_FILE', 'M1', DEMO],
      [5, 25, 'description', 'Description', 'ALPHA', null, '', SEEN],
      [30, 15, 'vendor', 'Vendor', 'ALPHA', null, '', SEEN],
      [45, 14, 'software', 'Software and version', 'ALPHA', null, '', SEEN],
      [59, 8, 'created', 'File created', 'DATE', null, '', SEEN],
      [67, 9, 'createdTime', 'Time created', 'ALPHA', null, '', SEEN],
      [76, 53, 'licensee', 'Licensed to', 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
  B1: {
    name: 'Meet',
    fields: [
      [3, 45, 'name', 'Meet name', 'ALPHA', null, 'M1', DEMO],
      [48, 45, 'facility', 'Facility', 'ALPHA', null, '', DEMO],
      [93, 8, 'start', 'Start date', 'DATE', null, 'M1', TMX],
      [101, 8, 'end', 'End date', 'DATE', null, '', TMX],
      [109, 8, 'ageUp', 'Age-up date', 'DATE', null, '', TMX],
      [117, 5, 'altitude', 'Elevation', 'INT', null, '', TMX],
      CHECKSUM,
    ],
  },
  B2: {
    name: 'Meet details',
    fields: [
      [3, 45, 'notes', 'Meet name or notes', 'ALPHA', null, '', TUNAS],
      [48, 45, 'host', 'Host', 'ALPHA', null, '', TUNAS],
      [93, 2, 'idFormat', 'ID format', 'CODE', 'HY3_ID_FORMAT', '', DEMO],
      [95, 2, 'meetType', 'Meet type (divisions)', 'CODE', 'HY3_MEET_TYPE', '', DEMO],
      [97, 2, 'meetClass', 'Meet class (Team Manager writes its meet type here: AG, HS or SR)', 'CODE', 'HY3_MEET_CLASS', '', DEMO],
      [99, 1, 'course', 'Meet course', 'CODE', 'HY3_COURSE', '', DEMO],
      [100, 1, 'meetStyle', 'Meet style', 'CODE', 'HY3_MEET_STYLE', '', 'matched to dual and double-dual meets in real files'],
      [101, 6, 'fee', 'Meet fee (Team Manager: the swimmer surcharge)', 'DEC', null, '', CL2],
      [107, 2, 'courseCode', "First two letters of Team Manager's course code (YO, LS for LSY; blank from Meet Manager)", 'ALPHA', null, '', TMX],
      [109, 20, 'sanction', 'Sanction number', 'ALPHA', null, '', TUNAS],
      CHECKSUM,
    ],
  },
  C1: {
    name: 'Team',
    fields: [
      [3, 5, 'teamCode', 'Team code', 'ALPHA', null, 'M1', DEMO],
      [8, 30, 'name', 'Team name', 'ALPHA', null, '', DEMO],
      [38, 16, 'shortName', 'Short name', 'ALPHA', null, '', TMX],
      [54, 2, 'lsc', 'LSC', 'CODE', 'LSC', '', TMX],
      [56, 30, 'headCoachMen', "Primary head coach for men (Meet Manager); first coach in Team Manager's list", 'ALPHA', null, '', DEMO],
      [86, 30, 'headCoachWomen', "Primary head coach for women (Meet Manager); second coach in Team Manager's list", 'ALPHA', null, '', DEMO],
      [116, 1, 'status', 'Team status (x exhibition, blank normal)', 'CODE', 'HY3_TEAM_STATUS', '', DEMO],
      [118, 2, 'division', "Division, by its place in the meet's division list (0 none)", 'ALPHA', null, '', DEMO],
      [121, 2, 'region', "Region, by its place in the meet's region list (0 none); Team Manager writes its team type (AGE, HS) right-aligned in 120-122", 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
  C2: {
    name: 'Team address',
    fields: [
      [3, 30, 'address1', 'Address line 1 (Team Manager puts a Mail To name here)', 'ALPHA', null, '', TMX],
      [33, 30, 'address2', 'Address line 2', 'ALPHA', null, '', TMX],
      [63, 30, 'city', 'City', 'ALPHA', null, '', TMX],
      [93, 2, 'state', 'State', 'ALPHA', null, '', DEMO],
      [95, 10, 'postalCode', 'Postal code', 'ALPHA', null, '', TMX],
      [105, 3, 'country', 'Country', 'ALPHA', null, '', DEMO],
      [108, 1, 'state3', 'Third character of the state or province (NSW: NS at 93-94, W here)', 'ALPHA', null, '', TMX],
      [109, 4, 'registration', 'Registering body (USS, OTH)', 'ALPHA', null, '', TMX],
      [113, 5, 'teamCode2', "Team's alternate abbreviation (rarely filled)", 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
  C3: {
    name: 'Team contact',
    fields: [
      [3, 30, 'province', 'Province (free text, offered when the country is not the USA)', 'ALPHA', null, '', DEMO],
      [33, 20, 'phone1', 'Day phone', 'ALPHA', null, '', TMX],
      [53, 20, 'phone2', 'Evening phone', 'ALPHA', null, '', TMX],
      [73, 20, 'fax', 'Fax', 'ALPHA', null, '', TMX],
      [93, 36, 'email', 'Email', 'ALPHA', null, '', TMX],
      CHECKSUM,
    ],
  },
  C4: {
    name: 'Team staff (Team Manager)',
    fields: [
      [3, 30, 'name1', "Coach, first then last (third in Team Manager's list)", 'ALPHA', null, '', TMX],
      [33, 30, 'name2', 'Coach (fourth)', 'ALPHA', null, '', TMX],
      [63, 30, 'name3', 'Coach (fifth)', 'ALPHA', null, '', TMX],
      [93, 30, 'name4', 'Coach (sixth)', 'ALPHA', null, '', TMX],
      CHECKSUM,
    ],
  },
  // Meet Manager writes each coach as a C6 and C7 pair (in its Athletes / Teams / Email
  // export), where Team Manager uses C4. Settled by demo exports with seven coaches, one
  // filled in completely and the head-coach and coaches-for options varied.
  C6: {
    name: 'Coach (Meet Manager)',
    fields: [
      [3, 30, 'name', 'Name, first then last', 'ALPHA', null, 'M1', DEMO],
      [33, 15, 'title', 'Title', 'ALPHA', null, '', DEMO],
      [48, 20, 'phone', 'Phone', 'ALPHA', null, '', DEMO],
      [68, 20, 'cell', 'Cell phone', 'ALPHA', null, '', DEMO],
      [88, 36, 'email', 'Email', 'ALPHA', null, '', DEMO],
      [124, 1, 'primaryHeadCoach', 'Primary head coach (Y or N)', 'ALPHA', null, '', DEMO],
      [125, 1, 'primaryForWomen', 'Primary head coach for women (Y or N)', 'ALPHA', null, '', DEMO],
      [126, 1, 'primaryForMen', 'Primary head coach for men (Y or N)', 'ALPHA', null, '', DEMO],
      [127, 1, 'coachesWomenOnly', 'Coaches women only (Y or N)', 'ALPHA', null, '', DEMO],
      [128, 1, 'coachesMenOnly', 'Coaches men only (Y or N)', 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
  C7: {
    name: 'Coach certifications (Meet Manager)',
    fields: [
      [3, 15, 'cert1', 'Certification 1', 'ALPHA', null, '', DEMO],
      [18, 15, 'cert2', 'Certification 2', 'ALPHA', null, '', DEMO],
      [33, 15, 'cert3', 'Certification 3', 'ALPHA', null, '', DEMO],
      [48, 15, 'cert4', 'Certification 4', 'ALPHA', null, '', DEMO],
      [63, 6, 'cert1Expires', 'Certification 1 expiry (MMDDYY)', 'ALPHA', null, '', DEMO],
      [69, 6, 'cert2Expires', 'Certification 2 expiry (MMDDYY)', 'ALPHA', null, '', DEMO],
      [75, 6, 'cert3Expires', 'Certification 3 expiry (MMDDYY)', 'ALPHA', null, '', DEMO],
      [81, 6, 'cert4Expires', 'Certification 4 expiry (MMDDYY)', 'ALPHA', null, '', DEMO],
      [87, 20, 'lastName', "Coach's last name", 'ALPHA', null, 'M1', DEMO],
      [107, 20, 'firstName', "Coach's first name", 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
  C8: {
    name: 'Team alternate name',
    fields: [[111, 16, 'alternateName', "Team's alternate name", 'ALPHA', null, '', DEMO], CHECKSUM],
  },
  D1: {
    name: 'Swimmer',
    fields: [
      [3, 1, 'sex', 'Sex', 'CODE', 'HY3_SEX', 'M1', CL2],
      [4, 5, 'id', 'Swimmer number in this file', 'INT', null, 'M1', NOTES],
      [9, 20, 'lastName', 'Last name', 'ALPHA', null, 'M1', CL2],
      [29, 20, 'firstName', 'First name', 'ALPHA', null, '', CL2],
      [49, 20, 'preferredName', 'Preferred name', 'ALPHA', null, '', DEMO],
      [69, 1, 'middleInitial', 'Middle initial', 'ALPHA', null, '', TMX],
      [70, 14, 'ussNumber', 'Registration number', 'ALPHA', null, '', TMX],
      [84, 5, 'teamNumber', 'Competitor number', 'INT', null, '', DEMO],
      [89, 8, 'birthDate', 'Birth date', 'DATE', null, '', CL2],
      [97, 3, 'age', 'Age', 'INT', null, '', CL2],
      [100, 2, 'classYear', 'Class year or grade', 'ALPHA', null, '', TMX],
      [102, 1, 'status', 'Swimmer status (blank for normal)', 'CODE', 'HY3_SWIMMER_STATUS', '', HYTEK],
      [103, 3, 'division', 'Division number (0 none)', 'INT', null, '', NAMED],
      [113, 3, 'citizenship', 'Citizenship', 'ALPHA', null, '', DEMO],
      // Where it sat before Meet Manager 2.0Cl; no file fills both.
      [116, 3, 'citizenshipOld', 'Citizenship, in files from before Meet Manager 2.0Cl', 'ALPHA', null, '', CL2],
      [123, 2, 'leagueDivision', "Swimmer's division in a BCSSA meet (S1 to S9, O1, O2 or O8)", 'ALPHA', null, '', DEMO],
      [125, 1, 'mastersVerified', 'Masters registration verified (Y or N)', 'ALPHA', null, '', NAMED],
      CHECKSUM,
    ],
  },
  E1: {
    name: 'Individual entry',
    fields: [
      [3, 1, 'sex', 'Swimmer sex', 'CODE', 'HY3_SEX', '', SEEN],
      [4, 5, 'id', 'Swimmer number', 'INT', null, 'M1', NOTES],
      [9, 5, 'abbr', 'Surname, first five letters', 'ALPHA', null, '', DEMO],
      [14, 1, 'eventGender', 'Event sex (X for a mixed event)', 'CODE', 'HY3_SEX', '', DEMO],
      ...ENTRY,
      [77, 3, 'division', "Entry's division (its code in a divisions-by-entry meet)", 'ALPHA', null, '', DEMO],
      [80, 1, 'scratch', 'Scratched (Y or N)', 'ALPHA', null, '', DEMO],
      [81, 1, 'alternate', 'Alternate (Y or N)', 'ALPHA', null, '', DEMO],
      [82, 1, 'special', 'Special indicator (*, #, ! or $)', 'ALPHA', null, '', DEMO],
      [84, 1, 'exhibition', 'Exhibition (X)', 'ALPHA', null, '', CL2],
      [87, 2, 'qualifyingPlace', 'Place in the qualifying meet (blank if none was carried over)', 'INT', null, '', FEEDER],
      [92, 3, 'divisionCode', "Event's division code (Meet Manager); C for a typed custom entry time (Team Manager)", 'ALPHA', null, '', 'checked against Meet Manager and Team Manager exports made with known settings'],
      [96, 1, 'eventType', 'Event type (blank for a standard event)', 'CODE', 'HY3_EVENT_TYPE', '', DEMO],
      [97, 1, 'bonus', 'Bonus entry (Y or N)', 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
  E2: {
    name: 'Individual result',
    fields: [
      ...RESULT,
      [64, 2, 'dqCode2', 'Second infraction code (from the Secondary DQ Code dialog; no H2 follows on an individual swim)', 'ALPHA', null, '', DEMO],
      [83, 5, 'reaction', 'Reaction time', 'ALPHA', null, '', DEMO],
      [88, 8, 'swimDate', 'Swim date', 'DATE', null, '', CL2],
      [96, 1, 'adjStatus', 'Adjustment status of the pad time', 'CODE', 'HY3_ADJ_STATUS', '', HYTEK],
      [97, 4, 'dqOfficial', "Official who made the DQ call, by ID in the meet's officials (0 or blank none)", 'ALPHA', null, '', DEMO],
      [122, 2, 'jdHeatPlace', "Heat place set by a judge's decision (finals only, 0 none)", 'INT', null, '', DEMO],
      CHECKSUM,
    ],
  },
  F1: {
    name: 'Relay entry',
    fields: [
      [3, 5, 'teamCode', 'Team code', 'ALPHA', null, 'M1', DEMO],
      [8, 1, 'relayLetter', 'Relay letter', 'ALPHA', null, 'M1', CL2],
      [10, 3, 'relayAge', 'Relay age (multi-age and masters events; 0 if not asked)', 'INT', null, '', DEMO],
      [13, 1, 'relaySex', 'Relay gender', 'CODE', 'HY3_SEX', '', DEMO],
      [14, 1, 'eventGender', 'Event sex (X for a mixed event)', 'CODE', 'HY3_SEX', '', DEMO],
      ...ENTRY,
      [77, 3, 'division', "Relay's division (rarely filled)", 'ALPHA', null, '', SEEN],
      [80, 1, 'scratch', 'Scratched (Y or N)', 'ALPHA', null, '', DEMO],
      [81, 1, 'alternate', 'Alternate (Y or N)', 'ALPHA', null, '', DEMO],
      [82, 1, 'special', 'Special indicator (*, #, ! or $)', 'ALPHA', null, '', DEMO],
      [84, 1, 'exhibition', 'Exhibition (X)', 'ALPHA', null, '', CL2],
      [85, 1, 'swimmers', 'Number of swimmers', 'INT', null, '', TUNAS],
      [87, 2, 'qualifyingPlace', 'Place in the qualifying meet (blank if none was carried over)', 'INT', null, '', FEEDER],
      [92, 3, 'divisionCode', "Event's division code", 'ALPHA', null, '', DEMO],
      [96, 1, 'eventType', 'Event type (blank for a standard event)', 'CODE', 'HY3_EVENT_TYPE', '', DEMO],
      [97, 1, 'bonus', 'Bonus entry (Y or N)', 'ALPHA', null, '', DEMO],
      [98, 1, 'relayLetter2', 'Relay letter, repeated', 'ALPHA', null, '', SEEN],
      CHECKSUM,
    ],
  },
  F2: {
    name: 'Relay result',
    fields: [
      ...RESULT,
      [64, 2, 'dqCode2', 'Infraction code (as in H2)', 'ALPHA', null, '', 'checked against the H2 record that follows'],
      [83, 5, 'reaction1', 'Start reaction, swimmer 1', 'ALPHA', null, '', DEMO],
      [88, 5, 'reaction2', 'Exchange, swimmer 2 (signed, as +0.21)', 'ALPHA', null, '', DEMO],
      [93, 5, 'reaction3', 'Exchange, swimmer 3', 'ALPHA', null, '', DEMO],
      [98, 5, 'reaction4', 'Exchange, swimmer 4', 'ALPHA', null, '', DEMO],
      [103, 8, 'swimDate', 'Swim date', 'DATE', null, '', CL2],
      [111, 1, 'adjStatus', 'Adjustment status of the pad time', 'CODE', 'HY3_ADJ_STATUS', '', HYTEK],
      [112, 4, 'dqOfficial', "Official who made the DQ call, by ID in the meet's officials (0 or blank none)", 'ALPHA', null, '', DEMO],
      [122, 2, 'jdHeatPlace', "Heat place set by a judge's decision (finals only, 0 none)", 'INT', null, '', DEMO],
      CHECKSUM,
    ],
  },
  F3: {
    name: 'Relay swimmers',
    fields: [...Array.from({ length: 8 }, (_, i) => slot(3 + i * 13, i + 1)).flat(), CHECKSUM],
  },
  G1: {
    name: 'Splits',
    fields: [...Array.from({ length: 11 }, (_, i) => split(3 + i * 11, i + 1)).flat(), CHECKSUM],
  },
  H1: {
    name: 'Disqualification',
    fields: [
      [3, 2, 'dqCode', 'Disqualification code', 'ALPHA', null, '', DEMO],
      [5, 124, 'text', 'Description', 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
  H2: {
    name: 'Disqualification detail',
    fields: [
      [3, 2, 'dqCode', 'Infraction code (the second DQ code)', 'ALPHA', null, '', DEMO],
      [5, 124, 'text', 'Description of the second DQ code', 'ALPHA', null, '', DEMO],
      CHECKSUM,
    ],
  },
};

// E2 and F2 add fields between the shared RESULT ones; keep every layout in column order.
for (const r of Object.values(HY3_RECORDS)) r.fields.sort((x, y) => x[0] - y[0]);

/** Data width of one HY3 record before its two checksum digits. */
export const HY3_CONTENT_LENGTH = 128;
/** Full width of one HY3 record. */
export const HY3_RECORD_LENGTH = 130;
