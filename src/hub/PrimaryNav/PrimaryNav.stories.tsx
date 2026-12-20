import type { Meta, StoryObj } from '@storybook/react';
import { fn, expect, within, userEvent } from '@storybook/test';
import { PrimaryNav } from './PrimaryNav';
import { withHubScope } from '../HubScope';

const meta: Meta<typeof PrimaryNav> = {
  title: 'Hub/PrimaryNav',
  component: PrimaryNav,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  decorators: [withHubScope(true, { minWidth: 360 })],
  parameters: {
    docs: {
      description: {
        component:
          'The desktop menu. A thin bar left of each label fills with the accent on the active row and at half strength on hover or keyboard focus. The New tag marks Experiments. ' +
          'Below 768px the same three items become the round **FabMenu** button. **Source:** portfolio-v1 `src/MenuScreen.js` and `src/Assets/Menu.css`.',
      },
    },
  },
  args: { onNavigate: fn(), activeId: 'AI LABS' },
  argTypes: { onNavigate: { action: 'navigate' }, activeId: { control: 'select', options: ['EXPERIENCE', 'AI LABS', 'SKILLS'] } },
};
export default meta;
type Story = StoryObj<typeof PrimaryNav>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Primary' });
    const experience = within(nav).getByRole('button', { name: /EXPERIENCE/ });
    await userEvent.click(experience);
    await expect(args.onNavigate).toHaveBeenCalledWith('EXPERIENCE');
    // The active row is announced, not just coloured.
    await expect(within(nav).getByRole('button', { name: /EXPERIMENTS/ })).toHaveAttribute('aria-current', 'page');
  },
};

export const ListOnly: Story = { args: { showHeading: false } };

export const NoNewTag: Story = {
  args: {
    showHeading: false,
    items: [
      { id: 'EXPERIENCE', label: 'EXPERIENCE' },
      { id: 'AI LABS', label: 'EXPERIMENTS' },
      { id: 'SKILLS', label: 'CORE COMPETENCIES' },
    ],
  },
};
