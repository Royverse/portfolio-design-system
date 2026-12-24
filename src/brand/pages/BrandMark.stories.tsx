import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent, fireEvent } from '@storybook/test';
import { BrandMark } from './BrandMark';

const meta: Meta<typeof BrandMark> = {
  title: 'Foundations/Brand mark',
  component: BrandMark,
  parameters: { layout: 'fullscreen', bare: true },
};
export default meta;
type Story = StoryObj<typeof BrandMark>;

export const Overview: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('radio', { name: 'TOUCHLINE' }));
    const scrub = c.getByRole('slider', { name: /TOUCHLINE/ });
    fireEvent.change(scrub, { target: { value: '2600' } });
    await expect(scrub).toHaveAttribute('aria-valuetext', expect.stringMatching(/motif/));
  },
};
