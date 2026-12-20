import type { Meta, StoryObj } from '@storybook/react';
import { InputControls } from './InputControls';

const meta: Meta<typeof InputControls> = {
  title: 'Foundations/Input & Controls',
  component: InputControls,
  parameters: { layout: 'padded' },
};
export default meta;
export const Overview: StoryObj<typeof InputControls> = {};
