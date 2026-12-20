import React from 'react';
import './foundations.css';

const RADII: { app: string; rows: { name: string; px: string; use: string }[] }[] = [
  {
    app: 'Portfolio hub',
    rows: [
      { name: 'New tag', px: '3px', use: 'Slightly boxy, softer than a square corner and firmer than a pill' },
      { name: 'Option', px: '10px', use: 'Rows in the theme list' },
      { name: 'Card, dropdown', px: '16px', use: 'Project card, theme list' },
      { name: 'Modal', px: '24px', use: 'Project detail' },
      { name: 'Pill', px: '99px', use: 'Menu pills, theme trigger, technology tags' },
    ],
  },
  {
    app: 'not financial advice.',
    rows: [
      { name: 'card', px: '24px', use: 'Outer glass cards (--radius-card)' },
      { name: 'panel', px: '16px', use: 'Sections nested in a card (--radius-panel)' },
      { name: 'control', px: '12px', use: 'Buttons, inputs, chips (--radius-control)' },
    ],
  },
  {
    app: 'AR Portal',
    rows: [
      { name: 'card', px: '20px', use: '--radius-card' },
      { name: 'pill', px: '14px', use: '--radius-pill' },
      { name: 'full', px: '9999px', use: '--radius-full' },
    ],
  },
  {
    app: 'Air Canvas AI',
    rows: [
      { name: 'xs, sm, md', px: '6 · 10 · 16px', use: '--r-xs, --r-sm, --r-md' },
      { name: 'lg, xl', px: '24 · 32px', use: '--r-lg, --r-xl' },
      { name: 'pill', px: '50px', use: '--r-pill' },
    ],
  },
];

/** Nested shapes where the inner radius is the outer radius minus the padding, as Mother City and not financial advice do. */
const Concentric: React.FC<{ outer: number; pad: number; label: string }> = ({ outer, pad, label }) => {
  const inner = outer - pad;
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ width: 150, borderRadius: outer, padding: pad, background: 'color-mix(in srgb, var(--project-accent-color) 28%, var(--project-surface-bg))', border: '1px solid var(--project-border-color)' }}>
        <div style={{ height: 70, borderRadius: inner, background: 'var(--project-accent-color)', opacity: 0.85 }} />
      </div>
      <figcaption className="mono" style={{ fontSize: 11, marginTop: 8, color: 'var(--project-muted-color)' }}>
        {outer}px − {pad}px = {inner}px<br />{label}
      </figcaption>
    </figure>
  );
};

const ELEVATION: { name: string; app: string; shadow: string; dark?: boolean }[] = [
  { name: 'Theme trigger', app: 'Portfolio hub', shadow: '0 4px 16px rgba(0,0,0,0.08)' },
  { name: 'Theme list', app: 'Portfolio hub', shadow: '0 12px 40px rgba(0,0,0,0.15)' },
  { name: 'card-depth (light)', app: 'not financial advice.', shadow: '0 1px 2px rgba(7,54,66,0.05), 0 8px 24px -4px rgba(7,54,66,0.10), 0 20px 48px -12px rgba(7,54,66,0.08)' },
  { name: 'shadow-pill', app: 'Mother City', shadow: '0px 0px 0px 1px oklch(0 0 0 / 0.06), 0px 4px 12px -2px oklch(0 0 0 / 0.12), 0px 2px 4px 0px oklch(0 0 0 / 0.06)' },
  { name: 'shadow-card', app: 'Mother City', shadow: '0px 0px 0px 1px oklch(0 0 0 / 0.07), 0px 14px 36px -6px oklch(0 0 0 / 0.22), 0px 4px 12px -2px oklch(0 0 0 / 0.10)' },
  { name: 'shadow-lg', app: 'Midnight OS', shadow: '0 12px 40px rgba(0,0,0,0.4)', dark: true },
  { name: 'raised', app: 'Mood Support (light)', shadow: '8px 8px 16px #bebec6, -8px -8px 16px #ffffff' },
  { name: 'pressed', app: 'Mood Support (light)', shadow: 'inset 4px 4px 8px #bebec6, inset -4px -4px 8px #ffffff' },
];

export const RadiusElevation: React.FC = () => (
  <div className="fd">
    <h1>Radius and elevation</h1>
    <p className="lede">
      Two ideas run through the apps that have a scale: shapes nest so the inner corner follows the outer one, and depth comes from a few soft layered shadows rather than one hard drop.
    </p>

    <h2>Concentric corners</h2>
    <p className="note">When a rounded shape sits inside another with padding, subtract the padding from the outer radius. Mother City writes the sums into its stylesheet; not financial advice. defines a card, panel and control tier so nested levels step down once.</p>
    <div className="panel" style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
      <Concentric outer={20} pad={7} label="Mother City: card and thumbnail" />
      <Concentric outer={26} pad={8} label="Mother City: info card and image" />
      <Concentric outer={18} pad={6} label="Mother City: travel menu (card 18, image 12)" />
      <Concentric outer={24} pad={8} label="not financial advice.: card to panel (24 → 16)" />
    </div>

    <h2>Radius by app</h2>
    <div className="grid grid--2">
      {RADII.map(g => (
        <div key={g.app} className="table-wrap" tabIndex={0} role="region" aria-label={`Radius: ${g.app}`}>
          <table>
            <thead><tr><th colSpan={3}>{g.app}</th></tr></thead>
            <tbody>
              {g.rows.map(r => (
                <tr key={r.name}>
                  <td style={{ width: 54 }}>
                    <div style={{ width: 40, height: 28, border: '2px solid var(--project-accent-color)', borderRadius: r.px.includes('·') ? 10 : r.px, background: 'transparent' }} />
                  </td>
                  <td><strong style={{ fontWeight: 600 }}>{r.name}</strong><br /><span className="mono" style={{ fontSize: 11 }}>{r.px}</span></td>
                  <td className="note" style={{ margin: 0 }}>{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>

    <h2>Elevation</h2>
    <p className="note">Shadows are layered: a hairline edge, a soft mid shadow and a long faint one. Mood Support and Air Canvas go further and pair a dark and a light shadow for a raised or pressed look.</p>
    <div className="grid grid--3">
      {ELEVATION.map(e => (
        <figure key={e.name} style={{ margin: 0 }}>
          <div style={{ height: 84, borderRadius: 14, background: e.dark ? '#1e2130' : '#f4f2ee', boxShadow: e.shadow, display: 'grid', placeItems: 'center', color: e.dark ? '#ededed' : '#1e2522', font: "500 12px 'DM Mono', monospace" }}>{e.name}</div>
          <figcaption className="note" style={{ marginTop: 8, marginBottom: 0, fontSize: 11 }}>{e.app}<br /><span className="mono" style={{ wordBreak: 'break-word' }}>{e.shadow}</span></figcaption>
        </figure>
      ))}
    </div>
  </div>
);
