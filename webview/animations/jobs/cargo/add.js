// Scenes while `cargo add` runs.

import { GROUND, rect, art, line } from '../../../sprite.js';
import { frame, wave, part, clamp01, front, happy, aside, steps, grip, claws, box, disc, spark, dots } from '../../kit.js';
import { CRATE, SMALL } from '../../props.js';

export default [
  { id: 'catching', label: 'Catching a crate', run(p, t) {
    const u = part(t, 1800);
    const caught = u > 0.55;
    claws(p, -7); p.lookY = -1;
    p.bob = caught && u < 0.7 ? 2 : 0;
    if (caught) happy(p); else p.mouth = 'open';
    front(p, (b, f) => art(b, CRATE, f.cx - 4, caught ? f.top - 6 : 18 + (u / 0.55) * (f.top - 24)));
  } },
  { id: 'puzzle', label: 'Fitting the missing piece', run(p, t) {
    aside(p);
    const u = clamp01(part(t, 2400) * 1.6);
    grip(p, -3); p.clawR.x = u < 1 ? 1 - Math.round(u * 3) : 2;
    if (u === 1) happy(p);
    front(p, (b) => {
      rect(b, 47, 28, 15, 15, 'B'); rect(b, 47, 33, 4, 5, null);
      const x = 36 + u * 11;
      rect(b, x, 33, 4, 5, u === 1 ? 'B' : 'Y');
      if (u === 1) { box(b, 47, 33, 4, 5, 'W'); for (const [sx, sy] of [[45, 26], [63, 30]]) spark(b, sx, sy); }
    });
  } },
  { id: 'tower', label: 'Stacking blocks', run(p, t) {
    aside(p);
    const n = Math.floor(t / 700) % 5;
    const u = part(t, 700);
    grip(p, u < 0.5 ? -7 : 0);
    if (n === 4) happy(p);
    front(p, (b) => {
      const colors = ['R', 'Y', 'G', 'B', 'V'];
      for (let i = 0; i < n; i++) rect(b, 50 + (i % 2), GROUND - 5 - i * 5, 9, 5, colors[i]);
      rect(b, 50 + (n % 2), 19 + clamp01(u * 1.5) * (GROUND - 5 - n * 5 - 19), 9, 5, colors[n]);
    });
  } },
  { id: 'shoppingcart', label: 'Filling a shopping cart', run(p, t) {
    aside(p, 11); grip(p, 3);
    steps(p, t, 180);
    happy(p);
    front(p, (b) => {
      const n = Math.floor(t / 600) % 4;
      for (let i = 0; i < n; i++) art(b, SMALL, 47 + i * 4, GROUND - 14 - (i % 2) * 3);
      box(b, 45, GROUND - 11, 18, 8, 'N');
      for (let x = 48; x < 62; x += 3) rect(b, x, GROUND - 10, 1, 6, 'N');
      line(b, 45, GROUND - 11, 42, GROUND - 14, 'N');
      for (const x of [48, 59]) disc(b, x, GROUND - 1, 1, 'D');
      art(b, SMALL, 47 + n * 4, 19 + part(t, 600) * (GROUND - 34));
    });
  } },
  { id: 'plusmagnet', label: 'Pulling a crate in with a magnet', run(p, t) {
    p.dx = 8; p.lookX = -1; p.clawL.y = -5; p.clawL.open = false;
    const u = part(t, 1600);
    if (u > 0.7) happy(p);
    front(p, (b, f) => {
      const plus = f.top - 12 + frame(t, 300);
      rect(b, f.cx - 2, plus, 4, 10, 'G'); rect(b, f.cx - 5, plus + 3, 10, 4, 'G');
      rect(b, f.cx - 22, f.top - 6, 6, 2, 'R'); rect(b, f.cx - 22, f.top - 2, 6, 2, 'R'); rect(b, f.cx - 17, f.top - 6, 2, 6, 'R');
      art(b, SMALL, -5 + Math.min(1, u / 0.7) * (f.cx - 18), f.top - 6 + wave(t, 400, 1));
      dots(b, 5, ['W'], (i) => [f.cx - 28 - i * 3 + ((t / 50) % 5), f.top - 7 + i * 2]);
    });
  } },
];
