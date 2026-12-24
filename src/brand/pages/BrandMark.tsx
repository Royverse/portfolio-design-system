import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mark } from '../Mark';
import { RINGS, MOTIF_NOTES, SIGNATURE_D, getEngine, getHome, prefersReducedMotion, type Ring } from '../sig';
import { okDistance } from '../color';
import { lookStyle, registerLookProperties } from '../seasons';
import { useLook } from '../LookContext';
import './page.css';
import './seasons.css';
import './brandmark.css';

/** The tile in its 64-unit grid, with the measurements that make it. */
function Anatomy({ ring }: { ring: string }) {
  const ringD = 'M15 1.5H49A13.5 13.5 0 0 1 62.5 15V49A13.5 13.5 0 0 1 49 62.5H15A13.5 13.5 0 0 1 1.5 49V15A13.5 13.5 0 0 1 15 1.5Z';
  return (
    <figure className="bm__anatomy">
      <svg viewBox="-18 -14 100 96" role="img" aria-label="The tile: 64 units square, corner radius 15, a 3 unit ring on a 13.5 radius, and the signature in a 52 by 21 box">
        <defs>
          <pattern id="bm-grid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="currentColor" strokeWidth=".08" opacity=".5" /></pattern>
        </defs>
        <rect x="-2" y="-2" width="68" height="68" fill="url(#bm-grid)" className="bm__grid" />
        <rect width="64" height="64" rx="15" fill="#111" />
        <path d={ringD} fill="none" stroke={ring} strokeWidth="3" />
        <g transform="translate(6 21.45) scale(0.24528 0.24523) translate(-12 -14)">
          <path d={SIGNATURE_D} fill="#fff" fillRule="evenodd" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        </g>
        <rect x="6" y="21.45" width="52" height="21.09" fill="none" className="bm__guide" />
        {/* measurements */}
        <g className="bm__dim">
          <path d="M0 70H64M0 68.5V71.5M64 68.5V71.5" /><text x="32" y="76">64</text>
          <path d="M-6 21.45V42.54M-7.5 21.45H-4.5M-7.5 42.54H-4.5" /><text x="-9.5" y="33.2" textAnchor="end">21</text>
          <path d="M6 17H58M6 15.5V18.5M58 15.5V18.5" /><text x="32" y="14.5">52</text>
          <path d="M49 1.5L58.5 -8" /><text x="59" y="-9" textAnchor="start">r 13.5 · 3px ring</text>
          <path d="M4 4L-4 -6" /><text x="-5" y="-7" textAnchor="end">tile r 15</text>
        </g>
      </svg>
      <figcaption>
        <p><b>Tile</b> <code>#111</code>, 64 units, corner radius 15.</p>
        <p><b>Ring</b> 3 units wide on a 61-unit square, radius 13.5, in the project's colour.</p>
        <p><b>Signature</b> one path, white, filled even-odd and stroked 5 so it holds at 16px.</p>
      </figcaption>
    </figure>
  );
}

