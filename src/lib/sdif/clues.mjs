// Spots an HY3, CL2, EV3, HYV, REC, STD or GEN file that could settle something the readers do not know yet: a value
// in a column whose use is still open, or a column, record type or code no layout covers.
// The reader then asks the person to email about it. Nothing here sends anything, and the
// email text names columns only: no names, results, file name or meet, because these files
// carry swimmers' personal data.
import { looksLikeCl2, cl2ChecksumDigits } from './validate.mjs';
import { CL2_RECORDS } from '../cl2/records.mjs';
import { HY3_RECORDS } from '../hy3/records.mjs';
import { hy3ChecksumDigits } from '../hy3/hy3.mjs';
import { eventCheckCode } from '../events/events.mjs';
import { FILE_VERSIONS } from '../timing/gen.mjs';

export const CLUE_EMAIL = 'info@libreaquatics.org';

/** Open columns: [record codes, first column, width, what it may be, values every known file has]. */
const OPEN = {
  hy3: [
    [['E2', 'F2'], 17, 4, 'may be the points for the round', /^[0. ]*$/],
    [['D1'], 103, 3, "may be the swimmer's division number", /^[0 ]*$/],
    [['D1'], 125, 1, 'may show that a masters registration was verified', /^[N ]?$/],
  ],
  cl2: [[['E0'], 153, 1, 'may be the sex or category of the relay', /^[X ]?$/]],
};

const FORMAT = {
  hy3: { layouts: HY3_RECORDS, width: 128, valid: (raw) => raw.length >= 130 && raw.slice(128, 130) === hy3ChecksumDigits(raw) },
  cl2: { layouts: CL2_RECORDS, width: 156, valid: (raw) => raw.length >= 160 && raw.slice(158, 160) === cl2ChecksumDigits(raw) },
};
// Team Manager's team type runs over column 120, which the C1 region note already explains.
const EXPLAINED = new Set(['hy3 C1 120']);
// Only Hy-Tek's own codes are worth asking about, and only in HY3: CL2 fields use SDIF's 1998
// tables, where newer countries, LSCs and diving strokes are missing as a matter of course.
// Also set aside: Team Manager's meet types in the class column, and the round letters of G1,
// where a negative split overflows into the next column.
const ownCode = (code, f) =>
  f.type === 'CODE' && !!f.table?.startsWith('HY3_') && code !== 'G1' && !(f.key === 'meetClass' && /^(AG|HS|SR)$/.test(f.raw.trim()));

const covered = {};
for (const [format, { layouts, width }] of Object.entries(FORMAT)) {
  for (const [code, { fields }] of Object.entries(layouts)) {
    const cols = new Uint8Array(width + 1);
    for (const [start, len] of fields) cols.fill(1, start, start + len);
    covered[`${format} ${code}`] = cols;
  }
}

const span = (a, z) => (a === z ? `column ${a}` : `columns ${a}-${z}`);
const short = (raw) => (/^[A-Za-z0-9.+-]{1,4}$/.test(raw.trim()) ? raw.trim() : null);

/**
 * The same for an event list. Its fields are numbered, and only its meet line has a check
 * code, so event lines count when the meet line is as it was written.
 */
function findEventClues(records, format, add) {
  const meet = records[0];
  if (!meet || meet.fields.at(-1)?.raw !== eventCheckCode(meet.raw, format)) return;
  for (const rec of records) {
    const line = rec === meet ? 'Meet line' : 'Event line';
    if (rec.fields.length !== rec.expected) add('column', `${line} with ${rec.fields.length} fields, where the reader knows ${rec.expected}`, rec);
    for (const f of rec.fields) {
      if (!f.raw.trim()) continue;
      const place = `${line} field ${f.index}`;
      // The place only, never the characters: a field of unknown purpose could hold a name.
      if (f.key === 'unknown7') add('open', `${place} is filled in, and its purpose is unknown`, rec);
      else if (f.key.startsWith('extra')) continue;
      else if (f.value?.unknown || (f.kind === 'CODE' && f.meaning === undefined)) {
        const value = short(f.raw);
        add(f.key === 'formatMark' || f.kind === 'COURSE_RULE' ? 'open' : 'code', `${place} (${f.label}) holds ${value ? `the code "${value}"` : 'a code'} the reader does not know`, rec);
      }
    }
  }
}

/**
 * The same for the binary record and standards files, which are read by position from 0. They
 * have no checksum, so every block counts.
 */
function findBlockClues(records, format, add) {
  const head = records[0];
  for (const rec of records) {
    const block = rec === head ? 'Header' : format === 'rec' ? 'Record' : 'Event';
    for (const f of rec.fields) {
      if (f.value == null) continue;
      const place = `${block} position${f.len > 1 ? 's' : ''} ${f.start}${f.len > 1 ? `-${f.start + f.len - 1}` : ''}`;
      // The place only, never the characters.
      // The oldest headers have a stray A where a record keeps its type of time.
      if (/^(spare|pad)/.test(f.key) && !(rec === head && f.value === 'A')) add('column', `${place} ${f.len > 1 ? 'are' : 'is'} filled in, and the reader knows no use for ${f.len > 1 ? 'them' : 'it'}`, rec);
      if (f.kind === 'TIME' && f.value.invalid) add('open', `${block} position ${f.start} holds a time stored in a way the reader cannot decode`, rec);
      else if (f.kind === 'CODE' && f.meaning === undefined) {
        const value = short(f.raw);
        add('code', `${place} (${f.label}) ${f.len > 1 ? 'hold' : 'holds'} ${value ? `the code "${value}"` : 'a code'} the reader does not know`, rec);
      }
    }
  }
}

