/*
 * SEO check over the built site. Runs after `astro build` (see the build script
 * in package.json) and reads dist/ rather than docs/, because what a crawler
 * sees is the rendered head: the title suffix, the derived description, the
 * resolved noindex, the canonical and the sitemap are all decided at build time.
 *
 * Errors fail the build: a missing or duplicated <title>, a page without
 * exactly one <h1>, a canonical that does not point at the page's own URL, a
 * noindex page listed in the sitemap, an <img> with no alt attribute
 * (alt="" is a deliberate decorative image and passes), an inline SVG
 * diagram without role="img", a <title> and <desc> named in its
 * aria-labelledby, and a <figure> with a <figcaption>, a photograph with no
 * author and licence in src/data/image-credits.mjs, a JSON-LD block that
 * is not valid JSON, a BreadcrumbList item that is not a built page (a
 * crumb pointing at a 404 or a redirect stub), and a JSON-LD datePublished or
 * dateModified without a time and a UTC offset (a bare date is invalid there,
 * though it is valid as a sitemap <lastmod>), and any JSON-LD node typed
 * Product or SoftwareApplication. Google validates those for offers and
 * ratings wherever they appear, and a reference page has neither; subjects are
 * typed Thing with an additionalType instead (src/lib/entity.ts). A photograph
 * ImageObject is checked against src/data/image-credits.mjs too: one of our
 * own photographs must carry license, acquireLicensePage, creator, creditText
 * and copyrightNotice, and a third-party image must carry none of them. Every
 * ImageObject, the Open Graph card included, must carry a url equal to its
 * contentUrl.
 *
 * Warnings are printed and never fail: descriptions that fell back to the site
 * description, descriptions shared by two indexable pages, descriptions longer
 * than a results list shows (160 characters) or ending in an ellipsis (a lead
 * cut off mid-thought), titles long enough to be cut off in a results list,
 * bare-name titles (a short <title> equal to the h1, so nothing says what kind
 * of thing the page is; fix with `seoTitle:`), indexable pages with under 300
 * words of article text, and indexable pages that no other page links
 * to from its content (the nav, header, footer and prev/next links are not
 * counted, since they reach every page by construction). See "Search metadata"
 * in CLAUDE.md for how an article avoids these.
 *
 * Redirect stubs (meta refresh) and the Pagefind and Open Graph trees are
 * skipped.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { IMAGE_CREDITS } from '../src/data/image-credits.mjs';

const distDir = path.resolve('dist');
const SITE = 'https://wiki.libreaquatics.org';
// Keep in step with SITE_DESCRIPTION in src/lib/seo.ts.
const SITE_DESCRIPTION_START = 'A free reference for the equipment, timing hardware';
// Google truncates a results-list title at roughly 600px, about 60 characters.
const TITLE_WARN_LENGTH = 65;
// Google shows about 155-160 characters of a description before cutting it.
const DESCRIPTION_WARN_LENGTH = 160;
// A page title (suffix removed) this short and equal to the h1 is a bare name.
const BARE_TITLE_LENGTH = 15;
// Fewer words of article text than this is thin for an indexable page.
const THIN_WORDS = 300;
const TITLE_SUFFIX = ' - Libre Aquatics Wiki';
const SKIP_DIRS = new Set(['pagefind', 'open-graph', '_astro', 'assets']);

function htmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...htmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** dist/a/b/index.html -> /a/b/ ; dist/404.html -> /404.html */
function routeOf(file) {
  const rel = path.relative(distDir, file).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decodeEntities(m[2] ?? m[3] ?? m[4] ?? '') : undefined;
}

/** Normalize an in-site href to a route with a trailing slash, or null. */
function internalRoute(href, fromRoute) {
  if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) return null;
  let url;
  try {
    url = new URL(href, `${SITE}${fromRoute}`);
  } catch {
    return null;
  }
  if (url.origin !== SITE) return null;
  let route = url.pathname;
  if (!route.endsWith('/') && !/\.[a-z0-9]+$/i.test(route)) route += '/';
  return route;
}

