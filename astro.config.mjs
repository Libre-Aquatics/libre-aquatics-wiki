import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import pagefind from 'astro-pagefind';
import sitemap from '@astrojs/sitemap';
import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import remarkWikiLinks from './src/plugins/remark-wiki-links.mjs';
import rehypeMaintenance from './src/plugins/rehype-maintenance.mjs';
import rehypeHeaderlessTables from './src/plugins/rehype-headerless-tables.mjs';
import { resolveNoindex } from './src/lib/stub.mjs';
import { tagSlug } from './src/lib/tags.mjs';
import { CATEGORY_PAGES, categoryPage } from './src/data/categories.mjs';
import { REDIRECTS } from './src/data/redirects.mjs';

// The Markdown file behind a published URL, or undefined for the routes that
// are Astro pages rather than articles (Main Page, categories, search).
function docFile(url) {
  const route = new URL(url).pathname.replace(/^\/+|\/+$/g, '');
  if (!route) return undefined;
  return [`docs/${route}.md`, `docs/${route}/index.md`].find((file) => existsSync(file));
}

// Sitemap <lastmod>, the same rule as contentModifiedISO() in
// src/lib/gitDates.ts (which cannot be imported here because the config is
// evaluated before Astro's TS pipeline): front-matter `updated` when set,
// otherwise the date the file was first committed, never the latest commit.
// CI must check out with fetch-depth: 0 or git reports no date and the entry is
// skipped. Memoized per file, since the Main Page and tag pages reuse them.
const fileLastmodCache = new Map();
function fileLastmod(file) {
  if (fileLastmodCache.has(file)) return fileLastmodCache.get(file);
  let result;
  try {
    // YAML reads a bare date as a Date at UTC midnight.
    const { updated } = matter(readFileSync(file, 'utf8')).data;
    if (updated instanceof Date) result = updated.toISOString().slice(0, 10);
    else if (updated) result = String(updated);
  } catch {
    // Unreadable front matter: fall through to git.
  }
  if (!result) {
    try {
      const dates = execFileSync(
        'git',
        ['log', '--follow', '--diff-filter=A', '--format=%cI', '--', file],
        { encoding: 'utf8' },
      ).trim();
      // Newest first; the last line is the original addition.
      result = dates.split('\n').pop() || undefined;
    } catch {
      // git unavailable: leave the entry without lastmod.
    }
  }
  fileLastmodCache.set(file, result);
  return result;
}

// The indexable articles as { tags, file }, read once. Stubs and other
// noindex pages are left out: they are not in the sitemap either.
let indexableDocs;
function listIndexableDocs() {
  if (indexableDocs) return indexableDocs;
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = `${dir}/${entry.name}`;
      if (entry.isDirectory()) return walk(full);
      return entry.name.endsWith('.md') ? [full] : [];
    });
  indexableDocs = walk('docs').flatMap((file) => {
    try {
      const { data, content } = matter(readFileSync(file, 'utf8'));
      return resolveNoindex(data.noindex, content) ? [] : [{ file, tags: data.tags ?? [] }];
    } catch {
      return [];
    }
  });
  return indexableDocs;
}

/** The newest lastmod among the given docs, or undefined. */
function newestLastmod(docs) {
  let best;
  for (const { file } of docs) {
    const date = fileLastmod(file);
    if (date && (!best || Date.parse(date) > Date.parse(best))) best = date;
  }
  return best;
}

// A route's <lastmod>. An article takes its own file's date. The Main Page and
// a tag page have no file of their own, so they take the newest date among the
// indexable articles they cover: every one for the Main Page, those carrying
// the tag for a tag page. Other Astro pages are left without one.
function docLastmod(url) {
  const pathname = new URL(url).pathname;
  if (pathname === '/') return newestLastmod(listIndexableDocs());
  const tagPage = pathname.match(/^\/categories\/([^/]+)\/$/);
  if (tagPage) {
    return newestLastmod(
      listIndexableDocs().filter((doc) => doc.tags.some((tag) => tagSlug(tag) === tagPage[1])),
    );
  }
  const file = docFile(url);
  return file ? fileLastmod(file) : undefined;
}

// Routes carrying `noindex` that are Astro pages, so they have no front matter
// for isNoindex() to read. Keep in step with the `noindex` props in
// src/pages/: /search/ is already dropped by the filter's own pattern match.
const NOINDEX_ROUTES = new Set(['/categories/', '/recent-changes/']);

