// Every article with a `maintenance:` task list, for the checklist tool and the bar
// on each supported page. Fetched only when a reader uses one of them. Built by
// src/lib/maintenance/products.ts, which the tool page also renders from.
import type { APIRoute } from 'astro';
import { buildProducts } from '../lib/maintenance/products';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await buildProducts()), { headers: { 'Content-Type': 'application/json' } });
