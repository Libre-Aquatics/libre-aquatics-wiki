// Short product codes and the links built from them. A link carries codes only, in
// the URL fragment, which browsers do not send to the server.

export const TOOL_ROUTE = '/tools/maintenance-checklists/';
const CODE_LENGTH = 4;
const PREFIX = '#list=';

/** A code for an article id: 4 base-36 characters of its FNV-1a hash. */
export function productCode(id) {
  let hash = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(id)) {
    hash = Math.imul(hash ^ byte, 0x01000193) >>> 0;
  }
  return (hash % 36 ** CODE_LENGTH).toString(36).padStart(CODE_LENGTH, '0');
}

/** Ids an article had before it moved, from src/data/redirects.mjs. */
export function formerIds(id, redirects) {
  return Object.keys(redirects)
    .filter((from) => redirects[from] === `/${id}/`)
    .map((from) => from.replace(/^\/|\/$/g, ''));
}

/**
 * Code and former ids for each article id. Throws when two products would share a
 * code, which fails the build; lengthening CODE_LENGTH is the fix, before links exist.
 */
export function assignCodes(ids, redirects) {
  const owners = new Map();
  const assigned = new Map();
  for (const id of ids) {
    const former = formerIds(id, redirects);
    for (const name of [id, ...former]) {
      const code = productCode(name);
      const owner = owners.get(code);
      if (owner && owner !== id) throw new Error(`maintenance code ${code} is shared by ${owner} and ${id}`);
      owners.set(code, id);
    }
    assigned.set(id, { code: productCode(id), former });
  }
  return assigned;
}

/** The tool's address with a list in it. */
export function listUrl(products, site, base = '') {
  const url = new URL(`${base}${TOOL_ROUTE}`, site);
  return `${url.href}${products.length ? PREFIX + products.map((p) => p.code).join('') : ''}`;
}

/** Ids named by a URL fragment, or null when it is not a list. Unknown codes are skipped. */
export function idsFromHash(hash, products) {
  if (!hash.startsWith(PREFIX)) return null;
  const byCode = new Map();
  for (const p of products) {
    for (const former of p.former ?? []) byCode.set(productCode(former), p.id);
    byCode.set(p.code, p.id);
  }
  const codes = hash.slice(PREFIX.length).toLowerCase().match(new RegExp(`.{${CODE_LENGTH}}`, 'g')) ?? [];
  return [...new Set(codes.map((c) => byCode.get(c)).filter(Boolean))];
}

/** Stored ids with those of moved articles brought up to date. */
export function currentIds(ids, products) {
  const now = new Map(products.flatMap((p) => (p.former ?? []).map((f) => [f, p.id])));
  return [...new Set(ids.map((id) => now.get(id) ?? id))];
}