/** Scrub through a mark: signing in, then its motif. */
function Scrubber({ ring }: { ring: Ring }) {
  const isHome = ring.motif === 'home';
  const look = useLook();
  const intro = isHome ? (getHome()?.timing.intro ?? 2700) : (getEngine()?.timing.intro ?? 1500) + 600;
  const motifMs = isHome ? (getHome()?.timing.turn ?? 7600) : (getEngine()?.motifs[ring.motif]?.dur ?? 2000);
  const total = intro + motifMs;
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const raf = useRef(0);

  useEffect(() => { setT(0); setPlaying(false); }, [ring.id]);
  useEffect(() => {
    if (!playing) return undefined;
    let last = performance.now();
    const step = (now: number) => {
      setT(v => { const n = v + (now - last); return n >= total ? 0 : n; });
      last = now;
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, total]);

  const at = t < intro
    ? { phase: 'intro' as const, t }
    : { phase: (isHome ? 'turn' : 'motif') as 'turn' | 'motif', t: (t - intro) / motifMs };
  const sizes = [16, 32, 48];

  return (
    <div className="bm__scrub bp__panel">
      <div className="bm__stage" style={{ '--ring': ring.ring ?? '#fff' } as React.CSSProperties}>
        <Mark motif={ring.motif} ring={ring.ring} look={{ season: look.season, light: look.light }} size={224} at={at} intro={false} />
      </div>
      <div className="bm__controls">
        <h3>{ring.name}</h3>
        <p className="bm__motif"><code>{ring.motif}</code> · {MOTIF_NOTES[ring.motif]}</p>
        <div className="bm__timeline">
          <div className="bm__phases" aria-hidden="true">
            <span style={{ flex: intro }}>Signs in</span>
            <span style={{ flex: motifMs }}>{isHome ? 'A day passes' : 'Motif'}</span>
          </div>
          <input
            type="range" min={0} max={total} step={10} value={Math.round(t)}
            onChange={e => { setPlaying(false); setT(+e.target.value); }}
            aria-label={`Time in the ${ring.name} mark`}
            aria-valuetext={`${(t / 1000).toFixed(2)} seconds, ${t < intro ? 'signing in' : isHome ? 'a day passing' : 'motif'}`}
          />
          <div className="bm__time mono"><span>{(t / 1000).toFixed(2)}s</span><span>{(total / 1000).toFixed(2)}s</span></div>
        </div>
        <div className="bm__row">
          <button type="button" className="bp__btn" onClick={() => setPlaying(p => !p)} disabled={prefersReducedMotion()} aria-pressed={playing}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <span className="bm__sizes" aria-label="At tab sizes">
            {sizes.map(s => <Mark key={s} motif={ring.motif} ring={ring.ring} look={{ season: look.season, light: look.light }} size={s} at={at} intro={false} />)}
            <small className="mono">16 · 32 · 48</small>
          </span>
        </div>
      </div>
    </div>
  );
}

/** A row of browser tabs, which is where the marks actually live. */
function Tabs({ rings }: { rings: Ring[] }) {
  return (
    <div className="bm__tabs" role="img" aria-label="Every project's mark in a row of browser tabs">
      {rings.map(r => (
        <span key={r.id} className="bm__tab">
          <Mark motif={r.motif} ring={r.ring} size={16} />
          <span>{r.name}</span>
        </span>
      ))}
    </div>
  );
}

export function BrandMark() {
  const look = useLook();
  useEffect(() => { registerLookProperties(); }, []);
  const [id, setId] = useState('portfolio-design-system');
  const ring = RINGS.find(r => r.id === id) ?? RINGS[0];
  const projects = RINGS.filter(r => r.ring);

  const nearest = useMemo(() => projects.map(p => {
    let best = { d: Infinity, other: p };
    projects.forEach(q => { if (q !== p) { const d = okDistance(p.ring!, q.ring!); if (d < best.d) best = { d, other: q }; } });
    return { p, ...best };
  }).sort((a, b) => a.d - b.d), [projects]);
  const maxD = Math.max(...nearest.map(n => n.d));

  return (
    <div className="bp" style={lookStyle(look) as React.CSSProperties}>
      <div className="bp__inner">
        <p className="bp__label">Foundations // Brand mark</p>
        <h1>Brand mark</h1>
        <p className="bp__lede">
          One signature on a dark tile, framed by a ring in each project's colour. It is the favicon of every project except
          the portfolio, whose mark is a window onto Table Mountain instead. In the tab each mark signs itself in, then plays a short motif of its own.
        </p>

        <h2>Anatomy</h2>
        <Anatomy ring={ring.ring ?? '#A3E635'} />

        <h2>Motion</h2>
        <p className="bp__note">
          Drawn by the same script the projects load (<code>sig-favicon.js</code>), through its <code>frame()</code> preview call.
          In a tab it runs at about 15 frames a second, only while something moves, for the first minute; with reduced motion it never moves.
        </p>
        <fieldset className="bp__choices bm__pick">
          <legend>Project</legend>
          {RINGS.map(r => (
            <label key={r.id} className={`bp__choice${r.id === id ? ' is-on' : ''}`}>
              <input type="radio" name="bm-project" checked={r.id === id} onChange={() => setId(r.id)} />
              <i style={{ background: r.ring ?? 'linear-gradient(160deg, #4eaef0, #ffe9b8)' }} />
              {r.name}
            </label>
          ))}
        </fieldset>
        <Scrubber ring={ring} />

        <h2>In a row of tabs</h2>
        <p className="bp__note">This is where the marks have to work: sixteen pixels, next to each other.</p>
        <Tabs rings={RINGS} />

        <h2>Ring colours</h2>
        <p className="bp__note">
          A new ring has to stay clear of the others. Each project's nearest neighbour, by OKLab distance (how different two colours look,
          not how different their numbers are). The closest pair is {nearest[0].p.name} and {nearest[0].other.name}, at {nearest[0].d.toFixed(3)}.
        </p>
        <ol className="bm__dist">
          {nearest.map(({ p, other, d }) => (
            <li key={p.id}>
              <span className="bm__pair"><i style={{ background: p.ring! }} /><i style={{ background: other.ring! }} /></span>
              <span className="bm__dname">{p.name} <span>near {other.name}</span></span>
              <span className="bm__bar"><b style={{ width: `${(d / maxD) * 100}%`, background: `linear-gradient(90deg, ${p.ring}, ${other.ring})` }} /></span>
              <code>{d.toFixed(3)}</code>
              <code className="bm__hex">{p.ring}</code>
            </li>
          ))}
        </ol>

        <h2>Rules</h2>
        <ul className="ss__rules">
          <li><b>The ring is brand, not palette.</b> It frames the tab icon. Inside the app, use the app's own tokens; many apps are light, or use another accent.</li>
          <li><b>Check a new colour against the others</b> before giving it to a project. Keep its nearest neighbour above 0.05.</li>
          <li><b>Regenerate, don't hand-edit.</b> <code>node brand/favicon/build.mjs</code> in portfolio-v1 draws every icon, and <code>npm run brand:sync</code> brings the result here.</li>
        </ul>
      </div>
    </div>
  );
}

export default BrandMark;
