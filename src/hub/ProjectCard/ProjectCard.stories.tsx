import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { fn, expect, within, userEvent } from '@storybook/test';
import { ProjectCard } from './ProjectCard';
import { HUB_PROJECTS } from '../hubProjects';

const byName = (name: string) => {
  const p = HUB_PROJECTS.find(x => x.name === name);
  if (!p) throw new Error(`No hub project named ${name}`);
  return p;
};

const meta: Meta<typeof ProjectCard> = {
  title: 'Hub/ProjectCard',
  component: ProjectCard,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  parameters: {
    docs: {
      description: {
        component:
          'One project on the Experiments grid. The artwork is drawn live on a canvas from code (no images), pauses when scrolled out of view, and holds a still frame when the person prefers reduced motion. ' +
          '**Input behaviour:** with a mouse the card lifts and a spotlight follows the pointer; with touch there is no hover, so the arrow is always visible; with a keyboard or gamepad a cyan ring shows on focus and Enter or Space opens it. ' +
          'Switch the Input toolbar to compare. **Source:** portfolio-v1 `src/components/ChromaGrid.js` and `src/Assets/ChromaGrid.css`.',
      },
    },
  },
  args: { onSelect: fn(), active: true },
  // A card is as wide as its container, so give it one. A story can change it with parameters.cardWidth.
  decorators: [(Story, ctx) => <div style={{ width: ctx.parameters.cardWidth ?? 300 }}><Story /></div>],
  argTypes: { onSelect: { action: 'selected' } },
};
export default meta;
type Story = StoryObj<typeof ProjectCard>;

export const Default: Story = {
  args: { project: byName('Air Canvas AI') },
  play: async ({ canvasElement, args }) => {
    const card = within(canvasElement).getByRole('button', { name: /Air Canvas AI/ });
    await userEvent.tab();
    await expect(card).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onSelect).toHaveBeenCalledTimes(1);
    await userEvent.keyboard(' ');
    await expect(args.onSelect).toHaveBeenCalledTimes(2);
  },
};

/** The newest project gets the room, a gold frame glow and the New tag. */
export const Featured: Story = {
  args: { project: byName('Mother City') },
  parameters: { cardWidth: 420 },
};

/** Real name and category, drawn by the real art function. */
export const Overtone: Story = { args: { project: byName('Overtone') } };
export const Midnight: Story = { args: { project: byName('Midnight OS') } };
export const NotFinancialAdvice: Story = { args: { project: byName('not financial advice.') } };

/** Inactive cards stop drawing and leave the tab order, as when the overlay is closed. */
export const Inactive: Story = { args: { project: byName('ECHO'), active: false } };

const MODES: { mode: 'mouse' | 'touch' | 'keyboard' | 'gamepad'; says: string }[] = [
  { mode: 'mouse', says: 'Hover the card: it lifts, a spotlight follows the pointer and the arrow slides in.' },
  { mode: 'touch', says: 'No hover. The arrow is always visible and a tap opens the project.' },
  { mode: 'keyboard', says: 'Press Tab: a cyan ring appears on the card. Enter or Space opens it.' },
  { mode: 'gamepad', says: 'A controller moves focus without :focus-visible, so the same ring shows on plain :focus.' },
];

/** The same card under each input. This story ignores the Input toolbar and shows all four. */
export const InputModes: Story = {
  args: { project: byName('Air Canvas AI') },
  parameters: { cardWidth: 'auto' },
  render: args => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 22, width: 'min(1000px, 92vw)' }}>
      {MODES.map(m => (
        <figure key={m.mode} data-input={m.mode} style={{ margin: 0 }}>
          <figcaption style={{ font: "500 10px/1 'DM Mono', monospace", letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8, color: 'var(--project-muted-color)' }}>{m.mode}</figcaption>
          <ProjectCard {...args} />
          <p style={{ font: "400 12px/1.4 'Epilogue', sans-serif", color: 'var(--project-muted-color)', marginTop: 8 }}>{m.says}</p>
        </figure>
      ))}
    </div>
  ),
};
