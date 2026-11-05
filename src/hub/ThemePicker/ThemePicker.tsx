import React, { useEffect, useRef, useState } from 'react';
import './ThemePicker.css';

export type ThemeChoice = 'auto' | 'autumn' | 'winter';

export const THEME_OPTIONS: { id: ThemeChoice; label: string; desc: string }[] = [
  { id: 'auto', label: 'AUTO', desc: 'Light by day, dark at night' },
  { id: 'autumn', label: 'AUTUMN LEAVES', desc: 'Light mode' },
  { id: 'winter', label: 'WINTER SNOW', desc: 'Dark mode' },
];

export interface ThemePickerProps {
  value?: ThemeChoice;
  onChange?: (theme: ThemeChoice) => void;
  /** Start with the list open. */
  defaultOpen?: boolean;
}

/**
 * The pill at the bottom right that switches the portfolio between light (Autumn), dark (Winter)
 * and Auto, which follows the clock. The list opens upward. Ported from portfolio-v1
 * src/components/ThemePicker.js; the source animates the list with framer-motion, here it simply appears.
 * Accessibility change: the trigger's aria-label was "Pick theme" while its visible text is the current
 * choice (AUTO). It now reads "Pick theme: AUTO" so the visible text is part of the name (WCAG 2.5.3).
 */
export const ThemePicker: React.FC<ThemePickerProps> = ({ value = 'auto', onChange, defaultOpen = false }) => {
  const [theme, setTheme] = useState<ThemeChoice>(value);
  const [open, setOpen] = useState(defaultOpen);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setTheme(value), [value]);

  // Click outside closes the list.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const current = THEME_OPTIONS.find(t => t.id === theme) || THEME_OPTIONS[0];

  const choose = (id: ThemeChoice) => {
    setTheme(id);
    onChange?.(id);
    setOpen(false);
  };

  return (
    <div className="theme-picker-container" ref={ref}>
      <button
        type="button"
        className={`theme-picker-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label={`Pick theme: ${current.label}`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="theme-bar" />
        <span className="theme-label">{current.label}</span>
        <span className="theme-chevron" />
      </button>

      {open && (
        <div className="theme-dropdown" role="listbox" aria-label="Theme">
          <div className="dropdown-header">
            SELECT THEME
            <span className="info-icon-hint">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </span>
          </div>
          <div className="theme-options">
            {THEME_OPTIONS.map(t => (
              <button
                key={t.id}
                type="button"
                className={`theme-option active ${theme === t.id ? 'selected' : ''}`}
                onClick={() => choose(t.id)}
                role="option"
                aria-selected={theme === t.id}
              >
                <div className="option-info">
                  <span className="option-label">{t.label}</span>
                  <span className="option-desc">{t.desc}</span>
                </div>
                {theme === t.id && <span className="selected-dot" />}
              </button>
            ))}
          </div>
          <div className="dropdown-footer">
            <div className="sync-info">
              <span className="sync-dot" />
              <p>Auto follows your clock: light from 6 am to 6 pm, dark after that.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemePicker;
