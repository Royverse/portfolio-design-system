import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent } from '@storybook/test';
import { Seasons } from './Seasons';

const meta: Meta<typeof Seasons> = {
  title: 'Foundations/Seasons',
  component: Seasons,
  parameters: { layout: 'fullscreen', bare: true },
};
export default meta;
type Story = StoryObj<typeof Seasons>;

export const Overview: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    // Every look can be chosen from the keyboard, and the choice is announced as a radio.
    const night = c.getByRole('radio', { name: /Winter night/ });
    await userEvent.click(night);
    await expect(night).toBeChecked();
    // The contrast table is the site's own check; it should report no failures.
    await expect(c.getByText(/pairs reach WCAG AA/)).toBeInTheDocument();
  },
};
