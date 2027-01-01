// Tests for the maintenance checklists. Run: node --test scripts/test-maintenance.mjs
// Set MAINTENANCE_OUT to a folder to keep the PDFs and .tex files it makes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import matter from 'gray-matter';
import { encode } from 'uqr';
import { INTERVAL_IDS } from '../src/lib/maintenance/intervals.mjs';
import { blankFrontMatter, maintenanceProblems, parseFootnotes, sourceYear } from '../src/lib/maintenance/source.mjs';
import { availableIntervals, buildChecklist, buildSources, buildSupplies, fileStem, filterProducts, groupByCategory, selectProducts } from '../src/lib/maintenance/checklist.mjs';
import { buildCalendar, reminderIntervals } from '../src/lib/maintenance/ics.mjs';
import { validDate } from '../src/lib/maintenance/reminders.mjs';
import { assignCodes, currentIds, formerIds, idsFromHash, listUrl, productCode } from '../src/lib/maintenance/share.mjs';
import { REDIRECTS } from '../src/data/redirects.mjs';
import { parseList, withItem } from '../src/lib/maintenance/storage.mjs';
import { PDFCheckBox, PDFDocument, PDFName, PDFTextField } from '@cantoo/pdf-lib';
import { escapeTex, toTex } from '../src/lib/maintenance/tex.mjs';
import { createPdfCompiler } from '../src/lib/maintenance/typst.mjs';

const HOSTILE = 'Łódź #set page(fill: red) *x* $y$ \\input{a} & 50% _u_ {b} ~^ <i> |"é';

const pages = readdirSync('docs', { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ file: f, ...matter(readFileSync(join('docs', f), 'utf8')) }))
  .filter((p) => Array.isArray(p.data.maintenance));

// The same shape src/pages/maintenance.json.ts emits.
const products = pages.map(({ file, data, content }) => {
  const id = file.replace(/\\/g, '/').replace(/\.md$/, '');
  return {
    id,
    title: data.title,
    manufacturer: 'Colorado Time Systems',
    category: id.split('/').slice(1, -1).join(': '),
    route: `/${id}/`,
    tasks: data.maintenance,
    sources: Object.fromEntries(parseFootnotes(content)),
  };
});

const codes = assignCodes(products.map((p) => p.id), REDIRECTS);
for (const p of products) Object.assign(p, codes.get(p.id));

const all = selectProducts(products, products.map((p) => p.id));

// A list far longer than today's, for checking that the layout and filters hold up.
const many = Array.from({ length: 30 }, (_, n) =>
  products.slice(-8).map((p) => ({ ...p, id: `${p.id}-${n}`, title: `${p.title} ${n}`, manufacturer: `Maker ${n % 5}` })),
).flat();

test('supported pages: every task has known intervals and resolvable citations', () => {
  assert.ok(pages.length >= 8);
  for (const p of pages) assert.deepEqual(maintenanceProblems(p.data.maintenance, p.content), [], p.file);
});

test('maintenanceProblems reports each kind of mistake', () => {
  const body = 'Text.[^a]\n\n[^a]: [A, B](https://x.example/a).\n[^unused]: C.\n';
  const ok = { task: 't', intervals: ['monthly'], cite: ['a'] };
  assert.deepEqual(maintenanceProblems([ok], body), []);
  assert.deepEqual(maintenanceProblems('none', body), []);
  assert.equal(maintenanceProblems([], body).length, 1);
  assert.match(maintenanceProblems([{ ...ok, intervals: ['hourly'] }], body)[0], /unknown interval/);
  assert.match(maintenanceProblems([{ ...ok, supplies: ['gold'] }], body)[0], /unknown supply/);
  assert.match(maintenanceProblems([{ ...ok, cite: ['zz'] }], body)[0], /does not define/);
  assert.match(maintenanceProblems([{ ...ok, cite: ['unused'] }], body)[0], /never uses/);
  assert.match(maintenanceProblems([{ ...ok, cite: 'a' }], body)[0], /no cite list/);
  assert.match(maintenanceProblems([{ ...ok, task: ' ' }], body)[0], /no task text/);
  assert.match(maintenanceProblems([{ ...ok, when: '' }], body)[0], /empty when/);
  assert.deepEqual(maintenanceProblems([{ ...ok, when: 'Units with a battery' }], body), []);
  assert.deepEqual(maintenanceProblems({ needs: 'The owner manual' }, body), []);
  assert.equal(maintenanceProblems({ needs: ' ' }, body).length, 1);
});

