import React from 'react';
import './TechPill.css';

export interface TechPillProps {
  children: React.ReactNode;
}

/** A technology label in the project modal, e.g. "Three.js". Sits on the modal's dark glass. */
export const TechPill: React.FC<TechPillProps> = ({ children }) => <span className="m-pill">{children}</span>;

export interface TechPillListProps {
  items: string[];
}

export const TechPillList: React.FC<TechPillListProps> = ({ items }) => (
  <div className="modal-pills">
    {items.map(item => <TechPill key={item}>{item}</TechPill>)}
  </div>
);

export default TechPill;
