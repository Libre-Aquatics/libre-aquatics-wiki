// Hy-Tek CL2 reader library: parsing with the CL2 layouts, the per-line checksum and
// its prefix, working out what kind of file it is and which program wrote it, and the
// CL2 checks layered over the SDIF validator. Browser and Node both; no network.
import { parseSdif } from '../sdif/parse.mjs';
import { validateSdif, cl2ChecksumDigits, done } from '../sdif/validate.mjs';
import { CL2_RECORDS } from './records.mjs';
import { csvCell } from '../sdif/csv.mjs';

export { cl2ChecksumDigits };

const finding = (level, line, code, message, field) => ({ level, line, code, field: field ?? null, message });

/**
 * The checksum prefix (columns 157-158) a line should carry. In results files the
 * individual swim records (D0) carry "NN" and every other record " N"; in entry and
 * roster files every record carries " N". A D0 whose finals place was set by a judge's
 * decision carries "YN", the Y being that flag rather than part of the prefix.
 * @param {'results'|'entries'|'roster'|'other'} kind
 * @param {string} code record code
 * @returns {string[]} acceptable prefixes, the usual one first
 */
export function expectedPrefixes(kind, code) {
  if (code === 'D0' && kind === 'results') return ['NN', 'YN'];
  return [' N'];
}

/**
 * What a CL2 file is and what wrote it, from its A0 and Z0 records.
 * @param {any[]} records decoded records
 */
export function identifyCl2(records) {
  const a0 = records.find((r) => r.code === 'A0');
  const z0 = records.findLast?.((r) => r.code === 'Z0') ?? [...records].reverse().find((r) => r.code === 'Z0');
  const v = a0?.values ?? {};
  const fileCode = v.fileCode ?? '';
  const label = v.fileLabel ?? '';
  const tag = v.formatTag ?? '';
  const version = v.softwareVersion ?? '';
  const contact = v.contactName ?? '';

  let kind = 'other';
  if (fileCode === '02') kind = 'results';
  else if (fileCode === '20' && /swimmers only|roster/i.test(label)) kind = 'roster';
  else if (fileCode === '20') kind = 'entries';
  else if (/^TM43$/.test(tag)) kind = 'roster';
  else if (/^TM4/.test(tag)) kind = 'entries';

  // The software name field reads "Hy-Tek, Ltd" in every CL2 seen, whoever wrote it,
  // so the version and contact fields are what tell the programs apart.
  let program = 'Unknown program';
  if (/swimcloud/i.test(contact) || /swimcloud/i.test(v.software ?? '')) program = 'SwimCloud';
  else if (/^WMM\b/i.test(version)) program = 'Hy-Tek Meet Manager';
  else if (/^TM/.test(tag)) program = 'Hy-Tek Team Manager';
  else if (v.software && !/hy-?tek/i.test(v.software)) program = v.software;
  const programVersion = /^WMM\b/i.test(version) ? version.replace(/^WMM\s*/i, '') : version;

  const kindLabel = { results: 'Meet results', entries: 'Meet entries', roster: 'Roster (swimmers only)', other: 'Other' }[kind];
  return {
    kind,
    kindLabel,
    fileCode,
    label,
    tag,
    program,
    programVersion,
    buildNote: z0?.values?.notes ?? '',
  };
}

/**
 * Check every line's checksum digits and prefix.
 * @returns {{lines: number, digitsFailed: any[], prefixFailed: any[], variants: Map<string, number>}}
 */
export function checkChecksums(records, kind) {
  const digitsFailed = [];
  const prefixFailed = [];
  const variants = new Map();
  let lines = 0;
  for (const rec of records) {
    if (rec.raw.length < 160) {
      digitsFailed.push(rec);
      continue;
    }
    lines++;
    if (rec.raw.slice(158, 160) !== cl2ChecksumDigits(rec.raw)) digitsFailed.push(rec);
    const prefix = rec.raw.slice(156, 158);
    const ok = expectedPrefixes(kind, rec.code);
    if (!ok.includes(prefix)) prefixFailed.push(rec);
    else if (prefix !== ok[0]) variants.set(prefix, (variants.get(prefix) ?? 0) + 1);
  }
  return { lines, digitsFailed, prefixFailed, variants };
}

