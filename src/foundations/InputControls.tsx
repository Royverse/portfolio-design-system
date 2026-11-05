import React from 'react';
import './foundations.css';
import { PROJECT_LIST, INPUT_LABELS } from '../tokens/projects';
import type { InputKind } from '../tokens/projects';

const KINDS: InputKind[] = ['mouse', 'touch', 'keyboard', 'gamepad', 'hand', 'face', 'voice', 'midi', 'camera', 'motion'];

/** From Mother City's README, "Controls". */
const MATRIX: [string, string, string, string][] = [
  ['Walk or run', 'WASD, or ↑ ↓ on their own (C toggles walk)', 'Left thumb: a light push walks, a full push runs', 'Left stick (press it to toggle walk)'],
  ['Look', 'Mouse (click to lock) or right-drag · ← → turn · ↑ ↓ tilt', 'Drag anywhere else', 'Right stick'],
  ['Camera distance', 'Wheel, trackpad scroll or pinch · - and =', 'Pinch', 'Press the right stick'],
  ['Sprint', 'Shift', 'Run', 'RT / RB'],
  ['Jump, paraglide', 'Space', 'Jump, then Glide', 'A'],
  ['Take off', 'Double-tap Space (or V)', 'Fly (or double-tap Jump)', 'LB'],
  ['Land', 'Q (Space cancels)', 'Land (tap again to stay up)', 'B'],
  ['In flight', 'W flies where you look · Space up · X down · Shift boost', 'Left thumb flies and turns · right thumb aims · Up · Down · Boost', 'Stick · A up · LT down · RT boost'],
  ['Interact', 'F', 'Tap the prompt', 'X'],
  ['Wave', 'E', 'Wave', 'Y'],
  ['Map, journal', 'M / J', 'Tap the minimap / book button', 'D-pad up / down'],
  ['Photo mode, menu', 'P / Esc', 'Menu', 'D-pad right / Start'],
  ['Menus', 'Tab, Enter, Esc', 'Tap', 'D-pad moves · A presses · B backs out · right stick scrolls'],
];

const PRINCIPLES: { title: string; body: React.ReactNode; source: string }[] = [
  {
    title: 'The device follows the hand',
    body: 'On-screen help and thumb controls switch to whatever was used last, so a touchscreen laptop, an iPad with a keyboard or a phone with a controller all just work. Nothing asks the person to pick a mode.',
    source: 'Mother City',
  },
  {
    title: 'Hover only where hovering exists',
    body: <>Lift and spotlight effects sit behind <code>@media (hover: hover)</code>, because on touch <code>:hover</code> latches after a tap. Where there is no hover, the affordance (the ↗ arrow on a card) is always shown instead.</>,
    source: 'Portfolio hub',
  },
  {
    title: 'Touch gets colour, not a spotlight',
    body: 'A finger cannot steer a spotlight, so the greyscale-until-pointed-at treatment is dropped and every card is shown in full colour. Touch pointers are ignored by the spotlight handler.',
    source: 'Portfolio hub',
  },
  {
    title: 'Keyboard and controller always see where they are',
    body: <>The hub draws an inset cyan ring (inset, because a scrolling grid would clip an outline). Mother City draws a 3px outline on <code>:focus-visible</code>, and shows the same ring on plain <code>:focus</code> when a gamepad is driving.</>,
    source: 'Hub and Mother City',
  },
  {
    title: 'Motion is optional',
    body: <>All {PROJECT_LIST.length} apps have a <code>prefers-reduced-motion</code> rule. Animated card art holds a still frame, and the New tag's dot stops breathing.</>,
    source: 'Every app',
  },
];

export const InputControls: React.FC = () => (
  <div className="fd">
    <h1>Input and controls</h1>
    <p className="lede">
      These apps are used with a mouse, a finger, a keyboard, a controller, a webcam and sometimes a voice. The design rules below are the ones the apps already follow.
    </p>
    <p className="note">
      <strong>Try it:</strong> the <em>Input</em> toolbar above switches the stage between mouse, touch, keyboard and gamepad. The Hub components (ProjectCard, ChromaGrid) change hover, spotlight and focus behaviour to match. In the apps these are media queries; here the toolbar flips the same rules.
    </p>

    <h2>Principles</h2>
    <div className="grid grid--2">
      {PRINCIPLES.map(p => (
        <div key={p.title} className="panel">
          <h3>{p.title}</h3>
          <p className="note" style={{ margin: '0 0 8px' }}>{p.body}</p>
          <span className="tag">{p.source}</span>
        </div>
      ))}
    </div>

    <h2>What each app handles</h2>
    <p className="note">Found in each app's source (an event handler or browser API for that input). A filled dot means the app handles it.</p>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Inputs each app handles">
      <table>
        <thead>
          <tr>
            <th>App</th>
            {KINDS.map(k => <th key={k} style={{ textAlign: 'center' }}>{INPUT_LABELS[k]}</th>)}
          </tr>
        </thead>
        <tbody>
          {PROJECT_LIST.map(p => (
            <tr key={p.id}>
              <td style={{ whiteSpace: 'nowrap' }}>{p.name}</td>
              {KINDS.map(k => (
                <td key={k} style={{ textAlign: 'center' }}>
                  {p.inputs.includes(k)
                    ? <span className="dot" role="img" aria-label="yes" />
                    : <span className="dot dot--off" role="img" aria-label="no" />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2>The fullest example: Mother City</h2>
    <p className="note">One set of actions, three ways to perform them. The on-screen hints show the real key caps, W, A, S, D, Q, E, F and X stay in place on any keyboard layout, and browser shortcuts never reach the game. Hand tracking (webcam, on device) works like a self-centring joystick: raise a hand to take off, lean it to turn.</p>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Mother City controls by input">
      <table>
        <thead><tr><th>Action</th><th>Keyboard and mouse</th><th>Touch</th><th>Gamepad</th></tr></thead>
        <tbody>
          {MATRIX.map(r => (
            <tr key={r[0]}>
              <td style={{ whiteSpace: 'nowrap' }}><strong style={{ fontWeight: 600 }}>{r[0]}</strong></td>
              <td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="note" style={{ marginTop: 10 }}>Fly and Land are on screen at all times: a dock on desktop and the gold thumb button on a phone. Source: Mother City README.</p>
  </div>
);
