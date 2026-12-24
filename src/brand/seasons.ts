/**
 * The portfolio's eight looks, read from its own stylesheet.
 *
 * vendor/seasons.css is portfolio-v1 src/seasons/seasons.css, copied by
 * `npm run brand:sync`. Nothing here is typed in by hand: the tokens below are
 * parsed out of that file the same way portfolio-v1 scripts/check-contrast.mjs
 * reads it, so the contrast table on the Seasons page is the site's own check.
 */
import css from './vendor/seasons.css?raw';
import { ratio } from './color';
import type { Season, Light } from './sig';

export const SEASON_IDS: Season[] = ['spring', 'summer', 'autumn', 'winter'];
export const LIGHT_IDS: Light[] = ['day', 'night'];

export const SEASON_NOTES: Record<Season, { label: string; desc: string; months: string }> = {
  spring: { label: 'Spring', desc: 'Proteas and daisies', months: 'Sep to Nov' },
  summer: { label: 'Summer', desc: 'Beach days and long light', months: 'Dec to Feb' },
  autumn: { label: 'Autumn', desc: 'Gold leaves on the wind', months: 'Mar to May' },
  winter: { label: 'Winter', desc: 'Snow on the mountain', months: 'Jun to Aug' },
};

export interface Look { id: string; season: Season; light: Light; tokens: Record<string, string> }

const rules = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, sel, body]) => ({
  sel: sel.split(',').map(s => s.trim()),
  vars: Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(m => [m[1], m[2].trim()])),
}));

function resolve(season: Season, light: Light): Record<string, string> {
  const t: Record<string, string> = {};
  for (const r of rules) {
    if (r.sel.some(s => s === ':root' || s === `body.is-${light}` || s === `body.season-${season}.is-${light}`)) Object.assign(t, r.vars);
  }
  return t;
}

export const LOOKS: Look[] = SEASON_IDS.flatMap(season =>
  LIGHT_IDS.map(light => ({ id: `${season}-${light}`, season, light, tokens: resolve(season, light) })),
);
export const lookById = (id: string) => LOOKS.find(l => l.id === id) ?? LOOKS[0];

/** Cape Town's season today (UTC+2, southern hemisphere), as the site's Auto does it. */
export function capeTownSeason(date = new Date()): Season {
  const m = new Date(date.getTime() + 2 * 3600 * 1000).getUTCMonth();
  const months = [[8, 9, 10], [11, 0, 1], [2, 3, 4], [5, 6, 7]];
  return SEASON_IDS[Math.max(0, months.findIndex(ms => ms.includes(m)))];
}
export const clockLight = (date = new Date()): Light => (date.getHours() >= 6 && date.getHours() < 18 ? 'day' : 'night');

/** Token groups, in the order the stylesheet explains them. */
export const TOKEN_GROUPS: { title: string; note: string; names: string[] }[] = [
  { title: 'Sky', note: 'Top of the sky to the horizon. The page behind the menu.', names: ['sky-top', 'sky-mid', 'sky-low', 'ground'] },
  { title: 'Ink', note: 'Text. --ink-faint is for hairlines and rests, never for words.', names: ['bg', 'ink', 'ink-muted', 'ink-faint', 'border', 'rule'] },
  { title: 'Accent', note: '--accent is safe for text; --on-accent is the text to put on it.', names: ['accent', 'on-accent'] },
  { title: 'Soft', note: '--wash runs --soft-a into --soft-b: whatever is picked, pressed or asks for attention.', names: ['soft-a', 'soft-b', 'on-soft'] },
  { title: 'Panel', note: '--panel runs --panel-a into --panel-b: cards, pills and dialogs.', names: ['panel-a', 'panel-b'] },
  { title: 'Chip', note: 'The New tag and small neutral chips; one pair for day, one for night.', names: ['chip-ink', 'chip-fill', 'chip-line'] },
];

/** The pairs portfolio-v1 scripts/check-contrast.mjs requires to reach 4.5:1, in the same order. */
export const PAIRS: [string, string][] = (() => {
  const p: [string, string][] = [['on-accent', 'accent'], ['chip-ink', 'bg'], ['on-soft', 'soft-a'], ['on-soft', 'soft-b']];
  for (const fg of ['ink', 'ink-muted', 'accent']) for (const bg of ['bg', 'panel-a', 'panel-b']) p.push([fg, bg]);
  p.push(['accent', 'sky-top'], ['accent', 'sky-mid'], ['accent', 'sky-low']);
  for (const fg of ['ink', 'ink-muted']) for (const bg of ['sky-top', 'sky-mid', 'sky-low']) p.push([fg, bg]);
  return p;
})();

export const pairRatio = (look: Look, [fg, bg]: [string, string]) => ratio(look.tokens[fg], look.tokens[bg]);

/** Inline style that puts a look's tokens (and the two blends) on an element. */
export function lookStyle(look: Look): Record<string, string> {
  const s: Record<string, string> = {};
  for (const [k, v] of Object.entries(look.tokens)) s[`--${k}`] = v;
  s['--wash'] = 'linear-gradient(135deg, var(--soft-a), var(--soft-b))';
  s['--panel'] = 'linear-gradient(168deg, var(--panel-a) 20%, var(--panel-b))';
  s['--glide'] = 'cubic-bezier(0.22, 1, 0.36, 1)';
  return s;
}

/** Registers the colour tokens as <color> so a change of look eases, as ThemeContext.js does on the site. */
let registered = false;
export function registerLookProperties() {
  if (registered || typeof window === 'undefined' || !window.CSS?.registerProperty) return;
  registered = true;
  const names = new Set(LOOKS.flatMap(l => Object.keys(l.tokens)));
  names.forEach(name => {
    try { window.CSS.registerProperty({ name: `--${name}`, syntax: '<color>', inherits: true, initialValue: 'transparent' }); } catch { /* already registered */ }
  });
}
