import React, { createContext, useContext } from 'react';
import { lookById, capeTownSeason, clockLight, type Look } from './seasons';

/** The portfolio look chosen in the toolbar ("Look"), for hub components and the brand pages. */
export const LookContext = createContext<Look>(lookById(`${capeTownSeason()}-day`));
export const useLook = () => useContext(LookContext);

export function resolveLook(choice: string | undefined): Look {
  if (!choice || choice === 'auto') return lookById(`${capeTownSeason()}-${clockLight()}`);
  return lookById(choice);
}

export const LookProvider: React.FC<{ look: Look; children: React.ReactNode }> = ({ look, children }) => (
  <LookContext.Provider value={look}>{children}</LookContext.Provider>
);
