// The quiet repertoire Ferris uses almost all of the time: small movements only, nothing that
// pulls the eye away from code.

import { set, line } from '../sprite.js';
import { frame, claws, busy } from './kit.js';

/** Slow breathing and the odd blink: the base under every calm animation. */
export function breathe(p, t) {
  p.bob = frame(t, 1200);
  p.clawL.y = frame(t + 480, 1200);
  p.clawR.y = frame(t + 480, 1200);
  if (t % 4320 >= 4080) p.eyes = 'closed';
}

const EVERY = 240; // ms between two pictures at least, so he hardly ever has to wake up

/** While nobody is working in this window: hardly a new picture. Not one of the idles he picks from. */
export const STILL = { id: 'still', label: 'Sitting still', ms: 14400, every: EVERY, run(p, t) {
  p.bob = 1;
  if (t % 7200 >= 6960) p.eyes = 'closed';
} };

const calm = (id, label, ms, run) => ({ id, label, ms, every: EVERY, run(p, t) { breathe(p, t); run?.(p, t); } });

export default [
  calm('breathe', 'Just breathing', 9000),
  calm('blink', 'Blinking', 6000, (p, t) => {
    if ([6, 8, 18].includes(Math.floor(t / EVERY))) p.eyes = 'closed';
  }),
  calm('look', 'Looking around', 8000, (p, t) => {
    p.lookX = [0, -1, -1, 0, 0, 1, 1, 0][Math.floor(t / 1000)] || 0;
  }),
  calm('code', 'Peeking at your code', 9000, (p, t) => {
    if (t > 1500 && t < 7000) { p.lookX = -1; p.lookY = -1; }
    if (t > 4000 && t < 5500) p.mouth = 'flat';
  }),
  calm('terminal', 'Watching the terminal', 8000, (p, t) => {
    if (t > 1200 && t < 6500) p.lookY = 1;
  }),
  calm('tap', 'Tapping a claw', 7000, (p, t) => {
    p.clawR.open = !(t > 1500 && t < 5500 && frame(t, 480));
  }),
  calm('feet', 'Shuffling his feet', 6000, (p, t) => {
    if (t > 1000 && t < 5000) p.legs = ['walk0', 'stand', 'walk1', 'stand'][frame(t, 480, 4)];
  }),
  calm('sit', 'Sitting down', 14000, (p, t) => {
    if (t > 600 && t < 13000) { p.bob = 2 + frame(t, 1440); p.legs = 'tuck'; p.dy = 2; claws(p, 3); }
  }),
  calm('sway', 'Swaying', 9000, (p, t) => {
    p.dx = Math.round(Math.sin(t / 900));
    p.eyes = t > 2000 && t < 7000 ? 'happy' : p.eyes;
  }),
  calm('rub', 'Cleaning his claws', 7000, (p, t) => {
    if (t > 900 && t < 6000) busy(p, t, 480);
  }),
  calm('ponder', 'Pondering', 9000, (p, t) => {
    if (t < 800 || t > 8000) return;
    p.clawL.x = 6; p.clawL.y = 4; p.clawL.open = false;
    p.lookX = 1; p.lookY = -1; p.mouth = 'flat';
  }),
  calm('content', 'Feeling content', 7000, (p, t) => {
    if (t > 1500 && t < 5500) { p.eyes = 'happy'; p.blush = true; }
  }),
  calm('stretch', 'A small stretch', 5000, (p, t) => {
    if (t > 1200 && t < 3200) { claws(p, -4); p.eyes = 'closed'; p.bob = -1; }
  }),
  calm('drowsy', 'Getting drowsy', 12000, (p, t) => {
    if (t > 2000 && t < 9500) { p.eyes = t % 3000 > 2300 ? 'closed' : 'half'; p.mouth = 'flat'; p.bob = 1 + frame(t, 1500); }
    if (t > 9500 && t < 10000) p.eyes = 'wide';
  }),
  calm('whistle', 'Whistling quietly', 7000, (p, t) => {
    if (t < 1000 || t > 5800) return;
    p.mouth = 'open'; p.eyes = 'half'; p.lookX = 1;
    p.front.push((b, f) => {
      const x = f.cx + 8 + frame(t, 720, 3);
      line(b, x, f.top + 4, x, f.top + 7, 'N');
      set(b, x - 1, f.top + 7, 'N');
    });
  }),
];