test('sourceYear reads the date a document carries, not years in its name', () => {
  const cases = {
    'CTS, Championship Start Instruction Guide (F875 Rev. 202202)': '2022',
    'CTS, Swimming 5 user guide (F506, Rev. 0698)': '1998',
    'CTS, Mini Scoreboard datasheet (Rev 03/26)': '2026',
    'CTS, QuickStart User Guide (F816 Rev. 0104, 2004), with addendum F876 (March 2003)': '2004',
    'ALGE-Timing, Swimming Timing System (manual, Version E24-08-29), drawing dated November 2021': '2024',
    'ALGE-Timing, SWIM2000 Manual (Version E-020222, 2002; archived)': '2002',
    'Daktronics, Aquatics Maintenance Checklist (DD3691471, July 2017), touchpads': '2017',
    'Daktronics, OmniSport 2000 Timing Console Operation Manual (ED-13312, Rev 16, 23 May 2019)': '2019',
    'Daktronics, PC-2001 Pace Clock manual (ED-13737)': '',
    'Seiko, PS-105 manual (document R-I3002, Japanese)': '',
  };
  for (const [text, year] of Object.entries(cases)) assert.equal(sourceYear(text), year, text);
});

test('parseFootnotes keeps the title, locator and URL', () => {
  const notes = parseFootnotes('[^a]: [Maker, Guide](https://x.example/a%20b.pdf) (2024).\n<!--\n[^b]: no.\n-->\n[^c]: Plain `X`.\n');
  assert.deepEqual(notes.get('a'), { text: 'Maker, Guide (2024)', url: 'https://x.example/a%20b.pdf', year: '2024' });
  assert.deepEqual(notes.get('c'), { text: 'Plain X', url: '', year: '' });
  assert.equal(notes.has('b'), false);
});

test('blankFrontMatter keeps only task, when and note text, at the same offsets', () => {
  const src = "---\ntitle: Secret\nmaintenance:\n  - task: 'Rinse it'\n    intervals: [monthly]\n    cite: [a]\n    when: Only some\n    note: Or not\ninfobox:\n  - label: Other\n---\nBody\n";
  const out = blankFrontMatter(src);
  assert.equal(out.length, src.length);
  assert.equal(out.indexOf('Rinse it'), src.indexOf('Rinse it'));
  assert.deepEqual(out.split(/[^A-Za-z]+/).filter(Boolean), ['Rinse', 'it', 'Only', 'some', 'Or', 'not', 'Body']);
});

test('bad stored lists are dropped', () => {
  assert.deepEqual(parseList('{bad').items, []);
  assert.deepEqual(parseList('[]').items, []);
  const list = parseList('{"facility":5,"paper":"a3","dates":{"monthly":"2026-02-30","yearly":7,"x":"2026-01-01"},"format":"doc","items":["a","a",4]}');
  assert.deepEqual(list, { facility: '', paper: 'us-letter', format: 'pdf', dates: {}, items: ['a'] });
  assert.deepEqual(withItem(withItem(list, 'b', true), 'a', false).items, ['b']);
});

test('filters combine, and groups keep every product once', () => {
  assert.equal(filterProducts(many, {}).length, many.length);
  assert.equal(filterProducts(many, { maker: 'Maker 1' }).length, many.length / 5);
  const hits = filterProducts(many, { query: '  TOUCHPAD maker 3 ' });
  assert.ok(hits.length > 0 && hits.every((p) => /touchpad/i.test(p.title) && p.manufacturer === 'Maker 3'));
  assert.equal(filterProducts(many, { query: 'zzz' }).length, 0);
  const groups = groupByCategory(many);
  assert.equal(groups.flatMap(([, members]) => members).length, many.length);
  assert.equal(new Set(groups.map(([name]) => name)).size, groups.length);
});

