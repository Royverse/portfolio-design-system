/**
 * The real signature favicons, drawn on any canvas.
 *
 * vendor/sig-engine.js is the script every project ships as sig-favicon.js and
 * vendor/sig-home.js is the portfolio's own (both generated in portfolio-v1 by
 * brand/favicon/build.mjs and copied here by `npm run brand:sync`). Each one
 * exposes `frame(canvas, cfg, phase, t)` for previews. They both assign
 * window.SigFavicon, so each runs with its own small `window` and the page's
 * window is left alone. Without a data-sig-motif script tag they never touch the
 * page's icon.
 */
import engineSrc from './vendor/sig-engine.js?raw';
import homeSrc from './vendor/sig-home.js?raw';
import ringsJson from './vendor/rings.json';
import signatureD from './vendor/signature.path?raw';

export type EnginePhase = 'still' | 'intro' | 'motif';
export type HomePhase = 'still' | 'intro' | 'turn' | 'dawn' | 'away';
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type Light = 'day' | 'night';

interface Motif { dur: number; every: number; noRing?: boolean }
export interface EngineApi {
  motifs: Record<string, Motif>;
  frame(canvas: HTMLCanvasElement, cfg: { motif: string; accent: string }, phase: EnginePhase, t: number): HTMLCanvasElement;
  estate: string[];
  timing: { intro: number };
}
export interface HomeApi {
  frame(canvas: HTMLCanvasElement, cfg: { season: Season; light: Light }, phase: HomePhase, t: number, bleed?: boolean): HTMLCanvasElement;
  timing: { intro: number; turn: number };
}

function run<T>(src: string): T | null {
  if (typeof window === 'undefined' || !window.Path2D) return null;
  const own: Record<string, unknown> = { Path2D: window.Path2D, matchMedia: window.matchMedia?.bind(window) };
  try {
    // eslint-disable-next-line no-new-func
    new Function('window', src)(own);
  } catch (e) {
    console.warn('[design system] favicon engine failed to start', e);
    return null;
  }
  return (own.SigFavicon as T) ?? null;
}

let engine: EngineApi | null | undefined;
let home: HomeApi | null | undefined;
export const getEngine = () => (engine === undefined ? (engine = run<EngineApi>(engineSrc)) : engine);
export const getHome = () => (home === undefined ? (home = run<HomeApi>(homeSrc)) : home);

export interface Ring {
  id: string;
  name: string;
  motif: string;
  /** null for the portfolio, whose mark has no ring. */
  ring: string | null;
  url: string | null;
}
export const RINGS: Ring[] = ringsJson as Ring[];

/** What each motif does, in the words of brand/favicon/README.md. */
export const MOTIF_NOTES: Record<string, string> = {
  home: 'A whole day over Table Mountain: lightning, the signature, sunrise',
  trail: 'A fingertip of light draws once round the ring',
  ticker: 'A ticker underlines the signature and closes up',
  breath: 'The ring breathes, in for four, out for four',
  portal: 'A portal opens behind the signature, turns and closes',
  boot: 'The ring fills like a progress bar, then a cursor blinks',
  firefly: 'A firefly circles and lights the signature as it passes',
  wave: 'A wave runs round the ring',
  echo: 'A voice goes out from the signature in rings',
  stars: 'Stars come out round the signature and one falls',
  frost: 'Frost creeps in from the corners, a glint crosses, it thaws',
  strings: 'The top and bottom of the ring are plucked',
  brass: 'Light catches the brass and runs round it',
  tokens: 'The ring comes apart into tokens, each takes a colour, they snap home',
  golden: 'The sun sets behind the mountain and comes back',
  strike: 'Lightning cracks the tile, the frame flickers, it lands',
  goal: 'A ball is struck from the touchline into the top corner',
  halftone: 'The ring turns to print dots and ink runs through them',
};

/** The signature as one SVG path, in a 212 x 86 box starting at (12, 14). */
export const SIGNATURE_D = signatureD.trim();
export const SIGNATURE_VIEWBOX = '12 14 212 86';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
