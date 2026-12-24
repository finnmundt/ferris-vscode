// Scenes while `cargo remove` runs.

import { GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, wave, part, front, aside, grip, disc, dots } from '../../kit.js';
import { CRATE } from '../../props.js';

export default [
  { id: 'toss', label: 'Tossing a crate away', run(p, t) {
    const u = part(t, 1700);
    p.clawR.y = u < 0.4 ? -3 : -8; p.lookX = 1;
    p.mouth = u < 0.4 ? 'flat' : 'grin';
    front(p, (b, f) => {
      const v = Math.max(0, (u - 0.4) / 0.6);
      art(b, CRATE, f.cx + 13 + v * 30, f.top - 4 - Math.sin(v * Math.PI) * 14 + v * v * 18);
    });
  } },
  { id: 'shredder', label: 'Shredding paper', run(p, t) {
    aside(p); p.lookY = 1; grip(p, -2 + frame(t, 250));
    const u = part(t, 2000);
    front(p, (b) => {
      const top = 22 + u * 12;
      rect(b, 49, top, 11, 34 - top, 'W');
      for (let y = top + 2; y < 33; y += 3) rect(b, 51, y, 7, 1, 'N');
      rect(b, 46, 34, 17, 6, 'D'); rect(b, 48, 34, 13, 1, frame(t, 100) ? 'R' : 'N');
      for (let x = 48; x < 62; x += 2) rect(b, x, 40, 1, 2 + ((t / 90 + x) % 7), 'W');
    });
  } },
  { id: 'eraser', label: 'Rubbing it out', run(p, t) {
    aside(p);
    const rub = wave(t, 260, 2);
    const gone = part(t, 3000);
    const left = 15 - Math.floor(gone * 16);
    const y = Math.min(GROUND - 4, GROUND - 16 + left);
    p.clawR.x = -3 - rub; grip(p, y - 37); p.mouth = 'tongue';
    front(p, (b) => {
      rect(b, 49, GROUND - 15, 13, left, 'G');
      rect(b, 45 + rub, y - 2, 6, 5, 'B'); rect(b, 51 + rub, y - 2, 7, 5, 'P'); rect(b, 50 + rub, y - 2, 1, 5, 'W');
      dots(b, 10, ['P', 'N'], (i) => [46 + ((i * 7 + t / 50) % 17), GROUND - 1 - (i % 3)]);
    });
  } },
  { id: 'trapdoor', label: 'Opening a trapdoor', run(p, t) {
    aside(p); p.lookY = 1;
    p.clip = true; // the crate falls through the floor
    const u = part(t, 2400);
    const open = u > 0.35 && u < 0.9;
    p.clawR.y = u > 0.25 && u < 0.45 ? 4 : -2;
    p.mouth = open ? 'open' : 'flat';
    front(p, (b) => {
      line(b, 44, GROUND - 1, 44 + (u > 0.25 && u < 0.45 ? 3 : -3), GROUND - 7, 'N');
      rect(b, 49, GROUND - 1, 14, 1, open ? 'E' : 'C');
      if (open) { rect(b, 48, GROUND - 7, 1, 7, 'C'); rect(b, 63, GROUND - 7, 1, 7, 'C'); }
      const sink = Math.max(0, (u - 0.35) * 40);
      if (u < 0.6) art(b, CRATE, 52, GROUND - 7 + sink);
    });
  } },
  { id: 'poof', label: 'Making a crate disappear', run(p, t) {
    const u = part(t, 2000);
    aside(p);
    grip(p, u < 0.45 ? -6 + frame(t, 90) * 2 : -3);
    p.eyes = u < 0.45 ? 'angry' : 'happy';
    front(p, (b, f) => {
      line(b, f.cx + 15, f.top - 1, f.cx + 20, f.top - 7, 'D'); set(b, f.cx + 20, f.top - 7, 'W');
      if (u < 0.45) { art(b, CRATE, 50, GROUND - 8); dots(b, 6, ['Y', 'W'], (i) => [50 + ((i * 3 + t / 40) % 9), GROUND - 12 - (i % 3) * 2]); }
      else {
        const r = (u - 0.45) * 2;
        for (let i = 0; i < 7; i++) disc(b, 53 + Math.cos(i) * r * 9, GROUND - 6 + Math.sin(i * 2) * r * 7 - r * 6, Math.max(0, Math.round(3 - r * 3)), i % 2 ? 'N' : 'W');
      }
    });
  } },
];
