/**
 * Real design tokens for every app in the ecosystem.
 *
 * Every value here was read from the app's own source, not inferred. Each theme
 * lists `checks`: file + property + expected value. `npm run tokens:check`
 * re-reads those files in the sibling repos and fails if an app has drifted, so
 * this file cannot quietly go stale again.
 *
 * `frame` is the colour of the favicon frame (the registry's themeColor). It is
 * brand chrome, NOT the app's palette: several apps are light or use a
 * different accent. The palette lives in `modes` and `swatches`.
 */

export type Mode = 'light' | 'dark';

/** Roles the Storybook stage needs. surface, muted and border are derived when absent. */
export interface Roles {
  bg: string;
  text: string;
  accent: string;
  surface?: string;
  muted?: string;
  border?: string;
}

export interface Swatch {
  /** The token name as the app calls it. */
  name: string;
  value: string;
  /** What the app uses it for. */
  use?: string;
}

/** Input modes found in the app's source (a handler or API reference). */
export type InputKind =
  | 'mouse' | 'touch' | 'keyboard' | 'gamepad' | 'hand' | 'face'
  | 'voice' | 'midi' | 'camera' | 'motion';

export interface Check {
  /** Path inside the app's repo. */
  file: string;
  /** A CSS custom property to read, e.g. --bg. */
  prop?: string;
  /** Only look after the first occurrence of this text (a theme block selector). */
  within?: string;
  /** Expected value of `prop`, compared case- and space-insensitively. */
  value?: string;
  /** Alternative: this literal text must appear somewhere in the file. */
  contains?: string;
}

export interface ProjectTheme {
  id: string;
  name: string;
  category: string;
  liveUrl: string;
  /** Favicon frame colour from the registry. */
  frame: string;
  defaultMode: Mode;
  modes: Partial<Record<Mode, Roles>>;
  fonts: { display: string; body: string; mono?: string };
  /** Family names for documentation. */
  families: string[];
  swatches: Swatch[];
  inputs: InputKind[];
  breakpoints: number[];
  icons: string;
  /** One honest sentence on how this app really looks and feels. */
  character: string;
  note?: string;
  checks: Check[];
}

const SYS_MONO = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace';
const SYS_UI = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

