import React, { useCallback, useEffect, useRef } from 'react';
import { ProjectCard } from '../ProjectCard/ProjectCard';
import '../ProjectCard/ProjectCard.css';
import type { HubProject } from '../hubProjects';

export interface ChromaGridProps {
  items: HubProject[];
  onSelect?: (project: HubProject) => void;
  active?: boolean;
  /** Radius of the colour spotlight, in px. */
  radius?: number;
  /** How long the spotlight takes to catch up with the pointer, in seconds. */
  damping?: number;
  /** How long the greyscale takes to return after the pointer leaves, in seconds. */
  fadeOut?: number;
  className?: string;
}

const reduced = (): boolean =>
  typeof window !== 'undefined' && !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The Experiments grid. Everything rests in greyscale; colour follows the pointer.
 * 4 columns, then 3, 2 and 1 as the panel narrows (1100, 850, 520).
 * Ported from portfolio-v1 src/components/ChromaGrid.js. The source smooths the spotlight with
 * gsap; here a small easing loop does the same job so the design system needs no extra dependency.
 */
export const ChromaGrid: React.FC<ChromaGridProps> = ({
  items, onSelect, active = true, radius = 300, damping = 0.45, fadeOut = 0.6, className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const last = useRef(0);

  const paintVars = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    el.style.setProperty('--x', `${pos.current.x}px`);
    el.style.setProperty('--y', `${pos.current.y}px`);
  }, []);

  const step = useCallback((now: number) => {
    const dt = Math.min((now - last.current) / 1000, 0.05);
    last.current = now;
    // Exponential ease: the time constant is a third of the requested damping.
    const k = 1 - Math.exp(-dt / Math.max(damping / 3, 0.01));
    pos.current.x += (target.current.x - pos.current.x) * k;
    pos.current.y += (target.current.y - pos.current.y) * k;
    paintVars();
    const near = Math.abs(target.current.x - pos.current.x) < 0.4 && Math.abs(target.current.y - pos.current.y) < 0.4;
    raf.current = near ? 0 : requestAnimationFrame(step);
  }, [damping, paintVars]);

  const moveTo = useCallback((x: number, y: number) => {
    target.current = { x, y };
    if (reduced()) { pos.current = { x, y }; paintVars(); return; }
    if (!raf.current) { last.current = performance.now(); raf.current = requestAnimationFrame(step); }
  }, [paintVars, step]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    target.current = { ...pos.current };
    paintVars();
    return () => cancelAnimationFrame(raf.current);
  }, [paintVars]);

  const fade = (opacity: '0' | '1', seconds: number) => {
    const f = fadeRef.current;
    if (!f) return;
    f.style.transition = `opacity ${seconds}s ease`;
    f.style.opacity = opacity;
  };

  // Touch pointers get no spotlight (the CSS drops the greyscale for them),
  // so only a mouse or pen steers it.
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!rootRef.current || e.pointerType === 'touch') return;
    const r = rootRef.current.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    fade('0', 0.25);
  };

  const handleLeave = () => fade('1', fadeOut);

  // Keyboard focus gets the same spotlight the pointer does; otherwise the
  // focused card sits under the greyscale fade.
  const handleCardFocus = (e: React.FocusEvent<HTMLElement>) => {
    if (!rootRef.current) return;
    const r = rootRef.current.getBoundingClientRect();
    const c = e.currentTarget.getBoundingClientRect();
    moveTo(c.left + c.width / 2 - r.left, c.top + c.height / 2 - r.top);
    fade('0', 0.25);
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`.trim()}
      style={{ '--r': `${radius}px` } as React.CSSProperties}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {items.map(project => (
        <ProjectCard
          key={project.num}
          project={project}
          active={active}
          onSelect={onSelect}
          onFocus={handleCardFocus}
          onBlur={handleLeave}
        />
      ))}
      <div className="chroma-overlay" aria-hidden="true" />
      <div ref={fadeRef} className="chroma-fade" aria-hidden="true" />
    </div>
  );
};

export default ChromaGrid;