const sitemapFile = path.join(distDir, 'sitemap-0.xml');
if (!fs.existsSync(sitemapFile)) {
  console.error('SEO check: dist/sitemap-0.xml not found; run astro build first.');
  process.exit(1);
}
const sitemapRoutes = new Set(
  [...fs.readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  ),
);

const errors = [];
const warnings = [];
const pages = [];

// ISO 8601 datetime with a time and an offset (Z or ±hh:mm), the form Google's
// structured-data validator requires for datePublished and dateModified.
const DATETIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

// Types Google validates for offers and ratings; see the header.
const MERCHANT_TYPES = new Set(['Product', 'SoftwareApplication']);

// Licence metadata an owned photograph's ImageObject must carry, and a
// third-party image's must not.
const PHOTO_LICENSE_FIELDS = ['license', 'acquireLicensePage', 'creator', 'creditText', 'copyrightNotice'];

/** Every ImageObject anywhere in a JSON-LD value. */
function imageObjects(value, out = []) {
  if (Array.isArray(value)) value.forEach((v) => imageObjects(v, out));
  else if (value && typeof value === 'object') {
    if (value['@type'] === 'ImageObject') out.push(value);
    Object.values(value).forEach((v) => imageObjects(v, out));
  }
  return out;
}

/** Every @type anywhere in a JSON-LD value, nested nodes included. */
function nodeTypes(value, out = []) {
  if (Array.isArray(value)) value.forEach((v) => nodeTypes(v, out));
  else if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      if (key === '@type') out.push(...[v].flat());
      else nodeTypes(v, out);
    }
  }
  return out;
}

/** Every datePublished/dateModified anywhere in a JSON-LD value, as [key, value]. */
function dateFields(value, out = []) {
  if (Array.isArray(value)) value.forEach((v) => dateFields(v, out));
  else if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      if (key === 'datePublished' || key === 'dateModified') out.push([key, v]);
      else dateFields(v, out);
    }
  }
  return out;
}
// [route, item URL] for every BreadcrumbList item, checked once every built
// page is known.
const crumbItems = [];

