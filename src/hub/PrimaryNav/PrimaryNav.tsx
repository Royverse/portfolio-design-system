import React from 'react';
import '../NewTag/NewTag.css';
import './PrimaryNav.css';

export interface NavEntry {
  id: string;
  label: string;
  /** Points at something fresh inside. Shows the New tag. */
  isNew?: boolean;
}

export const HUB_NAV: NavEntry[] = [
  { id: 'EXPERIENCE', label: 'EXPERIENCE' },
  { id: 'AI LABS', label: 'EXPERIMENTS', isNew: true },
  { id: 'SKILLS', label: 'CORE COMPETENCIES' },
];

export interface PrimaryNavProps {
  items?: NavEntry[];
  activeId?: string;
  onNavigate?: (id: string) => void;
  /** Show the system label, name, title and divider above the list, as the menu does. */
  showHeading?: boolean;
  name?: string;
  title?: string;
}

/**
 * The desktop menu: a vertical list with a thin bar that fills with the accent on the active row.
 * Ported from portfolio-v1 src/MenuScreen.js and src/Assets/Menu.css. On a phone the same items
 * become the FabMenu.
 */
export const PrimaryNav: React.FC<PrimaryNavProps> = ({
  items = HUB_NAV, activeId, onNavigate, showHeading = true,
  name = 'ROY MOOTSANA', title = 'USER EXPERIENCE ENGINEER',
}) => (
  <div>
    {showHeading && (
      <>
        <p className="sys-label">PORTFOLIO.SYS // INIT</p>
        <h1 className="name" style={{ fontFamily: "'Syne', sans-serif", marginTop: 0 }}>{name}</h1>
        <p className="title">{title}</p>
        <div className="divider" />
      </>
    )}
    <nav className="main-nav" aria-label="Primary">
      {items.map(item => (
        <button
          key={item.id}
          type="button"
          className={`nav-item ${activeId === item.id ? 'active' : ''}`}
          aria-current={activeId === item.id ? 'page' : undefined}
          onClick={() => onNavigate?.(item.id)}
        >
          <span className="nav-bar" />
          <span className="nav-label">{item.label}</span>
          {item.isNew && <span className="nav-new">New</span>}
        </button>
      ))}
    </nav>
  </div>
);

export default PrimaryNav;
