// Scenes while `cargo doc` runs.

import { art, rect, set, line, GROUND } from '../../../sprite.js';
import { front, frame, part, grip, busy, box, disc } from '../../kit.js';

const BOOK = ['CCCCCCCCCCCC', 'CWWWWCCWWWWC', 'CWNNWCCWNNWC', 'CWWWWCCWWWWC', 'CCCCCCCCCCCC'];

export default [
  function writing(p, t) {
      busy(p, t, 260); p.clawR.x = 5 + frame(t, 160, 3); p.mouth = 'tongue';
      front(p, (b, f) => {
        art(b, BOOK, f.cx - 6, f.top + 8);
        line(b, f.cx + 2 + frame(t, 160, 3), f.top + 9, f.cx + 9, f.top + 2, 'W');
      });
    },
  function typewriter(p, t) {
      busy(p, t, 110); p.mouth = 'flat';
      const u = part(t, 2600);
      front(p, (b, f) => {
        const h = 2 + Math.floor(u * 9);
        rect(b, f.cx - 6, f.top + 10 - h, 12, h, 'W');
        for (let y = f.top + 11 - h; y < f.top + 9; y += 2) rect(b, f.cx - 4, y, 4 + ((y * 3) % 5), 1, 'D');
        rect(b, f.cx - 10, f.top + 10, 20, 6, 'N');
        for (let x = -8; x < 9; x += 3) rect(b, f.cx + x, f.top + 12 + ((x + frame(t, 110)) & 1), 2, 2, 'D');
      });
    },
  function bookshelf(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = Math.floor(t / 420) % 13;
      grip(p, part(t, 420) < 0.5 ? -5 : 1);
      front(p, (b, f) => {
        box(b, 45, 25, 19, 23, 'C'); rect(b, 45, 36, 19, 1, 'C');
        for (let i = 0; i < n; i++) {
          const h = 7 + ((i * 5) % 3);
          rect(b, 46 + (i % 6) * 3, (i < 6 ? 36 : 47) - h, 2, h, ['R', 'B', 'G', 'Y', 'V', 'P'][i % 6]);
        }
        rect(b, f.cx + 14, f.top + (part(t, 420) < 0.5 ? -4 : 2), 2, 8, 'Y');
      });
    },
  function scroll(p, t) {
      p.dx = -5; p.clawR.x = 4; grip(p, -5); p.clawL.y = -3;
      p.mouth = frame(t, 220) ? 'open' : 'flat'; p.lookX = 1; p.lookY = 1;
      front(p, (b, f) => {
        const len = 4 + Math.floor(part(t, 3200) * 26);
        const x = f.cx + 14;
        rect(b, x - 1, 24, 14, 2, 'C');
        rect(b, x, 26, 12, Math.min(len, GROUND - 26), 'T');
        for (let y = 28; y < Math.min(26 + len, GROUND) - 1; y += 3) rect(b, x + 2, y, 5 + ((y * 7) % 4), 1, 'C');
        if (len > GROUND - 26) disc(b, x + 14 - (len - (GROUND - 26)), GROUND - 2, 2, 'T');
      });
    },
  function stamping(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = Math.floor(t / 500) % 6;
      const down = part(t, 500) > 0.6;
      grip(p, down ? 4 : -6); if (down) p.bob = 1;
      front(p, (b, f) => {
        for (let i = 0; i <= n; i++) { rect(b, 46, GROUND - 3 - i * 3, 15, 2, 'W'); set(b, 57, GROUND - 3 - i * 3, i < n || down ? 'R' : 'W'); }
        const x = down ? 50 : f.cx + 13;
        const y = down ? GROUND - 10 - n * 3 : f.top - 6;
        rect(b, x + 2, y, 3, 4, 'C'); rect(b, x, y + 4, 7, 3, 'R');
      });
    },
];
