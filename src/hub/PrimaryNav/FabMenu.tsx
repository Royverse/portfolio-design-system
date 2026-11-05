import React, { useState } from 'react';
import '../NewTag/NewTag.css';
import './FabMenu.css';
import { HUB_NAV } from './PrimaryNav';
import type { NavEntry } from './PrimaryNav';

export interface FabMenuProps {
  items?: NavEntry[];
  /** Start with the pill list showing. */
  defaultOpen?: boolean;
  onNavigate?: (id: string) => void;
  name?: string;
  title?: string;
}

/**
 * The phone menu: one round accent button that opens a list of pills. The button turns into a cross
 * and the page dims behind the list. Ported from portfolio-v1 src/MenuScreen.js (the mobile-only block).
 * The source staggers the pills in with framer-motion; here a CSS animation does the same.
 */
export const FabMenu: React.FC<FabMenuProps> = ({
  items = HUB_NAV, defaultOpen = false, onNavigate, name = 'ROY MOOTSANA', title = 'USER EXPERIENCE ENGINEER',
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <>
      <div className="mobile-hero-info">
        <h1 className="mobile-name" style={{ fontFamily: "'Syne', sans-serif", marginTop: 0 }}>{name}</h1>
        <p className="mobile-title">{title}</p>
      </div>

      {open && (
        <>
          <div className="fab-dim" role="presentation" onClick={() => setOpen(false)} />
          <div className="fab-pills">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className="fab-pill fab-pill--in"
                style={{ animationDelay: `${i * 50}ms` }}
                onClick={() => { onNavigate?.(item.id); setOpen(false); }}
              >
                <div className="pill-bar" />
                <span className="pill-txt">{item.label}</span>
                {item.isNew && <span className="nav-new">New</span>}
              </button>
            ))}
          </div>
        </>
      )}

      <button
        type="button"
        className={`fab-main ${open ? 'open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <div className="fab-icon-wrap">
          <span className="fab-line l1" />
          <span className="fab-line l2" />
          <span className="fab-line l3" />
        </div>
      </button>
    </>
  );
};

export default FabMenu;
