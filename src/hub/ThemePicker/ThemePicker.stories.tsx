import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { fn, expect, within, userEvent } from '@storybook/test';
import { ThemePicker } from './ThemePicker';
import { withHubScope } from '../HubScope';

const meta: Meta<typeof ThemePicker> = {
  title: 'Hub/ThemePicker',
  component: ThemePicker,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  parameters: {
    docs: {
      description: {
        component:
          'Switches the portfolio between Autumn (light), Winter (dark) and Auto, which follows the clock (light 6 am to 6 pm). ' +
          'The list opens **upward** because the control sits in the bottom-right corner, so give it room above. A click outside closes it. ' +
          '**Source:** portfolio-v1 `src/components/ThemePicker.js` and `src/Assets/Menu.css`.',
      },
    },
  },
  args: { onChange: fn(), value: 'auto' },
  argTypes: { value: { control: 'radio', options: ['auto', 'autumn', 'winter'] }, onChange: { action: 'changed' } },
  // Leave room above for the list, and keep the trigger at the right as in the corner of the page.
  decorators: [withHubScope(true, { width: 320, paddingTop: 230, display: 'flex', justifyContent: 'flex-end' })],
};
export default meta;
type Story = StoryObj<typeof ThemePicker>;

export const Closed: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole('button', { name: /Pick theme/ });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(c.getByRole('option', { name: /WINTER SNOW/ }));
    await expect(args.onChange).toHaveBeenCalledWith('winter');
    // Choosing closes the list and the trigger now names the choice.
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toHaveTextContent('WINTER SNOW');
  },
};

export const Open: Story = { args: { defaultOpen: true } };
export const WinterSelected: Story = { args: { defaultOpen: true, value: 'winter' } };
