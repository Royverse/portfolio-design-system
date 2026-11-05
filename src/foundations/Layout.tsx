import React from 'react';
import './foundations.css';
import { DEVICES } from '../tokens/breakpoints';
import { BREAKPOINT_USAGE } from '../tokens/breakpoints';

/** The hub's card grid, from ChromaGrid.css: max-width rules are inclusive. */
export function hubColumns(width: number): number {
  if (width <= 520) return 1;
  if (width <= 850) return 2;
  if (width <= 1100) return 3;
  return 4;
}

const Box: React.FC<{ style: React.CSSProperties; children?: React.ReactNode; label?: string }> = ({ style, children, label }) => (
  <div
    style={{
      position: 'absolute',
      border: '1px solid var(--project-border-color)',
      background: 'color-mix(in srgb, var(--project-accent-color) 14%, var(--project-surface-bg))',
      borderRadius: 6,
      font: "500 9px/1.2 var(--project-mono-font)",
      color: 'var(--project-text-color)',
      display: 'grid',
      placeItems: 'center',
      textAlign: 'center',
      ...style,
    }}
  >
    {label}
    {children}
  </div>
);

const HubDiagrams: React.FC = () => (
  <div className="grid grid--2">
    <figure style={{ margin: 0 }}>
      <div style={{ position: 'relative', aspectRatio: '16 / 10', border: '1px solid var(--project-border-color)', borderRadius: 10, background: 'var(--project-surface-bg)', overflow: 'hidden' }}>
        <Box style={{ left: '8%', top: '30%', width: '34%', height: '40%' }} label="Name, role, menu" />
        <Box style={{ right: '8%', top: '8%', width: '30%', height: '84%', borderRadius: '90px 90px 6px 6px' }} label="Portrait arch" />
      </div>
      <figcaption className="note" style={{ marginTop: 8 }}><strong>Above 768px.</strong> Two panels: the menu rail on the left (56px in, centred vertically, with a thin rule beside it) and the portrait on the right. The Experiments grid opens over the top.</figcaption>
    </figure>
    <figure style={{ margin: 0 }}>
      <div style={{ position: 'relative', width: 150, aspectRatio: '9 / 17', border: '1px solid var(--project-border-color)', borderRadius: 14, background: 'var(--project-surface-bg)', overflow: 'hidden' }}>
        <Box style={{ left: 10, top: '12%', width: '58%', height: '9%' }} label="Name, role" />
        <Box style={{ left: 0, right: 0, bottom: 0, height: '50%', borderRadius: 0 }} label="Portrait, full width" />
        <Box style={{ right: 10, bottom: 14, width: 34, height: 34, borderRadius: '50%' }} label="Menu" />
      </div>
      <figcaption className="note" style={{ marginTop: 8 }}><strong>768px and below.</strong> One column: the name sits at 12% of the height, the portrait fills the lower half edge to edge, and the 64px menu button sits 24px from the bottom-right corner where a thumb rests.</figcaption>
    </figure>
  </div>
);

export const Layout: React.FC = () => (
  <div className="fd">
    <h1>Layout and breakpoints</h1>
    <p className="lede">
      Seven of the apps make their desktop-or-phone split between 760 and 768px. The hub adds three more steps for its card grid. Widths below are taken from each app's own media queries.
    </p>

    <h2>The widths that matter</h2>
    <p className="note">The Storybook viewport toolbar uses these exact widths. Breakpoints are inclusive (<code>max-width: 1100px</code> includes 1100).</p>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Device widths and hub card columns">
      <table>
        <thead><tr><th>Device</th><th>Width</th><th>Hub card columns</th><th>Why it matters</th></tr></thead>
        <tbody>
          {DEVICES.map(d => (
            <tr key={d.key}>
              <td>{d.label}</td>
              <td className="mono">{d.width}px</td>
              <td style={{ minWidth: 120 }}>
                <div className="cols" role="img" style={{ gridTemplateColumns: `repeat(${hubColumns(d.width)}, 1fr)` }} aria-label={`${hubColumns(d.width)} columns`}>
                  {Array.from({ length: hubColumns(d.width) }, (_, i) => <i key={i} />)}
                </div>
                <span className="note mono" style={{ fontSize: 10 }}>{hubColumns(d.width)} column{hubColumns(d.width) === 1 ? '' : 's'}</span>
              </td>
              <td className="note" style={{ margin: 0 }}>{d.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>The hub's home page</h2>
    <p className="note">The same three menu items appear as a vertical rail on desktop and as a round button with a pill list on a phone. See Hub / PrimaryNav and Hub / FabMenu.</p>
    <HubDiagrams />

    <h2>Every breakpoint in use</h2>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Every breakpoint in use">
      <table>
        <thead><tr><th>Width</th><th>Used by</th></tr></thead>
        <tbody>
          {BREAKPOINT_USAGE.map(b => (
            <tr key={b.width}><td className="mono">{b.width}px</td><td>{b.apps.join(', ')}</td></tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>Phones: safe areas and orientation</h2>
    <p className="note">
      Apps that fill the whole screen pad for notches and home bars with <code>env(safe-area-inset-*)</code>: Atelier, Mother City, Overtone, AR Portal and the hub. Mother City and Overtone also respond to short landscape screens (<code>max-height: 520px</code> and <code>560px</code>), and Mother City relabels its thumb buttons and widens the camera lens in portrait.
    </p>
  </div>
);
