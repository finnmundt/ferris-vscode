// Scenes while `cargo search` runs.

import { GROUND, set, rect, line } from '../../../sprite.js';
import { frame, part, front, steps, happy, aside, grip, disc, spark, dots } from '../../kit.js';
import { lens } from '../../props.js';

export default [
  { id: 'sweeping', label: 'Following a trail with a magnifying glass', run(p, t) {
    const u = part(t, 4200);
    p.dx = -11 + Math.floor(u * 6); steps(p, t, 200);
    p.bob = 1; p.lookX = 1; p.lookY = 1; p.mouth = 'flat'; grip(p, -3);
    front(p, (b, f) => {
      const x = f.cx + 28;
      for (let i = 0; i < 6; i++) rect(b, 37 + i * 5, GROUND - 1 - (i % 2) * 2, 2, 1, 'T'); // footprints
      lens(b, f.cx + 17, f.top + 3, x, GROUND - 7, 'B', () => { rect(b, x - 3, GROUND - 8, 3, 3, 'T'); rect(b, x + 1, GROUND - 6, 3, 3, 'T'); });
    });
  } },
  { id: 'spyglass', label: 'Looking through a spyglass', run(p, t) {
    const left = frame(t, 1800) === 1;
    p.lookX = left ? -1 : 1;
    const claw = left ? p.clawL : p.clawR;
    claw.y = -5; claw.open = false;
    front(p, (b, f) => {
      const dir = left ? -1 : 1;
      for (let i = 0; i < 18; i++) rect(b, f.cx + dir * (5 + i), f.top + 3 - Math.floor(i / 4) - (i > 11 ? 1 : 0), 1, i > 11 ? 5 : 3, i % 6 === 5 ? 'Y' : 'C');
      set(b, f.cx + dir * 23, f.top - 1, 'B'); set(b, f.cx + dir * 23, f.top, 'B');
      for (let i = 0; i < 4; i++) if (frame(t + i * 220, 300, 3) === 0) spark(b, f.cx + dir * (16 + i * 4), 20 + i * 3, 'W');
    });
  } },
  { id: 'shovel', label: 'Digging for it', run(p, t) {
    aside(p, 9); p.lookY = 1;
    const u = part(t, 900);
    grip(p, u < 0.5 ? 4 : -5);
    p.bob = u < 0.5 ? 2 : 0;
    front(p, (b, f) => {
      const x = u < 0.5 ? 51 : 47;
      const y = u < 0.5 ? GROUND - 5 : f.top - 3;
      line(b, f.cx + 14, f.top + 3, x, y, 'C'); rect(b, x - 1, y, 5, 4, 'N');
      for (let i = 0; i < 9; i++) rect(b, 56 - i, GROUND - 1 - Math.floor(i / 2), 1 + i, 1, i % 3 ? 'T' : 'C');
      if (u >= 0.5) dots(b, 8, ['C', 'T'], (i) => [x + 3 + i, y - 4 + i * (u - 0.5) * 6]);
    });
  } },
  { id: 'cardindex', label: 'Flicking through a card index', run(p, t) {
    aside(p); p.lookY = 1; p.mouth = 'flat';
    const n = Math.floor(t / 220) % 9;
    grip(p, -1 + frame(t, 110) * 2);
    const found = t % 1980 > 1600;
    if (found) happy(p);
    front(p, (b) => {
      rect(b, 45, GROUND - 12, 18, 12, 'C'); rect(b, 51, GROUND - 5, 6, 2, 'Y');
      for (let i = 0; i < 9; i++) rect(b, 46 + i * 2, GROUND - 16 + (i === n ? -4 : 0), 1, 4 + (i === n ? 4 : 0), i === n ? 'Y' : 'W');
      if (found) { rect(b, 49, 22, 9, 7, 'W'); rect(b, 51, 24, 5, 1, 'D'); rect(b, 51, 26, 4, 1, 'D'); }
    });
  } },
  { id: 'radar', label: 'Watching the radar', run(p, t) {
    aside(p, 11);
    const a = t / 400;
    const found = frame(t, 1257, 2) === 1;
    p.clawR.y = found ? -5 : 1; p.mouth = found ? 'grin' : 'flat';
    front(p, (b) => {
      disc(b, 53, 33, 10, 'D');
      for (const r of [4, 7, 10]) for (let k = 0; k < 6.3; k += 0.12) set(b, 53 + Math.cos(k) * r, 33 + Math.sin(k) * r, '#2f7d4a');
      for (let k = 0; k < 0.7; k += 0.14) line(b, 53, 33, 53 + Math.cos(a - k) * 9, 33 + Math.sin(a - k) * 9, k ? '#3ecf6a66' : 'G');
      if (found) spark(b, 57, 28, 'Y');
      rect(b, 52, 44, 3, 4, 'N');
    });
  } },
];
