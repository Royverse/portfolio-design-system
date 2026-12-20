import type { Meta, StoryObj } from '@storybook/react';
import { Layout } from './Layout';

const meta: Meta<typeof Layout> = {
  title: 'Foundations/Layout & Breakpoints',
  component: Layout,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof Layout>;

export const Overview: Story = {};
/** The same page on a phone: tables scroll sideways inside their frame. */
export const OnPhone: Story = { parameters: { viewport: { defaultViewport: 'phone' } } };