for (const file of htmlFiles(distDir)) {
  const html = fs.readFileSync(file, 'utf8');
  const route = routeOf(file);
  if (/<meta[^>]+http-equiv="refresh"/i.test(html)) continue;

  const head = html.slice(0, html.search(/<\/head>/i) + 1 || html.length);
  const titles = [...head.matchAll(/<title>([^<]*)<\/title>/gi)].map((m) => decodeEntities(m[1]).trim());
  const descTag = head.match(/<meta\s+name="description"[^>]*>/i);
  const canonicalTag = head.match(/<link\s+rel="canonical"[^>]*>/i);
  const robotsTag = head.match(/<meta\s+name="robots"[^>]*>/i);
  const noindex = robotsTag ? /noindex/i.test(attr(robotsTag[0], 'content') ?? '') : false;
  const body = html.slice(html.search(/<body[\s>]/i));
  const h1Count = (body.match(/<h1[\s>]/gi) ?? []).length;

  const h1Text = decodeEntities(
    (body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '').replace(/<[^>]+>/g, ''),
  )
    .replace(/\s+/g, ' ')
    .trim();
  // Article text only: <main> without its nav, asides, scripts and comments.
  const mainText = decodeEntities(
    (body.match(/<main\b[\s\S]*<\/main>/i)?.[0] ?? body)
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(nav|aside|script|style)\b[\s\S]*?<\/\1>/gi, '')
      .replace(/<[^>]+>/g, ' '),
  );
  const words = mainText.split(/\s+/).filter((w) => /[a-z]/i.test(w)).length;

  const page = {
    route,
    h1: h1Text,
    words,
    title: titles[0] ?? '',
    description: descTag ? (attr(descTag[0], 'content') ?? '') : '',
    noindex,
    is404: route === '/404.html',
  };
  pages.push(page);

  if (titles.length !== 1 || !page.title) {
    errors.push(`${route}: expected one non-empty <title>, found ${titles.length}`);
  }
  if (h1Count !== 1) errors.push(`${route}: expected one <h1>, found ${h1Count}`);

  if (!page.is404) {
    const expected = `${SITE}${route}`;
    const canonical = canonicalTag ? attr(canonicalTag[0], 'href') : undefined;
    if (canonical !== expected) {
      errors.push(`${route}: canonical is ${canonical ?? '(missing)'}, expected ${expected}`);
    }
  }
  if (noindex && sitemapRoutes.has(route)) {
    errors.push(`${route}: carries noindex but is listed in the sitemap`);
  }

  for (const img of body.matchAll(/<img\b[^>]*>/gi)) {
    const src = attr(img[0], 'src') ?? '?';
    if (attr(img[0], 'alt') === undefined) {
      errors.push(`${route}: <img src="${src}"> has no alt attribute`);
    }
    // Photographs need an author and licence for the ImageObject metadata;
    // the logo is the site's own mark and is not a photograph.
    if (/^\/assets\/[^/]+\.(jpe?g|png|webp|avif|gif)$/i.test(src) && !IMAGE_CREDITS[src]) {
      errors.push(`${route}: ${src} has no entry in src/data/image-credits.mjs`);
    }
  }

  // An inline SVG diagram has no alt attribute, so its text alternative is its
  // own <title> and <desc>, tied to it by role="img" and aria-labelledby, and it
  // sits in a <figure> with a visible <figcaption>, the text search engines and
  // Pagefind index for it.
  for (const svg of body.matchAll(/<svg\b[^>]*class="[^"]*\bwiki-diagram\b[^"]*"[^>]*>[\s\S]*?<\/svg>/gi)) {
    const open = svg[0].match(/<svg\b[^>]*>/i)[0];
    const labelled = attr(open, 'aria-labelledby') ?? '';
    const ids = labelled.split(/\s+/).filter(Boolean);
    const name = ids[0] ?? '(unlabelled)';
    if (attr(open, 'role') !== 'img') errors.push(`${route}: diagram ${name} lacks role="img"`);
    for (const tag of ['title', 'desc']) {
      const el = svg[0].match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      const id = el ? attr(el[0], 'id') : undefined;
      if (!el || !el[1].trim()) errors.push(`${route}: diagram ${name} has no <${tag}> text`);
      else if (!id || !ids.includes(id)) {
        errors.push(`${route}: diagram ${name} <${tag}> is not named in aria-labelledby`);
      }
    }
    const before = body.slice(0, svg.index);
    const inFigure = before.lastIndexOf('<figure') > before.lastIndexOf('</figure>');
    const after = body.slice(svg.index + svg[0].length);
    const figureRest = after.slice(0, after.search(/<\/figure>/i) + 1 || 0);
    if (!inFigure || !/<figcaption\b[^>]*>\s*\S/i.test(figureRest)) {
      errors.push(`${route}: diagram ${name} is not in a <figure> with a <figcaption>`);
    }
  }

  for (const script of head.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
  )) {
    try {
      const data = JSON.parse(script[1]);
      for (const type of new Set(nodeTypes(data))) {
        if (MERCHANT_TYPES.has(type)) {
          errors.push(`${route}: JSON-LD has a ${type} node; use Thing with an additionalType`);
        }
      }
      for (const image of imageObjects(data)) {
        if (!image.contentUrl || image.url !== image.contentUrl) {
          errors.push(`${route}: ImageObject ${image.contentUrl ?? '(no contentUrl)'} has url ${image.url ?? '(missing)'}, expected its contentUrl`);
        }
        const src = image.contentUrl?.startsWith(SITE) ? image.contentUrl.slice(SITE.length) : null;
        const credit = src ? IMAGE_CREDITS[src] : undefined;
        if (!credit) continue;
        const present = PHOTO_LICENSE_FIELDS.filter((key) => image[key] !== undefined);
        if (credit.owned && present.length !== PHOTO_LICENSE_FIELDS.length) {
          const missing = PHOTO_LICENSE_FIELDS.filter((key) => !present.includes(key));
          errors.push(`${route}: own photograph ${src} lacks ${missing.join(', ')} in JSON-LD`);
        }
        if (!credit.owned && present.length > 0) {
          errors.push(`${route}: third-party image ${src} carries ${present.join(', ')} in JSON-LD`);
        }
      }
      for (const [key, value] of dateFields(data)) {
        if (typeof value !== 'string' || !DATETIME.test(value)) {
          errors.push(`${route}: JSON-LD ${key} "${value}" is not a datetime with a time and offset`);
        }
      }
      for (const node of data['@graph'] ?? [data]) {
        if (node['@type'] !== 'BreadcrumbList') continue;
        for (const item of node.itemListElement ?? []) {
          if (item.item) crumbItems.push([route, item.item]);
        }
      }
    } catch (error) {
      errors.push(`${route}: JSON-LD block does not parse (${error.message})`);
    }
  }

  // Content links only: drop the chrome that links every page regardless.
  const content = body
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, '')
    .replace(/<header\b[\s\S]*?<\/header>/gi, '')
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, '');
  page.links = new Set();
  for (const a of content.matchAll(/<a\b[^>]*>/gi)) {
    const target = internalRoute(attr(a[0], 'href'), route);
    if (target && target !== route) page.links.add(target);
  }
}