/**
 * Parse a CL2 file with the CL2 layouts. The result is a parseSdif result with a
 * `cl2` summary added: what the file is, what wrote it and how its checksums fared.
 * @param {ArrayBuffer|Uint8Array|string} input
 * @param {{fileName?: string}} [opts]
 */
export function parseCl2(input, opts = {}) {
  const parsed = parseSdif(input, { ...opts, layouts: CL2_RECORDS });
  // SDIF's four-column points field has room only for "13." ; CL2 keeps the hundredths
  // in columns 151-152 of D0 and E0, so put the two back together.
  for (const ev of parsed.model.events.values()) {
    for (const e of ev.entries) {
      const hundredths = /^\d\d$/.test(e.record?.values?.pointsHundredths ?? '') ? Number(e.record.values.pointsHundredths) : null;
      if (hundredths != null && typeof e.points === 'number') e.points = Math.trunc(e.points) + hundredths / 100;
    }
  }
  const id = identifyCl2(parsed.records);
  const sums = checkChecksums(parsed.records, id.kind);
  parsed.cl2 = { ...id, checksums: { lines: sums.lines, passed: sums.lines - sums.digitsFailed.length } };
  parsed.cl2Detail = sums;
  return parsed;
}

/** True when most lines end in a CL2 checksum (two characters, then two digits). */
export function hasChecksums(records) {
  const tagged = records.filter((r) => /^[ A-Z]{2}\d{2}$/.test(r.raw.slice(156, 160)));
  return records.length > 0 && tagged.length / records.length > 0.8;
}

/**
 * Validate a parsed CL2 file: the SDIF checks, less the notes that CL2 itself
 * explains, plus the checksum, prefix and identification findings.
 * @param {ReturnType<typeof parseCl2>} parsed
 */
export function validateCl2(parsed) {
  const base = validateSdif(parsed).findings.filter(
    // The SDIF validator's own CL2 checksum note is replaced by the fuller checks below.
    (f) => !f.message.startsWith('This looks like a Hy-Tek CL2 file.'),
  );
  const { records } = parsed;
  if (!records.length) return done(base);
  const id = parsed.cl2 ?? identifyCl2(records);

  // A roster ("Swimmers Only") lists each swimmer on a D0 with no event, so the event
  // fields SDIF requires are blank by design there.
  const rosterEventFields = new Set(['eventSex', 'distance', 'stroke', 'eventAge']);
  let rosterBlanks = 0;
  const out = [];
  for (const f of base) {
    if (id.kind === 'roster' && f.code === 'D0' && f.level === 'error' && rosterEventFields.has(f.field)) {
      rosterBlanks++;
      continue;
    }
    // LSC codes in the CL2 columns are checked against the 1998 table, which lacks
    // later codes; report those as notes rather than warnings.
    if (f.field === 'lsc' && f.level === 'warning') out.push({ ...f, level: 'info' });
    // Team Manager writes X in the D3 ethnicity field, a value the table does not define.
    else if (f.code === 'D3' && f.field === 'ethnicity' && f.level === 'warning' && /code "X"/.test(f.message)) {
      out.push({ ...f, level: 'info', message: `${f.message} Hy-Tek Team Manager writes X here.` });
    } else out.push(f);
  }
  if (rosterBlanks) {
    out.push(finding('info', 0, 'D0', 'This is a roster: its D0 records list swimmers without events, so the event sex, distance, stroke and age group are blank, as Team Manager writes them.'));
  }

  const sums = parsed.cl2Detail ?? checkChecksums(records, id.kind);

  if (!hasChecksums(records)) {
    out.push(
      finding(
        'error',
        records[0].line,
        records[0].code,
        'Most lines have no CL2 checksum in columns 157-160, so this is probably a plain SDIF file. Open it in the SDIF file reader instead.',
      ),
    );
    return done(out);
  }

  const where = (list) => (list.length > 1 ? `; the first is on line ${list[0].line}` : '');
  if (sums.digitsFailed.length) {
    const first = sums.digitsFailed[0];
    out.push(
      finding(
        'error',
        first.line,
        first.code,
        `${sums.digitsFailed.length} of ${records.length} lines fail the CL2 checksum (columns 159-160)${where(sums.digitsFailed)}. A line changed after it was exported, or saved again with different characters, fails this way.`,
        'checksum',
      ),
    );
  } else {
    out.push(finding('info', 0, '', `Every line passes the CL2 checksum (columns 159-160).`));
  }
  if (sums.prefixFailed.length) {
    const first = sums.prefixFailed[0];
    out.push(
      finding(
        'warning',
        first.line,
        first.code,
        `${sums.prefixFailed.length} lines have a checksum prefix (columns 157-158) other than the one ${id.kindLabel.toLowerCase()} files use${where(sums.prefixFailed)}. Expected "${expectedPrefixes(id.kind, first.code)[0]}" on ${first.code} records.`,
        'checksumPrefix',
      ),
    );
  }
  for (const [prefix, n] of sums.variants) {
    out.push(finding('info', 0, 'D0', `${n} D0 records have ${prefix[0]} in column 157, which marks a finals place set by a judge's decision.`));
  }

  out.push(
    finding(
      'info',
      parsed.model.file?.line ?? 1,
      'A0',
      `Identified as ${id.kindLabel.toLowerCase()} written by ${id.program}${id.programVersion ? ` ${id.programVersion}` : ''}${id.tag ? `, format tag ${id.tag}` : ''}.`,
    ),
  );
  if (id.program === 'SwimCloud') {
    out.push(
      finding(
        'info',
        parsed.model.file?.line ?? 1,
        'A0',
        'The file names Hy-Tek as its software but swimcloud.com as its contact: it was written by SwimCloud, in the form Meet Manager uses for results.',
        'contactName',
      ),
    );
  }
  if (id.kind === 'roster' && parsed.model.meet == null) {
    // Expected: a Team Manager "Swimmers Only" export carries no meet.
  } else if (id.kind !== 'roster' && parsed.model.meet == null) {
    out.push(finding('warning', 0, 'B1', `A ${id.kindLabel.toLowerCase()} file normally has a B1 meet record; this one has none.`));
  }
  return done(out);
}