test('share links round-trip, keep working after a move, and skip unknown codes', () => {
  const url = new URL(listUrl(all, 'https://wiki.example'));
  assert.equal(url.pathname, '/tools/maintenance-checklists/');
  assert.equal(url.search, '', 'nothing is sent to the server');
  assert.deepEqual(idsFromHash(url.hash, all), all.map((p) => p.id));
  assert.deepEqual(idsFromHash(`#list=zzzz${all[0].code}!!`, all), [all[0].id]);
  assert.equal(idsFromHash('#maint-pick', all), null);
  assert.deepEqual(idsFromHash('#list=', all), []);
  const moved = { ...all[0], former: ['equipment/old/place'] };
  assert.deepEqual(idsFromHash(`#list=${productCode('equipment/old/place')}`, [moved]), [moved.id]);
  assert.deepEqual(currentIds(['equipment/old/place', moved.id, 'x'], [moved]), [moved.id, 'x']);
  assert.deepEqual(formerIds('a/b', { '/a/old/': '/a/b/', '/c/': '/d/' }), ['a/old']);
});

test('codes are unique, and a clash fails', () => {
  // Every page a product could be on, with its former addresses.
  const ids = readdirSync('docs/equipment', { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.md') && !f.endsWith('index.md'))
    .map((f) => `equipment/${f.replace(/\\/g, '/').replace(/\.md$/, '')}`);
  assert.equal(assignCodes(ids, REDIRECTS).size, ids.length);
  const seen = new Map();
  let pair;
  for (let i = 0; !pair; i++) {
    const code = productCode(`p${i}`);
    if (seen.has(code)) pair = [seen.get(code), `p${i}`];
    seen.set(code, `p${i}`);
  }
  assert.throws(() => assignCodes(pair, {}), /shared by/);
});

test('a checklist holds only its interval, and only products with tasks at it', () => {
  for (const { id, count } of availableIntervals(all)) {
    const model = buildChecklist(all, { intervals: [id] });
    assert.equal(model.sections.length, 1);
    assert.equal(fileStem(model), `maintenance-${id}`);
    const tasks = model.sections[0].products.flatMap((p) => p.tasks);
    assert.equal(tasks.length, count);
    assert.equal(model.sources, undefined, 'sources are a separate file');
  }
});

test('the sources sheet has every number the checklists use, and no others', () => {
  const sheet = buildSources(all, {});
  const used = new Set();
  for (const s of buildChecklist(all, { intervals: INTERVAL_IDS }).sections) {
    for (const p of s.products) {
      for (const t of p.tasks) {
        for (const n of t.cites) {
          used.add(n);
          assert.ok(sheet.sources[n - 1].products.includes(p.title));
        }
      }
    }
  }
  assert.deepEqual([...used].sort((a, b) => a - b), sheet.sources.map((_, i) => i + 1));
  assert.equal(fileStem(sheet), 'maintenance-sources');
});

test('checklist tasks carry their condition and a year for each source', () => {
  const tasks = buildChecklist(all, { intervals: INTERVAL_IDS }).sections.flatMap((s) => s.products.flatMap((p) => p.tasks));
  const sheet = buildSources(all, {});
  for (const t of tasks) {
    assert.equal(typeof t.when, 'string');
    assert.deepEqual(t.years, t.cites.map((n) => sheet.sources[n - 1].year));
  }
  assert.ok(tasks.some((t) => t.when !== ''), 'some task has a condition');
  assert.ok(tasks.filter((t) => t.years.every(Boolean)).length > tasks.length * 0.9, 'most sources are dated');
});

test('the QR code opens an article, a list, or the tool, and stays scannable', () => {
  const target = (list) => buildChecklist(list, { intervals: INTERVAL_IDS, site: 'https://wiki.example' }).qr.url;
  assert.equal(target(all.slice(0, 1)), `https://wiki.example${all[0].route}`);
  // Up to 40 products travel in the link itself; a longer list falls back to the tool.
  const forty = all.slice(0, 40);
  assert.deepEqual(idsFromHash(new URL(target(forty)).hash, all), forty.map((p) => p.id));
  assert.equal(target(all), 'https://wiki.example/tools/maintenance-checklists/');
  const coded = many.map((p) => ({ ...p, code: productCode(p.id) }));
  assert.equal(target(coded.slice(0, 41)), 'https://wiki.example/tools/maintenance-checklists/');
  // 15 mm over 57 modules is about a quarter of a millimetre each.
  assert.ok(encode(target(coded.slice(0, 40)), { ecc: 'L', border: 2 }).size <= 57);
});

test('the supplies sheet lists each item once, with who needs it and when', () => {
  const rows = buildSupplies(all, {}).rows;
  assert.equal(new Set(rows.map((r) => r.label)).size, rows.length);
  for (const r of rows) assert.ok(r.uses.length > 0, r.label);
  // The stricter alcohol takes in the plain one, and keeps its uses.
  const labels = rows.map((r) => r.label);
  assert.ok(labels.includes('Isopropyl alcohol, 90% or stronger') && !labels.includes('Isopropyl alcohol'));
  const harness = rows[0].uses.find((u) => /cable harness/.test(u.product));
  assert.equal(harness.when, 'before use, monthly, start of season, end of season');
  const plain = [{ ...all[0], tasks: [{ intervals: ['monthly'], supplies: ['isopropyl-alcohol'], cite: [] }] }];
  assert.deepEqual(buildSupplies(plain, {}).rows.map((r) => r.label), ['Isopropyl alcohol']);
  assert.deepEqual(buildSupplies([{ ...all[0], tasks: [] }], {}).rows, []);
  assert.equal(fileStem(buildSupplies(all, {})), 'maintenance-supplies');
});

test('calendar reminders repeat on real dates and follow the file format', () => {
  const due = (intervals) => [{ ...all[0], title: 'Pad; one, two\\three', tasks: [{ intervals, cite: [] }] }];
  const make = (intervals, dates, extra = {}) =>
    buildCalendar(due(intervals), { dates, site: 'https://wiki.example', stamp: new Date('2026-01-02T03:04:05Z'), ...extra });
  const line = (ics, key) => ics.replace(/\r\n /g, '').split('\r\n').find((l) => l.startsWith(key));

  assert.equal(make(['before-use', 'after-use'], { 'before-use': '2026-01-05' }), '');
  assert.equal(make(['monthly'], {}), '');
  const dated = ['weekly', 'monthly', 'six-monthly', 'start-of-season', 'end-of-season', 'yearly', 'daily', 'three-monthly', 'three-to-six-monthly', 'monthly-to-yearly', 'three-to-five-yearly', 'four-yearly', 'five-to-seven-yearly'];
  assert.deepEqual(reminderIntervals(due(INTERVAL_IDS)).map((i) => i.id), dated);

  const daily = make(['daily'], { daily: '2026-01-30' });
  assert.equal(line(daily, 'DTSTART'), 'DTSTART;VALUE=DATE:20260130');
  assert.equal(line(daily, 'RRULE'), 'RRULE:FREQ=DAILY');

  const plain = make(['monthly'], { monthly: '2026-01-05' });
  assert.equal(line(plain, 'DTSTART'), 'DTSTART;VALUE=DATE:20260105');
  assert.equal(line(plain, 'DTEND'), 'DTEND;VALUE=DATE:20260106');
  assert.equal(line(plain, 'RRULE'), 'RRULE:FREQ=MONTHLY');
  assert.equal(line(plain, 'DTSTAMP'), 'DTSTAMP:20260102T030405Z');
  // No month is skipped from the 29th on, and the first event obeys its own rule.
  const late = make(['monthly'], { monthly: '2027-01-30' });
  assert.equal(line(late, 'DTSTART'), 'DTSTART;VALUE=DATE:20270131');
  assert.equal(line(late, 'RRULE'), 'RRULE:FREQ=MONTHLY;BYMONTHDAY=-1');
  assert.equal(line(make(['six-monthly'], { 'six-monthly': '2028-02-29' }), 'RRULE'), 'RRULE:FREQ=MONTHLY;INTERVAL=6;BYMONTHDAY=-1');
  assert.equal(line(make(['yearly'], { yearly: '2028-02-29' }), 'RRULE'), 'RRULE:FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=-1');
  assert.equal(line(make(['yearly'], { yearly: '2026-08-31' }), 'RRULE'), 'RRULE:FREQ=YEARLY');
  assert.equal(line(make(['end-of-season'], { 'end-of-season': '2026-12-31' }), 'DTEND'), 'DTEND;VALUE=DATE:20270101');
  // A rule with an INTERVAL keeps it, and a yearly one is not turned into a monthly one.
  assert.equal(line(make(['four-yearly'], { 'four-yearly': '2026-08-31' }), 'RRULE'), 'RRULE:FREQ=YEARLY;INTERVAL=4');
  assert.equal(line(make(['three-to-five-yearly'], { 'three-to-five-yearly': '2026-08-31' }), 'RRULE'), 'RRULE:FREQ=YEARLY;INTERVAL=3');
  assert.equal(line(make(['monthly-to-yearly'], { 'monthly-to-yearly': '2026-08-15' }), 'RRULE'), 'RRULE:FREQ=MONTHLY');
  assert.equal(line(make(['three-to-six-monthly'], { 'three-to-six-monthly': '2026-08-15' }), 'RRULE'), 'RRULE:FREQ=MONTHLY;INTERVAL=3');
  assert.equal(line(make(['four-yearly'], { 'four-yearly': '2028-02-29' }), 'RRULE'), 'RRULE:FREQ=YEARLY;INTERVAL=4;BYMONTH=2;BYMONTHDAY=-1');
  assert.equal(line(make(['three-monthly'], { 'three-monthly': '2026-01-31' }), 'RRULE'), 'RRULE:FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=-1');
  assert.equal(make(['start-of-season'], { monthly: '2026-01-05' }), '');

  const ugly = make(['weekly'], { weekly: '2026-01-05' }, { facility: `${HOSTILE}\r\nEND:VCALENDAR` });
  assert.equal(ugly.split('END:VCALENDAR\r\n').length, 2, 'text cannot end the file early');
  assert.match(line(ugly, 'DESCRIPTION'), /Pad\\; one\\, two\\\\three/);
  for (const l of ugly.split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75, l);
  assert.ok(!/(^|[^\r])\n/.test(ugly), 'every line ends CR LF');
  assert.ok(!ugly.includes('\uFFFD'), 'folding never splits a character');

  // The same list keeps its ids; another facility gets its own.
  const uid = (ics) => line(ics, 'UID');
  assert.equal(uid(plain), uid(make(['monthly'], { monthly: '2026-03-01' })));
  assert.notEqual(uid(plain), uid(make(['monthly'], { monthly: '2026-01-05' }, { facility: 'B' })));
  assert.deepEqual(['2026-02-30', '2026-2-3', '', null, '2028-02-29'].map(validDate), ['', '', '', '', '2028-02-29']);
});

// One checkbox per task and two lines, all on the page, described, and not overlapping.
function checkFields(doc, model) {
  const fields = doc.getForm().getFields();
  const boxes = fields.filter((f) => f instanceof PDFCheckBox);
  const ticks = model.rows?.length ?? (model.sections ?? []).flatMap((s) => s.products.flatMap((p) => p.tasks)).length;
  assert.equal(boxes.length, ticks);
  assert.equal(fields.filter((f) => f instanceof PDFTextField).length, model.kind === 'checklist' ? 2 : 0);
  assert.equal(new Set(fields.map((f) => f.getName())).size, fields.length);
  const seen = new Set();
  for (const f of fields) {
    assert.ok(f.acroField.dict.get(PDFName.of('TU')), 'has a description');
    const [widget] = f.acroField.getWidgets();
    const { x, y, width, height } = widget.getRectangle();
    const { width: w, height: h } = doc.getPage(0).getSize();
    assert.ok(x >= 0 && y >= 0 && x + width <= w && y + height <= h);
    seen.add(`${widget.P()}:${Math.round(x)}:${Math.round(y)}`);
  }
  assert.equal(seen.size, fields.length);
}

test('a product-only interval is offered only with a product that uses it', () => {
  const special = INTERVAL_IDS.filter((id) => id === 'four-yearly' || id === 'three-monthly' || id === 'three-to-six-monthly' || id === 'five-to-seven-yearly' || id === 'three-to-five-yearly' || id === 'monthly-to-yearly');
  const plain = [{ ...all[0], tasks: [{ intervals: ['monthly'], cite: [] }] }];
  const odd = [{ ...all[0], id: 'x', tasks: [{ intervals: ['four-yearly'], cite: [] }] }];
  for (const id of special) assert.ok(!availableIntervals(plain).some((i) => i.id === id));
  assert.deepEqual(availableIntervals(odd).map((i) => i.id), ['four-yearly']);
  assert.deepEqual(availableIntervals([...plain, ...odd]).map((i) => i.id), ['monthly', 'four-yearly']);
});

test('intervals nobody states are not offered', () => {
  const ids = availableIntervals(all).map((i) => i.id);
  const stated = new Set(products.flatMap((p) => p.tasks.flatMap((t) => t.intervals)));
  assert.deepEqual(ids, INTERVAL_IDS.filter((i) => stated.has(i)));
});

test('LaTeX output escapes everything the reader can type', () => {
  assert.equal(escapeTex('50% & #1 {a}_b'), '50\\% \\& \\#1 \\{a\\}\\_b');
  assert.equal(escapeTex('a\\b\nc'), 'a\\textbackslash{}b c');
  const tex = toTex(buildChecklist(all, { intervals: INTERVAL_IDS, facility: HOSTILE }));
  assert.ok(!tex.includes('\\input{a}'));
  assert.ok(tex.includes('\\textbackslash{}input\\{a\\}'));
  const opens = (tex.match(/\\begin\{/g) ?? []).length;
  assert.equal(opens, (tex.match(/\\end\{/g) ?? []).length);
  const bare = tex.replace(/\\[\\{}]/g, '');
  assert.equal((bare.match(/\{/g) ?? []).length, (bare.match(/\}/g) ?? []).length, 'balanced braces');
  assert.ok(!toTex(buildSupplies(all, { facility: HOSTILE })).includes('\\input{a}'));
  const sources = toTex(buildSources(all, { facility: HOSTILE }));
  assert.ok(!sources.includes('\\input{a}'));
  assert.ok(!/(^|[^\\])%20/.test(sources), 'percent signs in URLs are escaped');
});

test('every checklist compiles to a tagged, fillable PDF with no network access', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = (url) => {
    throw new Error(`unexpected request for ${url}`);
  };
  try {
    const compile = await createPdfCompiler({
      wasm: readFileSync(createRequire(import.meta.url).resolve('@myriaddreamin/typst-ts-web-compiler/wasm')),
      fonts: ['Sans-Regular', 'Sans-Bold', 'Sans-Italic', 'Serif-Regular'].map(
        (f) => new Uint8Array(readFileSync(`src/lib/maintenance/fonts/Noto${f}.ttf`)),
      ),
      template: readFileSync('src/lib/maintenance/checklist.typ', 'utf8'),
      logo: readFileSync('public/assets/logo.svg', 'utf8'),
    });
    const ids = availableIntervals(all).map((i) => i.id);
    const date = '2026-01-01';
    const models = [
      ...ids.map((id) => buildChecklist(all, { intervals: [id], date })),
      buildChecklist(all.slice(0, 1), { intervals: ids, date }),
      buildChecklist(many, { intervals: ids, date, paper: 'a4', facility: HOSTILE }),
      buildSources(all, { date, facility: HOSTILE }),
      buildSupplies(all, { date, facility: HOSTILE }),
    ];
    for (const [n, model] of models.entries()) {
      const pdf = Buffer.from(await compile(model));
      assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
      const doc = await PDFDocument.load(pdf, { updateMetadata: false });
      const mark = doc.catalog.lookup(PDFName.of('MarkInfo'));
      assert.equal(String(mark?.get(PDFName.of('Marked'))), 'true', 'tagged for screen readers');
      assert.ok(doc.catalog.get(PDFName.of('StructTreeRoot')));
      checkFields(doc, model);
      if (process.env.MAINTENANCE_OUT) {
        const stem = join(process.env.MAINTENANCE_OUT, `${n}-${fileStem(model)}`);
        writeFileSync(`${stem}.pdf`, pdf);
        writeFileSync(`${stem}.tex`, toTex(model));
      }
    }
  } finally {
    globalThis.fetch = realFetch;
  }
});
