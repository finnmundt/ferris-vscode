// Sport and wheels.

import { art, rect, set, line, GROUND } from '../../sprite.js';
import { front, back, frame, wave, clamp01, happy, claws, bothClaws, ball } from '../kit.js';

const DUMBBELL = ['DD..........DD', 'DDNNNNNNNNNNDD', 'DD..........DD'];
const HOOP = ['RRRRRRR', 'W.W.W.W', '.W.W.W.', '..W.W..'];
const BAG = ['..N..', '..N..', '.RRR.', 'RRRRR', 'RRRRR', 'RRRRR', '.RRR.'];

export default [
  { id: 'weights', label: 'Lifting weights', ms: 4200, say: 'getting stronger typed', run(p, t) {
    const up = frame(t, 700);
    bothClaws(p, 3, up ? -10 : -3, false);
    p.bob = up ? -1 : 2;
    p.eyes = up ? 'open' : 'closed';
    p.mouth = up ? 'grin' : 'wavy';
    front(p, (b, f) => {
      const y = f.top + (up ? -10 : -3);
      art(b, DUMBBELL, f.cx - 20, y);
      art(b, DUMBBELL, f.cx + 6, y);
      line(b, f.cx - 8, y + 1, f.cx + 7, y + 1, 'N');
    });
  } },
  { id: 'pushups', label: 'Push-ups', ms: 4400, run(p, t) {
    const down = frame(t, 550);
    p.bob = down ? 3 : -1;
    bothClaws(p, 0, down ? 4 : 7, false);
    p.eyes = down ? 'closed' : 'open';
    p.mouth = down ? 'wavy' : 'flat';
    if (down) front(p, (b, f) => { rect(b, f.cx - 16, f.top, 1, 2, 'B'); rect(b, f.cx + 15, f.top + 2, 1, 2, 'B'); });
  } },
  { id: 'skate', label: 'Skateboarding', ms: 6000, say: 'wheee',
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: u > 0.22 && u < 0.3 ? Math.sin(((u - 0.22) / 0.08) * Math.PI) * 0.12 : 0 }),
    run(p, t) {
      p.dy = -3;
      p.legs = 'tuck';
      p.clawL.y = -4 + wave(t, 700, 2);
      p.clawR.y = -4 - wave(t, 700, 2);
      p.eyes = 'happy';
      p.mouth = 'grin';
      front(p, (b, f) => {
        rect(b, f.cx - 13, GROUND - 3, 26, 1, 'V');
        for (const x of [-10, 8]) { rect(b, f.cx + x, GROUND - 2, 3, 2, 'D'); set(b, f.cx + x + frame(t, 80, 3), GROUND - 2 + frame(t, 80), 'W'); }
      });
    } },
  { id: 'scuttle', label: 'Scuttling sideways', ms: 5000,
    path: (u) => ({ x: 0.5 + 0.5 * Math.sin(u * Math.PI * 3), y: 0 }),
    run(p, t) {
      p.legs = frame(t, 90) ? 'walk0' : 'walk1';
      p.lookX = Math.cos((t / 5000) * Math.PI * 3) > 0 ? 1 : -1;
      p.bob = frame(t, 180);
    } },
  { id: 'soccer', label: 'Playing football', ms: 6500, say: 'goal!', sayAt: 4600,
    path: (u) => ({ x: 0.15 + 0.6 * (u < 0.5 ? u * 1.4 : 0.7), y: 0 }),
    run(p, t) {
      p.legs = t < 3200 ? (frame(t, 140) ? 'walk0' : 'walk1') : 'stand';
      p.lookX = 1;
      if (t > 4600) { happy(p); claws(p, -9); }
      front(p, (b, f) => {
        const u = clamp01((t - 3200) / 1400);
        const x = f.cx + 12 + wave(t, 500, 2) + u * 16;
        const y = GROUND - 5 - Math.sin(u * Math.PI) * 20 - (t < 3200 ? Math.abs(wave(t, 700, 4)) : 0);
        ball(b, x, y, 'W', 'D');
        set(b, x + 2, y + 2, 'D');
      });
    } },
  { id: 'basketball', label: 'Shooting hoops', ms: 5600, run(p, t) {
    p.dx = -12;
    const shot = t > 2600;
    p.clawR.y = shot ? -9 : -1 + frame(t, 280) * 3;
    p.lookX = 1;
    if (t > 3900) { happy(p); claws(p, -9); }
    front(p, (b, f) => {
      art(b, HOOP, 52, 18);
      rect(b, 59, 14, 1, 34, 'N');
      const u = clamp01((t - 2600) / 1200);
      if (!shot) ball(b, f.cx + 15, f.top + 2 + Math.abs(wave(t, 560, 10)), 'C', 'T');
      else ball(b, f.cx + 15 + u * (53 - f.cx - 15), f.top - 4 - Math.sin(u * Math.PI) * 24 + u * 8 + clamp01((t - 3800) / 700) * 16, 'C', 'T');
    });
  } },
  { id: 'jumprope', label: 'Skipping rope', ms: 5500, run(p, t) {
    const a = (t / 560) * Math.PI * 2;
    const up = Math.sin(a);
    p.dy = Math.cos(a) > 0.5 ? -4 : 0;
    p.legs = p.dy ? 'tuck' : 'stand';
    claws(p, 2, false);
    happy(p);
    const rope = (b, f) => {
      for (let x = -15; x <= 15; x++) set(b, f.cx + x, f.top + 8 + Math.round(Math.cos(a) * 14 * (1 - (x / 16) ** 2)), 'Y');
    };
    (up > 0 ? front : back)(p, rope);
  } },
  { id: 'boxing', label: 'Boxing practice', ms: 5500, say: 'take that, segfault', run(p, t) {
    p.dx = -7;
    const jab = frame(t, 260, 4);
    p.clawR.x = jab === 1 ? -5 : 0; p.clawL.x = jab === 3 ? 6 : 0;
    claws(p, 1, false);
    p.eyes = 'angry'; p.mouth = 'flat';
    p.legs = frame(t, 260) ? 'walk0' : 'stand';
    front(p, (b, f) => {
      const swing = jab === 2 ? 4 : jab === 0 ? 1 : 0;
      line(b, f.cx + 23, 0, f.cx + 23 + swing, f.top - 4, 'N');
      art(b, BAG, f.cx + 21 + swing, f.top - 4);
    });
  } },
];
