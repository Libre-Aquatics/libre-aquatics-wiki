// Run every check the file readers need before a commit, side by side, and print one line for
// each: node scripts/check-readers.mjs [--build] [page.md ...]
// Pages named are put through the copying check, research comments included. --build adds the
// site build, which runs last because it writes dist/. Full output of a failure is printed.
import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const pages = args.filter((a) => a.endsWith('.md'));
const run = (cmd, argv) =>
  new Promise((done) => {
    const started = Date.now();
    let out = '';
    const p = cmd === 'npm' ? spawn(`npm ${argv.join(' ')}`, { shell: true }) : spawn(cmd, argv);
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (out += d));
    p.on('error', (e) => done({ code: 1, out: String(e), secs: 0 }));
    p.on('close', (code) => done({ code, out, secs: Math.round((Date.now() - started) / 1000) }));
  });
const pick = (out, re) => [...out.matchAll(re)].map((m) => m[0].trim()).join(', ');
const node = process.execPath;

const checks = [
  ['tests', () => run('npm', ['test']), /^. (pass|fail|skipped) \d+/gm],
  ['types', () => run('npm', ['run', 'check']), /^- \d+ errors?/gm],
  ['corpus', () => run(node, ['scripts/validate-corpus.mjs']), /^== .*/gm],
  ['pairs', () => run(node, ['scripts/compare-pairs.mjs']), /^\d+ .*pairs.*/gim],
];
let failed = false;
async function report([name, start, re]) {
  const { code, out, secs } = await start();
  failed ||= code !== 0;
  console.log(`${code ? 'FAIL' : 'ok  '} ${name} (${secs}s) ${pick(out, re)}`);
  if (code) console.log(out.slice(-3000));
}
await Promise.all(checks.map(report));
if (pages.length) {
  const { code, out } = await run(node, ['scripts/check-copying.mjs', '6', '--include-comments', ...pages]);
  failed ||= code !== 0;
  console.log(`${code ? 'FAIL' : 'ok  '} copying: read the hits on lines you changed\n${pick(out, /^ *docs\/\S+:\d+ .*/gm).replaceAll(', docs/', '\n  docs/').slice(0, 4000)}`);
}
if (args.includes('--build')) await report(['build', () => run('npm', ['run', 'build']), /^(SEO warnings.*|SEO check.*)/gm]);
process.exitCode = failed ? 1 : 0;