export const PROJECTS: Record<string, ProjectTheme> = {
  'portfolio-v1': {
    id: 'portfolio-v1',
    name: 'Portfolio',
    category: 'Hub',
    liveUrl: 'https://roymootsana.art/',
    frame: '#333333',
    defaultMode: 'light',
    modes: {
      light: { bg: '#f7fbfd', surface: '#ffffff', text: '#10272d', muted: '#3e5a62', border: '#bfd8dc', accent: '#096072' },
      dark: { bg: '#0d1c3e', surface: '#1a3260', text: 'rgba(255, 255, 255, 0.95)', muted: 'rgba(255, 255, 255, 0.7)', border: 'rgba(255, 255, 255, 0.22)', accent: '#6fd8df' },
    },
    fonts: { display: "'Syne', sans-serif", body: "'Epilogue', sans-serif", mono: "'DM Mono', monospace" },
    families: ['Syne', 'Epilogue', 'DM Mono'],
    swatches: [
      { name: '--sky-top', value: '#b4daf0', use: 'Summer day, top of the sky' },
      { name: '--sky-low', value: '#fffaf0', use: 'Summer day, horizon' },
      { name: '--bg', value: '#f7fbfd', use: 'Summer day page' },
      { name: '--ink', value: '#10272d', use: 'Summer day text' },
      { name: '--ink-muted', value: '#3e5a62', use: 'Secondary text, AA on --bg and the sky' },
      { name: '--accent', value: '#096072', use: 'Marker, focus, links; safe for text' },
      { name: '--soft-a', value: '#9fd7ef', use: 'Start of --wash' },
      { name: 'night --bg', value: '#0d1c3e', use: 'Summer night page' },
      { name: '--chip-ink', value: '#2a3b57', use: 'Small neutral chips by day' },
    ],
    inputs: ['mouse', 'touch', 'keyboard', 'motion'],
    breakpoints: [520, 680, 768, 850, 900, 1100],
    icons: 'Inline SVG (the season marks) and text glyphs (↗ →). No icon library.',
    character: 'A quiet game menu over Table Mountain, in soft blends that follow Cape Town\'s seasons by day and night. Experiments stays dark in every look.',
    note: 'Eight looks share one set of token names; see Foundations / Seasons. Here: summer, the season in Cape Town over December to February.',
    checks: [
      { file: 'src/seasons/seasons.css', within: 'body.season-summer.is-day,', prop: '--bg', value: '#f7fbfd' },
      { file: 'src/seasons/seasons.css', within: 'body.season-summer.is-day,', prop: '--ink', value: '#10272d' },
      { file: 'src/seasons/seasons.css', within: 'body.season-summer.is-day,', prop: '--ink-muted', value: '#3e5a62' },
      { file: 'src/seasons/seasons.css', within: 'body.season-summer.is-day,', prop: '--accent', value: '#096072' },
      { file: 'src/seasons/seasons.css', within: 'body.season-summer.is-day,', prop: '--border', value: '#bfd8dc' },
      { file: 'src/seasons/seasons.css', within: 'body.season-summer.is-night,', prop: '--bg', value: '#0d1c3e' },
      { file: 'src/seasons/seasons.css', within: 'body.season-summer.is-night,', prop: '--accent', value: '#6fd8df' },
      { file: 'src/seasons/seasons.css', prop: '--chip-ink', value: '#2a3b57' },
      { file: 'src/Assets/Menu.css', contains: "font-family: 'Syne', sans-serif" },
    ],
  },

  'air-canvas': {
    id: 'air-canvas',
    name: 'Air Canvas AI',
    category: 'AI · Vision',
    liveUrl: 'https://roymootsana.art/air-canvas/',
    frame: '#7F77DD',
    defaultMode: 'light',
    modes: {
      light: { bg: '#f4efea', surface: '#fffefb', text: '#453d37', muted: '#75695f', border: 'rgba(92, 79, 66, 0.12)', accent: '#5a51bd' },
    },
    fonts: { display: "'DM Sans Variable', system-ui, sans-serif", body: "'DM Sans Variable', system-ui, sans-serif" },
    families: ['DM Sans'],
    swatches: [
      { name: '--violet', value: '#7f77dd', use: 'Accent, range thumbs' },
      { name: '--violet-deep', value: '#5a51bd', use: 'Focus ring, camera button' },
      { name: '--violet-wash', value: 'rgba(127, 119, 221, 0.14)', use: 'Picked tool' },
      { name: '--text', value: '#453d37', use: 'Text' },
      { name: '--text-soft', value: '#75695f', use: 'Secondary text' },
      { name: '--glass', value: 'rgba(255, 254, 251, 0.78)', use: 'Tool groups' },
      { name: 'sheet', value: '#fffefb', use: 'The paper you write on' },
    ],
    inputs: ['mouse', 'touch', 'keyboard', 'hand'],
    breakpoints: [480, 760],
    icons: 'Inline SVG, 1.9 stroke, round caps.',
    character: 'A notepad of warm paper on a soft violet light; you write on it with a finger in the air, a mouse or a pen.',
    note: 'The page runs from #fbf8f4 through #f4efea into #e9e6f7; the stage uses its middle.',
    checks: [
      { file: 'src/style.css', prop: '--violet', value: '#7f77dd' },
      { file: 'src/style.css', prop: '--violet-deep', value: '#5a51bd' },
      { file: 'src/style.css', prop: '--text', value: '#453d37' },
      { file: 'src/style.css', prop: '--text-soft', value: '#75695f' },
      { file: 'src/style.css', contains: "font-family: 'DM Sans Variable'" },
    ],
  },

  'not-financial-advice': {
    id: 'not-financial-advice',
    name: 'not financial advice.',
    category: 'AI · Finance',
    liveUrl: 'https://notfinancialadvice.site/',
    frame: '#10B981',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#002b36', surface: 'rgba(0, 36, 46, 0.78)', text: '#93a1a1', muted: '#839496', border: 'rgba(147, 161, 161, 0.24)', accent: '#2aa198' },
      light: { bg: '#fdf6e3', surface: 'rgba(253, 246, 227, 0.94)', text: '#073642', muted: '#586e75', border: 'rgba(88, 110, 117, 0.24)', accent: '#268bd2' },
    },
    fonts: { display: "'Geist', sans-serif", body: "'Geist', sans-serif", mono: "'Geist Mono', monospace" },
    families: ['Geist', 'Geist Mono'],
    swatches: [
      { name: 'solarized-base03', value: '#002b36', use: 'Dark background' },
      { name: 'solarized-base02', value: '#073642', use: 'Light-mode ink, tooltip' },
      { name: 'solarized-base3', value: '#fdf6e3', use: 'Light background' },
      { name: 'solarized-base2', value: '#eee8d5', use: 'Default paper' },
      { name: 'solarized-cyan', value: '#2aa198', use: 'Dark accent' },
      { name: 'solarized-blue', value: '#268bd2', use: 'Light accent' },
      { name: 'solarized-green', value: '#859900' },
      { name: 'solarized-red', value: '#dc322f' },
    ],
    inputs: ['mouse', 'touch', 'keyboard'],
    breakpoints: [550, 640, 768],
    icons: 'lucide-react.',
    character: 'A Solarized terminal dressed as frosted glass: 24, 16 and 12 pixel concentric radii, tabular mono numbers, dark by default.',
    note: 'The green in the favicon frame is brand chrome; the app palette is Solarized.',
    checks: [
      { file: 'src/app/globals.css', within: "[data-theme='dark'] {", prop: '--background', value: '#002b36' },
      { file: 'src/app/globals.css', within: "[data-theme='dark'] {", prop: '--accent', value: '#2aa198' },
      { file: 'src/app/globals.css', within: "[data-theme='light'] {", prop: '--background', value: '#fdf6e3' },
      { file: 'src/app/globals.css', within: "[data-theme='light'] {", prop: '--accent', value: '#268bd2' },
      { file: 'src/app/globals.css', prop: '--radius-card', value: '1.5rem' },
      { file: 'src/app/globals.css', prop: '--radius-panel', value: '1rem' },
      { file: 'src/app/globals.css', prop: '--radius-control', value: '0.75rem' },
    ],
  },

  moodSupport: {
    id: 'moodSupport',
    name: 'Mood Support',
    category: 'AI · Wellness',
    liveUrl: 'https://roymootsana.art/mood-support/',
    frame: '#E11D48',
    defaultMode: 'light',
    modes: {
      light: { bg: '#f0f0f3', text: '#4b5563', accent: '#E11D48' },
      dark: { bg: '#1e1e24', text: '#d1d5db', accent: '#E11D48' },
    },
    fonts: { display: "'Quicksand', sans-serif", body: "'Quicksand', sans-serif" },
    families: ['Quicksand'],
    swatches: [
      { name: '--neumorphic-bg', value: '#f0f0f3', use: 'Light surface' },
      { name: '--neumorphic-shadow-dark', value: '#bebec6', use: 'Light shadow, dark side' },
      { name: '--neumorphic-shadow-light', value: '#ffffff', use: 'Light shadow, lit side' },
      { name: 'dark --neumorphic-bg', value: '#1e1e24', use: 'Dark surface' },
      { name: 'dark shadow pair', value: '#111114 / #2b2b34' },
    ],
    inputs: ['mouse', 'touch', 'face', 'camera'],
    breakpoints: [],
    icons: 'lucide-react.',
    character: 'Soft raised and pressed surfaces in Quicksand; the interface changes colour and pace to meet the mood it reads.',
    checks: [
      { file: 'src/index.css', prop: '--neumorphic-bg', value: '#f0f0f3' },
      { file: 'src/index.css', within: '.dark {', prop: '--neumorphic-bg', value: '#1e1e24' },
      { file: 'src/index.css', contains: "font-family: 'Quicksand'" },
    ],
  },

  'AR-PORTAL': {
    id: 'AR-PORTAL',
    name: 'AR Portal',
    category: 'AR · 3D',
    liveUrl: 'https://roymootsana.art/ar-portal/',
    frame: '#06B6D4',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#0a0f1d', surface: 'rgba(10, 15, 29, 0.68)', text: '#f8fafc', muted: '#94a3b8', border: 'rgba(255, 255, 255, 0.10)', accent: '#00e5ff' },
    },
    fonts: { display: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", Roboto, sans-serif', body: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", Roboto, sans-serif', mono: SYS_MONO },
    families: ['System UI', 'Inter'],
    swatches: [
      { name: '--portal-accent', value: '#00e5ff', use: 'Accent' },
      { name: '--glass-bg', value: 'rgba(10, 15, 29, 0.68)', use: 'Glass over the camera feed' },
      { name: '--text-primary', value: '#f8fafc' },
      { name: '--text-secondary', value: '#94a3b8' },
      { name: '--text-muted', value: '#64748b' },
      { name: '--status-emerald', value: '#10b981' },
      { name: '--status-amber', value: '#f59e0b' },
      { name: '--status-violet', value: '#a855f7' },
    ],
    inputs: ['mouse', 'touch', 'motion'],
    breakpoints: [480],
    icons: 'Inline SVG.',
    character: 'Cyan-on-glass chrome floating over the live camera feed, with safe-area insets for phones.',
    note: 'The page background is transparent in the app so the camera shows through; the stage here uses the glass tint.',
    checks: [
      { file: 'css/portal.css', prop: '--portal-accent', value: '#00e5ff' },
      { file: 'css/portal.css', prop: '--glass-bg', value: 'rgba(10, 15, 29, 0.68)' },
      { file: 'css/portal.css', prop: '--text-primary', value: '#f8fafc' },
      { file: 'css/portal.css', prop: '--radius-card', value: '20px' },
    ],
  },

  'os-by-midnight': {
    id: 'os-by-midnight',
    name: 'Midnight OS',
    category: 'Interface',
    liveUrl: 'https://roymootsana.art/midnight-os/',
    frame: '#94A3B8',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#0f111a', surface: 'rgba(30, 33, 43, 0.6)', text: '#ededed', muted: '#9494a0', border: 'rgba(255, 255, 255, 0.08)', accent: '#89b4fa' },
      light: { bg: '#fdf6e3', surface: 'rgba(238, 232, 213, 0.75)', text: '#073642', muted: '#586e75', border: 'rgba(0, 0, 0, 0.05)', accent: '#2aa198' },
    },
    fonts: { display: "'Geist', sans-serif", body: "'Geist', sans-serif", mono: "'Geist Mono', monospace" },
    families: ['Geist', 'Geist Mono'],
    swatches: [
      { name: '--background', value: '#0f111a', use: 'Midnight (deep glass)' },
      { name: '--accent', value: '#89b4fa', use: 'Midnight accent' },
      { name: '--text-primary', value: '#ededed' },
      { name: '--text-secondary', value: '#9494a0' },
      { name: 'light --background', value: '#fdf6e3', use: 'Solarized light' },
      { name: 'light --accent', value: '#2aa198' },
      { name: 'light --text-primary', value: '#073642' },
    ],
    inputs: ['mouse'],
    breakpoints: [600],
    icons: 'lucide-react.',
    character: 'Deep glass windows that blur and dim when inactive; a Solarized light theme sits beside the midnight one.',
    checks: [
      { file: 'src/app/globals.css', prop: '--background', value: '#0f111a' },
      { file: 'src/app/globals.css', prop: '--accent', value: '#89b4fa' },
      { file: 'src/app/globals.css', within: "[data-theme='light'] {", prop: '--background', value: '#fdf6e3' },
      { file: 'src/app/globals.css', within: "[data-theme='light'] {", prop: '--accent', value: '#2aa198' },
      { file: 'src/app/globals.css', prop: '--shadow-lg', value: '0 12px 40px rgba(0, 0, 0, 0.4)' },
    ],
  },

  luminary: {
    id: 'luminary',
    name: 'LUMINARY',
    category: 'Game · 3D',
    liveUrl: 'https://roymootsana.art/luminary/',
    frame: '#0D9488',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#020307', surface: 'rgba(5, 8, 18, 0.58)', text: '#e6f3fb', muted: '#7f95a8', border: 'rgba(255, 255, 255, 0.08)', accent: '#00f0ff' },
    },
    fonts: { display: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif", body: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif", mono: "'JetBrains Mono', ui-monospace, monospace" },
    families: ['Outfit', 'JetBrains Mono'],
    swatches: [
      { name: '--primary', value: '#00f0ff', use: 'HUD accent' },
      { name: '--danger', value: '#ff0055', use: 'Warnings' },
      { name: '--gold', value: '#ffcc00', use: 'Highlights' },
      { name: '--text', value: '#e6f3fb' },
      { name: '--muted', value: '#7f95a8' },
      { name: '--glass', value: 'rgba(5, 8, 18, 0.58)' },
      { name: '--edge', value: 'rgba(255, 255, 255, 0.08)' },
    ],
    inputs: ['mouse', 'touch', 'keyboard', 'motion'],
    breakpoints: [900],
    icons: 'Inline SVG.',
    character: 'Near-black sky with a cyan HUD on thin glass; red and gold only when something needs attention.',
    note: 'The teal in the favicon frame appears in the loader; the in-flight HUD is cyan.',
    checks: [
      { file: 'css/style.css', prop: '--primary', value: '#00f0ff' },
      { file: 'css/style.css', prop: '--danger', value: '#ff0055' },
      { file: 'css/style.css', prop: '--gold', value: '#ffcc00' },
      { file: 'css/style.css', prop: '--text', value: '#e6f3fb' },
      { file: 'css/style.css', contains: '#020307' },
    ],
  },

  'wand-wave': {
    id: 'wand-wave',
    name: 'Wonderwave',
    category: 'AI · Vision',
    liveUrl: 'https://roymootsana.art/wonderwave/',
    frame: '#2DD4BF',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#0B666A', surface: '#053234', text: '#97FEED', muted: '#35A29F', border: '#12A5AB', accent: '#97FEED' },
    },
    fonts: { display: "'Outfit', sans-serif", body: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif", mono: SYS_MONO },
    families: ['Outfit', 'Plus Jakarta Sans'],
    swatches: [
      { name: 'teal', value: '#0B666A', use: 'Raised surface' },
      { name: 'deep teal', value: '#053234', use: 'Inset track' },
      { name: 'mint', value: '#97FEED', use: 'Text and accent' },
      { name: 'cyan', value: '#12A5AB', use: 'Highlight edge' },
      { name: 'sea', value: '#35A29F', use: 'Names' },
      { name: 'midnight', value: '#041035', use: 'Shadow' },
    ],
    inputs: ['mouse', 'touch', 'hand', 'camera'],
    breakpoints: [768, 1024],
    icons: 'Inline SVG.',
    character: 'Teal neumorphism: raised and inset panels lit from a cyan edge, mint type.',
    note: 'Colours are written inline in index.html, not as variables. The default Vite stylesheet is still in src/style.css and is not used by the UI.',
    checks: [
      { file: 'index.html', contains: 'background: #0B666A' },
      { file: 'index.html', contains: 'background: #053234' },
      { file: 'index.html', contains: 'color: #97FEED' },
      { file: 'index.html', contains: '#12a5ab' },
    ],
  },

  echo: {
    id: 'echo',
    name: 'ECHO',
    category: 'AI · Voice',
    liveUrl: 'https://roymootsana.art/echo/',
    frame: '#A855F7',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#05070c', surface: 'rgba(12, 16, 24, 0.55)', text: '#e7edf6', muted: '#8c9bb2', border: 'rgba(255, 255, 255, 0.09)', accent: '#00e5ff' },
    },
    fonts: { display: "'Orbitron', sans-serif", body: "'Outfit', sans-serif" },
    families: ['Orbitron', 'Outfit'],
    swatches: [
      { name: '--bg', value: '#05070c' },
      { name: '--cyan', value: '#00e5ff', use: 'Primary glow' },
      { name: '--magenta', value: '#ff2d78', use: 'Secondary glow' },
      { name: '--good', value: '#00e676', use: 'Success' },
      { name: '--text', value: '#e7edf6' },
      { name: '--muted', value: '#8c9bb2' },
      { name: '--glass', value: 'rgba(12, 16, 24, 0.55)' },
    ],
    inputs: ['mouse', 'touch', 'keyboard', 'voice', 'camera'],
    breakpoints: [720],
    icons: 'Inline SVG.',
    character: 'Orbitron headings over near-black glass, with cyan and magenta neon glows.',
    note: 'The purple in the favicon frame is brand chrome; the app glows cyan and magenta.',
    checks: [
      { file: 'src/style.css', prop: '--bg', value: '#05070c' },
      { file: 'src/style.css', prop: '--cyan', value: '#00e5ff' },
      { file: 'src/style.css', prop: '--magenta', value: '#ff2d78' },
      { file: 'src/style.css', prop: '--text', value: '#e7edf6' },
      { file: 'src/style.css', prop: '--font-display', contains: 'Orbitron' },
    ],
  },

  'ideation-canvas': {
    id: 'ideation-canvas',
    name: 'milkyway.ai',
    category: 'AI · Dev Tools',
    liveUrl: 'https://roymootsana.art/milkyway/',
    frame: '#3B82F6',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#030309', surface: '#07071a', text: '#e9e6ff', muted: '#7c7a9e', border: 'rgba(124, 58, 237, 0.15)', accent: '#7c3aed' },
    },
    fonts: { display: "'JetBrains Mono', monospace", body: "'Inter', sans-serif", mono: "'JetBrains Mono', monospace" },
    families: ['JetBrains Mono', 'Inter'],
    swatches: [
      { name: '--bg-void', value: '#030309', use: 'Deep space' },
      { name: '--bg-panel', value: '#07071a' },
      { name: '--bg-elevated', value: '#0c0c22' },
      { name: '--nebula-deep', value: '#5b21b6' },
      { name: '--nebula-core', value: '#7c3aed', use: 'Primary accent' },
      { name: '--nebula-glow', value: '#a78bfa' },
      { name: '--nebula-pale', value: '#ddd6fe' },
      { name: '--text-primary', value: '#e9e6ff' },
    ],
    inputs: ['mouse', 'touch', 'keyboard'],
    breakpoints: [767],
    icons: 'Inline SVG.',
    character: 'Deep-space violet: a four-step nebula ramp over near-black panels, set almost entirely in mono.',
    note: 'The blue in the favicon frame is brand chrome; the app accent is nebula violet.',
    checks: [
      { file: 'src/index.css', prop: '--bg-void', value: '#030309' },
      { file: 'src/index.css', prop: '--nebula-core', value: '#7c3aed' },
      { file: 'src/index.css', prop: '--nebula-glow', value: '#a78bfa' },
      { file: 'src/index.css', prop: '--text-primary', value: '#e9e6ff' },
    ],
  },

  'cold-wake': {
    id: 'cold-wake',
    name: 'Cold Wake',
    category: 'Game · WebGL2',
    liveUrl: 'https://roymootsana.art/cold-wake/',
    frame: '#38BDF8',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#04070a', text: '#dff3ec', muted: 'rgba(223, 243, 236, 0.55)', border: 'rgba(223, 243, 236, 0.22)', accent: '#ffb454' },
    },
    fonts: { display: SYS_MONO, body: SYS_MONO, mono: SYS_MONO },
    families: ['System monospace'],
    swatches: [
      { name: '--ink', value: '#04070a', use: 'Abyss' },
      { name: '--hud', value: '#dff3ec', use: 'HUD text' },
      { name: '--amber', value: '#ffb454', use: 'Warnings and highlights' },
      { name: '--ice', value: '#8fd4ff', use: 'Light under the ice' },
      { name: '--red', value: '#ff5140', use: 'Danger' },
    ],
    inputs: ['mouse', 'touch', 'keyboard'],
    breakpoints: [],
    icons: 'Inline SVG.',
    character: 'No fonts, no images: a pale-mint system-mono HUD on black, amber for warnings.',
    checks: [
      { file: 'index.html', prop: '--hud', value: '#dff3ec' },
      { file: 'index.html', prop: '--amber', value: '#ffb454' },
      { file: 'index.html', prop: '--ice', value: '#8fd4ff' },
      { file: 'index.html', prop: '--ink', value: '#04070a' },
    ],
  },

  piano: {
    id: 'piano',
    name: 'Overtone',
    category: 'AI · Music',
    liveUrl: 'https://roymootsana.art/overtone/',
    frame: '#F59E0B',
    defaultMode: 'dark',
    modes: {
      dark: { bg: '#0f0c0a', surface: '#17120e', text: '#efe7d6', muted: '#b3a58e', border: 'rgba(239, 231, 214, 0.11)', accent: '#c9a35b' },
    },
    fonts: { display: "'Bodoni Moda', 'Noto Music', 'Bodoni 72', serif", body: "'Jost', 'Noto Music', Futura, sans-serif" },
    families: ['Bodoni Moda', 'Jost', 'Noto Music'],
    swatches: [
      { name: '--lacquer', value: '#0f0c0a', use: 'Piano-black page' },
      { name: '--lacquer-raised', value: '#17120e' },
      { name: '--soundboard', value: '#2a1c11' },
      { name: '--brass', value: '#c9a35b', use: 'Accent' },
      { name: '--ivory', value: '#f1eadc', use: 'Keys' },
      { name: '--ebony', value: '#14100d', use: 'Black keys' },
      { name: '--felt', value: '#7a2331', use: 'Hammers' },
      { name: '--ink', value: '#efe7d6' },
    ],
    inputs: ['mouse', 'touch', 'keyboard', 'hand', 'midi', 'camera'],
    breakpoints: [420, 760, 1100],
    icons: 'Inline SVG and Noto Music glyphs.',
    character: 'A lacquered grand piano: piano-black, brass and ivory, set in Bodoni Moda and Jost.',
    note: 'The favicon frame is amber; the UI accent is brass.',
    checks: [
      { file: 'styles.css', prop: '--lacquer', value: '#0f0c0a' },
      { file: 'styles.css', prop: '--brass', value: '#c9a35b' },
      { file: 'styles.css', prop: '--ivory', value: '#f1eadc' },
      { file: 'styles.css', prop: '--ink', value: '#efe7d6' },
      { file: 'styles.css', prop: '--font-display', contains: 'Bodoni Moda' },
    ],
  },

  'roys-atelier-studio': {
    id: 'roys-atelier-studio',
    name: "Roy's Atelier Studio",
    category: 'Commercial · Pro Audio',
    liveUrl: 'https://roymootsana.art/atelier/',
    frame: '#EA580C',
    defaultMode: 'light',
    modes: {
      light: { bg: '#f4f1ea', surface: '#fbf9f5', text: '#222222', muted: '#58554e', accent: '#ea580c' },
    },
    fonts: { display: `-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", "Segoe UI", Roboto, sans-serif`, body: `-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", "Segoe UI", Roboto, sans-serif`, mono: SYS_MONO },
    families: ['Plus Jakarta Sans', 'System monospace'],
    swatches: [
      { name: '--bg-app', value: '#f4f1ea', use: 'Page' },
      { name: '--surface-base', value: '#fbf9f5', use: 'Panels' },
      { name: '--surface-elevated', value: '#ffffff' },
      { name: '--surface-sunken', value: '#ede8df' },
      { name: '--ink-primary', value: '#222222' },
      { name: '--ink-secondary', value: '#58554e' },
      { name: '--accent-sunburst', value: '#ea580c', use: 'Accent' },
      { name: '--accent-powder-blue', value: '#0284c7' },
      { name: '--accent-powder-red', value: '#e11d48' },
      { name: '--accent-amber', value: '#f59e0b' },
    ],
    inputs: ['mouse', 'touch', 'keyboard', 'hand', 'midi', 'camera'],
    breakpoints: [380, 560, 768, 1024],
    icons: 'Inline SVG.',
    character: 'A bright studio: cream paper, near-black ink and a single sunburst accent. Safe-area aware on phones.',
    note: 'The favicon frame is amber; the UI accent is sunburst orange.',
    checks: [
      { file: 'src/style.css', prop: '--bg-app', value: '#f4f1ea' },
      { file: 'src/style.css', prop: '--surface-base', value: '#fbf9f5' },
      { file: 'src/style.css', prop: '--ink-primary', value: '#222222' },
      { file: 'src/style.css', prop: '--accent-sunburst', value: '#ea580c' },
    ],
  },

  'cape-town-simulation': {
    id: 'cape-town-simulation',
    name: 'Mother City',
    category: 'Game · 3D World',
    liveUrl: 'https://roymootsana.art/cape-town/',
    frame: '#C98A2B',
    defaultMode: 'light',
    modes: {
      light: { bg: '#f4f1eb', surface: '#faf8f4', text: '#1e2522', muted: '#65726c', border: 'rgba(196, 190, 178, 0.82)', accent: '#007749' },
    },
    fonts: { display: `"Fredoka", "Plus Jakarta Sans", system-ui, sans-serif`, body: `"Plus Jakarta Sans", "Fredoka", system-ui, sans-serif` },
    families: ['Fredoka', 'Plus Jakarta Sans'],
    swatches: [
      { name: '--bg-surface', value: 'rgba(244, 241, 235, 0.90)', use: 'HUD panel over the scene' },
      { name: '--bg-field', value: '#e5e1d8', use: 'Inputs' },
      { name: '--ink', value: '#1e2522' },
      { name: '--ink-secondary', value: '#48544f' },
      { name: '--ink-muted', value: '#65726c' },
      { name: '--accent-sa-green', value: '#007749', use: 'Accent' },
      { name: '--accent-sa-gold', value: '#ffb81c', use: 'Fly, Land and the featured card' },
      { name: '--accent-sun', value: '#d98a16', use: 'Focus ring' },
      { name: '--accent-teal', value: '#0e747c' },
      { name: '--accent-coral', value: '#d9534f' },
    ],
    inputs: ['mouse', 'touch', 'keyboard', 'gamepad', 'hand', 'camera'],
    breakpoints: [760],
    icons: 'A custom 45-icon outline set (src/ui/icons.js): 24px grid, 2px round stroke, readable at 14px.',
    character: 'Warm cream glass over a golden-hour 3D scene, South African green and gold, friendly Fredoka headings.',
    note: 'The registry frame colour (#C98A2B) differs from the in-game gold (#FFB81C) used on the portfolio card. The panel stage here stands in for the HUD; the scene behind it is #141c2b.',
    checks: [
      { file: 'src/ui/style.css', prop: '--bg-surface', value: 'rgba(244, 241, 235, 0.90)' },
      { file: 'src/ui/style.css', prop: '--ink', value: '#1e2522' },
      { file: 'src/ui/style.css', prop: '--accent-sa-green', value: '#007749' },
      { file: 'src/ui/style.css', prop: '--accent-sa-gold', value: '#ffb81c' },
      { file: 'src/ui/style.css', prop: '--accent-sun', value: '#d98a16' },
      { file: 'src/ui/icons.js', contains: 'stroke-width="2"' },
      { file: 'src/ui/style.css', prop: '--shadow-pill', contains: '4px 12px -2px oklch(0 0 0 / 0.12)' },
    ],
  },
};

export const PROJECT_LIST = Object.values(PROJECTS);
export const DEFAULT_PROJECT_ID = 'portfolio-v1';

export function getProject(id?: string): ProjectTheme {
  return (id && PROJECTS[id]) || PROJECTS[DEFAULT_PROJECT_ID];
}

/** Roles for a project in a mode, falling back to the project's own default mode. */
export function getRoles(project: ProjectTheme, mode?: Mode): Roles & { mode: Mode } {
  const m: Mode = mode && project.modes[mode] ? mode : project.defaultMode;
  return { ...(project.modes[m] as Roles), mode: m };
}

export const INPUT_LABELS: Record<InputKind, string> = {
  mouse: 'Mouse', touch: 'Touch', keyboard: 'Keyboard', gamepad: 'Gamepad',
  hand: 'Hand tracking', face: 'Face tracking', voice: 'Voice', midi: 'MIDI',
  camera: 'Camera', motion: 'Device motion',
};

export { SYS_UI };
