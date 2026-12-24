// Scenes while `cargo fix` runs.

import { art, rect, set, line, GROUND } from '../../../sprite.js';
import { front, frame, wave, part, happy, grip, disc, spark } from '../../kit.js';
import { GEAR } from '../../props.js';

const WRENCH = ['NN.NN', 'NNNNN', '.NNN.', '..N..', '..N..', '..N..', '.NNN.'];
const BUG = ['D.....D', '.DGGGD.', 'DGDGDGD', '.DGGGD.', 'D.....D'];

export default [
  function wrench(p, t) {
      const turn = frame(t, 280);
      grip(p, turn ? 2 : -3); p.lookX = 1; p.mouth = 'tongue';
      front(p, (b, f) => { art(b, WRENCH, f.cx + 15, f.top + (turn ? 4 : -1)); art(b, GEAR, f.cx + 21, GROUND - 7); });
    },
  function bandage(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 3000);
      grip(p, u < 0.6 ? -4 + frame(t, 200) * 2 : -7);
      if (u > 0.6) happy(p); else p.mouth = 'wavy';
      front(p, (b) => {
        rect(b, 47, 30, 16, 18, 'B');
        line(b, 55, 30, 52, 36, 'E'); line(b, 52, 36, 57, 40, 'E'); line(b, 57, 40, 54, 47, 'E');
        for (let i = 0; i < Math.min(3, Math.floor(u * 6)); i++) {
          const y = 32 + i * 6;
          rect(b, 49, y, 12, 3, 'T'); rect(b, 53, y, 4, 3, 'W'); set(b, 51, y + 1, 'C'); set(b, 58, y + 1, 'C');
        }
      });
    },
  function glueing(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = 1;
      const u = part(t, 2800);
      const gap = Math.round(Math.max(0, 1 - u * 1.7) * 7);
      grip(p, gap ? -4 : 2);
      if (!gap) { happy(p); p.lookY = 0; }
      front(p, (b, f) => {
        disc(b, 53, GROUND - 9, 7, 'V');
        for (let y = GROUND - 17; y < GROUND; y++) {
          const jag = [0, 1, 0, -1][y & 3];
          set(b, 53 + jag, y, gap ? 'E' : 'Y');
        }
        if (gap) {
          rect(b, 54, GROUND - 17, 1, 17, null);
          rect(b, 54 - gap, GROUND - 17, gap, 17, null);
          disc(b, 53 - gap - 2, GROUND - 9, 3, 'V');
          rect(b, f.cx + 13, f.top - 8, 4, 8, 'W'); rect(b, f.cx + 14, f.top, 2, 2, 'O');
          set(b, f.cx + 15, f.top + 2 + ((t / 60) % 10), 'Y');
        }
      });
    },
  function bugnet(p, t) {
      const u = part(t, 3000);
      p.dx = -8; p.lookX = 1;
      const swung = u > 0.65;
      grip(p, swung ? 3 : -7 + wave(t, 400, 1));
      if (swung) happy(p); else p.mouth = 'flat';
      front(p, (b, f) => {
        const x = swung ? 54 : 52 + wave(t, 900, 7);
        const y = swung ? GROUND - 6 : GROUND - 8 - Math.abs(wave(t, 600, 9));
        art(b, BUG, x - 3, y);
        const nx = swung ? 54 : f.cx + 20;
        const ny = swung ? GROUND - 9 : f.top - 9;
        line(b, f.cx + 14, f.top + 5, nx - 4, ny + 4, 'C');
        for (let a = 0; a < 6.3; a += 0.2) set(b, nx + Math.cos(a) * 6, ny + Math.sin(a) * 6, 'W');
        if (swung) for (let k = -4; k <= 4; k += 3) line(b, nx + k, ny - 4, nx + k, ny + 4, 'N');
      });
    },
  function soldering(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = 1;
      const n = Math.floor(t / 600) % 6;
      const [sx, sy] = [[48, 34], [55, 32], [60, 37], [52, 40], [58, 43], [49, 43]][n];
      grip(p, (sy - 38) / 2);
      front(p, (b, f) => {
        rect(b, 45, 29, 18, 18, 'G');
        line(b, 48, 34, 55, 32, 'Y'); line(b, 55, 32, 60, 37, 'Y'); line(b, 60, 37, 52, 40, 'Y'); line(b, 52, 40, 58, 43, 'Y'); line(b, 58, 43, 49, 43, 'Y');
        rect(b, 50, 35, 5, 4, 'D');
        line(b, f.cx + 15, f.top + 5, sx - 1, sy - 1, 'N'); spark(b, sx, sy, frame(t, 90) ? 'W' : 'O');
        for (let i = 0; i < 4; i++) set(b, sx + wave(t + i * 150, 500, 2), sy - 4 - ((t / 80 + i * 3) % 10), 'N');
      });
    },
];
