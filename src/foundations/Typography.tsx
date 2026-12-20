import React from 'react';
import './foundations.css';
import { PROJECT_LIST } from '../tokens/projects';
import type { ProjectTheme } from '../tokens/projects';

interface ScaleRow {
  role: string;
  selector: string;
  family: string;
  size: number;
  weight: number | string;
  tracking: string;
  upper?: boolean;
  sample: string;
}

/** Measured from portfolio-v1 src/Assets/Menu.css, ChromaGrid.css and WorkShowcase.css. */
const HUB_SCALE: ScaleRow[] = [
  { role: 'Hero name', selector: '.name', family: "'Syne', sans-serif", size: 42, weight: 500, tracking: '0.12em', sample: 'ROY MOOTSANA' },
  { role: 'Menu item', selector: '.nav-label', family: "'Syne', sans-serif", size: 22, weight: 400, tracking: '0.22em', sample: 'EXPERIMENTS' },
  { role: 'Featured card name', selector: '.chroma-card--featured .card-name', family: "'Syne', sans-serif", size: 24, weight: 600, tracking: '-0.005em', sample: 'Mother City' },
  { role: 'Modal title', selector: '.modal-name', family: "'Syne', sans-serif", size: 22, weight: 600, tracking: '0', sample: 'Mother City' },
  { role: 'Card name', selector: '.card-name', family: "'Syne', sans-serif", size: 15, weight: 600, tracking: '0', sample: 'Air Canvas AI' },
  { role: 'Theme option', selector: '.option-label', family: "'Syne', sans-serif", size: 13, weight: 600, tracking: '0.05em', sample: 'WINTER SNOW' },
  { role: 'Section pill', selector: '.port-title', family: "'Epilogue', sans-serif", size: 13, weight: 500, tracking: '0.05em', upper: true, sample: 'Experiments' },
  { role: 'Card sub-line', selector: '.card-sub', family: "'Epilogue', sans-serif", size: 12, weight: 400, tracking: '0', sample: 'Gesture-controlled drawing' },
  { role: 'Count', selector: '.port-count', family: "'DM Mono', monospace", size: 11, weight: 400, tracking: '0.08em', sample: '13 projects' },
  { role: 'Role line', selector: '.title', family: "'DM Mono', monospace", size: 10, weight: 400, tracking: '0.3em', sample: 'USER EXPERIENCE ENGINEER' },
  { role: 'Featured link', selector: '.card-more', family: "'DM Mono', monospace", size: 10, weight: 400, tracking: '0.08em', upper: true, sample: 'See the project →' },
  { role: 'Card kicker', selector: '.card-kicker', family: "'DM Mono', monospace", size: 9.5, weight: 400, tracking: '0.1em', upper: true, sample: 'AI · Vision' },
  { role: 'Technology tag', selector: '.m-pill', family: "'DM Mono', monospace", size: 9.5, weight: 400, tracking: '0.06em', upper: true, sample: 'Three.js' },
  { role: 'New tag', selector: '.nav-new', family: "'DM Mono', monospace", size: 9, weight: 500, tracking: '0.16em', upper: true, sample: 'New' },
  { role: 'System label', selector: '.sys-label', family: "'DM Mono', monospace", size: 9, weight: 400, tracking: '0.28em', sample: 'PORTFOLIO.SYS // INIT' },
];

const Specimen: React.FC<{ label: string; family: string; text: string; size: number; weight?: number }> = ({ label, family, text, size, weight = 500 }) => (
  <div>
    <div className="mono" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--project-muted-color)', marginBottom: 4 }}>{label}</div>
    <div style={{ fontFamily: family, fontSize: size, fontWeight: weight, lineHeight: 1.25 }}>{text}</div>
  </div>
);

const AppType: React.FC<{ p: ProjectTheme }> = ({ p }) => {
  const sameBody = p.fonts.display === p.fonts.body;
  return (
    <section className="panel" aria-label={`${p.name} typography`}>
      <h3 style={{ fontSize: 16 }}>{p.name} <span className="tag">{p.families.join(' · ')}</span></h3>
      <p className="note" style={{ marginBottom: 14 }}>{p.character}</p>
      <div className="grid" style={{ gap: 12 }}>
        <Specimen label={sameBody ? 'Display and body' : 'Display'} family={p.fonts.display} text={p.name} size={26} weight={600} />
        {!sameBody && <Specimen label="Body" family={p.fonts.body} text="A short line of interface copy sets the tone." size={15} weight={400} />}
        {p.fonts.mono && <Specimen label="Mono" family={p.fonts.mono} text="0123456789  ABC abc  →  ↗" size={14} weight={400} />}
      </div>
      <p className="note mono" style={{ marginTop: 12, marginBottom: 0, fontSize: 11 }}>{p.fonts.body}</p>
    </section>
  );
};

export const Typography: React.FC = () => (
  <div className="fd">
    <h1>Typography</h1>
    <p className="lede">
      Each app picks its own voice, from a rounded game sans to a lacquered serif. The hub has the most complete scale and is documented first, measured from its stylesheets.
    </p>
    <p className="note">
      Fonts load from Google Fonts in this Storybook. If a specimen looks like a system font, the network request has not finished yet.
    </p>

    <h2>The hub's type scale</h2>
    <p className="note">Three families. Syne is the base: the whole page inherits it, so names, the menu and modal copy are all Syne. Epilogue carries the card sub-line and the section pill. DM Mono carries labels, counts and anything that reads like a system message. Labels are small and widely tracked.</p>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Hub type scale">
      <table>
        <thead>
          <tr><th>Role</th><th>Sample</th><th>Spec</th><th>Selector</th></tr>
        </thead>
        <tbody>
          {HUB_SCALE.map(r => (
            <tr key={r.role}>
              <td>{r.role}</td>
              <td style={{ fontFamily: r.family, fontSize: r.size, fontWeight: r.weight, letterSpacing: r.tracking, textTransform: r.upper ? 'uppercase' : 'none', lineHeight: 1.2 }}>{r.sample}</td>
              <td className="mono" style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{r.family.split(',')[0].replace(/'/g, '')} {r.size}px · {r.weight} · {r.tracking}</td>
              <td className="mono" style={{ fontSize: 11 }}>{r.selector}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Every app's voice</h2>
    <p className="note">Families are read from each app's own stylesheet. Where an app lists one family, it uses it for everything.</p>
    <div className="grid grid--2">
      {PROJECT_LIST.map(p => <AppType key={p.id} p={p} />)}
    </div>
  </div>
);
