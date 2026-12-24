// Record layouts for Hy-Tek CL2 files: the SDIF v3 layouts (src/lib/sdif/records.mjs)
// plus the columns CL2 writers fill where SDIF reserves space for future use, and the
// four-column checksum that replaces the last SDIF columns. Hy-Tek has published no CL2
// layout. Each added field is one seen in real Meet Manager, Team Manager and other CL2
// output; where no source explains a column it is labelled as undocumented rather than
// given a guessed meaning. See docs/software/file-formats/cl2.md and docs/tools/cl2-reader.md.
import { RECORDS } from '../sdif/records.mjs';

const EXT = 'CL2 extension';
const PAIRED = 'CL2 extension, checked against the HY3 from the same export';
const UNDOC = 'CL2 extension, meaning not documented';
const DEMO = 'CL2 extension, checked against a Meet Manager export made with known settings';
const TMX = 'CL2 extension, checked against a Team Manager export made with known settings';
const NAMED = "CL2 extension, by Hy-Tek's own name for the field; not yet checked against an export";

const CL2_1999 = 'CL2 extension, seen only in 1999 and 2000 files (software "CL II") and read from the places and heats beside it';
// The finals heat of a swim in a prelims and finals meet, or why it has none.
const finalsGroup = (at) => [at, 1, 'finalsGroup', 'Finals heat (1-3), A alternate, S scratched, Z did not advance, X no prelims (early files only)', 'ALPHA', null, '', CL2_1999];

const LSC = [4, 2, 'lsc', 'LSC', 'CODE', 'LSC', '', EXT];

/** Fields CL2 adds to each record type, by SDIF record code. */
const ADDED = {
  A0: [
    [14, 30, 'fileLabel', 'File label', 'ALPHA', null, '', EXT],
    [150, 4, 'formatTag', 'Hy-Tek format tag', 'ALPHA', null, '', EXT],
  ],
  B1: [[151, 4, 'meetFee', 'Meet fee, in cents', 'INT', null, '', PAIRED]],
  C1: [LSC],
  D0: [
    LSC,
    [8, 2, 'classYear', 'Class year or grade', 'ALPHA', null, '', EXT],
    [146, 1, 'heatPlace', "Place in heat, or the judge's decision heat place when one is set (last digit only)", 'ALPHA', null, '', PAIRED],
    // Fee in cents and a one-digit stroke, as in E0. Read as tenths plus a two-digit stroke
    // until a $6.15 fee (615, stroke 1) showed the boundary.
    [147, 3, 'feeCents', 'Entry fee, in cents (last three digits)', 'INT', null, '', PAIRED],
    [150, 1, 'strokeNumber', 'Stroke as a number (1 free, 5 medley)', 'ALPHA', null, '', PAIRED],
    [151, 2, 'pointsHundredths', 'Points, hundredths', 'ALPHA', null, '', PAIRED],
    finalsGroup(155),
    // X on exactly the swims the HY3 from the same export marks as exhibition.
    [156, 1, 'exhibition', 'Exhibition (X)', 'ALPHA', null, '', PAIRED],
  ],
  D3: [
    [43, 1, 'blind', 'Blind (T or F)', 'ALPHA', null, '', TMX],
    [44, 1, 'deaf', 'Deaf (T or F)', 'ALPHA', null, '', TMX],
    [45, 1, 'physical', 'Physical impairment (T or F)', 'ALPHA', null, '', TMX],
    [46, 1, 'cognitive', 'Cognitive impairment (T or F)', 'ALPHA', null, '', TMX],
  ],
  E0: [
    LSC,
    [144, 1, 'heatPlace', "Place in heat, or the judge's decision heat place when one is set (last digit only)", 'ALPHA', null, '', PAIRED],
    [145, 1, 'jdFinalPlace', "Finals place set by a judge's decision (Y or N)", 'ALPHA', null, '', DEMO],
    [146, 4, 'feeCents', 'Entry fee, in cents', 'INT', null, '', PAIRED],
    [150, 1, 'strokeNumber', 'Stroke as a number (1 free, 5 medley)', 'ALPHA', null, '', PAIRED],
    [151, 2, 'pointsHundredths', 'Points, hundredths', 'ALPHA', null, '', PAIRED],
    [153, 1, 'relaySex', 'Relay sex or category (Meet Manager writes X)', 'ALPHA', null, '', NAMED],
    finalsGroup(154),
    [155, 1, 'exhibition', 'Exhibition (X; place 0, no points)', 'ALPHA', null, '', EXT],
  ],
  F0: [
    LSC,
    [8, 2, 'classYear', 'Class year or grade', 'ALPHA', null, '', EXT],
    [13, 2, 'eventNumber', "Relay's event number (Team Manager entry files)", 'ALPHA', null, '', TMX],
  ],
  G0: [LSC],
  Z0: [[4, 8, 'fileLabel', 'File label, first 8 characters', 'ALPHA', null, '', EXT]],
};

const CHECKSUM = [
  [157, 2, 'checksumPrefix', 'Checksum prefix', 'ALPHA', null, '', EXT],
  [159, 2, 'checksum', 'Checksum', 'ALPHA', null, '', EXT],
];

// On a swim record the first prefix character is a flag of its own: Y when a judge's
// decision set the finals place (a demo export, and the seven finals JD swims of a real
// file with its HY3), N otherwise. Prelim JD places leave it N.
const D0_CHECKSUM = [
  [157, 1, 'jdFinalPlace', "Finals place set by a judge's decision (Y or N)", 'ALPHA', null, '', PAIRED],
  [158, 1, 'checksumPrefix', 'Checksum prefix', 'ALPHA', null, '', EXT],
  CHECKSUM[1],
];

/**
 * CL2 layouts: every SDIF layout with the CL2 fields added, SDIF fields that would
 * run into the checksum columns cut back to column 156, and the checksum appended.
 * @type {typeof RECORDS}
 */
export const CL2_RECORDS = Object.fromEntries(
  Object.entries(RECORDS).map(([code, { name, fields }]) => {
    const kept = fields
      .filter(([start]) => start <= 156)
      .map((f) => (f[0] + f[1] - 1 > 156 ? [f[0], 157 - f[0], ...f.slice(2)] : f));
    const all = [...kept, ...(ADDED[code] ?? []), ...(code === 'D0' ? D0_CHECKSUM : CHECKSUM)].sort((a, b) => a[0] - b[0]);
    return [code, { name, fields: all }];
  }),
);
