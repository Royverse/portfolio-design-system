/** Colour maths for the brand pages: parsing, compositing, WCAG contrast and OKLab distance. */
export type RGBA = [number, number, number, number];

export function parseColor(c: string): RGBA | null {
  const s = c.trim();
  if (s[0] === '#') {
    const h = s.length === 4 ? [...s.slice(1)].map(x => x + x).join('') : s.slice(1, 7);
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).concat(1) as RGBA;
  }
  const m = s.match(/[\d.]+/g);
  if (!m || m.length < 3) return null;
  const n = m.map(Number);
  return [n[0], n[1], n[2], n[3] ?? 1];
}

/** A translucent colour laid over an opaque one. */
export function over(fg: RGBA, back: RGBA): RGBA {
  const a = fg[3];
  return [0, 1, 2].map(i => fg[i] * a + back[i] * (1 - a)).concat(1) as RGBA;
}

function luminance([r, g, b]: RGBA): number {
  return [r, g, b]
    .map(v => v / 255)
    .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
}

/** WCAG 2.x contrast of text `fg` (possibly translucent) on an opaque `bg`. */
export function ratio(fg: string, bg: string): number {
  const f = parseColor(fg), b = parseColor(bg);
  if (!f || !b) return NaN;
  const [hi, lo] = [luminance(over(f, b)), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export const wcag = (r: number) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'Large' : 'Fail');

/** OKLab, for distances that match what the eye sees. */
export function oklab(c: string): [number, number, number] {
  const p = parseColor(c) ?? [0, 0, 0, 1];
  const [r, g, b] = p.slice(0, 3).map(v => v / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export function okDistance(a: string, b: string): number {
  const x = oklab(a), y = oklab(b);
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}
