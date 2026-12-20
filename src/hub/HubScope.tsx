import React from 'react';
import './hub-scope.css';

export interface HubScopeProps {
  children: React.ReactNode;
  /** Sit the content on a panel in the hub's own background. */
  panel?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Provides the portfolio's real tokens (see hub-scope.css) to the components inside it. */
export const HubScope: React.FC<HubScopeProps> = ({ children, panel = true, className = '', style }) => (
  <div className={`hub-scope${panel ? ' hub-scope--panel' : ''} ${className}`.trim()} style={style}>
    {children}
  </div>
);

/** Storybook decorator: wrap a story in the hub scope. */
export const withHubScope =
  (panel = true, style?: React.CSSProperties) =>
  (Story: React.ComponentType) => (
    <HubScope panel={panel} style={style}>
      <Story />
    </HubScope>
  );
