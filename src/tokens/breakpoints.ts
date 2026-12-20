/**
 * The widths where the real apps change layout, taken from their @media rules
 * (see PROJECTS[*].breakpoints). The portfolio hub does most of its work at 768;
 * its card grid steps 4 → 3 → 2 → 1 columns at 1100, 850 and 520.
 */
export interface Device {
  key: string;
  label: string;
  width: number;
  height: number;
  why: string;
}

export const DEVICES: Device[] = [
  { key: 'phone', label: 'Phone', width: 375, height: 812, why: 'Single column. Menu becomes the round button and pill list.' },
  { key: 'phoneEdge', label: 'Phone edge', width: 520, height: 900, why: 'Hub grid goes from 1 to 2 columns above this.' },
  { key: 'tablet', label: 'Tablet', width: 768, height: 1024, why: 'The main desktop/mobile split in most apps (the hub, Atelier, NFA, Wonderwave).' },
  { key: 'grid2', label: 'Narrow laptop', width: 850, height: 900, why: 'Hub grid goes from 2 to 3 columns above this.' },
  { key: 'laptop', label: 'Laptop', width: 1100, height: 800, why: 'Hub grid goes from 3 to 4 columns above this. Piano and Wonderwave also switch near here.' },
  { key: 'desktop', label: 'Desktop', width: 1440, height: 900, why: 'Full layout.' },
];

/** Shape Storybook's viewport addon expects. */
export const STORYBOOK_VIEWPORTS = Object.fromEntries(
  DEVICES.map(d => [
    d.key,
    {
      name: `${d.label} · ${d.width}`,
      styles: { width: `${d.width}px`, height: `${d.height}px` },
      type: d.width < 600 ? 'mobile' : d.width < 1000 ? 'tablet' : 'desktop',
    },
  ]),
);

/** Every distinct max-width / min-width breakpoint found across the apps, with who uses it. */
export const BREAKPOINT_USAGE: { width: number; apps: string[] }[] = [
  { width: 380, apps: ['Atelier'] },
  { width: 420, apps: ['Overtone'] },
  { width: 480, apps: ['Air Canvas', 'AR Portal'] },
  { width: 520, apps: ['Hub grid'] },
  { width: 550, apps: ['not financial advice.'] },
  { width: 560, apps: ['Atelier'] },
  { width: 600, apps: ['Air Canvas', 'Midnight OS'] },
  { width: 640, apps: ['not financial advice.'] },
  { width: 680, apps: ['Hub'] },
  { width: 720, apps: ['ECHO'] },
  { width: 760, apps: ['Overtone', 'Mother City'] },
  { width: 767, apps: ['milkyway.ai'] },
  { width: 768, apps: ['Hub (main split)', 'Atelier', 'not financial advice.', 'Wonderwave'] },
  { width: 850, apps: ['Hub grid'] },
  { width: 900, apps: ['Hub', 'Air Canvas', 'LUMINARY (touch only)'] },
  { width: 1024, apps: ['Atelier', 'Wonderwave'] },
  { width: 1100, apps: ['Hub grid', 'Overtone'] },
];
