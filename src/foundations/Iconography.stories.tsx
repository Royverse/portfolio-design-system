import type { Meta, StoryObj } from '@storybook/react';
import { Iconography } from './Iconography';
import { Icon } from '../icons/Icon';
import { ICON_PATHS } from '../icons/paths';

const meta: Meta<typeof Iconography> = {
  title: 'Foundations/Iconography',
  component: Iconography,
  parameters: { layout: 'padded' },
  argTypes: { size: { control: { type: 'range', min: 14, max: 48, step: 2 } } },
  args: { size: 24 },
};
export default meta;
type Story = StoryObj<typeof Iconography>;

export const Overview: Story = {};

/** A single icon, to try a name and size. */
export const SingleIcon: StoryObj<typeof Icon> = {
  render: args => <Icon {...args} />,
  args: { name: 'fly', size: 32, title: 'Fly' },
  argTypes: {
    name: { control: 'select', options: Object.keys(ICON_PATHS) },
    size: { control: { type: 'range', min: 14, max: 64, step: 2 } },
  },
};