// A page told not to be indexed must not be advertised in the sitemap either,
// or the sitemap invites a crawl the page then refuses. The front matter is
// read straight off disk because the content collection is not available to
// this file; src/content.config.ts declares the same key. resolveNoindex() is
// the same rule the article route applies, so stubs are dropped here too.
function isNoindex(url) {
  const pathname = new URL(url).pathname;
  if (NOINDEX_ROUTES.has(pathname)) return true;
  // Per-tag pages (src/pages/categories/[tag].astro) follow the `index` flag in
  // src/data/categories.mjs; a slug that matches no known tag stays out.
  const tagPage = pathname.match(/^\/categories\/([^/]+)\/$/);
  if (tagPage) {
    const tag = Object.keys(CATEGORY_PAGES).find((name) => tagSlug(name) === tagPage[1]);
    return !tag || !categoryPage(tag).index;
  }
  const file = docFile(url);
  if (!file) return false;
  try {
    const { data, content } = matter(readFileSync(file, 'utf8'));
    return resolveNoindex(data.noindex, content);
  } catch {
    return false;
  }
}

// Astro keeps rendered Markdown between runs and clears it only when its config
// changes, so an edit to the plugin that writes the checklist bar would leave old
// bars on every unchanged page. Passing this hash as an option is that config change,
// and watching the files makes a running dev server restart to pick it up.
const MAINTENANCE_FILES = ['src/plugins/rehype-maintenance.mjs', 'src/lib/maintenance/intervals.mjs'];
const MAINTENANCE_VERSION = createHash('sha256')
  .update(MAINTENANCE_FILES.map((file) => readFileSync(file, 'utf8')).join())
  .digest('hex')
  .slice(0, 12);
const watchMaintenance = {
  name: 'watch-maintenance',
  hooks: {
    'astro:config:setup': ({ config, addWatchFile }) => {
      for (const file of MAINTENANCE_FILES) addWatchFile(new URL(file, config.root));
    },
  },
};

// Served from GitHub Pages at the custom domain in public/CNAME, so the site
// sits at the root of its own host and base is '/'. Changing either of these
// changes every published URL; keep them in step with the CNAME file.
export default defineConfig({
  site: 'https://wiki.libreaquatics.org',
  base: '/',
  trailingSlash: 'always',
  // The maintenance checklist worker (src/lib/maintenance/worker.ts) is an ES
  // module with dynamic imports, which the default 'iife' format cannot hold.
  vite: { worker: { format: 'es' } },
  // Astro 7 defaults to 'jsx', which applies React's whitespace rules to .astro
  // templates: a line break between text and an element is deleted rather than
  // collapsed to a space, so prose wrapped across lines around a link rendered
  // as "on<a>Image credits</a>". `true` compresses without changing what
  // renders, which is what the templates here are written for.
  compressHTML: true,
  // Pages that moved after the site went live; see src/data/redirects.mjs.
  redirects: REDIRECTS,
  integrations: [
    react(),
    watchMaintenance,
    pagefind(),
    // The search page is an empty Pagefind shell and the Open Graph routes are
    // images, so neither belongs in the sitemap. Astro drops 404/500 itself.
    // Pages marked noindex are dropped too, so the sitemap lists only URLs
    // that are meant to be indexed.
    sitemap({
      filter: (page) =>
        !page.includes('/search/') && !page.includes('/open-graph/') && !isNoindex(page),
      serialize: (item) => {
        const lastmod = docLastmod(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  // Astro 7 renders Markdown with its own Sätteri pipeline by default, which
  // does not run remark/rehype plugins. `unified()` switches back to the
  // remark/rehype processor, which every plugin below is written against.
  markdown: {
    processor: unified({
      remarkPlugins: [
        // Resolves relative .md links to routes and fails the build on broken
        // ones; the replacement for `mkdocs build --strict`.
        [remarkWikiLinks, { docsDir: './docs', base: '/' }],
      ],
      rehypePlugins: [
        [rehypeMaintenance, { docsDir: './docs', base: '/', version: MAINTENANCE_VERSION }],
        // `| | |` spec tables: drop the empty header row, label rows with <th scope="row">.
        rehypeHeaderlessTables,
        rehypeHeadingIds,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'append',
            properties: { className: ['headerlink'], ariaLabel: 'Permanent link' },
            content: { type: 'text', value: '¶' },
          },
        ],
        // Marks cross-origin links so CSS can draw the "leaves the wiki" arrow;
        // replaces docs/javascripts/external-links.js at build time.
        [rehypeExternalLinks, { properties: { className: ['wiki-external'] } }],
      ],
    }),
  },
});
