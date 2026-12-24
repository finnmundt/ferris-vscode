// Short answers to a click. `spin` is kept for the double click, `startle` also wakes him up.

import { frame, wave, arc, happy, bothClaws, floaters } from './kit.js';
import { HEART } from './props.js';

export default [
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
    p.clawR.y = -8 + wave(t, 420, 2); happy(p); p.blush = true;
  } },
];
