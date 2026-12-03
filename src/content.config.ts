import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { INTERVAL_IDS } from './lib/maintenance/intervals.mjs';
import { SUPPLY_IDS } from './lib/maintenance/supplies.mjs';

// All wiki articles live in docs/ as Markdown. The root index.md (Main Page)
// and categories.md (tag index) are rendered by dedicated pages in src/pages/,
// not by the collection, so they are excluded here.
const articles = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!index.md', '!categories.md'], base: './docs' }),
  schema: z.object({
    title: z.string(),
    // Optional <title>/og:title override for a page whose title is too
    // generic to stand alone in a results list ("Timers" -> "Swim timing
    // consoles"). The heading, nav and breadcrumbs keep `title`.
    seoTitle: z.string().optional(),
    // Optional meta-description override. Left unset, src/lib/seo.ts derives
    // one from the article's lead paragraph; set it only when that reads badly.
    description: z.string().optional(),
    // Date the page's content last changed meaningfully (YYYY-MM-DD). Feeds
    // dateModified, article:modified_time, the sitemap lastmod and the
    // visible "Last updated" line; left unset, those fall back to the date the
    // file was first committed. Commit times are not used, so a typo fix or a
    // bulk reformat does not make a page look freshly rewritten.
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Keeps the page out of search results while still passing links on.
    // The sitemap filter in astro.config.mjs reads this same key straight
    // from the file's front matter, so a noindex page is also dropped from
    // sitemap-0.xml. Left unset, stubs are noindexed automatically and other
    // pages are not (src/lib/stub.mjs resolveNoindex); `noindex: false`
    // overrides that for a short page that is complete. Unset stays undefined
    // rather than defaulting to false, so the override can be told apart.
    noindex: z.boolean().optional(),
    // What the page describes, for the TechArticle `about` structured data
    // (src/lib/entity.ts). Left unset, it follows the section: vendors are
    // Organizations, equipment with a Manufacturer row is a Product, software
    // is a SoftwareApplication. Set `none` on a page about something else,
    // such as a file format.
    schemaType: z.enum(['Organization', 'Product', 'SoftwareApplication', 'none']).optional(),
    // Authoritative pages about the same subject (its Wikipedia article, its
    // Wikidata item), emitted as schema.org `sameAs` on the subject entity.
    sameAs: z.array(z.string().url()).optional(),
    infoboxTitle: z.string().optional(),
    infobox: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          href: z.string().optional(),
          code: z.boolean().optional(),
        }),
      )
      .default([]),
    // Maintenance tasks for the checklist tool (src/lib/maintenance/). `cite`
    // names footnotes in the same article; `when` is a condition printed under
    // the task (which units, or in what situation it applies). 'none' records
    // that the page's sources were checked and state no task with an interval;
    // `needs` names the document a page is waiting for, listed on the tool page.
    // The citations are verified by scripts/check-links.mjs.
    maintenance: z
      .union([
        z.literal('none'),
        z.object({ needs: z.string() }),
        z.array(
          z.object({
            task: z.string(),
            intervals: z.array(z.enum(INTERVAL_IDS as [string, ...string[]])).nonempty(),
            cite: z.array(z.string()).nonempty(),
            note: z.string().optional(),
            when: z.string().optional(),
            supplies: z.array(z.enum(SUPPLY_IDS as [string, ...string[]])).optional(),
          }),
        ),
      ])
      .optional(),
  }),
});

export const collections = { articles };