/** The same for a race file, whose layout is published but whose versions and writers are not. */
function findRaceClues(records, add) {
  for (const rec of records) {
    const line = rec === records[0] ? 'Header' : 'Lane line';
    if (rec.fields.length > rec.expected) add('column', `${line} with ${rec.fields.length} fields, where the layout has ${rec.expected}`, rec);
    for (const f of rec.fields) {
      const value = short(f.raw);
      const seen = value ? `the code "${value}"` : 'a code';
      if (f.value?.unknown) add('code', `${line} field ${f.index} (${f.label}) holds ${seen} the reader does not know`, rec);
      if (f.key === 'version' && f.value && !FILE_VERSIONS.includes(f.value)) add('open', `${line} field ${f.index} (${f.label}) holds ${seen}, a version not seen before`, rec);
    }
  }
}

/**
 * @param {any[]} records records from any of the parsers
 * @param {'sdif'|'cl2'|'hy3'|'ev3'|'hyv'|'rec'|'std'|'gen'} format the reader's format; a CL2 opened as SDIF is checked as CL2
 * @returns {{kind: 'open'|'column'|'record'|'code', text: string, lines: number, line: number, unit?: string}[]}
 */
export function findClues(records, format) {
  const as = format === 'sdif' ? (looksLikeCl2(records) ? 'cl2' : null) : format;
  if (!as) return [];
  const found = new Map();
  const add = (kind, text, rec) => {
    const c = found.get(text) ?? { kind, text, lines: 0, line: rec.line };
    c.lines++;
    found.set(text, c);
  };
  const order = ['open', 'record', 'column', 'code'];
  const sorted = () => [...found.values()].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || a.line - b.line);
  if (as === 'ev3' || as === 'hyv') {
    findEventClues(records, as, add);
    return sorted();
  }
  if (as === 'rec' || as === 'std') {
    findBlockClues(records, as, add);
    return sorted().map((c) => ({ ...c, unit: 'block' }));
  }
  if (as === 'gen') {
    findRaceClues(records, add);
    return sorted();
  }
  const { layouts, width, valid } = FORMAT[as];
  for (const rec of records) {
    // A line edited or damaged after export fails its checksum and proves nothing.
    if (!valid(rec.raw)) continue;
    const { code, raw } = rec;
    if (!layouts[code]) {
      // B3 is written blank, so a record type counts only when it holds something.
      if (/^[A-Z]\d$/.test(code) && raw.slice(2, width).trim()) add('record', `Record type ${code}, which the reader has no layout for`, rec);
      continue;
    }
    for (const [codes, start, len, use, usual] of OPEN[as]) {
      const cell = raw.slice(start - 1, start - 1 + len);
      if (codes.includes(code) && !usual.test(cell)) {
        const value = short(cell);
        add('open', `${code} ${span(start, start + len - 1)} ${len > 1 ? 'hold' : 'holds'} ${value ? `"${value}"` : 'an unexpected value'} (${use})`, rec);
      }
    }
    const cols = covered[`${as} ${code}`];
    for (let c = 3; c <= width; c++) {
      const free = (n) => n <= width && !cols[n] && raw[n - 1] !== ' ' && !EXPLAINED.has(`${as} ${code} ${n}`);
      if (!free(c)) continue;
      const from = c;
      while (free(c + 1)) c++;
      // The place only, never the characters: an unknown column could hold a name.
      add('column', `${code} ${span(from, c)} ${c > from ? 'are' : 'is'} filled in, and the reader has no meaning for ${c > from ? 'them' : 'it'}`, rec);
    }
    if (as !== 'hy3') continue;
    for (const f of rec.fields) {
      if (!ownCode(code, f) || f.meaning !== undefined || !f.raw.trim()) continue;
      const value = short(f.raw);
      add('code', `${code} ${span(f.start, f.start + f.len - 1)} (${f.label}) ${f.len > 1 ? 'hold' : 'holds'} ${value ? `the code "${value}"` : 'a code'} the reader does not know`, rec);
    }
  }
  return sorted();
}

/** One clue as a line of text. */
export const clueLine = (c) => `${c.text}, ${c.unit ? 'in' : 'on'} ${c.lines} ${c.unit ?? 'line'}${c.lines === 1 ? '' : 's'}`;

const MOST = 8;

/**
 * The email a person can send, with no personal data in it.
 * @param {ReturnType<typeof findClues>} clues
 * @param {'sdif'|'cl2'|'hy3'|'ev3'|'hyv'|'rec'|'std'|'gen'} format
 * @param {{kind?: string, kindLabel?: string, program?: string, programVersion?: string} | null} [about]
 */
export function clueEmail(clues, format, about) {
  const noun = format === 'sdif' ? 'CL2' : format.toUpperCase();
  // Program names come from the file, so only the ones we know are repeated.
  const known = ['Hy-Tek Meet Manager', 'Hy-Tek Team Manager', 'SwimCloud', 'Gen7 Swimming'].includes(about?.program ?? '');
  const version = known && /^[\w.]{1,12}$/.test(about?.programVersion ?? '') ? ` ${about?.programVersion}` : '';
  const text = [
    `The ${noun} file reader found something new in a file I opened.`,
    '',
    ...(about?.kindLabel ? [`Kind of file: ${about.kindLabel}`] : []),
    `Written by: ${known ? about?.program : 'another program, or not stated'}${version}`,
    '',
    ...clues.slice(0, MOST).map((c) => `- ${clueLine(c)}`),
    ...(clues.length > MOST ? [`- and ${clues.length - MOST} more`] : []),
    '',
    'Anything I know about the meet or its settings:',
    '',
  ].join('\r\n');
  const subject = `Unusual ${noun} file`;
  return { subject, text, href: `mailto:${CLUE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}` };
}
