import type { Meta, StoryObj } from '@storybook/react';
import { TechPill, TechPillList } from './TechPill';
import { withHubScope } from '../HubScope';
import { HUB_PROJECTS } from '../hubProjects';

const meta: Meta<typeof TechPill> = {
  title: 'Hub/TechPill',
  component: TechPill,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  // The modal is always dark glass, so the pill is drawn for a dark surface.
  decorators: [withHubScope(false, { background: '#0e1117', padding: 22, borderRadius: 12, maxWidth: 420 })],
  parameters: {
    docs: {
      description: {
        component:
          'A technology label in the project modal. Mono, uppercase, 9.5px, fully rounded, on a barely-there white wash. ' +
          '**Source:** portfolio-v1 `src/Assets/WorkShowcase.css` (`.m-pill`).',
      },
    },
  },
  args: { children: 'Three.js' },
};
export default meta;
type Story = StoryObj<typeof TechPill>;

export const Single: Story = {};

export const MotherCity: StoryObj<typeof TechPillList> = {
  render: () => <TechPillList items={HUB_PROJECTS[0].pills} />,
};
