import React, { useState } from 'react';
import './foundations.css';
import { PROJECT_LIST } from '../tokens/projects';
import type { Mode, ProjectTheme, Roles } from '../tokens/projects';
import { contrast, grade } from '../tokens/contrast';

export { contrast };

const Swatch: React.FC<{ name: string; value: string; use?: string }> = ({ name, value, use }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(value).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200); }, () => undefined);
  };
  return (
    <button type="button" className="sw" onClick={copy} title={`Copy ${value}`}>
      <span className="sw__chip"><i style={{ background: value }} /></span>
      <span className="sw__name">{name}</span>
      <span className="sw__val">{copied ? 'Copied' : value}</span>
      {use && <span className="sw__use">{use}</span>}
    </button>
  );
};

const ROLE_ORDER: (keyof Roles)[] = ['bg', 'surface', 'text', 'muted', 'border', 'accent'];

const ModeStrip: React.FC<{ mode: Mode; roles: Roles; isDefault: boolean }> = ({ mode, roles, isDefault }) => {
  const ratio = contrast(roles.text, roles.bg);
  return (
    <div style={{ marginBottom: 14 }}>
      <h3>
        {mode === 'light' ? 'Light' : 'Dark'}{' '}
        {isDefault && <span className="tag">default</span>}{' '}
        {ratio !== null && <span className={`tag ${ratio >= 4.5 ? 'tag--ok' : 'tag--warn'}`}>text on background {ratio.toFixed(1)}:1 · {grade(ratio)}</span>}
      </h3>
      <div className="grid grid--3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))' }}>
        {ROLE_ORDER.filter(r => roles[r]).map(r => <Swatch key={r} name={r} value={roles[r] as string} />)}
      </div>
    </div>
  );
};

const ProjectPalette: React.FC<{ project: ProjectTheme }> = ({ project: p }) => {
  const accent = (p.modes[p.defaultMode] as Roles).accent;
  const differs = p.frame.toLowerCase() !== accent.toLowerCase();
  const source = p.checks[0]?.file;
  return (
    <section id={p.id} className="panel" aria-labelledby={`${p.id}-h`}>
      <h2 id={`${p.id}-h`} style={{ fontSize: 17, margin: '0 0 6px' }}>
        {p.name} <span className="tag">{p.category}</span>
      </h2>
      <p className="note" style={{ marginBottom: 12 }}>{p.character}</p>

      {(Object.keys(p.modes) as Mode[]).map(m => (
        <ModeStrip key={m} mode={m} roles={p.modes[m] as Roles} isDefault={m === p.defaultMode} />
      ))}

      <h3>Named tokens</h3>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(128px, 1fr))' }}>
        {p.swatches.map(s => <Swatch key={s.name} {...s} />)}
      </div>

      <p className="note" style={{ marginTop: 14, marginBottom: 0 }}>
        <strong>Favicon frame</strong> <code>{p.frame}</code>{' '}
        <span className={`tag ${differs ? 'tag--warn' : 'tag--ok'}`}>{differs ? 'differs from the app accent' : 'matches the app accent'}</span>
        {p.note ? <> {p.note}</> : null}
        <br />
        Read from <code>{p.id}/{source}</code> and {p.checks.length} other value{p.checks.length === 1 ? '' : 's'} re-checked by <code>npm run tokens:check</code>.
      </p>
    </section>
  );
};

export interface ColourProps {
  /** Show one app, or all of them. */
  app?: string;
}

export const Colour: React.FC<ColourProps> = ({ app = 'all' }) => {
  const list = app === 'all' ? PROJECT_LIST : PROJECT_LIST.filter(p => p.id === app);
  const differing = PROJECT_LIST.filter(p => p.frame.toLowerCase() !== (p.modes[p.defaultMode] as Roles).accent.toLowerCase()).length;
  const both = PROJECT_LIST.filter(p => Object.keys(p.modes).length > 1).length;
  const light = PROJECT_LIST.filter(p => p.defaultMode === 'light').length;
  return (
    <div className="fd">
      <h1>Colour</h1>
      <p className="lede">
        Every value here was read from the app's own stylesheet. There is no single ecosystem palette: each app has its own, and {light} of {PROJECT_LIST.length} open in a light theme.
      </p>
      <p className="note">
        {both} apps ship both a light and a dark theme. In {differing} of {PROJECT_LIST.length}, the colour in the favicon frame is brand chrome and differs from the accent the app actually uses, so treat the frame as identity and the swatches below as the palette. Click any swatch to copy its value. Use the App toolbar to restyle this page in a chosen app's colours.
      </p>
      <div className="grid" style={{ marginTop: 22 }}>
        {list.map(p => <ProjectPalette key={p.id} project={p} />)}
      </div>
    </div>
  );
};
