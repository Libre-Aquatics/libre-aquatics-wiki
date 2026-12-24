/*
 * On-demand check of the outside URLs that articles cite. Not part of the
 * build: other people's servers fail, throttle and block scripts for reasons
 * that have nothing to do with this repo.
 *
 *   npm run check:external                     every article
 *   npm run check:external -- docs/vendors     one folder or file
 *   npm run check:external -- --archive        Internet Archive copies as well
 *
 * Results fall into three bins. DEAD (404, 410, unknown host) needs a person to
 * confirm it in a browser and then find a new address or an archived copy.
 * BLOCKED (401, 402, 403, 429 and the like) means the server refused a script,
 * which says nothing about whether a reader can open the page. UNSURE is a
 * timeout, a server error or a certificate fault; run it again later.
 *
 * Hosts are checked side by side, but each host gets only a couple of requests
 * at a time. Internet Archive links are skipped unless asked for, because it
 * limits request rates and there are hundreds of them. Always exits 0.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const PER_HOST = 2;
const HOSTS_AT_ONCE = 40;
const TIMEOUT_MS = 12_000;
const USER_AGENT = 'Mozilla/5.0 (compatible; link-check)';
const BLOCKED = new Set([401, 402, 403, 405, 406, 429, 451, 999]);

const args = process.argv.slice(2);
const withArchive = args.includes('--archive');
const roots = args.filter((arg) => !arg.startsWith('--'));
if (roots.length === 0) roots.push('docs');

function mdFiles(target) {
  if (fs.statSync(target).isFile()) return [target];
  return fs
    .readdirSync(target, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(target, entry.name);
      if (entry.isDirectory()) return mdFiles(full);
      return entry.name.endsWith('.md') ? [full] : [];
    });
}

/** url -> the files that use it. Research comments and code are left out. */
const uses = new Map();
for (const file of roots.flatMap(mdFiles)) {
  const text = fs
    .readFileSync(file, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '');
  const found = [
    // Inline and footnote links; one level of brackets inside the URL is allowed.
    ...text.matchAll(/\]\((https?:\/\/[^()\s]*(?:\([^()\s]*\)[^()\s]*)*)\)/g),
    // Front matter: infobox `href:` and the `sameAs:` list.
    ...text.matchAll(/^\s*(?:-|(?:-\s*)?href:)\s*['"]?(https?:\/\/[^\s'"]+)/gm),
  ];
  for (const [, raw] of found) {
    const url = raw.split('#')[0];
    if (!uses.has(url)) uses.set(url, new Set());
    uses.get(url).add(path.relative(process.cwd(), file).split(path.sep).join('/'));
  }
}

const byHost = new Map();
let skipped = 0;
for (const url of uses.keys()) {
  const { host } = new URL(url);
  if (!withArchive && /(^|\.)archive\.org$/.test(host)) {
    skipped += 1;
    continue;
  }
  if (!byHost.has(host)) byHost.set(host, []);
  byHost.get(host).push(url);
}

async function request(url, method) {
  const response = await fetch(url, {
    method,
    redirect: 'follow',
    headers: { 'user-agent': USER_AGENT, accept: '*/*' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  await response.body?.cancel();
  return response.status;
}

async function check(url) {
  try {
    let status = await request(url, 'HEAD');
    // Many servers answer HEAD wrongly, so only a GET counts as a failure.
    if (status >= 400) status = await request(url, 'GET');
    if (status < 400) return { bin: 'OK' };
    if (status === 404 || status === 410) return { bin: 'DEAD', why: String(status) };
    return { bin: BLOCKED.has(status) ? 'BLOCKED' : 'UNSURE', why: String(status) };
  } catch (error) {
    const why = error.cause?.code ?? error.name;
    return { bin: why === 'ENOTFOUND' ? 'DEAD' : 'UNSURE', why };
  }
}

/** Runs `task` over `items`, at most `limit` at a time. */
async function pool(items, limit, task) {
  const queue = [...items];
  const worker = async () => {
    while (queue.length > 0) await task(queue.shift());
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

const results = [];
// Largest hosts first, so one long queue does not start last.
const hosts = [...byHost.values()].sort((a, b) => b.length - a.length);
await pool(hosts, HOSTS_AT_ONCE, (urls) =>
  pool(urls, PER_HOST, async (url) => {
    results.push({ url, ...(await check(url)) });
  }),
);

for (const bin of ['DEAD', 'BLOCKED', 'UNSURE']) {
  const rows = results.filter((r) => r.bin === bin).sort((a, b) => a.url.localeCompare(b.url));
  console.log(`\n${bin} (${rows.length})`);
  for (const { url, why } of rows) {
    console.log(`  [${why}] ${url}`);
    for (const file of uses.get(url)) console.log(`      ${file}`);
  }
}
const ok = results.filter((r) => r.bin === 'OK').length;
console.log(`\n${results.length} URLs on ${byHost.size} hosts checked, ${ok} fine.`);
if (skipped > 0) console.log(`${skipped} Internet Archive links skipped (use --archive).`);
