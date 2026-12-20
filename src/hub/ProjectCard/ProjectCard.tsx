import React, { useEffect, useRef } from 'react';
import '../NewTag/NewTag.css';
import './ProjectCard.css';
import type { HubProject } from '../hubProjects';

// A frame chosen to read well when motion is off.
const STILL_T = 3.2;

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export interface ProjectCardProps {
  project: HubProject;
  /** Draw the artwork and accept keyboard focus. */
  active?: boolean;
  onSelect?: (project: HubProject) => void;
  onMouseMove?: React.MouseEventHandler<HTMLElement>;
  onFocus?: React.FocusEventHandler<HTMLElement>;
  onBlur?: React.FocusEventHandler<HTMLElement>;
}

/**
 * One project on the Experiments grid: procedural canvas art, then kicker, name and one line.
 * Ported from portfolio-v1 src/components/ChromaGrid.js (ChromaCardItem). Three accessibility changes
 * from the source, all flagged by axe in this Storybook:
 *   1. <article role="button"> became <div role="button">, because button is not an allowed role for article.
 *   2. The aria-label ("Name: line") was removed, so the accessible name is the card's visible text
 *      (kicker, name and line) and the visible text is part of the name (WCAG 2.5.3, Label in Name).
 *   3. <footer className="chroma-info"> became <div>. Inside an <article> a footer is not a landmark, but
 *      once the card is a <div>, 13 cards would add 13 contentinfo landmarks to the page.
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project, active = true, onSelect, onMouseMove, onFocus, onBlur,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const still = prefersReducedMotion();
    let raf = 0;
    let visible = true;

    // Size the backing store to device pixels, then draw in CSS pixels.
    const paint = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const bw = Math.round(w * dpr), bh = Math.round(h * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      project.draw(ctx, w, h, t);
    };

    const loop = () => {
      paint(performance.now() / 1000);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && !still && visible) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    paint(still ? STILL_T : performance.now() / 1000);
    start();

    // Cards scrolled out of view stop drawing.
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
      io.observe(canvas);
    }

    // A still frame still has to follow the card's size.
    const onResize = () => { if (still) paint(STILL_T); };
    window.addEventListener('resize', onResize);

    return () => {
      stop();
      if (io) io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [project, active]);

  const select = () => onSelect?.(project);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      select();
    }
  };

  // Pointer spotlight inside the card. The grid also passes its own handler.
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <div
      className={`chroma-card${project.featured ? ' chroma-card--featured' : ''}`}
      role="button"
      tabIndex={active ? 0 : -1}
      aria-haspopup="dialog"
      onMouseMove={handleMouseMove}
      onClick={select}
      onKeyDown={handleKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      style={{ '--card-accent': project.accent || 'rgba(255, 255, 255, 0.4)' } as React.CSSProperties}
    >
      <div className="chroma-img-wrapper">
        <canvas ref={canvasRef} aria-hidden="true" />
        {project.isNew && <span className="thumb-new">New</span>}
        <span className="thumb-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="chroma-info">
        <span className="card-kicker">{project.tag}</span>
        <span className="card-name">{project.name}</span>
        <span className="card-sub">{project.sub}</span>
        {project.featured && <span className="card-more" aria-hidden="true">See the project →</span>}
      </div>
    </div>
  );
};

export default ProjectCard;
