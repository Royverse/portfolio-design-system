import React from 'react';
import './foundations/foundations.css';
import { PROJECT_LIST, PROJECTS, getRoles } from './tokens/projects';

const hub = PROJECTS['portfolio-v1'];
const light = getRoles(hub, 'light');

/** A docs page has no stage around it, so supply the portfolio's light palette directly. */
const DOCS_VARS = {
  '--project-text-color': light.text,
  '--project-muted-color': light.muted,
  '--project-border-color': light.border,
  '--project-surface-bg': light.surface,
  '--project-accent-color': light.accent,
  '--project-font': hub.fonts.body,
  '--project-display-font': hub.fonts.display,
  '--project-mono-font': hub.fonts.mono,
} as React.CSSProperties;

/** The ecosystem at a glance, read from the tokens file so it cannot disagree with the Foundations pages. */
export const ProjectTable: React.FC = () => (
  <div className="fd" style={DOCS_VARS}>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="The apps">
      <table>
        <thead>
          <tr><th>App</th><th>Category</th><th>Opens in</th><th>Type</th><th>Live</th></tr>
        </thead>
        <tbody>
          {PROJECT_LIST.map(p => (
            <tr key={p.id}>
              <td style={{ whiteSpace: 'nowrap' }}><strong style={{ fontWeight: 600 }}>{p.name}</strong></td>
              <td>{p.category}</td>
              <td>{Object.keys(p.modes).length > 1 ? `${p.defaultMode} (also ${p.defaultMode === 'light' ? 'dark' : 'light'})` : p.defaultMode}</td>
              <td className="mono" style={{ fontSize: 11 }}>{p.families.join(' · ')}</td>
              <td><a href={p.liveUrl} target="_blank" rel="noreferrer">{p.liveUrl.replace(/^https:\/\//, '').replace(/\/$/, '')}</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
