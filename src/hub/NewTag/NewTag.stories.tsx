import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { NewTag } from './NewTag';
import { HubScope, withHubScope } from '../HubScope';

const meta: Meta<typeof NewTag> = {
  title: 'Hub/NewTag',
  component: NewTag,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  decorators: [withHubScope()],
  parameters: {
    docs: {
      description: {
        component:
          'Flags something fresh. A quiet glass label: hairline frame, translucent fill, 3px corners and a slow-breathing dot (the dot holds still when the person prefers reduced motion). ' +
          'It replaced a solid orange pill that was louder than the content around it. ' +
          '**Source:** portfolio-v1 `src/Assets/Menu.css` (`.nav-new`) and `src/Assets/ChromaGrid.css` (`.thumb-new`). Use the Mode toolbar to see Autumn and Winter.',
      },
    },
  },
  argTypes: {
    context: { control: 'radio', options: ['surface', 'media'] },
    size: { control: 'radio', options: ['sm', 'md'] },
  },
};
export default meta;
type Story = StoryObj<typeof NewTag>;

/** On the menu, next to EXPERIMENTS. */
export const OnMenu: Story = { args: { context: 'surface' } };

/** On card artwork it needs its own tint to stay readable on bright images. */
export const OnArtwork: Story = {
  args: { context: 'media' },
  decorators: [
    Story => (
      <div style={{ display: 'flex', gap: 12 }}>
        {['linear-gradient(135deg,#f6d365,#fda085)', 'linear-gradient(135deg,#0b0c10,#1b2a41)', 'linear-gradient(135deg,#e0f7fa,#80deea)'].map(bg => (
          <div key={bg} style={{ background: bg, padding: 18, borderRadius: 10, minWidth: 96 }}>
            <Story />
          </div>
        ))}
      </div>
    ),
  ],
};

/** The featured card and the project modal use the larger size. */
export const FeaturedSize: Story = {
  args: { context: 'media', size: 'md' },
  decorators: [Story => <div style={{ background: '#111826', padding: 22, borderRadius: 10 }}><Story /></div>],
};

/** Both menu themes at once, regardless of the Mode toolbar. */
export const BothThemes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      {(['light', 'dark'] as const).map(mode => (
        <div key={mode} className="ds-stage" data-mode={mode} data-input="mouse" style={{ padding: 0, background: 'transparent' }}>
          <HubScope>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 18, letterSpacing: '0.22em', fontFamily: 'Syne, sans-serif', color: 'var(--ink-muted)' }}>EXPERIMENTS</span>
              <NewTag />
            </div>
            <div style={{ marginTop: 10, fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--ink-muted)' }}>{mode === 'light' ? 'Autumn' : 'Winter'}</div>
          </HubScope>
        </div>
      ))}
    </div>
  ),
};
