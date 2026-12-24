// Scenes while `cargo clippy` runs.

import { set, rect, art, line } from '../../../sprite.js';
import { frame, part, front, aside, grip, box, disc, dots, happy } from '../../kit.js';
import { BOARD, SPECS } from '../../props.js';

export default [
  { id: 'notes', label: 'Taking notes', run(p, t) {
    grip(p, 1); p.lookY = 1; p.mouth = 'flat';
    front(p, (b, f) => {
      art(b, SPECS, f.cx - 6, f.top + 3);
      art(b, BOARD, f.cx + 15, f.top + 1);
      line(b, f.cx + 14, f.top + 6, f.cx + 17 + frame(t, 150, 3), f.top + 3 + frame(t, 400, 3), 'Y');
    });
  } },
  { id: 'redpen', label: 'Marking with a red pen', run(p, t) {
    aside(p);
    const n = frame(t, 550, 5);
    grip(p, -3 + n * 2);
    p.eyes = t % 2750 > 2200 ? 'angry' : 'half';
    front(p, (b, f) => {
      rect(b, 45, 22, 18, 26, 'W');
      for (let i = 0; i < 6; i++) rect(b, 47, 25 + i * 4, 9 + ((i * 3) % 6), 1, 'N');
      for (let i = 0; i < n; i++) box(b, 46 + (i % 2) * 4, 23 + i * 4, 11, 5, 'R');
      line(b, f.cx + 14, f.top + 3 + n, 46 + (n % 2) * 4, 25 + n * 4, 'R');
    });
  } },
  { id: 'lintroller', label: 'Rolling off the lint', run(p, t) {
    // rolls over his back and picks up the fluff on the way
    const u = part(t, 3200);
    const at = Math.round(9 - Math.min(1, u * 1.4) * 18);
    p.clawR.x = 9 - at; grip(p, -8); p.lookY = -1; p.mouth = 'tongue';
    if (u > 0.75) { p.eyes = 'happy'; p.mouth = 'smile'; }
    front(p, (b, f) => {
      for (let i = 0; i < 7; i++) {
        const x = -10 + i * 3;
        if (x < at) { rect(b, f.cx + x, f.top - 2 + (i % 2), 2, 2, 'T'); set(b, f.cx + x + 1, f.top - 3 + (i % 2), 'T'); }
      }
      line(b, f.cx + at + 6, f.top - 6, f.cx + at + 1, f.top - 3, 'B');
      rect(b, f.cx + at - 3, f.top - 5, 6, 5, 'W');
      rect(b, f.cx + at - 3, f.top - 5 + frame(t, 80, 5), 6, 1, 'N');
      dots(b, Math.floor(u * 6), ['T'], (i) => [f.cx + at - 3 + ((i * 2) % 6), f.top - 5 + ((i + Math.floor(t / 80)) % 5)]);
    });
  } },
  { id: 'pruning', label: 'Pruning a tree', run(p, t) {
    aside(p);
    const u = part(t, 4200);
    const open = frame(t, 350) === 0 && u < 0.7;
    grip(p, -6 + Math.floor(u * 4) * 2);
    if (u > 0.7) happy(p);
    front(p, (b, f) => {
      rect(b, 55, 40, 2, 8, 'C');
      for (const [x, y, r] of [[56, 30, 6], [53, 36, 4], [59, 36, 4]]) disc(b, x, y, r, 'G');
      const twigs = [[56, 21], [61, 25], [62, 33], [50, 26], [50, 40], [62, 41]];
      twigs.slice(Math.floor(u * 9)).forEach(([x, y]) => disc(b, x, y, 1, 'G'));
      // shears
      const y = f.top + 5 + p.clawR.y;
      const gap = open ? 4 : 1;
      line(b, f.cx + 16, y, f.cx + 25, y - gap, 'W'); line(b, f.cx + 16, y + 1, f.cx + 25, y + 1 + gap, 'W');
      disc(b, f.cx + 17, y, 1, 'R');
      if (u < 0.7) dots(b, 6, ['G'], (i) => [48 + ((i * 5) % 14), 26 + ((t / 45 + i * 6) % 21)]);
    });
  } },
  { id: 'referee', label: 'Showing a yellow card', run(p, t) {
    p.eyes = 'angry';
    const card = t % 2400 > 700;
    p.mouth = card ? 'open' : 'none';
    p.clawL.x = 7; p.clawL.y = 3; p.clawL.open = false;
    if (card) grip(p, -7 + frame(t, 250));
    front(p, (b, f) => {
      if (card) return rect(b, f.cx + 13, f.top - 13 + frame(t, 250), 7, 8, 'Y');
      // a blast on the whistle
      art(b, ['NNNWW', 'NDNNN', '.NN..'], f.cx - 4, f.top + 8);
      for (let i = 0; i < 3; i++) line(b, f.cx - 14 - frame(t, 100), f.top + 3 + i * 3, f.cx - 18 - frame(t, 100), f.top + i * 5 - 1, 'W');
    });
  } },
];
