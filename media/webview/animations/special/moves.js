// Waves, dances and acrobatics.

import { frame, wave, clamp01, arc, happy, bothClaws, floaters } from '../kit.js';
import { NOTE } from '../props.js';

export default [
  { id: 'wave', label: 'Waving', ms: 2600, say: 'Hi! I\'m Ferris!', run(p, t) {
    p.clawR.y = -8 + wave(t, 420, 2);
    p.clawR.x = -wave(t, 420, 1);
    p.eyes = 'happy';
    p.mouth = 'grin';
  } },
  { id: 'snap', label: 'Claw snapping', ms: 2400, say: 'clack clack', run(p, t) {
    bothClaws(p, 0, -5, frame(t, 220) === 0);
    p.bob = frame(t, 220);
  } },
  { id: 'cheer', label: 'Cheering', ms: 2400, say: '0 warnings!!', run(p, t) {
    bothClaws(p, 0, -9 - frame(t, 200), true);
    p.dy = arc((t % 600) / 600, 3);
    p.eyes = 'happy';
    p.mouth = 'open';
  } },
  { id: 'dance', label: 'Dancing', ms: 4000, run(p, t) {
    const beat = frame(t, 320, 4);
    p.dx = [-2, 0, 2, 0][beat];
    p.bob = beat % 2;
    p.clawL.y = beat < 2 ? -8 : 1;
    p.clawR.y = beat < 2 ? 1 : -8;
    p.legs = beat % 2 ? 'walk0' : 'walk1';
    p.eyes = 'happy';
    floaters(p, t, NOTE, { spread: 34 });
  } },
  { id: 'hop', label: 'Hopping', ms: 2100, run(p, t) {
    const u = (t % 700) / 700;
    p.dy = arc((u - 0.2) / 0.8, 9);
    p.bob = u < 0.2 ? 2 : 0;
    p.legs = p.dy < -2 ? 'tuck' : 'stand';
    p.eyes = p.dy < -5 ? 'happy' : 'open';
  } },
  { id: 'backflip', label: 'Backflip', ms: 1600, say: 'watch this', run(p, t) {
    const u = clamp01((t - 400) / 800);
    p.bob = t < 400 ? 2 : 0;
    p.dy = arc(u, 18);
    p.turn = u > 0 && u < 1 ? -Math.floor(u * 4) : 0;
    p.legs = p.dy < 0 ? 'tuck' : 'stand';
    if (t > 1200) { p.eyes = 'happy'; p.mouth = 'grin'; bothClaws(p, 0, -6); }
  } },
  { id: 'cartwheel', label: 'Cartwheels', ms: 5000,
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: Math.abs(Math.sin(u * Math.PI * 10)) * 0.08 }),
    run(p, t) {
      p.turn = t > 4800 ? 0 : (t < 2500 ? 1 : -1) * Math.floor(t / 160);
      p.legs = 'tuck';
      happy(p);
    } },
];
