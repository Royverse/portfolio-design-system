import React from 'react';
import './foundations.css';
import { Icon, ICON_GROUPS } from '../icons/Icon';
import type { IconName } from '../icons/Icon';
import { PROJECT_LIST } from '../tokens/projects';

export interface IconographyProps {
  size?: number;
}

const SIZES = [14, 18, 24, 32];
const SHOWN: IconName[] = ['fly', 'map', 'camera', 'sprint', 'protea', 'hand'];

export const Iconography: React.FC<IconographyProps> = ({ size = 24 }) => (
  <div className="fd">
    <h1>Iconography</h1>
    <p className="lede">
      The ecosystem has one real icon set, and it lives in Mother City: 45 outline icons on a 24px grid. The other apps draw their own inline SVG or use lucide-react.
    </p>

    <h2>The rules</h2>
    <div className="grid grid--3">
      <div className="panel"><h3>One weight</h3><p className="note" style={{ margin: 0 }}>A 2px stroke with round caps and joins, never filled (a few use a small solid dot for emphasis).</p></div>
      <div className="panel"><h3>One or two shapes</h3><p className="note" style={{ margin: 0 }}>Each icon is a single idea. They have to read at 14px on a moving scene, in a glance.</p></div>
      <div className="panel"><h3>Colour follows text</h3><p className="note" style={{ margin: 0 }}>Drawn in <code>currentColor</code>, so an icon always matches the label or button around it.</p></div>
    </div>

    <h2>Sizes</h2>
    <p className="note">The set is drawn to survive down to 14px, which is the source's own rule. The stroke stays 2px at every size.</p>
    <div className="panel" style={{ display: 'flex', gap: 28, alignItems: 'flex-end', flexWrap: 'wrap' }}>
      {SIZES.map(s => (
        <div key={s} style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            {SHOWN.map(n => <Icon key={n} name={n} size={s} />)}
          </div>
          <span className="mono" style={{ fontSize: 10, color: 'var(--project-muted-color)' }}>{s}px</span>
        </div>
      ))}
    </div>

    {ICON_GROUPS.map(g => (
      <React.Fragment key={g.title}>
        <h2>{g.title} <span className="tag">{g.names.length}</span></h2>
        <p className="note">{g.note}</p>
        <div className="icon-grid">
          {g.names.map(n => (
            <div key={n} className="icon-cell">
              <Icon name={n} size={size} title={n} />
              <span>{n}</span>
            </div>
          ))}
        </div>
      </React.Fragment>
    ))}

    <h2>What each app uses today</h2>
    <p className="note">Read from each app's source. Only Mother City has a shared set, which is the natural starting point for one ecosystem set.</p>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Icons each app uses">
      <table>
        <thead><tr><th>App</th><th>Icons</th></tr></thead>
        <tbody>
          {PROJECT_LIST.map(p => (
            <tr key={p.id}><td style={{ whiteSpace: 'nowrap' }}>{p.name}</td><td>{p.icons}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
