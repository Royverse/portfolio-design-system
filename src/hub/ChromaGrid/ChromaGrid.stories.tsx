import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ChromaGrid } from './ChromaGrid';
import { HUB_PROJECTS } from '../hubProjects';

const meta: Meta<typeof ChromaGrid> = {
  title: 'Hub/ChromaGrid',
  component: ChromaGrid,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The Experiments grid: 13 projects, one featured. **Layout:** four columns above 1100px, three up to 1100px, two up to 850px and one up to 520px (each breakpoint is inclusive). The featured card spans two columns and two rows; from 850px down it spans one row, and on a phone it is a single column like the rest. ' +
          '**Input:** with a mouse everything rests in greyscale and colour follows the pointer; with touch there is no spotlight and every card shows in colour; with a keyboard the spotlight jumps to the focused card. ' +
          'Use the viewport toolbar (or the stories below) to see each step. **Source:** portfolio-v1 `src/components/ChromaGrid.js`.',
      },
    },
  },
  args: { items: HUB_PROJECTS, onSelect: fn() },
  argTypes: {
    radius: { control: { type: 'range', min: 120, max: 520, step: 20 } },
    damping: { control: { type: 'range', min: 0.05, max: 1.2, step: 0.05 } },
    fadeOut: { control: { type: 'range', min: 0.1, max: 1.5, step: 0.1 } },
    onSelect: { action: 'selected' },
  },
};
export default meta;
type Story = StoryObj<typeof ChromaGrid>;

/** 1440 wide: four columns. */
export const Desktop: Story = { parameters: { viewport: { defaultViewport: 'desktop' } } };
/** 1100 wide: three columns. The breakpoint is inclusive, so four columns need more than 1100px. */
export const Laptop: Story = { parameters: { viewport: { defaultViewport: 'laptop' } } };
/** 850 wide: two columns (also inclusive). The featured card spans the full width, one row tall. */
export const NarrowLaptop: Story = { parameters: { viewport: { defaultViewport: 'grid2' } } };
/** 768 wide. */
export const Tablet: Story = { parameters: { viewport: { defaultViewport: 'tablet' } } };
/** 375 wide: one column, cards shown in full colour (touch). */
export const Phone: Story = {
  parameters: { viewport: { defaultViewport: 'phone' } },
  globals: { inputMode: 'touch' },
};
/** The same grid driven from the keyboard: press Tab and watch the spotlight follow focus. */
export const KeyboardOnly: Story = {
  parameters: { viewport: { defaultViewport: 'desktop' } },
  globals: { inputMode: 'keyboard' },
};
