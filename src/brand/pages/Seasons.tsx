import React, { useEffect, useMemo, useState } from 'react';
import { LOOKS, PAIRS, TOKEN_GROUPS, SEASON_NOTES, pairRatio, lookById, lookStyle, registerLookProperties, type Look } from '../seasons';
import { wcag } from '../color';
import { useLook } from '../LookContext';
import './page.css';
import './seasons.css';

const lookName = (l: Look) => `${SEASON_NOTES[l.season].label} ${l.light}`; // e.g. "Winter night"

/** A small piece of the homepage, drawn from nothing but the look's tokens. */
function Specimen({ look }: { look: Look }) {
  return (
    <div className="sp" style={lookStyle(look) as React.CSSProperties} aria-label={`The menu in ${lookName(look)}`} role="img">
      <div className="sp__sky" />
      <svg className="sp__hill" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80V56c30-4 52-14 74-22 18-6 28-4 44-6l130-2c20 0 32 4 48 10 16 6 28 0 40-8 14-8 28-2 40 8 8 6 16 10 24 12V80Z" />
      </svg>
      <div className="sp__panel">
        <p className="sp__sys">PORTFOLIO.SYS // INIT</p>
        <p className="sp__name">ROY MOOTSANA</p>
        <p className="sp__title">USER EXPERIENCE ENGINEER</p>
        <div className="sp__nav">
          <span className="sp__marker" />
          <span className="sp__item">EXPERIENCE</span>
          <span className="sp__item is-picked">EXPERIMENTS <em>New</em></span>
          <span className="sp__item">CORE COMPETENCIES</span>
        </div>
      </div>
      <span className="sp__pill"><i />{SEASON_NOTES[look.season].label}</span>
      <span className="sp__accent">Open</span>
    </div>
  );
}

