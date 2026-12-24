import type { Meta, StoryObj } from '@storybook/react';
import { fn, expect, within, userEvent } from '@storybook/test';
import { ThemePicker } from './ThemePicker';
import { withHubScope } from '../HubScope';

const meta: Meta<typeof ThemePicker> = {
  title: 'Hub/Season picker',
  component: ThemePicker,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  parameters: {
    docs: {
      description: {
        component:
          'Chooses the homepage\'s look: one of four seasons or Auto (the season in Cape Town), and the light: Auto (the visitor\'s clock), Day or Night. ' +
          'On a desktop it sits in the bottom-right corner and opens **upward**; on a phone it sits top-left and opens down.\n\n' +
          '| State | What changes |\n|---|---|\n' +
          '| Closed | A pill in `--panel` with the season\'s icon and name |\n' +
          '| Hover | Border turns `--accent`, the pill lifts 1px |\n' +
          '| Open | Chevron turns over; the panel shows the choices, the current one ringed in `--accent` |\n' +
          '| Focus | 2px `--accent` ring on the pill; 2px `--ink` ring round the focused choice |\n\n' +
          '**Keyboard.** Enter or Space opens it. The seasons and the lights are two radio groups, so Tab moves between the groups and the arrow keys move within one, ' +
          'choosing as they go (the page re-colours at once, so the choice is its own preview). Escape closes the panel and puts focus back on the pill. A click outside closes it too.\n\n' +
          '**Screen readers.** The pill\'s name says the season, the light and what it does: "Season: Summer, day. Change season", with `aria-expanded` and `aria-controls`. ' +
          'Each group is a `fieldset` with a `legend`. The radios are real inputs laid invisibly over each option, so the whole option is the hit area (48px tall for seasons).\n\n' +
          '**Source:** portfolio-v1 `src/components/ThemePicker.js` and `src/Assets/Menu.css`.',
      },
    },
  },
  args: { onChange: fn() },
  // Leave room for the panel on the side it opens towards.
  decorators: [(Story, ctx) => withHubScope(true, ctx.args.direction === 'down'
    ? { width: 'min(340px, 90vw)', paddingBottom: 390, display: 'flex' }
    : { width: 'min(340px, 90vw)', paddingTop: 390, display: 'flex', justifyContent: 'flex-end' })(Story)],
};
export default meta;
type Story = StoryObj<typeof ThemePicker>;

export const Closed: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole('button', { name: /Change season/ });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(c.getByRole('radio', { name: /Winter/ }));
    await expect(args.onChange).toHaveBeenCalledWith({ season: 'winter', light: 'auto' });
    await userEvent.click(c.getByRole('radio', { name: 'Night' }));
    await expect(args.onChange).toHaveBeenLastCalledWith({ season: 'winter', light: 'night' });
    // Escape closes it and gives focus back to the pill, which now names the choice.
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAccessibleName(/Winter, night/);
  },
};

export const Open: Story = { args: { defaultOpen: true } };
export const WinterNight: Story = { args: { defaultOpen: true, value: { season: 'winter', light: 'night' } } };

/** On a phone the pill sits top-left, so the panel opens downward. */
export const OpensDown: Story = {
  args: { defaultOpen: true, direction: 'down' },
};
