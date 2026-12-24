// Scenes while `cargo <anything else>` runs.

import { GROUND, set, rect, text, art, line } from '../../../sprite.js';
import { frame, wave, part, clamp01, front, happy, aside, steps, grip, disc, bothClaws } from '../../kit.js';
import { CRATE, SMALL, BOARD } from '../../props.js';

export default [
  { id: 'carrying', label: 'Carrying a crate', run(p, t) {
    bothClaws(p, 8, -9, false);
    steps(p, t, 180);
    p.dx = wave(t, 2200, 5); p.bob = frame(t, 360);
    front(p, (b, f) => art(b, CRATE, f.cx - 4, f.top - 9));
  } },
  { id: 'ship', label: 'Loading a ship', run(p, t) {
    aside(p);
    const u = part(t, 1800);
    grip(p, u < 0.5 ? -7 : -1);
    front(p, (b, f) => {
      const roll = wave(t, 1600, 1);
      for (let i = 0; i < 4; i++) rect(b, 43 + i, GROUND - 9 + i * 2 + roll, 21 - i, 2, i ? 'R' : 'D');
      art(b, SMALL, 56, GROUND - 14 + roll); art(b, SMALL, 58, GROUND - 19 + roll);
      for (let x = 41; x < 64; x++) rect(b, x, GROUND - 2 + wave(t + x * 90, 600, 1), 1, 3, 'B');
      const v = clamp01(u * 1.6);
      art(b, SMALL, f.cx + 13 + v * (50 - f.cx - 13), f.top - 6 - Math.sin(v * Math.PI) * 8 + v * (GROUND - 8 - f.top) + roll);
    });
  } },
  { id: 'truck', label: 'Driving a delivery truck', run(p, t) {
    p.dy = -6; p.legs = 'tuck'; p.lookX = 1; happy(p);
    grip(p, 1); p.clawL.y = -5 + frame(t, 300);
    p.bob = frame(t, 120);
    front(p, (b, f) => {
      const x = f.cx - 20;
      rect(b, x, GROUND - 9, 40, 6, 'B'); rect(b, x + 31, GROUND - 14, 9, 5, 'B'); rect(b, x + 33, GROUND - 13, 5, 3, 'W');
      art(b, SMALL, x - 1, GROUND - 14); art(b, SMALL, x + 2, GROUND - 19);
      for (const w of [7, 31]) { disc(b, x + w, GROUND - 3, 3, 'D'); set(b, x + w + wave(t, 240, 1), GROUND - 3 + wave(t + 60, 240, 1), 'W'); }
      for (let i = 0; i < 3; i++) set(b, x - 3 - ((t / 40 + i * 3) % 9), GROUND - 4 - i, 'N');
    });
  } },
  { id: 'inventory', label: 'Counting the stock', run(p, t) {
    aside(p); p.mouth = frame(t, 240) ? 'open' : 'flat';
    const n = 1 + Math.floor(t / 500) % 6;
    grip(p, -4 + frame(t, 500) * 4);
    front(p, (b, f) => {
      for (let i = 0; i < n; i++) art(b, SMALL, 46 + (i % 3) * 6, GROUND - 5 - Math.floor(i / 3) * 5);
      text(b, String(n), 53, f.top - 8, 'Y');
      art(b, BOARD, f.cx - 22, f.top + 2);
    });
  } },
  { id: 'handcart', label: 'Pushing a hand truck', run(p, t) {
    const u = part(t, 3600);
    const back2 = u > 0.5;
    p.dx = Math.round((back2 ? 2 - u * 2 : u * 2) * 10) - 11;
    steps(p, t, 150);
    grip(p, 0); p.lookX = back2 ? -1 : 1;
    p.mouth = 'wavy'; p.bob = frame(t, 300);
    front(p, (b, f) => {
      const x = f.cx + 20;
      line(b, x - 3, 34, x, 37, 'R'); rect(b, x, 26, 1, GROUND - 29, 'R'); rect(b, x, GROUND - 4, 11, 1, 'R');
      disc(b, x, GROUND - 2, 1, 'N');
      const shaky = wave(t, 500, 1);
      art(b, CRATE, x + 2, GROUND - 10); art(b, CRATE, x + 2, GROUND - 16); art(b, SMALL, x + 3 + shaky, GROUND - 21);
    });
  } },
];
