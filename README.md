# Roy Mootsana's design system

A Storybook that documents how the portfolio and its experiments actually look and behave. Everything in it is read or copied from the real code, with the source named. React 18, TypeScript, Vite and Storybook 8.

- **Overview**: the portfolio's mark and every project's signature mark, drawn live by the same favicon script the sites load, in the homepage's eight looks.
- **Foundations / Seasons**: the eight looks (four seasons, day and night), every token, both blends, and the 176 contrast pairs the site checks on every build.
- **Foundations / Brand mark**: the tile's anatomy, a scrubber through each mark's motion, the marks at tab size, and how far apart the ring colours are.
- **Hub**: the menu, season picker, New tag and cards, with their states, keyboard behaviour and interaction tests.

Live: https://roymootsana.art/design-system/

## Run it

```bash
npm install
npm run storybook          # http://localhost:6006
npm run build-storybook    # static site into dist/
npm run typecheck
npm run tokens:check       # confirm the tokens still match the real apps
npm run brand:sync         # copy seasons.css, the signature, the favicon scripts and ring colours from ../portfolio-v1
```

## Toolbar

| Control | Effect |
| :-- | :-- |
| Look | The portfolio's look (a season, by day or night) for the Hub components and the brand pages. Auto is Cape Town's season and your clock |
| App | Restyles the stage in one app's real colours and fonts |
| Mode | Light or dark, where the app ships both |
| Input | Mouse, touch, keyboard or gamepad: components switch hover, spotlight and focus behaviour |
| Viewport | The widths where the real layouts change: 375, 520, 768, 850, 1100, 1440 |

## What is where

```
src/
  brand/vendor/            copies from portfolio-v1 (npm run brand:sync): seasons.css, signature.path, both favicon scripts, rings.json
  brand/                   parses those: the eight looks, contrast, OKLab distance, and a live <Mark>
  brand/pages/             Seasons and Brand mark
  landing/                 the Overview page
  tokens/projects.ts       real tokens for 14 apps, each with the files and values it was read from
  tokens/breakpoints.ts    the widths the apps change layout at
  foundations/             Colour, Typography, Iconography, Radius & Elevation, Layout, Input & Controls
  icons/                   the Mother City icon set (45 icons) and an <Icon> component
  hub/                     portfolio components ported from portfolio-v1 with their real CSS
.storybook/                toolbars, stage and viewports
scripts/check-token-drift.mjs
```

## Keeping it true

The portfolio's own colours are never typed in here: `src/brand/seasons.ts` parses its `seasons.css`, and `npm run tokens:check` fails if the copy in `src/brand/vendor/` is older than portfolio-v1's.

`src/tokens/projects.ts` is the single source for the other apps' colours and fonts. Each theme has `checks`: a file, a property and the expected value. `npm run tokens:check` finds the sibling repositories through `../portfolio-v1/projects.json`, re-reads those files and exits non-zero if an app has drifted. Run it after changing any app's palette or fonts.

The favicon frame colour in the registry is brand chrome and often differs from the app's real accent, so the tokens keep them apart (`frame` against `modes` and `swatches`).

## Adding a component

1. Find the real component in its app and copy its CSS and behaviour. Do not redraw it from memory.
2. Start the file with a comment naming the source file, and list every change you made to it.
3. Take colours and fonts from `tokens/projects.ts`; if the app has a value that is missing there, add it with a `checks` entry.
4. Write the hover and touch rules against `[data-input="mouse"]` and `[data-input="touch"]` so the Input toolbar works. In the apps these are `@media (hover: hover)` and `@media (hover: none)`.
5. Add a story with an interaction test for keyboard use, and check it at the phone viewport.

## Deploy

The Storybook is served at `/design-system/` from portfolio-v1's committed copy in `src/design-system/`. Build here (`npm run build-storybook`), replace that folder with `dist/`, and merge portfolio-v1 to `main`: Netlify builds `main`, so the merge is the deploy.

## Status

Foundations, the eight looks, the brand mark and the portfolio's own components are done. The early concept sketches that were not taken from a shipped app have been removed. Next: Mother City HUD components, Atelier's instrument controls, and the Experiments card with its clip.
