import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { NewTag } from './NewTag';
import { HubScope, withHubScope } from '../HubScope';
import { LookProvider } from '../../brand/LookContext';
import { LOOKS, SEASON_NOTES, pairRatio } from '../../brand/seasons';

const meta: Meta<typeof NewTag> = {
  title: 'Hub/New tag',
  component: NewTag,
  tags: ['autodocs'],
  globals: { projectTheme: 'portfolio-v1' },
  decorators: [withHubScope()],
  parameters: {
    docs: {
      description: {
        component:
          'Flags the one newest thing. On the menu it is a small pill in the season\'s `--wash` with its text in `--on-soft`, and a dot that breathes slowly ' +
          '(it holds still with reduced motion). On card artwork it is silver on a deep navy tint, so it reads on any picture.\n\n' +
          '**Use it once.** The portfolio tags one project at a time, the newest; two tags mean neither is new.\n\n' +
          '**Accessibility.** The word "New" is real text inside the control it labels, so a screen reader reads "Experiments New". ' +
          'The dot is decoration (a pseudo-element). `--on-soft` on both ends of `--wash` is checked at 4.5:1 in all eight looks (see Foundations / Seasons).\n\n' +
          '**Source:** portfolio-v1 `src/Assets/Menu.css` (`.nav-new`) and `src/Assets/ChromaGrid.css` (`.thumb-new`).',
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

/** On the menu, next to EXPERIMENTS. Change the Look in the toolbar to see it follow the season. */
export const OnMenu: Story = {
  args: { context: 'surface' },
  render: args => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <span style={{ fontSize: 22, letterSpacing: '0.22em', fontFamily: 'Syne, sans-serif', color: 'var(--ink)' }}>EXPERIMENTS</span>
      <NewTag {...args} />
    </div>
  ),
};

/** On card artwork it needs its own tint to stay readable on bright images. */
export const OnArtwork: Story = {
  args: { context: 'media' },
  decorators: [
    Story => (
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {['linear-gradient(135deg,#f6d365,#fda085)', 'linear-gradient(135deg,#0b0c10,#1b2a41)', 'linear-gradient(135deg,#e0f7fa,#80deea)'].map(bg => (
          <div key={bg} style={{ background: bg, padding: 18, borderRadius: 10, minWidth: 96 }}>
            <Story />
          </div>
        ))}
      </div>
    ),
  ],
};

/** The featured card and the project window use the larger size. */
export const FeaturedSize: Story = {
  args: { context: 'media', size: 'md' },
  decorators: [Story => <div style={{ background: '#111826', padding: 22, borderRadius: 10 }}><Story /></div>],
};

/** All eight looks at once, whatever the toolbar says, with the contrast of its text on each end of the blend. */
export const AllLooks: Story = {
  parameters: { layout: 'padded' },
  decorators: [],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, width: 'min(920px, 100%)' }}>
      {LOOKS.map(l => (
        <LookProvider key={l.id} look={l}>
          <HubScope>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 15, letterSpacing: '0.2em', fontFamily: 'Syne, sans-serif', color: 'var(--ink)' }}>EXPERIMENTS</span>
              <NewTag />
            </div>
            <div style={{ marginTop: 12, fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--ink-muted)', textTransform: 'capitalize' }}>
              {SEASON_NOTES[l.season].label} {l.light} · {pairRatio(l, ['on-soft', 'soft-a']).toFixed(1)} / {pairRatio(l, ['on-soft', 'soft-b']).toFixed(1)}:1
            </div>
          </HubScope>
        </LookProvider>
      ))}
    </div>
  ),
};
