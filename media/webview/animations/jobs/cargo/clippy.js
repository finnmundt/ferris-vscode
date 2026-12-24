// Scenes while `cargo clippy` runs.

import { art, rect, set, line } from '../../../sprite.js';
import { front, frame, wave, part, grip, box, disc, dots } from '../../kit.js';
import { BOARD } from '../../props.js';

const SPECS = ['DDDDD..DDDDD', 'D...DDDD...D', 'D...D..D...D', 'DDDDD..DDDDD'];

export default [
  function notes(p, t) {
      grip(p, 1); p.lookY = 1; p.mouth = 'flat';
      front(p, (b, f) => {
        art(b, SPECS, f.cx - 6, f.top + 3);
        art(b, BOARD, f.cx + 15, f.top + 1);
        line(b, f.cx + 14, f.top + 6, f.cx + 17 + frame(t, 150, 3), f.top + 3 + frame(t, 400, 3), 'Y');
      });
    },
  function redpen(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = frame(t, 550, 5);
      grip(p, -3 + n * 2);
      p.eyes = t % 2750 > 2200 ? 'angry' : 'half';
      front(p, (b, f) => {
        rect(b, 45, 22, 18, 26, 'W');
        for (let i = 0; i < 6; i++) rect(b, 47, 25 + i * 4, 9 + ((i * 3) % 6), 1, 'N');
        for (let i = 0; i < n; i++) box(b, 46 + (i % 2) * 4, 23 + i * 4, 11, 5, 'R');
        line(b, f.cx + 14, f.top + 3 + n, 46 + (n % 2) * 4, 25 + n * 4, 'R');
      });
    },
  function lintroller(p, t) {
      const at = wave(t, 2200, 13);
      p.clawR.y = -3; p.clawR.open = false; p.eyes = 'closed'; p.mouth = 'smile';
      front(p, (b, f) => {
        for (let i = 0; i < 9; i++) {
          const x = -11 + i * 3;
          if (Math.floor(t / 2200) % 2 === 0 ? x > at : x < at) set(b, f.cx + x, f.top + 2 + ((i * 5) % 8), 'W');
        }
        rect(b, f.cx + at - 2, f.top - 2, 5, 9, 'B');
        rect(b, f.cx + at - 2, f.top + frame(t, 80, 8) - 2, 5, 1, 'W');
        line(b, f.cx + at, f.top - 3, f.cx + at + 4, f.top - 9, 'N');
      });
    },
  function pruning(p, t) {
      p.dx = -9; p.lookX = 1;
      p.clawR.y = -6 + frame(t, 700, 3) * 4; p.clawR.open = frame(t, 160) === 0;
      front(p, (b) => {
        rect(b, 53, 40, 2, 8, 'C');
        const trimmed = part(t, 4200);
        for (const [x, y, r] of [[54, 30, 6], [50, 37, 4], [59, 37, 4]]) disc(b, x, y, r, 'G');
        if (trimmed < 0.6) for (const [x, y] of [[47, 26], [61, 28], [55, 21], [49, 44], [62, 42]]) disc(b, x, y, 1, 'G');
        dots(b, 8, ['G'], (i) => [45 + ((i * 7) % 16), 24 + ((t / 45 + i * 6) % 24)]);
      });
    },
  function referee(p, t) {
      p.mouth = 'open'; p.eyes = 'angry';
      const card = t % 2400 > 700;
      p.clawL.x = 6; p.clawL.y = 3; p.clawL.open = false;
      if (card) grip(p, -8 + frame(t, 250));
      front(p, (b, f) => {
        rect(b, f.cx - 5, f.top + 9, 5, 3, 'N'); set(b, f.cx - 1, f.top + 8, 'N');
        if (!card) dots(b, 9, ['W'], (i) => [f.cx - 8 - (i % 3) * 3, f.top + 5 + Math.floor(i / 3) * 3 + frame(t, 100)]);
        else rect(b, f.cx + 14, f.top - 16 + frame(t, 250), 8, 11, 'Y');
      });
    },
];
