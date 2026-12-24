// Sport and wheels.

import { GROUND, set, rect, art, line } from '../../sprite.js';
import { frame, wave, clamp01, front, back, happy, steps, claws, bothClaws, ball, disc, spark, dots } from '../kit.js';
import { BABY } from '../props.js';

const PLATE = ['.R.', 'RRR', 'RRR', 'RRR', 'RRR', 'RRR', '.R.'];
const HOOP = ['........WW', '........WW', '........WW', '........WW', 'RRRRRRRRWW', 'W.W.W.W.WW', '.W.W.W..WW', '..W.W...WW'];
const BAG = ['...N...', '..N.N..', '.CCCCC.', ...Array(9).fill('CTCCCCC'), '.CCCCC.'];

const GULL_UP = ['...N.......', '..WWN......', '..WWW...WW.', '...WWWWWWEW', 'NWWWWWWWWYY', '.NWWWWWW...'];
const GULL_DOWN = ['........WW.', '..WWWWWWWEW', 'NWWWWWWWWYY', '.NWWWWWW...', '...WWW.....', '....NN.....'];

export default [
  { id: 'weights', label: 'Lifting weights', ms: 4200, say: 'getting stronger typed', run(p, t) {
    const up = frame(t, 700);
    bothClaws(p, 3, up ? -10 : -3, false);
    p.bob = up ? -1 : 2;
    p.eyes = up ? 'open' : 'closed';
    p.mouth = up ? 'grin' : 'wavy';
    front(p, (b, f) => {
      const y = f.top + (up ? -10 : -3);
      rect(b, f.cx - 22, y + 1, 44, 1, 'N');
      for (const x of [-22, 19]) art(b, PLATE, f.cx + x, y - 2);
    });
  } },
  { id: 'pushups', label: 'Push-ups with a passenger', ms: 5600, run(p, t) {
    const down = frame(t, 500);
    p.bob = down ? 3 : -1;
    bothClaws(p, 0, down ? 4 : 7, false);
    p.eyes = down ? 'closed' : 'open';
    p.mouth = down ? 'wavy' : 'flat';
    if (t > 3900) p.clawL.hidden = true; // now with one claw behind his back
    front(p, (b, f) => {
      art(b, BABY, f.cx - 5, f.top - 5 - (down ? 0 : frame(t, 250) * 2));
      if (down) { rect(b, f.cx - 16, f.top, 1, 2, 'B'); rect(b, f.cx + 15, f.top + 2, 1, 2, 'B'); }
    });
  } },
  { id: 'skate', label: 'Skateboarding', ms: 6000, say: 'wheee',
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: u > 0.22 && u < 0.3 ? Math.sin(((u - 0.22) / 0.08) * Math.PI) * 0.12 : 0 }),
    run(p, t) {
      p.dy = -3;
      p.legs = 'tuck';
      p.clawL.y = -4 + wave(t, 700, 2);
      p.clawR.y = -4 - wave(t, 700, 2);
      happy(p);
      front(p, (b, f) => {
        rect(b, f.cx - 13, GROUND - 3, 26, 1, 'V');
        for (const x of [-10, 8]) { rect(b, f.cx + x, GROUND - 2, 3, 2, 'N'); set(b, f.cx + x + frame(t, 80, 3), GROUND - 2 + frame(t, 80), 'W'); }
      });
    } },
  { id: 'scuttle', label: 'Running from a seagull', ms: 5600,
    path: (u) => ({ x: 0.5 + 0.5 * Math.sin(u * Math.PI * 3), y: 0 }),
    run(p, t) {
      const right = Math.cos((t / 5600) * Math.PI * 3) > 0;
      steps(p, t, 90);
      p.bob = frame(t, 180);
      p.eyes = 'wide'; p.mouth = 'open';
      p.lookX = right ? -1 : 1;
      claws(p, -5 + frame(t, 90) * 2);
      front(p, (b, f) => {
        // it wants the chip
        rect(b, f.cx + 15, f.top - 5 + p.clawR.y, 2, 9, 'Y');
        art(b, frame(t, 200) ? GULL_UP : GULL_DOWN, f.cx - 6 + (right ? -12 : 12), f.top - 14 + wave(t, 900, 3), { flip: !right });
        dots(b, 5, ['N'], (i) => [f.cx + (right ? -1 : 1) * (14 + ((t / 40 + i * 4) % 10)), GROUND - 1 - (i % 3)]);
      });
    } },
  { id: 'soccer', label: 'Playing football', ms: 6500, say: 'goal!', sayAt: 4600,
    path: (u) => ({ x: 0.15 + 0.6 * (u < 0.5 ? u * 1.4 : 0.7), y: 0 }),
    run(p, t) {
      p.legs = t < 3200 ? (frame(t, 140) ? 'walk0' : 'walk1') : 'stand';
      p.lookX = 1;
      if (t > 4600) { happy(p); claws(p, -9); }
      front(p, (b, f) => {
        const u = clamp01((t - 3200) / 1400);
        const x = f.cx + 12 + wave(t, 500, 2) * (1 - u) + u * 15;
        const y = GROUND - 5 - Math.sin(u * Math.PI) * 20 - (t < 3200 ? Math.abs(wave(t, 700, 4)) : 0);
        ball(b, x, y, 'W', 'D');
        set(b, x + 2, y + 2, 'D');
      });
    } },
  { id: 'basketball', label: 'Shooting hoops', ms: 5600, run(p, t) {
    p.dx = -11;
    const shot = t > 2600;
    p.clawR.y = shot ? -9 : -1 + frame(t, 280) * 3;
    p.lookX = 1;
    if (t > 3900) { happy(p); claws(p, -9); }
    front(p, (b, f) => {
      rect(b, 60, 22, 1, 26, 'N');
      art(b, HOOP, 51, 14);
      const u = clamp01((t - 2600) / 1200);
      if (!shot) ball(b, f.cx + 15, f.top + 2 + Math.abs(wave(t, 560, 10)), 'C', 'T');
      else ball(b, f.cx + 15 + u * (53 - f.cx - 15), Math.min(GROUND - 5, f.top - 4 - Math.sin(u * Math.PI) * 21 - u * 11 + clamp01((t - 3800) / 700) * 34), 'C', 'T');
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
      for (let x = -15; x <= 15; x++) set(b, f.cx + x, f.top + 8 + Math.round(Math.cos(a) * 11 * (1 - (x / 16) ** 2)), 'Y');
    };
    (up > 0 ? front : back)(p, rope);
  } },
  { id: 'boxing', label: 'Boxing practice', ms: 5500, say: 'take that, segfault', run(p, t) {
    p.dx = -7;
    const jab = frame(t, 260, 4);
    p.clawR.x = jab === 1 ? -4 : 1; p.clawL.x = jab === 3 ? 6 : 0;
    claws(p, 1, false);
    p.eyes = 'angry'; p.mouth = 'flat';
    p.legs = frame(t, 260) ? 'walk0' : 'stand';
    front(p, (b, f) => {
      // red gloves, and a bag that swings when it is hit
      const swing = jab === 2 ? 3 : jab === 1 ? 2 : 0;
      line(b, f.cx + 26, 0, f.cx + 26 + swing, f.top - 8, 'N');
      art(b, BAG, f.cx + 23 + swing, f.top - 8);
      for (const x of [-16.5 + p.clawL.x, 15.5 - p.clawR.x]) { disc(b, f.cx + x, f.top + 5, 4, 'R'); rect(b, f.cx + x - 2, f.top + 3, 2, 1, 'W'); }
      if (jab === 1) spark(b, f.cx + 24, f.top, 'Y');
    });
  } },
];
