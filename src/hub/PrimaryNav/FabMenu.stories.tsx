import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { fn, expect, within, userEvent } from '@storybook/test';
import { FabMenu } from './FabMenu';
import { HubScope } from '../HubScope';

const meta: Meta<typeof FabMenu> = {
  title: 'Hub/FabMenu',
  component: FabMenu,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1', inputMode: 'touch' },
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'phone' },
    docs: {
      description: {
        component:
          'The phone menu. A 64px round accent button sits bottom-right where a thumb rests; it turns into a cross and a list of pills fans out above it while the page dims behind. ' +
          'Tapping a pill navigates and closes the list. **Source:** portfolio-v1 `src/MenuScreen.js` (mobile-only block) and `src/Assets/Menu.css`.',
      },
    },
  },
  args: { onNavigate: fn() },
  argTypes: { onNavigate: { action: 'navigate' } },
  decorators: [
    Story => (
      // A transformed ancestor becomes the containing block for the menu's fixed-position parts,
      // so the button sits in the frame instead of the whole canvas.
      <HubScope panel={false} style={{ background: 'var(--bg)' }}>
        <div style={{ position: 'relative', transform: 'translateZ(0)', height: 560, maxWidth: 420, margin: '0 auto', overflow: 'hidden' }}>
          <Story />
        </div>
      </HubScope>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof FabMenu>;

export const Closed: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement);
    const button = c.getByRole('button', { name: 'Toggle menu' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(c.getByRole('button', { name: /EXPERIMENTS/ }));
    await expect(args.onNavigate).toHaveBeenCalledWith('AI LABS');
    // Choosing an item closes the list.
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  },
};

export const Open: Story = { args: { defaultOpen: true } };
