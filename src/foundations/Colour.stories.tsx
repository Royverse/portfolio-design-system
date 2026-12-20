import type { Meta, StoryObj } from '@storybook/react';
import { Colour } from './Colour';
import { PROJECT_LIST } from '../tokens/projects';

const meta: Meta<typeof Colour> = {
  title: 'Foundations/Colour',
  component: Colour,
  parameters: { layout: 'padded' },
  argTypes: { app: { control: 'select', options: ['all', ...PROJECT_LIST.map(p => p.id)] } },
  args: { app: 'all' },
};
export default meta;
type Story = StoryObj<typeof Colour>;

export const Overview: Story = {};
/** One app at a time, for a quick look at a single palette. */
export const MotherCity: Story = { args: { app: 'cape-town-simulation' } };
