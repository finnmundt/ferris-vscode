// Scenes while `cargo new` runs.

import { art, rect, set, line, GROUND } from '../../../sprite.js';
import { front, frame, wave, part, happy, grip, box, dots } from '../../kit.js';
import { CRATE } from '../../props.js';

const TINY = ['O...O', '.OOO.', 'OEOEO', '.OOO.', 'K...K'];

export default [
  function sprout(p, t) {
      p.dx = -6; p.lookX = 1;
      const open = t % 2600 > 900;
      p.clawR.y = open ? -5 : 1;
      if (open) happy(p); else p.mouth = 'open';
      front(p, (b, f) => {
        art(b, CRATE, f.cx + 18, GROUND - 6);
        if (!open) return;
        rect(b, f.cx + 16, GROUND - 9, 4, 2, 'C'); rect(b, f.cx + 24, GROUND - 9, 4, 2, 'C');
        const up = Math.min(12, ((t % 2600) - 900) / 80);
        rect(b, f.cx + 21, GROUND - 7 - up, 1, 5, 'G'); set(b, f.cx + 20, GROUND - 6 - up, 'G'); set(b, f.cx + 22, GROUND - 7 - up, 'G');
        for (let i = 0; i < 6; i++) if (frame(t + i * 90, 180)) set(b, f.cx + 17 + i * 2, GROUND - 10 - ((i * 5) % 9), 'Y');
      });
    },
  function hatching(p, t) {
      p.dx = -9; p.lookX = 1; p.lookY = 1;
      const u = part(t, 3600);
      if (u > 0.6) { happy(p); p.blush = true; p.clawR.y = -5; }
      front(p, (b) => {
        const x = 50 + (u < 0.6 && u > 0.25 ? frame(t, 90) : 0);
        for (const [dx, w, dy] of [[3, 4, 0], [1, 8, 2], [0, 10, 5], [1, 8, 9]]) rect(b, x + dx, GROUND - 12 + dy, w, 3, 'W');
        if (u > 0.3) line(b, x + 2, GROUND - 7, x + 5, GROUND - 9, 'N');
        if (u > 0.45) line(b, x + 5, GROUND - 9, x + 8, GROUND - 6, 'N');
        if (u > 0.6) {
          rect(b, x, GROUND - 13, 10, 7, null); art(b, TINY, x + 2, GROUND - 13 - frame(t, 250));
          rect(b, x - 2, GROUND - 2, 3, 2, 'W'); rect(b, x + 10, GROUND - 2, 3, 2, 'W');
        }
      });
    },
  function blueprint(p, t) {
      p.clawL.y = 3; p.clawR.y = 3; p.clawL.x = 2; p.clawR.x = 2; p.lookY = 1;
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
    },
  function firstflag(p, t) {
      p.dx = -9; p.lookX = 1;
      const u = part(t, 3200);
      const planted = u > 0.35;
      grip(p, planted ? -7 + frame(t, 250) : -8);
      if (planted) happy(p);
      front(p, (b, f) => {
        const x = planted ? 52 : f.cx + 18;
        const y = planted ? 25 : f.top - 12 + u * 20;
        rect(b, x, y, 1, 23, 'N');
        for (let i = 0; i < 9; i++) rect(b, x + 1 + i, y + wave(t + i * 60, 500, 1), 1, 7, 'R');
        rect(b, x + 3, y + 2, 4, 3, 'W');
        for (let i = 0; i < 4; i++) rect(b, 46 + i * 4 - (i > 1 ? 0 : 1), GROUND - 2, 3, 2, 'N');
        if (planted) dots(b, 5, ['T'], (i) => [48 + i * 2, GROUND - 3 - ((t / 70 + i) % 4)]);
      });
    },
  function giftbox(p, t) {
      p.dx = -9; p.lookX = 1;
      const u = part(t, 3000);
      grip(p, u < 0.45 ? 1 + frame(t, 130) : -7);
      if (u > 0.45) { p.eyes = 'star'; p.mouth = 'grin'; }
      front(p, (b) => {
        const lid = u > 0.45 ? Math.min(14, (u - 0.45) * 50) : 0;
        rect(b, 48, GROUND - 10, 14, 10, 'V'); rect(b, 54, GROUND - 10, 2, 10, 'Y');
        rect(b, 47, GROUND - 13 - lid, 16, 3, 'P'); rect(b, 54, GROUND - 13 - lid, 2, 3, 'Y');
        for (const x of [51, 52, 57, 58]) set(b, x, GROUND - 14 - lid - (x === 51 || x === 58 ? 1 : 0), 'Y');
        if (lid > 0) dots(b, 16, ['Y', 'R', 'G', 'B'], (i) => [55 + Math.cos(i) * (2 + lid / 2 + (i % 3)), GROUND - 14 - Math.abs(Math.sin(i * 1.7)) * lid]);
      });
    },
];
