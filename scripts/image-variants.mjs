// Writes smaller copies of each photo in public/assets so article figures can
// offer a srcset. A figure displays at 400 CSS px at most (100vw on a phone),
// so the 1200px originals cost a reader roughly three times the bytes needed.
//
// For every public/assets/*.webp wider than the largest variant, this writes
// <name>-480.webp and <name>-800.webp beside it, and skips any that already
// exist. The original stays the figure's src, its lightbox target, and the
// page's og:image. Run it after adding a photo: `npm run images`.
//
// sharp comes with Astro (its image service), so it needs no install here. The
// variants are committed, so the build itself never runs this.
import { readdir, access } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const dir = fileURLToPath(new URL('../public/assets/', import.meta.url));
const widths = [480, 800];
// Only the widths above: a name may end in a year (…-1961.webp).
const isVariant = new RegExp(`-(${widths.join('|')})\\.webp$`);

const exists = (p) => access(p).then(() => true, () => false);

for (const name of (await readdir(dir)).sort()) {
  if (!name.endsWith('.webp') || isVariant.test(name)) continue;
  const src = join(dir, name);
  const { width } = await sharp(src).metadata();
  if (!width || width <= Math.max(...widths)) continue;
  for (const w of widths) {
    const out = src.replace(/\.webp$/, `-${w}.webp`);
    if (await exists(out)) continue;
    await sharp(src).resize({ width: w }).webp({ quality: 80 }).toFile(out);
    console.log(`wrote ${out.split(/[\\/]/).pop()}`);
  }
}
