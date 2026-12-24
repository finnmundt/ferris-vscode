// Scenes while `cargo new` runs.

import { GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, part, front, happy, aside, grip, claws, box, dots } from '../../kit.js';
import { CRATE, flag } from '../../props.js';

const EGG = ['...WWWW...', '..WWWWWW..', '.WWWWWWWW.', '.WWWWWWWW.', 'WWWWWWWWWW', 'WWWWWWWWWW', 'WWWWWWWWWW', 'WNWWNWWNWW', 'WWWWWWWWWW', '.WWWWWWWW.', '..WWWWWW..', '...WWWW...'];
const TINY = ['O...O', '.OOO.', 'OEOEO', '.OOO.', 'K...K'];

export default [
  { id: 'sprout', label: 'Unpacking a seedling', run(p, t) {
    aside(p, 6);
    const open = t % 2600 > 900;
    p.clawR.y = open ? -5 : 1;
    if (open) happy(p); else p.mouth = 'open';
    front(p, (b, f) => {
      art(b, CRATE, f.cx + 18, GROUND - 6);
      if (!open) return;
      rect(b, f.cx + 16, GROUND - 9, 4, 2, 'C'); rect(b, f.cx + 24, GROUND - 9, 4, 2, 'C');
      const up = Math.min(12, Math.floor(((t % 2600) - 900) / 80));
      const top = GROUND - 7 - up;
      rect(b, f.cx + 21, top, 1, up + 1, 'G');
      if (up > 2) for (const [x, y] of [[-1, 0], [-2, -1], [1, 1], [2, 0]]) set(b, f.cx + 21 + x, top + y, 'G');
      if (up > 8) for (const [x, y] of [[-1, 5], [-2, 4], [1, 6], [2, 5]]) set(b, f.cx + 21 + x, top + y, 'G');
      for (let i = 0; i < 6; i++) if (frame(t + i * 90, 180)) set(b, f.cx + 17 + i * 2, GROUND - 10 - ((i * 5) % 9), 'Y');
    });
  } },
  { id: 'hatching', label: 'Watching an egg hatch', run(p, t) {
    aside(p, 9); p.lookY = 1;
    const u = part(t, 3600);
    if (u > 0.6) { happy(p); p.blush = true; p.clawR.y = -5; }
    front(p, (b) => {
      const x = 50 + (u < 0.6 && u > 0.25 ? frame(t, 90) : 0);
      const hatched = u > 0.6;
      art(b, hatched ? EGG.slice(7) : EGG, x, GROUND - (hatched ? 5 : 12));
      if (hatched) art(b, TINY, x + 2, GROUND - 10 - frame(t, 250));
      else {
        if (u > 0.3) line(b, x + 2, GROUND - 7, x + 5, GROUND - 9, 'N');
        if (u > 0.45) line(b, x + 5, GROUND - 9, x + 8, GROUND - 6, 'N');
      }
    });
  } },
  { id: 'blueprint', label: 'Unrolling a blueprint', run(p, t) {
    claws(p, 3); p.clawL.x = 2; p.clawR.x = 2; p.lookY = 1;
    const open = Math.min(1, part(t, 3800) * 2.5);
    if (open === 1) { p.lookY = 0; happy(p); }
    front(p, (b, f) => {
      const half = 2 + Math.round(open * 15);
      rect(b, f.cx - half, f.top + 8, half * 2, 8, 'B');
      for (const x of [f.cx - half - 2, f.cx + half]) rect(b, x, f.top + 7, 2, 10, 'W');
      if (open > 0.6) {
        box(b, f.cx - 11, f.top + 9, 8, 6, 'W'); box(b, f.cx - 1, f.top + 11, 6, 4, 'W');
        line(b, f.cx + 6, f.top + 14, f.cx + 12, f.top + 9, 'W');
      }
    });
  } },
  { id: 'firstflag', label: 'Planting the first flag', run(p, t) {
    aside(p, 9);
    const u = part(t, 3200);
    const planted = u > 0.35;
    grip(p, planted ? -7 + frame(t, 250) : -8);
    if (planted) happy(p);
    front(p, (b, f) => {
      const x = planted ? 52 : f.cx + 18;
      const y = planted ? 25 : f.top - 12 + u * 20;
      flag(b, x, y, t, 'R');
      rect(b, x + 3, y + 2, 4, 3, 'W');
      for (let i = 0; i < 4; i++) rect(b, 46 + i * 4 - (i > 1 ? 0 : 1), GROUND - 2, 3, 2, 'N');
      if (planted) dots(b, 5, ['T'], (i) => [48 + i * 2, GROUND - 3 - ((t / 70 + i) % 4)]);
    });
  } },
  { id: 'giftbox', label: 'Opening a present', run(p, t) {
    aside(p, 9);
    const u = part(t, 3000);
    grip(p, u < 0.45 ? 1 + frame(t, 130) : -7);
    if (u > 0.45) { p.eyes = 'star'; p.mouth = 'grin'; }
    front(p, (b) => {
      const lid = u > 0.45 ? Math.min(14, (u - 0.45) * 50) : 0;
      rect(b, 48, GROUND - 10, 14, 10, 'V'); rect(b, 54, GROUND - 10, 2, 10, 'Y');
      rect(b, 47, GROUND - 13 - lid, 16, 3, 'P'); rect(b, 54, GROUND - 13 - lid, 2, 3, 'Y');
      for (const x of [51, 52, 57, 58]) set(b, x, GROUND - 14 - lid - (x === 51 || x === 58 ? 1 : 0), 'Y');
      if (lid > 0) dots(b, 16, ['Y', 'R', 'G', 'B'], (i) => [54.5 + Math.cos(i) * (2 + lid * 0.3 + (i % 3)), GROUND - 14 - Math.abs(Math.sin(i * 1.7)) * lid]);
    });
  } },
];
