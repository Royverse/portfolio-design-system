import React from 'react';
import './NewTag.css';

export interface NewTagProps {
  /**
   * Where the tag sits. "surface" is on the menu and adapts to light or dark;
   * "media" sits on card artwork and is always silver on a deep navy tint.
   */
  context?: 'surface' | 'media';
  /** The media tag steps up one size on the featured card and in the modal. */
  size?: 'sm' | 'md';
  children?: React.ReactNode;
}

export const NewTag: React.FC<NewTagProps> = ({ context = 'surface', size = 'sm', children = 'New' }) =>
  context === 'surface' ? (
    <span className="nav-new">{children}</span>
  ) : (
    <span className={`thumb-new thumb-new--inline${size === 'md' ? ' thumb-new--md' : ''}`}>{children}</span>
  );
