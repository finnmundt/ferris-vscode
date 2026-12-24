// How he looks while he is carried, shaken, thrown and landing, and while he walks. The brain starts these itself.

import { art } from '../sprite.js';
import { frame, wave, part, clamp01, arc, front, claws, flail, steps, squash, dots } from './kit.js';
import { SMALL } from './props.js';

const DUST = ['N', 'T'];

export const WALK = { id: 'walk', label: 'Walking', ms: Infinity, run(p, t) {
  steps(p, t, 160);
  p.bob = frame(t, 160);
  p.clawL.y = frame(t, 320);
  p.clawR.y = 1 - frame(t, 320);
} };

export const DRAGGED = { id: 'dragged', label: 'Picked up', ms: Infinity, say: 'put me down!', sayAt: 300, run(p, t) {
  p.eyes = 'wide'; p.mouth = 'open';
  flail(p, t, 110);
  p.clawL.y = -5 + wave(t, 260, 3);
  p.clawR.y = -5 - wave(t, 260, 3);
} };

/** The longer it goes on, the worse he feels; `t` counts from the first shake. */
export const SHAKEN = { id: 'shaken', label: 'Shaken', ms: Infinity, run(p, t) {
  const bad = t > 1000;
  const worse = t > 2400;
  p.eyes = bad ? 'dizzy' : 'wide';
  p.mouth = worse ? 'tongue' : bad ? 'wavy' : 'open';
  flail(p, t, worse ? 60 : 90);
  // his limbs cannot keep up with him
  p.clawL.y = wave(t, 170, bad ? 7 : 4); p.clawR.y = wave(t + 60, 170, bad ? 7 : 4);
  p.clawL.x = wave(t, 230, 2); p.clawR.x = -wave(t, 230, 2);
  if (worse) p.tint = { O: '#8fb53a', S: '#5f7d22', L: '#c3dd7a' };
  front(p, (b, f) => {
    if (bad) dots(b, 5, ['Y'], (i) => [f.cx - 0.5 + Math.cos(t / 130 + i * 1.257) * 13, f.top - 3 + Math.sin(t / 130 + i * 1.257) * 3]);
    // everything he had on him falls out
    if (worse) for (const side of [-1, 1]) {
      const u = part(t + side * 200, 800);
      art(b, SMALL, f.cx - 2 + side * (12 + u * 24), f.top + 6 + arc(u, 9) + u * 6);
    }
  });
} };

/** `motion` is where he is going, in px per second, whether there is room to tumble, and whether he slides. */
export const FLYING = { id: 'flying', label: 'Flying', ms: Infinity, run(p, t, motion = { vx: 500, vy: 200 }) {
  const { vx, vy, room, sliding } = motion;
  const ahead = Math.abs(vx) > 60 ? Math.sign(vx) : 0;
  const fast = Math.hypot(vx, vy);
  p.eyes = vy < -500 ? 'wide' : fast > 350 ? 'happy' : 'open';
  p.mouth = 'open';
  p.lookX = ahead;
  p.lookY = vy > 80 ? -1 : vy < -80 ? 1 : 0;
  if (room && fast > 600) {
    p.turn = (ahead || 1) * Math.floor(t / 90);
    p.legs = 'tuck';
    claws(p, 3, false);
    p.clawL.x = 4; p.clawR.x = 4;
    return;
  }
  if (sliding) {
    // on his bottom, claws ahead
    p.bob = 2; p.legs = 'tuck';
    claws(p, -3, true);
    front(p, (b, f) => dots(b, 5, DUST, (i) => [f.cx - ahead * (13 + i * 2 + frame(t, 60)), f.ground - 1 - ((i * 2 + frame(t, 60)) % 4)]));
    return;
  }
  // his claws trail behind: up when he falls, to the rear when he flies sideways
  flail(p, t, 130);
  const trail = Math.round(Math.max(-9, Math.min(6, vy / 80)));
  p.clawL.y = trail + (ahead > 0 ? 1 : 0); p.clawR.y = trail + (ahead < 0 ? 1 : 0);
  if (ahead > 0) p.clawR.x = 4;
  if (ahead < 0) p.clawL.x = 4;
} };

export const LANDING = { id: 'landing', label: 'Landing softly', ms: 500, run(p, t) {
  p.bob = t < 200 ? 3 : t < 350 ? 1 : 0;
  p.eyes = t < 200 ? 'closed' : 'open';
  claws(p, t < 200 ? 4 : 0);
} };

export const HARD_LANDING = { id: 'thud', label: 'Landing hard', ms: 1500, run(p, t) {
  if (t < 700) {
    squash(p, 0.45 * (1 - clamp01((t - 250) / 450)));
    p.eyes = 'closed'; p.mouth = 'wavy'; claws(p, 5);
  } else {
    // shakes it off
    p.dx = t < 1200 ? wave(t, 160, 1) : 0;
    p.eyes = t < 1200 ? 'closed' : 'open'; p.mouth = 'flat';
  }
  if (t < 600) front(p, (b, f) => dots(b, 14, DUST, (i) => {
    const side = i % 2 ? 1 : -1;
    return [f.cx + side * (12 + ((i * 5) % 7) * (t / 450)), f.ground - 1 - ((i * 3) % 5) * (t / 300) * (1 - t / 700)];
  }));
} };

export const DIZZY = { id: 'dizzy', label: 'Dizzy', ms: 2400, say: 'too many borrows...', run(p, t) {
  p.eyes = 'dizzy'; p.mouth = 'wavy'; p.dx = wave(t, 700, 2); claws(p, 2);
  front(p, (b, f) => {
    for (let i = 0; i < 3; i++) {
      const a = t / 180 + (i * Math.PI * 2) / 3;
      art(b, ['.Y.', 'YWY', '.Y.'], f.cx - 1 + Math.cos(a) * 11, f.top - 3 + Math.sin(a) * 3);
    }
  });
} };
