#!/usr/bin/env node
// Copies the portfolio's brand sources into src/brand/vendor/, so the design system
// draws the real thing: the eight season looks, the signature, both favicon engines
// and every project's ring colour and motif.
//
//   npm run brand:sync           copy from ../portfolio-v1
//   npm run brand:sync -- --check  change nothing; exit 1 if a copy is out of date
//
// `npm run tokens:check` runs the same check.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const hub = path.resolve(root, '..', 'portfolio-v1');
const out = path.join(root, 'src', 'brand', 'vendor');
const check = process.argv.includes('--check');

// Only projects shown on the portfolio's Experiments grid are listed here.
const HIDDEN = new Set(['leaf', 'launchworthy']);
// The names the portfolio's own cards use, where the registry's differs.
const NAMES = { 'cape-town-simulation': 'Mother City', 'portfolio-design-system': 'Design system' };

function rings() {
  const registry = JSON.parse(fs.readFileSync(path.join(hub, 'projects.json'), 'utf8'));
  const list = registry
    .filter(p => p.favicon && !HIDDEN.has(p.id) && p.showOnPortfolio !== false)
    .map(p => ({
      id: p.id,
      name: NAMES[p.id] || p.name.replace(/\s*\(.*\)\s*$/, ''),
      motif: p.favicon.motif,
      ring: p.favicon.ring === false ? null : p.favicon.accent,
      url: p.liveUrl || null,
    }));
  return JSON.stringify(list, null, 2) + '\n';
}

const FILES = [
  ['seasons.css', () => fs.readFileSync(path.join(hub, 'src/seasons/seasons.css'), 'utf8')],
  ['signature.path', () => fs.readFileSync(path.join(hub, 'brand/favicon/signature.path'), 'utf8')],
  ['sig-engine.js', () => fs.readFileSync(path.join(hub, 'src/design-system/sig-favicon.js'), 'utf8')],
  ['sig-home.js', () => fs.readFileSync(path.join(hub, 'src/sig-favicon.js'), 'utf8')],
  ['rings.json', rings],
];

export function brandDrift() {
  if (!fs.existsSync(path.join(hub, 'projects.json'))) return { missing: true, stale: [] };
  const stale = [];
  for (const [name, read] of FILES) {
    const want = read();
    const p = path.join(out, name);
    if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== want) stale.push({ name, want, p });
  }
  return { missing: false, stale };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { missing, stale } = brandDrift();
  if (missing) { console.error(`No portfolio-v1 next to this repo (${hub}).`); process.exit(check ? 1 : 0); }
  if (check) {
    stale.forEach(s => console.log(`DRIFT brand ${s.name}: differs from portfolio-v1`));
    console.log(stale.length ? `${stale.length} brand file(s) out of date. Run npm run brand:sync.` : 'Brand files match portfolio-v1.');
    process.exit(stale.length ? 1 : 0);
  }
  fs.mkdirSync(out, { recursive: true });
  stale.forEach(s => { fs.writeFileSync(s.p, s.want); console.log(`updated ${s.name}`); });
  if (!stale.length) console.log('Brand files already match portfolio-v1.');
}
