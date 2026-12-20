import type { Meta, StoryObj } from '@storybook/react';
import { Typography } from './Typography';

const meta: Meta<typeof Typography> = {
  title: 'Foundations/Typography',
  component: Typography,
  parameters: { layout: 'padded' },
};
export default meta;
export const Overview: StoryObj<typeof Typography> = {};
