// Ids of the stubs, which the sidebar leaves out. A page that is noindexed on
// purpose (about/credits.md) is not a stub and stays in the sidebar.
import { getCollection } from 'astro:content';
import { isStub, resolveNoindex } from './stub.mjs';

let cache: Promise<Set<string>> | undefined;

async function findStubIds(): Promise<Set<string>> {
  const articles = await getCollection('articles');
  return new Set(
    articles
      .filter((article) => isStub(article.body) && resolveNoindex(article.data.noindex, article.body))
      .map((article) => article.id),
  );
}

/**
 * Worked out once per build, because every page has the sidebar and the check reads
 * every article. The dev server works it out each time, so a stub that is built out
 * joins the sidebar without a restart.
 */
export function stubIds(): Promise<Set<string>> {
  if (import.meta.env.DEV) return findStubIds();
  return (cache ??= findStubIds());
}
