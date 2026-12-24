import React, { useRef, useState } from 'react';
import '../NewTag/NewTag.css';
import './PrimaryNav.css';

export interface NavEntry {
  id: string;
  label: string;
  /** Points at something fresh inside. Shows the New tag. */
  isNew?: boolean;
}

export const HUB_NAV: NavEntry[] = [
  { id: 'PROFESSIONAL', label: 'EXPERIENCE' },
  { id: 'AI LABS', label: 'EXPERIMENTS', isNew: true },
  { id: 'SKILLS', label: 'CORE COMPETENCIES' },
];

export interface PrimaryNavProps {
  items?: NavEntry[];
  /** Which row the marker starts on. */
  defaultPicked?: number;
  onOpen?: (id: string) => void;
  /** Show the system label, name, title and divider above the list, as the menu does. */
  showHeading?: boolean;
  /** Show the ↑ ↓ ↵ hint under the list (the site hides it on touch screens). */
  showKeys?: boolean;
  name?: string;
  title?: string;
}

/**
 * The homepage menu, a game menu: one marker slides to whatever is picked, by pointer,
 * Tab or the up and down arrow keys, and the picked label steps 7px to the right.
 * Enter or a click opens it.
 *
 * Ported from portfolio-v1 src/MenuScreen.js and src/Assets/Menu.css. Changes: the site
 * listens for the arrow keys on the whole window (so they work from anywhere on the
 * menu screen); here they are scoped to the menu, so they do not move other stories.
 * The site marks "picked" on hover too; that is kept.
 */
export const PrimaryNav: React.FC<PrimaryNavProps> = ({
  items = HUB_NAV, defaultPicked = 0, onOpen, showHeading = true, showKeys = true,
  name = 'ROY MOOTSANA', title = 'USER EXPERIENCE ENGINEER',
}) => {
  const [picked, setPicked] = useState(defaultPicked);
  const nav = useRef<HTMLElement>(null);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = ({ ArrowDown: 1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey || !nav.current) return;
    const buttons = Array.from(nav.current.querySelectorAll<HTMLButtonElement>('.nav-item'));
    const now = buttons.indexOf(document.activeElement as HTMLButtonElement);
    e.preventDefault();
    buttons[now === -1 ? picked : (now + step + buttons.length) % buttons.length].focus();
  };

  return (
    <div className="menu-panel">
      {showHeading && (
        <>
          <p className="sys-label">PORTFOLIO.SYS // INIT</p>
          <h1 className="name">{name}</h1>
          <p className="title">{title}</p>
          <div className="divider" />
        </>
      )}
      <nav className="main-nav" aria-label="Main" ref={nav} style={{ '--at': picked } as React.CSSProperties} onKeyDown={onKeyDown}>
        <span className="nav-marker" aria-hidden="true" />
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item${picked === i ? ' is-picked' : ''}`}
            onClick={() => onOpen?.(item.id)}
            onMouseEnter={() => setPicked(i)}
            onFocus={() => setPicked(i)}
          >
            <span className="nav-label">{item.label}</span>
            {item.isNew && <span className="nav-new">New</span>}
          </button>
        ))}
      </nav>
      {showKeys && <p className="nav-keys" aria-hidden="true"><kbd>↑</kbd><kbd>↓</kbd> Select <kbd>↵</kbd> Open</p>}
    </div>
  );
};

export default PrimaryNav;
