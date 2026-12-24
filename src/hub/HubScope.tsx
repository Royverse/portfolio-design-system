import React, { useEffect } from 'react';
import { useLook } from '../brand/LookContext';
import { lookStyle, registerLookProperties } from '../brand/seasons';
import './hub-scope.css';

export interface HubScopeProps {
  children: React.ReactNode;
  /** Sit the content on a panel in the hub's own sky. */
  panel?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Provides the portfolio's real tokens, in the toolbar's Look, to the components inside it. */
export const HubScope: React.FC<HubScopeProps> = ({ children, panel = true, className = '', style }) => {
  const look = useLook();
  useEffect(() => { registerLookProperties(); }, []);
  return (
    <div
      className={`hub-scope${panel ? ' hub-scope--panel' : ''} ${className}`.trim()}
      data-season={look.season}
      data-light={look.light}
      style={{ ...(lookStyle(look) as React.CSSProperties), ...style }}
    >
      {children}
    </div>
  );
};

/** Storybook decorator: wrap a story in the hub scope. */
export const withHubScope =
  (panel = true, style?: React.CSSProperties) =>
  (Story: React.ComponentType) => (
    <HubScope panel={panel} style={style}>
      <Story />
    </HubScope>
  );
