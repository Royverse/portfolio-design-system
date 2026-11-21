# Roy Mootsana's design system

A Storybook that documents how the portfolio and its experiments actually look and behave. Everything in the **Foundations** and **Hub** sections is read or copied from the real code, with the source named. React 18, TypeScript, Vite and Storybook 8.

Live: https://roymootsana.art/design-system/

## Run it

```bash
npm install
npm run storybook          # http://localhost:6006
npm run build-storybook    # static site into dist/
npm run typecheck
npm run tokens:check       # confirm the tokens still match the real apps
```

## Toolbar

| Control | Effect |
| :-- | :-- |
| App | Restyles the stage in one app's real colours and fonts |
| Mode | Light or dark, where the app ships both |
| Input | Mouse, touch, keyboard or gamepad: components switch hover, spotlight and focus behaviour |
| Viewport | The widths where the real layouts change: 375, 520, 768, 850, 1100, 1440 |

## What is where

```
src/
  tokens/projects.ts       real tokens for 14 apps, each with the files and values it was read from
  tokens/breakpoints.ts    the widths the apps change layout at
  foundations/             Colour, Typography, Iconography, Radius & Elevation, Layout, Input & Controls
  icons/                   the Mother City icon set (45 icons) and an <Icon> component
  hub/                     portfolio components ported from portfolio-v1 with their real CSS
  concepts/                early sketches that were NOT extracted from a shipped app
.storybook/                toolbars, stage and viewports
scripts/check-token-drift.mjs
```

## Keeping it true

`src/tokens/projects.ts` is the single source for app colours and fonts. Each theme has `checks`: a file, a property and the expected value. `npm run tokens:check` finds the sibling repositories through `../portfolio-v1/projects.json`, re-reads those files and exits non-zero if an app has drifted. Run it after changing any app's palette or fonts.

The favicon frame colour in the registry is brand chrome and often differs from the app's real accent, so the tokens keep them apart (`frame` against `modes` and `swatches`).

## Adding a component

1. Find the real component in its app and copy its CSS and behaviour. Do not redraw it from memory.
2. Start the file with a comment naming the source file, and list every change you made to it.
3. Take colours and fonts from `tokens/projects.ts`; if the app has a value that is missing there, add it with a `checks` entry.
4. Write the hover and touch rules against `[data-input="mouse"]` and `[data-input="touch"]` so the Input toolbar works. In the apps these are `@media (hover: hover)` and `@media (hover: none)`.
5. Add a story with an interaction test for keyboard use, and check it at the phone viewport.

## Deploy

The Storybook is hosted natively under the apex domain at `/design-system/` and ships through `portfolio-v1`. From the portfolio hub:

```bash
node orchestrate.mjs build  --only portfolio-design-system,portfolio-v1
node orchestrate.mjs deploy --only portfolio-v1
```

## Status

Phase 1 (foundations, tokens, six hub components) is done. Next: Mother City HUD components, Atelier's instrument controls, Overtone, LUMINARY, ECHO and Cold Wake, then full-page examples and visual tests.
