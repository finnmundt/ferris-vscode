// What he does when you click, drag or drop him, and while he walks.

import { art } from '../sprite.js';
import { front, frame, wave, arc, bothClaws, floaters } from './kit.js';
import { HEART } from './props.js';

/** Short responses to clicks. */
export const REACTIONS = [
  { id: 'pet', label: 'Petted', ms: 1600, say: '*happy crab noises*', run(p, t) {
    p.eyes = 'happy'; p.blush = true; p.mouth = 'grin'; p.bob = frame(t, 160);
    floaters(p, t, HEART, { count: 3, period: 1200 });
  } },
  { id: 'startle', label: 'Startled', ms: 1200, say: 'eek!', run(p, t) {
    p.dy = arc(t / 600, 12); p.eyes = 'wide'; p.mouth = 'open'; bothClaws(p, -1, -7, true);
    p.legs = p.dy < 0 ? (frame(t, 100) ? 'flail0' : 'flail1') : 'stand';
  } },
  { id: 'giggle', label: 'Giggling', ms: 1500, say: 'hehe, that tickles', run(p, t) {
    p.dx = wave(t, 140, 1); p.eyes = 'happy'; p.mouth = 'open'; bothClaws(p, 3, 2, false);
  } },
  { id: 'pinch', label: 'Pinching back', ms: 1400, say: 'snip!', run(p, t) {
    p.eyes = 'angry'; p.mouth = 'flat'; bothClaws(p, -2 - frame(t, 140), -4, frame(t, 140) === 0);
  } },
  { id: 'spin', label: 'Spinning', ms: 900, say: 'wooo', run(p, t) {
    p.dy = arc(t / 900, 14); p.turn = Math.floor(t / 110) % 4; p.legs = 'tuck';
    if (t > 880) p.turn = 0;
  } },
  { id: 'greet', label: 'Introducing himself', ms: 2600, say: 'I\'m Ferris, the Rust crab!', run(p, t) {
    p.clawR.y = -8 + wave(t, 420, 2); p.eyes = 'happy'; p.mouth = 'grin'; p.blush = true;
  } },
];

export const DIZZY = { id: 'dizzy', label: 'Dizzy', ms: 2400, say: 'too many borrows...', run(p, t) {
  p.eyes = 'dizzy'; p.mouth = 'wavy'; p.dx = wave(t, 700, 2); p.clawL.y = 2; p.clawR.y = 2;
  front(p, (b, f) => {
    for (let i = 0; i < 3; i++) {
      const a = t / 180 + (i * Math.PI * 2) / 3;
      art(b, ['.Y.', 'YWY', '.Y.'], f.cx - 1 + Math.cos(a) * 11, f.top - 3 + Math.sin(a) * 3);
    }
  });
} };

export const DRAGGED = { id: 'dragged', label: 'Picked up', ms: Infinity, run(p, t) {
  p.eyes = 'wide'; p.mouth = 'open';
  p.legs = frame(t, 110) ? 'flail0' : 'flail1';
  p.clawL.y = -5 + wave(t, 260, 3);
  p.clawR.y = -5 - wave(t, 260, 3);
} };

export const LANDING = { id: 'landing', label: 'Landing', ms: 500, run(p, t) {
  p.bob = t < 200 ? 3 : t < 350 ? 1 : 0;
  p.eyes = t < 200 ? 'closed' : 'open';
  p.clawL.y = t < 200 ? 4 : 0;
  p.clawR.y = t < 200 ? 4 : 0;
} };

export const WALK = { id: 'walk', label: 'Walking', ms: Infinity, run(p, t) {
  p.legs = frame(t, 160) ? 'walk0' : 'walk1';
  p.bob = frame(t, 160);
  p.clawL.y = frame(t, 320);
  p.clawR.y = 1 - frame(t, 320);
} };
