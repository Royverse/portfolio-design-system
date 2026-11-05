import React from 'react';
import { ICON_PATHS } from './paths';
import type { IconName } from './paths';

export type { IconName };

export interface IconProps {
  name: IconName;
  /** Pixels. The set is drawn to read at 14. */
  size?: number;
  /** Accessible name. Leave out when the icon sits beside a text label (it is then hidden from screen readers). */
  title?: string;
  className?: string;
}

/**
 * One outline weight on a 24px grid: 2px stroke, round caps and joins, one or two shapes each.
 * Rendering rules match icon() in cape-town-simulation src/ui/icons.js. Colour follows the
 * surrounding text colour (currentColor).
 */
export const Icon: React.FC<IconProps> = ({ name, size = 18, title, className = '' }) => (
  <svg
    className={`ct-icon ${className}`.trim()}
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
    dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] ?? ICON_PATHS.quest }}
  />
);

export const ICON_GROUPS: { title: string; note: string; names: IconName[] }[] = [
  {
    title: 'Navigation and HUD',
    note: 'The chrome around everything else.',
    names: ['pin', 'map', 'globe', 'journal', 'menu', 'close', 'external', 'chevronDown', 'chevronRight', 'plus', 'minus', 'fullscreen', 'info', 'people', 'share'],
  },
  {
    title: 'Cape Town and heritage',
    note: 'Place-specific symbols: Table Mountain, a protea, a bowl of food.',
    names: ['mountain', 'protea', 'food', 'wiki', 'viewpoint', 'quest', 'questOpen', 'check', 'star', 'jet', 'lock', 'sun'],
  },
  {
    title: 'What you can do right now',
    note: 'Prompts that appear beside things you can interact with.',
    names: ['talk', 'camera', 'bench', 'cable', 'heart', 'seat', 'rest'],
  },
  {
    title: 'Controls and hand flight',
    note: 'Thumb buttons and the hand-tracking HUD.',
    names: ['hand', 'jump', 'up', 'down', 'sprint', 'boost', 'fly', 'land', 'glide', 'descend', 'wave'],
  },
];
