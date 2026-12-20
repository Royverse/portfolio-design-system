/**
 * The Mother City icon set: 45 outline icons on a 24px grid, drawn with a 2px round stroke.
 * Copied unchanged from cape-town-simulation, src/ui/icons.js (the rendering rules
 * live in Icon.tsx and match that file's icon() function).
 *
 * Rule from the source: one outline weight, one or two shapes each; they have to read at
 * 14px on a moving scene, in a glance.
 */
export const ICON_PATHS = {
  // Navigation & HUD
  pin: `<path d="M12 21.5s7-6.2 7-11.7a7 7 0 1 0-14 0c0 5.5 7 11.7 7 11.7Z"/><circle cx="12" cy="9.8" r="2.4"/>`,
  map: `<path d="M9 4 3.5 6.3v13.9L9 18l6 2 5.5-2.2V3.9L15 6 9 4Z"/><path d="M9 4v14M15 6v14"/>`,
  globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z"/>`,
  journal: `<path d="M5 19V5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2 2 2 0 0 0 2 2h12v-4"/><path d="M10 3v7l2.5-1.8L15 10V3"/>`,
  menu: `<path d="M4 7.5h7M16.5 7.5H20M4 16.5h3.5M13 16.5h7"/><circle cx="13.7" cy="7.5" r="2.5"/><circle cx="10.3" cy="16.5" r="2.5"/>`,
  close: `<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>`,
  external: `<path d="M7 17 17 7M9.5 7H17v7.5"/>`,
  chevronDown: `<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>`,
  chevronRight: `<path d="m9.5 6.5 5.5 5.5-5.5 5.5"/>`,
  plus: `<path d="M12 5.5v13M5.5 12h13"/>`,
  minus: `<path d="M5.5 12h13"/>`,
  fullscreen: `<path d="M4.5 9V4.5H9M19.5 9V4.5H15M4.5 15v4.5H9M19.5 15v4.5H15"/>`,
  info: `<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6v.1"/>`,
  people: `<circle cx="9" cy="7.5" r="3"/><path d="M3.5 19.5c0-3 2.5-5.2 5.5-5.2s5.5 2.2 5.5 5.2"/><circle cx="16.5" cy="8.5" r="2.4"/><path d="M16.5 14.5c2.4 0 4.3 1.8 4.3 4.3"/>`,
  share: `<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.3 13.3 7.4 4.4M15.7 6.3l-7.4 4.4"/>`,

  // Cape Town & Heritage Symbols
  mountain: `<path d="M2.5 19.5 7.2 8h9.6l4.7 11.5h-19Z"/><path d="M7.2 8l1.9 3.2 2.3-1.8 2 1.8 2.6-3.2"/>`,
  protea: `<path d="M12 3.2 14.2 7l3.8-1.4-1.2 4 3.4 1.8-3.4 2.2c-.8 3.2-2.5 4.9-4.8 4.9s-4-1.7-4.8-4.9L3.8 11.4l3.4-1.8-1.2-4L9.8 7 12 3.2Z"/><path d="M9.5 18.5c.8 1.5 1.6 2.5 2.5 2.5s1.7-1 2.5-2.5"/>`,
  food: `<path d="M4 12.5h16a8 8 0 0 1-16 0Z"/><path d="M9 20.5h6"/><path d="M9 8.8c0-1.3 1-2 1-3.3M14 8.8c0-1.3 1-2 1-3.3"/>`,
  wiki: `<path d="M3 6.5 7.5 18 12 8.5 16.5 18 21 6.5"/>`,
  viewpoint: `<path d="M2.2 12s3.6-6.2 9.8-6.2 9.8 6.2 9.8 6.2-3.6 6.2-9.8 6.2S2.2 12 2.2 12Z"/><circle cx="12" cy="12" r="2.8"/>`,
  quest: `<path d="M12 3 21 12l-9 9-9-9 9-9Z"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>`,
  questOpen: `<path d="M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5Z"/>`,
  check: `<circle cx="12" cy="12" r="9"/><path d="m8.2 12.3 2.5 2.5 5.2-5.4"/>`,
  star: `<path d="m12 3.2 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.2Z"/>`,
  jet: `<path d="M12 2.5 13.6 9l7.4 3.5v1.8l-7.4-1.5-.4 5.2 2.6 1.8v1.5L12 20.3l-3.8 1v-1.5l2.6-1.8-.4-5.2-7.4 1.5v-1.8L10.4 9 12 2.5Z"/>`,
  lock: `<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.8a4 4 0 0 1 8 0V11"/><circle cx="12" cy="16" r="1.3" fill="currentColor"/>`,
  sun: `<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/>`,

  // What you can do, right now
  talk: `<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-7.5L6 20.5v-4A2 2 0 0 1 4 14.5V6Z"/>`,
  camera: `<path d="M3 9a1.5 1.5 0 0 1 1.5-1.5h3l1.7-2.5h5.6l1.7 2.5h3A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9Z"/><circle cx="12" cy="13" r="3.4"/>`,
  bench: `<path d="M5.5 6.5h13v4.5h-13zM3.5 15h17M6.5 11v8M17.5 11v8"/>`,
  cable: `<path d="M3 6.5 21 3"/><path d="M12 4.8V8"/><rect x="6" y="8" width="12" height="12" rx="3"/><path d="M6 13.5h12"/>`,
  heart: `<path d="M12 20s-8-4.7-8-10.3A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.7C20 15.3 12 20 12 20Z"/>`,
  seat: `<path d="M7 3.5v9.5a2 2 0 0 0 2 2h7.5"/><path d="M9 21v-6M16.5 21v-6"/><path d="M7 8h7"/>`,
  rest: `<path d="M12 20.5V9"/><path d="M6.5 14 12 8.5l5.5 5.5"/><path d="M5 4h14"/>`,

  // Controls & Hand Flight
  hand: `<path d="M8.5 12.5V6a1.5 1.5 0 0 1 3 0v5.5M11.5 11V4.5a1.5 1.5 0 0 1 3 0V11M14.5 11.5V6a1.5 1.5 0 0 1 3 0v6M17.5 10a1.5 1.5 0 0 1 3 0v4.5a7 7 0 0 1-7 7h-1c-2.3 0-3.7-.9-4.9-2.5l-3.7-5a1.6 1.6 0 0 1 2.5-2l2.1 2"/>`,
  jump: `<path d="M12 17V5.5M7 10.5 12 5.5l5 5"/><path d="M5 20.5h14"/>`,
  up: `<path d="M12 19.5v-15M6 10.5l6-6 6 6"/>`,
  down: `<path d="M12 4.5v15M6 13.5l6 6 6-6"/>`,
  sprint: `<circle cx="14.5" cy="4.5" r="1.9"/><path d="M7.5 10 11.5 8l3.5 3.2 3.5 1.1"/><path d="M11.5 8 10 14l3.7 2.6V21"/><path d="M10 14l-2 3.8H4.5"/>`,
  boost: `<path d="M13.5 2.5 5 13.5h6l-1 8 9-11.5h-6l.5-7.5Z"/>`,
  // Zola in the air: head, reaching arm, body, shawl streaming behind
  fly: `<circle cx="14.8" cy="6.2" r="2.1"/><path d="M17 9.2 21.5 6M14 9.5 8.5 15.5 4 16.5M8.5 15.5 7.5 20.5"/><path d="M13.5 9.2C9.5 8 6 8.8 2.5 11.5"/>`,
  land: `<path d="M12 3.5V15M7 10.5l5 5 5-5"/><path d="M4.5 20h15"/>`,
  glide: `<path d="M3 11c3.4-5 14.6-5 18 0"/><path d="M3 11l9 8.5L21 11"/><path d="M12 19.5V7.2"/>`,
  descend: `<path d="M12 4.5v13.5M6.5 13 12 18.5 17.5 13"/><path d="M5 20.5h14"/>`,
  wave: `<path d="M8.5 12.5V7a1.5 1.5 0 0 1 3 0v4.5M11.5 11V5.5a1.5 1.5 0 0 1 3 0V11M14.5 11.5V7a1.5 1.5 0 0 1 3 0v5M17.5 11a1.5 1.5 0 0 1 3 0v3.5a7 7 0 0 1-7 7h-1c-2.3 0-3.7-.9-4.9-2.5l-3.7-5a1.6 1.6 0 0 1 2.5-2l2.1 2"/><path d="M3.5 7.5c.3-1.6 1.2-2.8 2.5-3.5"/>`,
} as const;

export type IconName = keyof typeof ICON_PATHS;
