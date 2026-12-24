#!/usr/bin/env node
// Re-reads the real apps and confirms src/tokens/projects.ts still matches them.
//
//   npm run tokens:check            report drift, exit 1 if any value differs
//   npm run tokens:check -- --strict  also fail when a repo or file is missing
//
// Where each repo lives comes from the hub's registry (../portfolio-v1/projects.json),
// falling back to a sibling folder named after the project id.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECT_LIST } from '../src/tokens/projects.ts';
import { brandDrift } from './sync-brand.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const strict = process.argv.includes('--strict');

const registryArg = process.argv.indexOf('--registry');
const registryPath = registryArg !== -1
  ? path.resolve(process.argv[registryArg + 1])
  : path.resolve(root, '..', 'portfolio-v1', 'projects.json');

let registry = [];
try { registry = JSON.parse(fs.readFileSync(registryPath, 'utf8')); }
catch { console.warn(`! No registry at ${registryPath}; using sibling folders only.`); }

// Sibling folders are matched without regard to case (moodSupport may be cloned as moodsupport).
const siblings = fs.existsSync(path.resolve(root, '..')) ? fs.readdirSync(path.resolve(root, '..')) : [];
const repoDir = id => {
  const entry = registry.find(p => p.id === id);
  const sibling = siblings.find(n => n.toLowerCase() === id.toLowerCase());
  const candidates = [entry && entry.localPath, sibling && path.resolve(root, '..', sibling)].filter(Boolean);
  return candidates.find(p => fs.existsSync(p)) || null;
};

const norm = v => String(v).toLowerCase().replace(/!important/g, '').replace(/\s+/g, ' ').replace(/\s*,\s*/g, ',').trim();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function readProp(text, prop, within) {
  let from = 0;
  if (within) {
    from = text.indexOf(within);
    if (from === -1) return { error: `block "${within}" not found` };
  }
  const re = new RegExp(`(?:^|[\\s;{])${esc(prop)}\\s*:\\s*([^;}]+)`, 'm');
  const m = re.exec(text.slice(from));
  return m ? { value: m[1] } : { error: `${prop} not found` };
}

let ok = 0, drift = 0, skipped = 0;
const lines = [];

for (const project of PROJECT_LIST) {
  const dir = repoDir(project.id);
  if (!dir) { skipped += project.checks.length; lines.push(`SKIP  ${project.id}: repo not found on this machine`); continue; }
  const cache = new Map();
  const read = f => {
    if (!cache.has(f)) { const p = path.join(dir, f); cache.set(f, fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null); }
    return cache.get(f);
  };
  for (const c of project.checks) {
    const text = read(c.file);
    const label = `${project.id} ${c.file} ${c.within ? `[${c.within.trim()}] ` : ''}${c.prop || ''}`.trim();
    if (text === null) { skipped++; lines.push(`SKIP  ${label}: file missing`); continue; }

    if (c.prop) {
      const got = readProp(text, c.prop, c.within);
      if (got.error) { drift++; lines.push(`DRIFT ${label}: ${got.error}`); continue; }
      if (c.value !== undefined && norm(got.value) !== norm(c.value)) {
        drift++; lines.push(`DRIFT ${label}: tokens say ${c.value}, app says ${got.value.trim()}`); continue;
      }
      if (c.contains !== undefined && !norm(got.value).includes(norm(c.contains))) {
        drift++; lines.push(`DRIFT ${label}: expected "${c.contains}" in "${got.value.trim()}"`); continue;
      }
      ok++;
    } else if (c.contains !== undefined) {
      if (norm(text).includes(norm(c.contains))) ok++;
      else { drift++; lines.push(`DRIFT ${label}: "${c.contains}" no longer in file`); }
    }
  }
}

// The brand files (seasons, signature, favicon engines, ring colours) are copied whole.
const brand = brandDrift();
if (brand.missing) { lines.push('SKIP  brand: portfolio-v1 not found'); }
else for (const b of brand.stale) { drift++; lines.push(`DRIFT brand ${b.name}: differs from portfolio-v1 (npm run brand:sync)`); }
if (!brand.missing) ok += 5 - brand.stale.length;

for (const l of lines) console.log(l);
console.log(`\n${ok} match, ${drift} drifted, ${skipped} skipped across ${PROJECT_LIST.length} projects.`);
if (drift || (strict && skipped)) process.exit(1);
