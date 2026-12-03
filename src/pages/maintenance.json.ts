// Every article with a `maintenance:` task list, for the checklist tool and the bar
// on each supported page. Fetched only when a reader uses one of them. Products come
// in the order of the site navigation, which keeps each equipment class together.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { breadcrumbTrail, flattenNav } from '../lib/navigation';
import { docPathToRoute } from '../lib/routes';
import { REDIRECTS } from '../data/redirects.mjs';
import { assignCodes } from '../lib/maintenance/share.mjs';
import { parseFootnotes } from '../lib/maintenance/source.mjs';

const plain = (value: string) =>
  value.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/`([^`]*)`/g, '$1').trim();

/** The title without a leading maker name, which the tool shows beside it. */
function shortName(title: string, maker: string): string {
  if (!title.startsWith(`${maker} `)) return title;
  const rest = title.slice(maker.length + 1);
  return rest[0].toUpperCase() + rest.slice(1);
}

export const GET: APIRoute = async () => {
  const order = new Map(flattenNav().map((entry, i) => [entry.id, i]));
  const articles = await getCollection('articles');
  const supported = articles.filter((a) => Array.isArray(a.data.maintenance)).map((a) => a.id);
  const codes = assignCodes(supported, REDIRECTS);
  const products = articles
    .flatMap(({ id, body, data }) => {
      if (!Array.isArray(data.maintenance)) return [];
      const notes = parseFootnotes(body ?? '');
      const cited = [...new Set(data.maintenance.flatMap((t) => t.cite))];
      const row = data.infobox.find((r) => r.label === 'Manufacturer');
      // Without an aside such as "(Omega)", so each maker is one choice in the filter.
      const manufacturer = row ? plain(row.value).replace(/\s*\(.*\)$/, '') : 'Other';
      // Main Page > Equipment > Swimming > Touchpads: the part that tells classes apart.
      const category = breadcrumbTrail(id).slice(2).map((c) => c.title).join(': ') || 'Other';
      return [
        {
          id,
          ...codes.get(id),
          title: data.title,
          name: shortName(data.title, manufacturer),
          manufacturer,
          category,
          route: docPathToRoute(`${id}.md`),
          tasks: data.maintenance,
          sources: Object.fromEntries(cited.map((c) => [c, notes.get(c) ?? { text: c, url: '' }])),
        },
      ];
    })
    .sort((a, b) => (order.get(a.id) ?? Infinity) - (order.get(b.id) ?? Infinity) || a.id.localeCompare(b.id));
  return new Response(JSON.stringify(products), { headers: { 'Content-Type': 'application/json' } });
};