export function Seasons() {
  const toolbarLook = useLook();
  const [id, setId] = useState(toolbarLook.id);
  useEffect(() => setId(toolbarLook.id), [toolbarLook.id]);
  useEffect(() => { registerLookProperties(); }, []);
  const look = lookById(id);

  const ratios = useMemo(() => LOOKS.map(l => PAIRS.map(p => pairRatio(l, p))), []);
  const all = ratios.flat();
  const failing = all.filter(r => !(r >= 4.5)).length;
  const lowest = Math.min(...all);

  return (
    <div className="bp" style={lookStyle(look) as React.CSSProperties}>
      <div className="bp__inner">
        <p className="bp__label">Foundations // Seasons</p>
        <h1>Seasons</h1>
        <p className="bp__lede">
          The homepage follows Cape Town's seasons, by day and by night: eight looks that share one set of token names.
          A component asks for <code>--ink</code> or <code>--wash</code>, never for a colour, so changing a class on the
          body re-colours everything, and the site eases between looks over 0.9 seconds.
        </p>

        <fieldset className="bp__choices ss__choices">
          <legend>Look</legend>
          {LOOKS.map(l => (
            <label key={l.id} className={`bp__choice${l.id === id ? ' is-on' : ''}`}>
              <input type="radio" name="ss-look" checked={l.id === id} onChange={() => setId(l.id)} />
              <i style={{ background: `linear-gradient(160deg, ${l.tokens['sky-top']}, ${l.tokens['sky-low']})` }} />
              {lookName(l)}
            </label>
          ))}
        </fieldset>

        <div className="ss__hero">
          <Specimen look={look} />
          <div className="ss__groups">
            {TOKEN_GROUPS.map(g => (
              <section key={g.title} className="ss__group">
                <h3>{g.title}</h3>
                <p className="ss__group-note">{g.note}</p>
                <ul>
                  {g.names.map(n => (
                    <li key={n} className="ss__tok">
                      <i style={{ background: look.tokens[n] }} />
                      <code>--{n}</code>
                      <span>{look.tokens[n]}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <h2>Every token, every look</h2>
        <p className="bp__note">Read from <code>src/seasons/seasons.css</code>. Night looks share their text colours (white at 95%, 70% and 24%) and change the rest.</p>
        <div className="bp__scroll" tabIndex={0} role="region" aria-label="Every token in every look">
          <table className="ss__matrix">
            <thead>
              <tr><th scope="col">Token</th>{LOOKS.map(l => <th key={l.id} scope="col">{lookName(l)}</th>)}</tr>
            </thead>
            <tbody>
              {TOKEN_GROUPS.flatMap(g => g.names).map(n => (
                <tr key={n}>
                  <th scope="row">--{n}</th>
                  {LOOKS.map(l => (
                    <td key={l.id} style={{ background: l.tokens.bg }} title={`${lookName(l)} --${n}: ${l.tokens[n]}`}>
                      <i className="ss__cell" style={{ background: l.tokens[n] }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Blends</h2>
        <p className="bp__note">
          Colour on the site is soft and it blends; it is never one flat block. <code>--wash</code> fills whatever is picked,
          pressed or asks for attention. <code>--panel</code>, white with a breath of the season, fills cards, pills and dialogs.
        </p>
        <ul className="ss__blends">
          {LOOKS.map(l => (
            <li key={l.id} style={lookStyle(l) as React.CSSProperties}>
              <span className="ss__wash"><span>Picked</span></span>
              <span className="ss__panelblend"><span>Panel</span></span>
              <small>{lookName(l)}</small>
            </li>
          ))}
        </ul>

        <h2>Contrast</h2>
        <p className="bp__note">
          {PAIRS.length} text pairs in each look, the same list <code>scripts/check-contrast.mjs</code> runs on every build:
          text on panels, on the open sky, on the accent and on the soft blend. Translucent night text is laid over its background
          before it is measured. {failing === 0
            ? <>All {all.length} pairs reach WCAG AA (4.5:1); the lowest is {lowest.toFixed(2)}:1.</>
            : <><b>{failing} of {all.length} pairs are below 4.5:1.</b></>}
        </p>
        <div className="bp__scroll" tabIndex={0} role="region" aria-label="Contrast of every text pair in every look">
          <table className="ss__contrast">
            <thead>
              <tr><th scope="col">Text on background</th>{LOOKS.map(l => <th key={l.id} scope="col">{lookName(l)}</th>)}</tr>
            </thead>
            <tbody>
              {PAIRS.map((p, pi) => (
                <tr key={p.join()}>
                  <th scope="row">{p[0]} <span>on</span> {p[1]}</th>
                  {LOOKS.map((l, li) => {
                    const r = ratios[li][pi];
                    return (
                      <td key={l.id} className={r >= 4.5 ? '' : 'is-low'}>
                        <span className="ss__sample" style={{ color: l.tokens[p[0]], background: l.tokens[p[1]] }}>Aa</span>
                        <span className="ss__ratio">{r.toFixed(1)}</span>
                        <span className="ss__grade">{wcag(r)}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Using them</h2>
        <ul className="ss__rules">
          <li><b>Name the role, not the colour.</b> <code>color: var(--ink-muted)</code>, never <code>#6a5441</code>. A hard-coded colour is right in one look and wrong in seven.</li>
          <li><b>Put text on <code>--accent</code> in <code>--on-accent</code></b>, and text on <code>--wash</code> in <code>--on-soft</code>. They are paired per look.</li>
          <li><b><code>--ink-faint</code> is not for words.</b> It is for hairlines, rests and disabled shapes, and it fails AA on purpose.</li>
          <li><b>Experiments stays dark in every look.</b> The project grid sits on its own deep panel, so the clips read the same at noon and at midnight.</li>
          <li><b>Let changes ease.</b> The tokens are registered as <code>&lt;color&gt;</code> (<code>CSS.registerProperty</code>), so a change of look can transition; with reduced motion it is instant.</li>
        </ul>
      </div>
    </div>
  );
}

export default Seasons;
