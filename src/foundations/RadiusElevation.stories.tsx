import type { Meta, StoryObj } from '@storybook/react';
import { RadiusElevation } from './RadiusElevation';

const meta: Meta<typeof RadiusElevation> = {
  title: 'Foundations/Radius & Elevation',
  component: RadiusElevation,
  parameters: { layout: 'padded' },
};
export default meta;
export const Overview: StoryObj<typeof RadiusElevation> = {};
