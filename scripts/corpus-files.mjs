// The sample corpus (sources/samples/, gitignored) as a list of files to read, for the
// scripts that check the readers against it. Loose files and the members of zips are both
// listed; a file held twice (same size and CRC-32) is listed once. Only the extensions asked
// for are ever read out of a zip, so a database that shares an archive with an export stays
// closed, and archives named as backups are not opened at all.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { sniff, zipEntries, zipRead } from '../src/lib/sdif/input.mjs';

export const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SAMPLES = path.join(REPO, 'sources/samples');

/** Columns whose use is open or only lately settled: [name, record codes, first column, width]. */
export const OPEN_COLUMNS = {
  hy3: [
    ['round points', ['E2', 'F2'], 17, 4],
    ['swimmer division', ['D1'], 103, 3],
    ['masters verified', ['D1'], 125, 1],
    ['event status', ['E1', 'F1'], 32, 1],
    ['entry division', ['E1'], 77, 3],
    ['relay division', ['F1'], 77, 3],
    ['DQ official', ['E2'], 97, 4],
    ['DQ official, relay', ['F2'], 112, 4],
  ],
  cl2: [['relay sex', ['E0'], 153, 1]],
};

const extOf = (name) => path.extname(name).toLowerCase().slice(1);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const BLOCK_KIND = { rec: 'rec', bcs: 'rec', std: 'std', st2: 'std', stb: 'std' };

/** True when the bytes begin as the extension says; a few archives hold renamed files. */
export const looksRight = (ext, b) => (ext === 'gen' || ext === 'ge2' ? sniff(b).kind === 'gen' : ext === 'ev3' || ext === 'hyv' ? sniff(b).kind === ext : BLOCK_KIND[ext] ? sniff(b).kind === BLOCK_KIND[ext] : ext === 'hy3' ? b[0] === 0x41 && b[1] === 0x31 : b[0] === 0x41 && b[1] === 0x30);

/**
 * @param {string[]} exts lower-case extensions to list
 * @returns {{groups: {file: string, members: {name: string, ext: string, entry: any}[]}[], unreadable: string[]}}
 *   one group per file on disk; a loose file is a group of one member with no zip entry
 */
export function listCorpus(exts, root = SAMPLES) {
  const seen = new Set();
  const groups = [];
  const unreadable = [];
  const fresh = (ext, size, crc) => {
    const key = `${ext}|${size}|${crc}`;
    return seen.has(key) ? false : !!seen.add(key);
  };
  const files = walk(root).sort();
  // Loose files first, so a copy inside a zip is the one dropped.
  for (const file of files.filter((f) => exts.includes(extOf(f)))) {
    const b = fs.readFileSync(file);
    if (fresh(extOf(file), b.length, zlib.crc32(b))) groups.push({ file, members: [{ name: path.basename(file), ext: extOf(file), entry: null }] });
  }
  for (const file of files.filter((f) => extOf(f) === 'zip' && !/bkup|backup/i.test(path.basename(f)))) {
    try {
      const b = fs.readFileSync(file);
      const members = zipEntries(b)
        .filter((e) => exts.includes(extOf(e.name)) && !e.encrypted && e.size)
        .map((e, i) => ({ e, crc: b.readUInt32LE(centralOffsetOf(b, e) + 16), i }))
        .filter(({ e, crc }) => fresh(extOf(e.name), e.size, crc))
        .map(({ e }) => ({ name: e.name.split('/').pop(), ext: extOf(e.name), entry: e }));
      if (members.length) groups.push({ file, members });
    } catch {
      unreadable.push(path.relative(root, file));
    }
  }
  return { groups, unreadable };
}

/** Find an entry's central directory record, which holds its CRC even when the local one does not. */
function centralOffsetOf(b, entry) {
  let p = -1;
  while ((p = b.indexOf('PK\x01\x02', p + 1, 'latin1')) >= 0) if (b.readUInt32LE(p + 42) === entry.offset) return p;
  throw new Error('no central record');
}

/** Read the members of one group: [{name, ext, bytes}]. */
export async function readGroup({ file, members }) {
  const b = fs.readFileSync(file);
  const out = [];
  for (const m of members) out.push({ name: m.name, ext: m.ext, bytes: m.entry ? await zipRead(b, m.entry) : b });
  return out;
}

/**
 * Run a script's own `work(group, args)` over every group on worker threads, leaving two
 * cores free. The script calls runWorkers(import.meta.url, groups, args) on the main thread
 * and serve(work) on a worker; results come back in no fixed order.
 */
export async function runWorkers(url, groups, args = {}) {
  const queue = [...groups].sort((a, b) => fs.statSync(b.file).size - fs.statSync(a.file).size);
  const results = [];
  const n = Math.max(1, Math.min(6, os.availableParallelism() - 2, queue.length));
  await Promise.all(
    Array.from(
      { length: n },
      () =>
        new Promise((resolve, reject) => {
          const w = new Worker(new URL(url), { workerData: args });
          const next = () => (queue.length ? w.postMessage(queue.shift()) : w.terminate().then(resolve));
          w.on('message', (r) => {
            if (r !== 'ready') results.push(r);
            next();
          });
          w.on('error', reject);
        }),
    ),
  );
  return results;
}

export function serve(work) {
  parentPort.on('message', async (group) => {
    let r;
    try {
      r = await work(group, workerData);
    } catch (e) {
      r = { crash: `${path.relative(SAMPLES, group.file)}: ${e.message}` };
    }
    parentPort.postMessage(r);
  });
  parentPort.postMessage('ready');
}

export { isMainThread };
