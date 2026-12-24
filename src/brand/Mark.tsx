import React, { useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { getEngine, getHome, prefersReducedMotion } from './sig';
import type { EnginePhase, HomePhase, Light, Season } from './sig';

/**
 * One signature mark, drawn live by the real favicon engine.
 *
 * Project marks: pass `motif` and `ring`. The portfolio's own mark: pass `look`.
 * It signs itself when it first comes into view (`intro`), and `play()` runs its
 * motif (for the portfolio, a whole day). With reduced motion it only ever shows
 * the still mark.
 */
export interface MarkProps {
  motif?: string;
  ring?: string | null;
  look?: { season: Season; light: Light };
  /** CSS pixels. */
  size?: number;
  /** Sign in when first seen. */
  intro?: boolean;
  /** Hold one moment instead of animating (for the scrubber). */
  at?: { phase: EnginePhase | HomePhase; t: number };
  className?: string;
  style?: React.CSSProperties;
}
export interface MarkHandle { play(): void }

export const Mark = React.forwardRef<MarkHandle, MarkProps>(function Mark(
  { motif = 'shine', ring, look, size = 64, intro = true, at, className, style }, ref,
) {
  const cv = useRef<HTMLCanvasElement>(null);
  const raf = useRef(0);
  const running = useRef(false);
  const lookRef = useRef(look);
  lookRef.current = look;

  const draw = useCallback((phase: string, t: number) => {
    const c = cv.current;
    if (!c) return;
    if (motif === 'home') {
      const h = getHome();
      h?.frame(c, lookRef.current ?? { season: 'summer', light: 'day' }, phase as HomePhase, t);
    } else {
      const e = getEngine();
      e?.frame(c, { motif, accent: ring ?? '#ffffff' }, phase as EnginePhase, t);
    }
  }, [motif, ring]);

  const run = useCallback((phase: string, ms: number, unit: 'ms' | 'one') => {
    cancelAnimationFrame(raf.current);
    if (prefersReducedMotion()) { running.current = false; draw('still', 0); return; }
    running.current = true;
    const start = performance.now();
    const step = (now: number) => {
      const k = (now - start) / ms;
      if (k >= 1) { running.current = false; draw('still', 0); return; }
      draw(phase, unit === 'ms' ? k * ms : k);
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [draw]);

  const play = useCallback(() => {
    if (motif === 'home') { run('turn', getHome()?.timing.turn ?? 7600, 'one'); return; }
    const m = getEngine()?.motifs[motif];
    run('motif', m?.dur ?? 2000, 'one');
  }, [motif, run]);

  useImperativeHandle(ref, () => ({ play }), [play]);

  // Size the backing store for the screen, and draw the resting mark.
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const px = Math.round(size * Math.min(2, window.devicePixelRatio || 1));
    c.width = c.height = px;
    if (!at) draw('still', 0);
  }, [size, draw, at]);

  // A held moment.
  useEffect(() => { if (at) draw(at.phase, at.t); }, [at, draw]);

  // A new look for the portfolio mark: redraw it at rest.
  useEffect(() => { if (motif === 'home' && !at && !running.current) draw('still', 0); }, [look?.season, look?.light, motif, at, draw]);

  // Sign in the first time it is on screen.
  useEffect(() => {
    const c = cv.current;
    if (!c || !intro || at) return undefined;
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      if (motif === 'home') run('intro', getHome()?.timing.intro ?? 2700, 'ms');
      else run('intro', (getEngine()?.timing.intro ?? 1500) + 600, 'ms');
    }, { threshold: 0.6 });
    io.observe(c);
    return () => io.disconnect();
  }, [intro, at, motif, run]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <canvas
      ref={cv}
      className={className}
      style={{ width: size, height: size, display: 'block', ...style }}
      aria-hidden="true"
    />
  );
});
