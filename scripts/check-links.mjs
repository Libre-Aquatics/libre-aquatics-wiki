/*
 * Strict internal-link check, the `mkdocs build --strict` replacement. Walks
 * every Markdown file under docs/ and verifies that each relative `.md` link
 * target exists; exits 1 listing every broken link. Runs before `astro build`
 * (see the build script in package.json) so CI fails fast and deterministically
 * regardless of Astro's content-layer cache.
 *
 * Kept separate from src/plugins/remark-wiki-links.mjs on purpose: an error
 * thrown inside a content-collection remark plugin is logged by the loader but
 * does not fail the build (the loader falls back to its cached render), so
 * strictness has to live outside the pipeline.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import matter from 'gray-matter';
import { isStub } from '../src/lib/stub.mjs';
import { maintenanceProblems } from '../src/lib/maintenance/source.mjs';

const rootDir = path.resolve('docs');

// Routes that exist as Astro pages rather than Markdown files; articles may
// still link to them by their old source paths. Keep in sync with
// src/plugins/remark-wiki-links.mjs.
const VIRTUAL_PAGES = new Set(['index.md', 'categories.md']);

function mdFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...mdFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const broken = [];
const badMaintenance = [];
const withoutMaintenance = [];
const needsDocument = [];
let checked = 0;

for (const file of mdFiles(rootDir)) {
  const raw = fs.readFileSync(file, 'utf8');
  const parsed = matter(raw);

  // Infobox front-matter hrefs and mixed values hold docs-root-relative
  // source paths (that is the convention Infobox.astro resolves them by).
  const rows = Array.isArray(parsed.data.infobox) ? parsed.data.infobox : [];
  for (const row of rows) {
    const rowTargets = [];
    if (row.href) rowTargets.push(row.href);
    for (const m of String(row.value ?? '').matchAll(/\]\(([^)\s]+\.md(?:#[^)\s]*)?)\)/gi)) {
      rowTargets.push(m[1]);
    }
    for (const target of rowTargets) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('/')) continue;
      const [p] = target.split('#');
      if (!/\.md$/i.test(p)) continue;
      checked += 1;
      if (!fs.existsSync(path.join(rootDir, p)) && !VIRTUAL_PAGES.has(p)) {
        broken.push(`${path.relative(process.cwd(), file)} (infobox) -> ${target}`);
      }
    }
  }

  // Maintenance tasks (STYLE.md, "Maintenance tasks"): intervals must exist and
  // every cited footnote must be one the article defines and uses. A product
  // page with a care section and no maintenance key is listed, not failed.
  const page = path.relative(rootDir, file).split(path.sep).join('/');
  for (const problem of maintenanceProblems(parsed.data.maintenance, parsed.content)) {
    badMaintenance.push(`docs/${page}: ${problem}`);
  }
  // The checklist bar is placed in that section by src/plugins/rehype-maintenance.mjs.
  const hasCareSection = /^## Care and maintenance\s*$/m.test(parsed.content);
  if (typeof parsed.data.maintenance?.needs === 'string') needsDocument.push(page);
  if (Array.isArray(parsed.data.maintenance) && !hasCareSection) {
    badMaintenance.push(`docs/${page}: maintenance tasks but no "## Care and maintenance" section`);
  }
  if (
    parsed.data.maintenance === undefined &&
    page.startsWith('equipment/') &&
    !page.endsWith('/index.md') &&
    !isStub(parsed.content) &&
    hasCareSection
  ) {
    withoutMaintenance.push(page);
  }

  // Body links resolve relative to the file, as in the articles themselves.
  // Drop fenced code blocks and inline code so example links are not checked.
  const text = parsed.content.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  // Inline links [t](url) and reference definitions [id]: url
  const targets = [];
  for (const m of text.matchAll(/\]\(([^)\s]+(?:\([^)]*\)[^)\s]*)?)\)/g)) targets.push(m[1]);
  for (const m of text.matchAll(/^\[[^\]]+\]:\s*(\S+)/gm)) targets.push(m[1]);

  for (const url of targets) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('/') || url.startsWith('#')) continue;
    const match = url.match(/^([^#?]+\.md)(#.*)?$/i);
    if (!match) continue;
    checked += 1;
    const target = path.resolve(path.dirname(file), decodeURI(match[1]));
    const rel = path.relative(rootDir, target).split(path.sep).join('/');
    if (rel.startsWith('..') || (!fs.existsSync(target) && !VIRTUAL_PAGES.has(rel))) {
      broken.push(`${path.relative(process.cwd(), file)} -> ${url}`);
    }
  }
}

// Data files that name articles by docs-root-relative source path, both as
// quoted strings and inside `[text](path.md)` links: the Main Page's curated
// picks and "Did you know" hooks (src/data/home.ts), the tag-page intros
// (src/data/categories.mjs) and the maintenance supplies. The pages built from them hold no article routes
// of their own, so this is what keeps them free of dead links.
for (const dataFile of ['src/data/home.ts', 'src/data/categories.mjs', 'src/lib/maintenance/supplies.mjs']) {
  const data = path.resolve(dataFile);
  const text = fs.readFileSync(data, 'utf8').replace(/^\s*(\/\/|\*|\/\*).*$/gm, '');
  const targets = new Set();
  for (const m of text.matchAll(/'([^'\s]+\.md)'/g)) targets.add(m[1]);
  for (const m of text.matchAll(/\]\(([^)\s]+\.md)\)/g)) targets.add(m[1]);
  for (const target of targets) {
    checked += 1;
    if (!fs.existsSync(path.join(rootDir, target))) {
      broken.push(`${path.relative(process.cwd(), data)} -> ${target}`);
    }
  }
}

if (broken.length > 0) {
  console.error(`Broken internal link${broken.length > 1 ? 's' : ''} (${broken.length}):`);
  for (const b of broken) console.error(`  ${b}`);
  process.exit(1);
}
if (badMaintenance.length > 0) {
  console.error(`Maintenance task problems (${badMaintenance.length}):`);
  for (const b of badMaintenance) console.error(`  ${b}`);
  process.exit(1);
}
console.log(`Link check passed: ${checked} internal .md links resolve.`);
if (withoutMaintenance.length > 0) {
  console.log(`Care sections with no maintenance tasks yet (${withoutMaintenance.length}, not an error):`);
  for (const p of withoutMaintenance) console.log(`  ${p}`);
}
if (needsDocument.length > 0) {
  console.log(`Waiting on a document for maintenance tasks (${needsDocument.length}, listed on the tool page):`);
  for (const p of needsDocument) console.log(`  ${p}`);
}
