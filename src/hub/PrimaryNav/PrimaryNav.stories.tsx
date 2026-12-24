import type { Meta, StoryObj } from '@storybook/react';
import { fn, expect, within, userEvent } from '@storybook/test';
import { PrimaryNav } from './PrimaryNav';
import { withHubScope } from '../HubScope';

const meta: Meta<typeof PrimaryNav> = {
  title: 'Hub/Menu',
  component: PrimaryNav,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  decorators: [withHubScope(true, { minWidth: 'min(460px, 86vw)' })],
  parameters: {
    docs: {
      description: {
        component:
          'The homepage is a minimal game menu, and this is its list. One marker, a short bar running from `--accent` into `--soft-a`, ' +
          'slides to whatever is picked, and the picked label steps 7px right. It moves on a 0.38s glide (`cubic-bezier(0.22, 1, 0.36, 1)`).\n\n' +
          '| State | What changes |\n|---|---|\n' +
          '| Rest | Label in `--ink-muted` |\n' +
          '| Picked (pointer over, focus, or arrow key) | Marker slides to the row; label turns `--ink` and moves 7px |\n' +
          '| Pressed | Opens the view. Experiments opens with a lightning strike, unless the person prefers reduced motion |\n' +
          '| Reduced motion | The marker and label jump instead of gliding |\n\n' +
          '**Keyboard.** Tab moves through the three items; ↑ and ↓ move the marker and the focus, wrapping at the ends; Enter opens. ' +
          'The ↑ ↓ ↵ hint is hidden from screen readers (it repeats what the keys already do) and from touch screens.\n\n' +
          '**Screen readers.** A `nav` landmark of three real buttons. The New tag is text inside its button, so it is read with the label. ' +
          'The marker is decoration (`aria-hidden`). Focus keeps the browser\'s own ring; the marker is an extra cue, not a replacement.\n\n' +
          'Below 768px the same three items become the round **FabMenu**. **Source:** portfolio-v1 `src/MenuScreen.js` and `src/Assets/Menu.css`.',
      },
    },
  },
  args: { onOpen: fn() },
  argTypes: { onOpen: { action: 'open' }, defaultPicked: { control: { type: 'range', min: 0, max: 2 } } },
};
export default meta;
type Story = StoryObj<typeof PrimaryNav>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Main' });
    const [experience, experiments, skills] = within(nav).getAllByRole('button');
    // Focus the first item, then walk with the arrow keys as in a game.
    experience.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(experiments).toHaveFocus();
    await expect(experiments).toHaveClass('is-picked');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expect(experience).toHaveFocus(); // it wraps
    await userEvent.keyboard('{ArrowUp}');
    await expect(skills).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onOpen).toHaveBeenCalledWith('SKILLS');
  },
};

export const ListOnly: Story = { args: { showHeading: false } };

/** With nothing new to point at, the tag goes. */
export const NoNewTag: Story = {
  args: {
    showHeading: false,
    items: [
      { id: 'PROFESSIONAL', label: 'EXPERIENCE' },
      { id: 'AI LABS', label: 'EXPERIMENTS' },
      { id: 'SKILLS', label: 'CORE COMPETENCIES' },
    ],
  },
};
