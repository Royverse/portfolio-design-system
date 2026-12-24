import React, { useEffect, useId, useRef, useState } from 'react';
import { SEASON_NOTES, SEASON_IDS, capeTownSeason } from '../../brand/seasons';
import type { Season } from '../../brand/sig';
import './ThemePicker.css';

export type SeasonPref = Season | 'auto';
export type LightPref = 'auto' | 'day' | 'night';
export interface SeasonChoice { season: SeasonPref; light: LightPref }

// A small mark per season, drawn on a 24px grid in the current colour (portfolio-v1 ThemePicker.js).
const ICONS: Record<Season, React.ReactNode> = {
  spring: <g><circle cx="12" cy="12" r="2.4" />{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="12" cy="6.4" rx="2.6" ry="3.6" transform={`rotate(${a} 12 12)`} />)}</g>,
  summer: <g><circle cx="12" cy="12" r="4.2" />{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <path key={a} d="M12 4.6V2.4" transform={`rotate(${a} 12 12)`} />)}</g>,
  autumn: <g><path d="M5 19C4 10 9 4 20 4c0 11-6 16-15 15Z" /><path d="M3.6 20.4C8 15 11 12 15.5 8.5" /></g>,
  winter: <g>{[0, 60, 120].map(a => <path key={a} d="M12 3v18M9.4 5.2 12 7.6l2.6-2.4M9.4 18.8 12 16.4l2.6 2.4" transform={`rotate(${a} 12 12)`} />)}</g>,
};

export const SeasonIcon: React.FC<{ id: Season; size?: number }> = ({ id, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[id]}</svg>
);

export interface ThemePickerProps {
  value?: SeasonChoice;
  onChange?: (choice: SeasonChoice) => void;
  /** Start with the panel open. */
  defaultOpen?: boolean;
  /** Which way the panel opens: up from the bottom-right corner (desktop) or down (phone). */
  direction?: 'up' | 'down';
}

/**
 * The season picker: a pill that opens a small panel of four seasons, Auto, and the light
 * (Auto, Day, Night). Ported from portfolio-v1 src/components/ThemePicker.js and the
 * .theme-* and .season-* rules in src/Assets/Menu.css. Changes: the panel appears without
 * framer-motion's spring, and its direction is a prop instead of a media query.
 */
export const ThemePicker: React.FC<ThemePickerProps> = ({
  value = { season: 'auto', light: 'auto' }, onChange, defaultOpen = false, direction = 'up',
}) => {
  const [pref, setPref] = useState<SeasonChoice>(value);
  const [open, setOpen] = useState(defaultOpen);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => setPref(value), [value.season, value.light]);

  useEffect(() => {
    if (!open) return undefined;
    const onOutside = (e: Event) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); trigger.current?.focus(); } };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside, { passive: true });
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  const choose = (next: Partial<SeasonChoice>) => {
    const p = { ...pref, ...next };
    setPref(p);
    onChange?.(p);
  };
  const season: Season = pref.season === 'auto' ? capeTownSeason() : pref.season;
  const lightNow = pref.light === 'auto' ? (new Date().getHours() >= 6 && new Date().getHours() < 18 ? 'day' : 'night') : pref.light;
  const label = SEASON_NOTES[season].label;

  return (
    <div className={`theme-picker-container is-${direction}`} ref={root}>
      <button
        ref={trigger}
        type="button"
        className={`theme-picker-trigger${open ? ' open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label={`Season: ${label}, ${lightNow}. Change season`}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <SeasonIcon id={season} />
        <span className="theme-label">{label}</span>
        <span className="theme-chevron" />
      </button>

      {open && (
        <div id={panelId} className="theme-dropdown">
          <fieldset className="season-set">
            <legend className="dropdown-header">Season</legend>
            <div className="season-grid">
              {SEASON_IDS.map(s => (
                <label key={s} className={`season-option swatch-${s}${pref.season === s ? ' selected' : ''}`}>
                  <input type="radio" name={`${panelId}-season`} checked={pref.season === s} onChange={() => choose({ season: s })} />
                  <SeasonIcon id={s} size={22} />
                  <span className="option-label">{SEASON_NOTES[s].label}</span>
                </label>
              ))}
            </div>
            <label className={`season-auto${pref.season === 'auto' ? ' selected' : ''}`}>
              <input type="radio" name={`${panelId}-season`} checked={pref.season === 'auto'} onChange={() => choose({ season: 'auto' })} />
              <span className="option-label">Auto</span>
              <span className="option-desc">{`It’s ${capeTownSeason()} in Cape Town`}</span>
            </label>
          </fieldset>
          <fieldset className="season-set">
            <legend className="dropdown-header">Light</legend>
            <div className="light-row">
              {(['auto', 'day', 'night'] as LightPref[]).map(l => (
                <label key={l} className={`light-option${pref.light === l ? ' selected' : ''}`}>
                  <input type="radio" name={`${panelId}-light`} checked={pref.light === l} onChange={() => choose({ light: l })} />
                  {l[0].toUpperCase() + l.slice(1)}
                </label>
              ))}
            </div>
            <p className="light-note">Auto follows your clock: day from 6 am to 6 pm.</p>
          </fieldset>
        </div>
      )}
    </div>
  );
};

export default ThemePicker;