const txt = (v) => (v == null ? '' : typeof v === 'object' ? v.text : String(v));

/**
 * One row per swimmer for a roster file. For CL2 (and SDIF) the details come from the
 * first D0 for each swimmer and the D3 that follows it; an HY3 model keeps each
 * swimmer's own D1 record, which is used instead.
 */
export function rosterRows(model) {
  const lscOf = new Map(model.teams.map((t) => [t.code, txt(t.record?.values?.lsc)]));
  const rows = [];
  for (const s of model.swimmers.values()) {
    const first = s.swims[0];
    const d1 = s.record?.code === 'D1' ? s.record.values : null;
    const v = d1 ?? first?.record?.values ?? {};
    const d3 = first?.extra?.D3?.values ?? {};
    rows.push({
      line: d1 ? s.record.line : first?.line ?? 0,
      name: s.name,
      preferredName: txt(d1 ? v.preferredName : d3.preferredName),
      team: s.team,
      ussNumber: d1 ? txt(v.ussNumber) : txt(d3.ussNumberNew) || s.ussNumber,
      birthDate: txt(v.birthDate),
      age: txt(d1 ? v.age : v.ageClass),
      sex: txt(v.sex),
      classYear: txt(v.classYear),
      lsc: d1 ? lscOf.get(s.team) ?? '' : txt(v.lsc),
    });
  }
  return rows;
}

/** CSV of rosterRows, with the same cell rules as the SDIF exports. */
export function rosterCsv(model) {
  const head = ['Swimmer', 'Preferred name', 'Team', 'LSC', 'Registration number', 'Birth date', 'Age', 'Sex', 'Class year'];
  const lines = [head, ...rosterRows(model).map((r) => [r.name, r.preferredName, r.team, r.lsc, r.ussNumber, r.birthDate, r.age, r.sex, r.classYear])];
  return lines.map((cells) => cells.map(csvCell).join(',')).join('\r\n') + '\r\n';
}
