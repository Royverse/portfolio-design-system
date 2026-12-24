import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mark, type MarkHandle } from '../brand/Mark';
import { RINGS, MOTIF_NOTES, prefersReducedMotion, type Season, type Light } from '../brand/sig';
import { LOOKS, SEASON_IDS, SEASON_NOTES, PAIRS, pairRatio, lookById, lookStyle, registerLookProperties, capeTownSeason, clockLight } from '../brand/seasons';
import { PROJECT_LIST } from '../tokens/projects';
import { okDistance } from '../brand/color';
import './landing.css';

const go = (path: string) => `./?path=${path}`;

/** The season swatches of the site's picker (portfolio-v1 src/Assets/Menu.css .swatch-*). */
const SWATCH: Record<Season, string> = {
  spring: 'linear-gradient(140deg, #d9e8ef, #f6d6e2)',
  summer: 'linear-gradient(140deg, #a9dcee, #fbeec3)',
  autumn: 'linear-gradient(140deg, #f3e3c4, #eeb283)',
  winter: 'linear-gradient(140deg, #c4d6ea, #f4f7fb)',
};

function LookPicker({ season, light, onSeason, onLight }: {
  season: Season; light: Light; onSeason: (s: Season) => void; onLight: (l: Light) => void;
}) {
  return (
    <div className="ds-land__picker">
      <fieldset>
        <legend>Season</legend>
        <div className="ds-land__seasons">
          {SEASON_IDS.map(s => (
            <label key={s} className={`ds-land__season${season === s ? ' is-on' : ''}`} style={{ background: SWATCH[s] }}>
              <input type="radio" name="ds-season" checked={season === s} onChange={() => onSeason(s)} />
              {SEASON_NOTES[s].label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Light</legend>
        <div className="ds-land__lights">
          {(['day', 'night'] as Light[]).map(l => (
            <label key={l} className={`ds-land__light${light === l ? ' is-on' : ''}`}>
              <input type="radio" name="ds-light" checked={light === l} onChange={() => onLight(l)} />
              {l === 'day' ? 'Day' : 'Night'}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

/** One project's mark. Pointing at it or focusing it plays its motif. */
function MarkTile({ ring, index }: { ring: typeof RINGS[number]; index: number }) {
  const mark = useRef<MarkHandle>(null);
  const play = () => mark.current?.play();
  return (
    <li className="ds-land__tile" style={{ '--ring': ring.ring ?? '#fff', '--i': index } as React.CSSProperties}>
      <button
        type="button"
        className="ds-land__tile-btn"
        onPointerEnter={play}
        onFocus={play}
        onClick={play}
        aria-label={`${ring.name}: ${MOTIF_NOTES[ring.motif] ?? ring.motif}. Ring ${ring.ring}. Play`}
      >
        <Mark ref={mark} motif={ring.motif} ring={ring.ring} size={64} />
        <span className="ds-land__tile-name">{ring.name}</span>
        <span className="ds-land__tile-motif">{MOTIF_NOTES[ring.motif]}</span>
        <span className="ds-land__tile-hex"><i aria-hidden="true" />{ring.ring}</span>
      </button>
    </li>
  );
}

export function Landing() {
  const [season, setSeason] = useState<Season>(() => capeTownSeason());
  const [light, setLight] = useState<Light>(() => clockLight());
  const look = lookById(`${season}-${light}`);
  const home = useRef<MarkHandle>(null);
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => { registerLookProperties(); }, []);

  const projects = useMemo(() => RINGS.filter(r => r.ring), []);
  const lowest = useMemo(() => LOOKS.map(l => Math.min(...PAIRS.map(p => pairRatio(l, p)))), []);
  const checks = PROJECT_LIST.reduce((n, p) => n + p.checks.length, 0);
  const closest = useMemo(() => {
    let best = { d: Infinity, a: '', b: '' };
    projects.forEach((p, i) => projects.slice(i + 1).forEach(q => {
      const d = okDistance(p.ring!, q.ring!);
      if (d < best.d) best = { d, a: p.name, b: q.name };
    }));
    return best;
  }, [projects]);

  const playAll = () => {
    if (prefersReducedMotion()) return;
    const tiles = grid.current?.querySelectorAll<HTMLButtonElement>('.ds-land__tile-btn');
    tiles?.forEach((t, i) => setTimeout(() => t.dispatchEvent(new PointerEvent('pointerenter')), i * 140));
  };

  return (
    <div className="ds-land" style={lookStyle(look) as React.CSSProperties} data-light={light}>
      <header className="ds-land__hero">
        <div className="ds-land__hero-text">
          <p className="ds-land__label">ROYMOOTSANA.ART // DESIGN SYSTEM</p>
          <h1 className="ds-land__title">Design system</h1>
          <p className="ds-land__lede">
            The tokens, marks and components of roymootsana.art and the {projects.length} projects around it.
            Every value is read from the code that ships, so what you see here is what the sites look like today.
          </p>
          <LookPicker season={season} light={light} onSeason={setSeason} onLight={setLight} />
          <p className="ds-land__note">
            These are the homepage's eight looks. Auto follows Cape Town: it is {SEASON_NOTES[capeTownSeason()].label.toLowerCase()} there now.
          </p>
        </div>
        <button type="button" className="ds-land__home" onClick={() => home.current?.play()} aria-label="The portfolio's own mark. Play a day over Table Mountain">
          <Mark ref={home} motif="home" look={{ season, light }} size={168} />
          <span className="ds-land__home-cap">The portfolio's mark · press for a day</span>
        </button>
        <svg className="ds-land__mountain" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 160V118c60-6 120-20 170-34 30-10 52-30 78-36 26-6 40 8 64 8 40 0 70-6 130-8l300-4c40 0 60 6 90 18 26 10 46 4 70-12 20-14 44-24 70-12 30 14 50 40 80 50 40 12 90 14 148 16V160Z" />
        </svg>
      </header>

      <section className="ds-land__marks" aria-labelledby="ds-marks">
        <div className="ds-land__section-head">
          <div>
            <p className="ds-land__label">BRAND // SIGNATURE MARKS</p>
            <h2 id="ds-marks">One signature, {projects.length} rings</h2>
            <p>
              Every project wears the same mark: a #111 tile, the signature in white and a 3px ring in its own colour.
              Each one moves in the browser tab in its own way. These are drawn by the same script the sites load.
              Point at one, or tab to it, to play it.
            </p>
          </div>
          <button type="button" className="ds-land__ghost" onClick={playAll}>Play them all</button>
        </div>
        <ul className="ds-land__grid" ref={grid}>
          {projects.map((r, i) => <MarkTile key={r.id} ring={r} index={i} />)}
        </ul>
        <p className="ds-land__foot">
          The closest two rings, {closest.a} and {closest.b}, are {closest.d.toFixed(3)} apart in OKLab, so each project can still be told apart in a row of tabs.
          {' '}<a href={go('/story/foundations-brand-mark--overview')} target="_top">How the mark is built →</a>
        </p>
      </section>

      <section className="ds-land__looks" aria-labelledby="ds-looks">
        <div className="ds-land__section-head">
          <div>
            <p className="ds-land__label">FOUNDATIONS // SEASONS</p>
            <h2 id="ds-looks">Eight looks, one set of names</h2>
            <p>
              The homepage follows Cape Town's seasons, by day and by night. Components never use a colour directly,
              only these tokens, so one change of class re-colours everything. Every text pair is checked against WCAG AA.
            </p>
          </div>
        </div>
        <ul className="ds-land__look-row">
          {LOOKS.map((l, i) => (
            <li key={l.id}>
              <button
                type="button"
                className={`ds-land__look${l.id === look.id ? ' is-on' : ''}`}
                style={lookStyle(l) as React.CSSProperties}
                onClick={() => { setSeason(l.season); setLight(l.light); }}
                aria-pressed={l.id === look.id}
              >
                <span className="ds-land__look-sky" />
                <span className="ds-land__look-panel">
                  <span className="ds-land__look-aa">Aa</span>
                  <span className="ds-land__look-chip">{l.tokens.accent}</span>
                </span>
                <span className="ds-land__look-name">{SEASON_NOTES[l.season].label} {l.light}</span>
                <span className="ds-land__look-ratio">lowest {lowest[i].toFixed(1)}:1</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="ds-land__index" aria-labelledby="ds-inside">
        <p className="ds-land__label">CONTENTS</p>
        <h2 id="ds-inside" className="ds-visually-hidden">What is inside</h2>
        <ol>
          <li><a href={go('/story/foundations-seasons--overview')} target="_top"><b>Seasons</b><span>The eight looks: every token, both blends, and the {PAIRS.length * LOOKS.length} contrast pairs.</span></a></li>
          <li><a href={go('/story/foundations-brand-mark--overview')} target="_top"><b>Brand mark</b><span>Anatomy of the tile, the ring colours, and a scrubber for every motif.</span></a></li>
          <li><a href={go('/docs/hub-menu--docs')} target="_top"><b>Components</b><span>The portfolio's menu, season picker, New tag and cards, with their states and keyboard behaviour.</span></a></li>
          <li><a href={go('/story/foundations-colour--overview')} target="_top"><b>Apps</b><span>The colours and type of {PROJECT_LIST.length} apps, with {checks} values re-read from their repos by <code>npm run tokens:check</code>.</span></a></li>
        </ol>
      </section>
    </div>
  );
}

export default Landing;
