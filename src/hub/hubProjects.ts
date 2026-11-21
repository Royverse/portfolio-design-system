/**
 * The 13 projects shown on the portfolio's Experiments grid.
 * Copied from portfolio-v1 src/components/WorkShowcase.js (the "projects" array); only the types are new.
 * "draw" is the procedural canvas artwork for the card (see cardArt.js).
 */
import {
  artMotherCity, artAirCanvas, artNFA, artMood, artAR, artOS, artLuminary,
  artEcho, artMilkyway, artColdWake, artOvertone, artAtelier,
} from './cardArt.js';
import type { DrawFn } from './cardArt.js';
import { drawWonderwave } from './wonderwaveArt.js';

export interface HubProject {
  num: string;
  name: string;
  sub: string;
  tag: string;
  desc: string;
  pills: string[];
  url: string;
  urlLabel?: string;
  sourceUrl?: string;
  accent: string;
  draw: DrawFn;
  note?: string;
  isNew?: boolean;
  featured?: boolean;
}

export const HUB_PROJECTS: HubProject[] = [
  {
    num: '13', name: 'Mother City', sub: 'Walk and fly through the real Cape Town',
    tag: 'Game · 3D World',
    desc: 'A love letter to Cape Town, built on its real terrain and satellite colour. Walk the Pipe Track, soar round Lion\'s Head and over the City Bowl, meet the people, find the food, and stand under two jets crossing the stadium roof, all at golden hour, right in your browser.',
    pills: ['Three.js', 'WebGL2', 'Inverse Kinematics', 'Copernicus DEM', 'Sentinel-2', 'OpenStreetMap', 'Web Audio API', 'MediaPipe Tasks'],
    url: 'https://roymootsana.art/cape-town/',
    urlLabel: 'Enter the city ↗',
    accent: '#FFB81C', draw: artMotherCity,
    note: 'A full 3D world, so the first load takes a moment.',
    isNew: true, featured: true
  },
  {
    num: '01', name: 'Air Canvas AI', sub: 'Gesture-controlled drawing',
    tag: 'AI · Vision',
    desc: 'An experiment in touchless creativity. Draw in mid-air through your webcam, with signal smoothing that turns a jittery sensor into a steady brush.',
    pills: ['MediaPipe Hands', 'Canvas 2D', 'Kalman Filter', 'Vite'],
    url: 'https://roymootsana.art/air-canvas/',
    sourceUrl: 'https://github.com/Royverse/air-canvas',
    accent: '#7F77DD', draw: artAirCanvas
  },
  {
    num: '02', name: 'not financial advice.', sub: 'Terminal stock dashboard',
    tag: 'AI · Finance',
    desc: 'Markets move on numbers and narratives. Enter a ticker and Gemini weighs live price action against social sentiment for one clear read on the room. For entertainment only, not financial advice.',
    pills: ['Next.js 15', 'Gemini 2.0', 'Alpha Vantage', 'Xpoz API', 'Supabase', 'Three.js'],
    url: 'https://notfinancialadvice.site/',
    accent: '#10B981', draw: artNFA
  },
  {
    num: '03', name: 'Mood Support', sub: 'Mood-lifting interface',
    tag: 'AI · Wellness',
    desc: 'Software is usually indifferent to how you feel. Here, the interface shifts its colour, pace and tone to meet your mood, paired with a quiet note from Gemini. An experiment, not a substitute for professional support.',
    pills: ['React', 'Gemini', 'Framer Motion', 'Serverless Functions'],
    url: 'https://roymootsana.art/mood-support/',
    accent: '#E11D48', draw: artMood,
    note: 'Runs on a free API tier, so replies can pause when it\'s busy.'
  },
  {
    num: '04', name: 'AR Portal', sub: 'Marker-based AR in the browser',
    tag: 'AR · 3D',
    desc: 'WebAR without the app-store friction. Point your phone at a printed marker and step through a doorway into a 360° space, right in the mobile browser.',
    pills: ['A-Frame', 'AR.js', 'Three.js', 'WebGL'],
    url: 'https://roymootsana.art/ar-portal/',
    sourceUrl: 'https://github.com/Royverse/AR-PORTAL',
    accent: '#06B6D4', draw: artAR
  },
  {
    num: '05', name: 'Midnight OS', sub: 'Browser-based OS interface',
    tag: 'Interface',
    desc: 'A tribute to desktop interfaces: a browser-based OS with draggable windows, a file browser, persistent notes and a working browser.',
    pills: ['Next.js 16', 'React 19', 'LocalStorage'],
    url: 'https://roymootsana.art/midnight-os/',
    accent: '#94A3B8', draw: artOS
  },
  {
    num: '06', name: 'LUMINARY', sub: 'Superhero flight engine',
    tag: 'Game · 3D',
    desc: 'I wanted flight in the browser to feel earned, not animated. Every bank, dive, cape ripple and rush of wind is simulated and synthesised live.',
    pills: ['Three.js', 'WebGL', 'Verlet Physics', 'Web Audio API'],
    url: 'https://roymootsana.art/luminary/',
    sourceUrl: 'https://github.com/Royverse/luminary',
    accent: '#0D9488', draw: artLuminary
  },
  {
    num: '07', name: 'Wonderwave', sub: 'Gesture-controlled spellcasting',
    tag: 'AI · Vision',
    desc: 'Telekinesis in the browser. Use your hand on webcam to lift, pull and throw objects in 3D, with physics that give every gesture weight.',
    pills: ['MediaPipe Tasks', 'Three.js', 'TypeScript', 'Vite'],
    url: 'https://roymootsana.art/wonderwave/',
    sourceUrl: 'https://github.com/Royverse/wand-wave',
    accent: '#2DD4BF', draw: drawWonderwave
  },
  {
    num: '08', name: 'ECHO', sub: 'Voice-controlled 3D robot sandbox',
    tag: 'AI · Voice',
    desc: 'A study in natural-language control. Speak to a 3D robot in plain English and watch it plan and act out your instructions, handling quick commands locally and nuanced ones through Gemini.',
    pills: ['Three.js', 'Web Speech API', 'Gemini 2.5 Flash', 'Web Audio API'],
    url: 'https://roymootsana.art/echo/',
    sourceUrl: 'https://github.com/Royverse/echo',
    accent: '#A855F7', draw: artEcho
  },
  {
    num: '09', name: 'milkyway.ai', sub: 'A star map of NVIDIA\'s AI models',
    tag: 'AI · Dev Tools',
    desc: 'Choosing an AI model shouldn’t feel like reading a spreadsheet. I mapped NVIDIA NIM’s models as an interactive galaxy where you can test them side by side. Independent project, not affiliated with NVIDIA.',
    pills: ['React 18', 'Vite', 'NVIDIA NIM', 'SSE Streaming', 'Canvas 2D'],
    url: 'https://roymootsana.art/milkyway/',
    accent: '#3B82F6', draw: artMilkyway
  },
  {
    num: '10', name: 'Cold Wake', sub: 'Zero-asset WebGL2 survival game',
    tag: 'Game · WebGL2',
    desc: 'A constraint challenge: build a tense underwater survival game with zero image, model or audio files. Every frame of cracking ice and every muffled sound is generated in code.',
    pills: ['WebGL2', 'GLSL Shaders', 'Web Audio API'],
    url: 'https://roymootsana.art/cold-wake/',
    sourceUrl: 'https://github.com/Royverse/cold-wake',
    accent: '#38BDF8', draw: artColdWake
  },
  {
    num: '11', name: 'Overtone', sub: 'Piano and hand-conducted orchestra',
    tag: 'AI · Music',
    desc: 'As a pianist, I wanted to see the theory inside the music. Play the keys to watch strings resonate and chords name themselves, or step back and conduct a synthesised orchestra by hand.',
    pills: ['Web Audio API', 'Web Workers', 'MediaPipe Tasks', 'Web MIDI', 'Vanilla JS'],
    url: 'https://roymootsana.art/overtone/',
    sourceUrl: 'https://github.com/Royverse/piano',
    accent: '#F59E0B', draw: artOvertone
  },
  {
    num: '12', name: "Roy's Atelier Studio (Pro)", sub: 'Spatial instruments & 14-bit WebMIDI studio bridge',
    tag: 'Commercial · Pro Audio',
    desc: 'Play 5 unobtainable world instruments (Theremin, Cristal Baschet, Swiss Handpan, Ondes Martenot & Laser Harp) in mid-air via 60fps 1-Euro webcam kinematics. Features a 14-bit WebMIDI DAW bridge with 1-click [SOLO MAP] for Ableton, FL Studio, Bitwig & Logic, musical scale quantizer, and 32-bit float WAV stem recorder.',
    pills: ['Three.js', 'MediaPipe 1-Euro', 'WebMIDI Bridge', 'Scale Quantizer', 'Stem Recorder', 'Commercial Pro'],
    url: 'https://roymootsana.art/atelier/',
    urlLabel: 'Open Studio (Pro) ↗',
    accent: '#D97706', draw: artAtelier
  }
];