const builtRoutes = new Set(pages.map((p) => p.route));
for (const [route, item] of crumbItems) {
  const target = internalRoute(item, route);
  if (!target || !builtRoutes.has(target)) {
    errors.push(`${route}: breadcrumb item ${item} is not a built page`);
  }
}

const indexable = pages.filter((p) => !p.noindex && !p.is404);

const byTitle = new Map();
for (const p of pages.filter((p) => !p.is404)) {
  byTitle.set(p.title, [...(byTitle.get(p.title) ?? []), p.route]);
}
for (const [title, routes] of byTitle) {
  if (routes.length > 1) errors.push(`duplicate <title> "${title}": ${routes.join(', ')}`);
}

const byDescription = new Map();
for (const p of indexable) {
  if (p.route !== '/' && p.description.startsWith(SITE_DESCRIPTION_START)) {
    warnings.push(`${p.route}: description fell back to the site description`);
  }
  byDescription.set(p.description, [...(byDescription.get(p.description) ?? []), p.route]);
  if (p.title.length > TITLE_WARN_LENGTH) {
    warnings.push(`${p.route}: <title> is ${p.title.length} characters, may be cut off in results`);
  }
  if (p.description.length > DESCRIPTION_WARN_LENGTH) {
    warnings.push(`${p.route}: description is ${p.description.length} characters, over ${DESCRIPTION_WARN_LENGTH}`);
  }
  if (/(…|\.\.\.)$/.test(p.description)) {
    warnings.push(`${p.route}: description ends in an ellipsis`);
  }
  const listTitle = p.title.endsWith(TITLE_SUFFIX) ? p.title.slice(0, -TITLE_SUFFIX.length) : p.title;
  if (p.route !== '/' && listTitle === p.h1 && listTitle.length < BARE_TITLE_LENGTH) {
    warnings.push(`${p.route}: <title> is the bare name "${listTitle}"; add a seoTitle`);
  }
  if (p.route !== '/' && p.words < THIN_WORDS) {
    warnings.push(`${p.route}: ${p.words} words of article text, under ${THIN_WORDS}`);
  }
}
for (const [, routes] of byDescription) {
  if (routes.length > 1) warnings.push(`duplicate description: ${routes.join(', ')}`);
}

const linkedTo = new Set(pages.flatMap((p) => [...p.links]));
for (const p of indexable) {
  if (p.route !== '/' && !linkedTo.has(p.route)) {
    warnings.push(`${p.route}: no other page links to it from article content`);
  }
}

if (warnings.length > 0) {
  console.warn(`SEO warnings (${warnings.length}):`);
  for (const w of warnings) console.warn(`  ${w}`);
}
if (errors.length > 0) {
  console.error(`SEO errors (${errors.length}):`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log(
  `SEO check passed: ${pages.length} pages, ${indexable.length} indexable, ` +
    `${sitemapRoutes.size} in the sitemap.`,
);
