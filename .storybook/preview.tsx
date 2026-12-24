import type { Preview } from '@storybook/react';
import React, { useEffect } from 'react';
import '../src/styles/tokens.css';
import '../src/styles/stage.css';
import { PROJECT_LIST, DEFAULT_PROJECT_ID, getProject, getRoles, SYS_UI } from '../src/tokens/projects';
import type { Mode } from '../src/tokens/projects';
import { STORYBOOK_VIEWPORTS } from '../src/tokens/breakpoints';
import { contrast } from '../src/tokens/contrast';
import { LOOKS, SEASON_NOTES } from '../src/brand/seasons';
import { LookProvider, resolveLook } from '../src/brand/LookContext';

type InputMode = 'mouse' | 'touch' | 'keyboard' | 'gamepad';

/** Resolve "auto" the way the real apps do: no hover means touch. */
function detectInput(): InputMode {
  if (typeof window === 'undefined' || !window.matchMedia) return 'mouse';
  return window.matchMedia('(hover: none)').matches ? 'touch' : 'mouse';
}

function rgba(hex: string, alpha: number): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color|theme|accent)$/i,
        date: /Date$/i,
      },
    },
    // The stage paints each app's own background, so the built-in swatches are off.
    backgrounds: { disable: true },
    viewport: { viewports: STORYBOOK_VIEWPORTS },
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'label', enabled: true },
        ],
      },
    },
    options: {
      storySort: {
        order: [
          'Welcome',
          'Foundations', ['Seasons', 'Brand mark', 'Colour', 'Typography', 'Iconography', 'Radius & Elevation', 'Layout & Breakpoints', 'Input & Controls'],
          'Hub', ['Menu', 'Season picker', 'New tag'],
        ],
      },
    },
  },

  initialGlobals: {
    projectTheme: DEFAULT_PROJECT_ID,
    colorMode: 'default',
    inputMode: 'auto',
    look: 'auto',
  },

  globalTypes: {
    look: {
      name: 'Look',
      description: "The portfolio's look: one of four seasons, by day or night. Restyles the hub components and the brand pages.",
      toolbar: {
        icon: 'sun',
        items: [
          { value: 'auto', title: 'Auto', right: 'Cape Town now' },
          ...LOOKS.map(l => ({ value: l.id, title: `${SEASON_NOTES[l.season].label} ${l.light}` })),
        ],
        dynamicTitle: true,
      },
    },
    projectTheme: {
      name: 'App',
      description: "Which app's real tokens the stage uses",
      toolbar: {
        icon: 'paintbrush',
        items: PROJECT_LIST.map(p => ({ value: p.id, title: p.name, right: p.category })),
        dynamicTitle: true,
      },
    },
    colorMode: {
      name: 'Mode',
      description: "Light or dark, where the app ships both. Apps with one mode ignore this.",
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'default', title: "App's default" },
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
    inputMode: {
      name: 'Input',
      description: 'How the person is pointing. Components change hover, spotlight and focus behaviour to match.',
      toolbar: {
        icon: 'cursor',
        items: [
          { value: 'auto', title: 'This device', right: 'detected' },
          { value: 'mouse', title: 'Mouse', right: 'hover' },
          { value: 'touch', title: 'Touch', right: 'no hover' },
          { value: 'keyboard', title: 'Keyboard', right: 'focus only' },
          { value: 'gamepad', title: 'Gamepad', right: 'focus only' },
        ],
        dynamicTitle: true,
      },
    },
  },

  decorators: [
    (Story, context) => {
      const look = resolveLook(context.globals.look as string);
      const bare = !!context.parameters.bare;
      const project = getProject(context.globals.projectTheme);
      const requested = context.globals.colorMode as Mode | 'default';
      const roles = getRoles(project, requested === 'default' ? undefined : requested);
      const input: InputMode = context.globals.inputMode === 'auto'
        ? detectInput()
        : (context.globals.inputMode as InputMode);
      const fellBack = requested !== 'default' && requested !== roles.mode;
      const inCanvas = context.viewMode === 'story';

      // Paint the page behind a centred story the same colour as the stage.
      useEffect(() => {
        if (!inCanvas || bare) return undefined;
        const prev = document.body.style.background;
        document.body.style.background = roles.bg;
        return () => { document.body.style.background = prev; };
      }, [inCanvas, bare, roles.bg]);

      // The brand pages paint their own page from the portfolio look.
      if (bare) return <LookProvider look={look}><Story /></LookProvider>;

      // An app's own secondary colour is kept when it reads well on its background. Some do not
      // (Wonderwave's teal is 2.2:1 on its teal), so the stage then falls back to the main text colour at 85%.
      const mutedRatio = roles.muted ? contrast(roles.muted, roles.bg) : null;
      const mutedText = roles.muted && (mutedRatio === null || mutedRatio >= 4.5)
        ? roles.muted
        : `color-mix(in srgb, ${roles.text} 85%, transparent)`;

      const style = {
        '--project-theme-color': project.frame,
        '--project-accent-color': roles.accent,
        '--project-bg-color': roles.bg,
        '--project-surface-bg': roles.surface ?? roles.bg,
        '--project-text-color': roles.text,
        '--project-muted-color': mutedText,
        '--project-border-color': roles.border ?? `color-mix(in srgb, ${roles.text} 18%, transparent)`,
        '--project-glow-color': rgba(roles.accent, 0.35),
        '--project-font': project.fonts.body || SYS_UI,
        '--project-display-font': project.fonts.display,
        '--project-mono-font': project.fonts.mono ?? 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        backgroundColor: roles.bg,
        color: roles.text,
        fontFamily: project.fonts.body,
      } as React.CSSProperties;

      return (
        <div
          className="ds-stage"
          data-project={project.id}
          data-mode={roles.mode}
          data-input={input}
          style={style}
        >
          {inCanvas && (
            <span className="ds-stage__caption">
              {project.name} · {roles.mode}{fellBack ? ' (only mode)' : ''} · {input}
            </span>
          )}
          <LookProvider look={look}><Story /></LookProvider>
        </div>
      );
    },
  ],
};

export default preview;
