// Scenes while `cargo fix` runs.

import { GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, wave, part, front, happy, aside, grip, spark } from '../../kit.js';
import { GOLD, GEAR } from '../../props.js';

const WRENCH = ['NN.NN', 'NNNNN', '.NNN.', '..N..', '..N..', '..N..', '.NNN.'];
const BUG = ['D.....D', '.DGGGD.', 'DGDGDGD', '.DGGGD.', 'D.....D'];
const VASE = ['...VVVVVVVV...', '....VVVVVV....', '.....VVVV.....', '.....VVVV.....', '....VVVVVV....', '..VVVVVVVVVV..', '.VWVVVVVVVVVV.', 'VWVVVVVVVVVVVV', 'VWVVVVVVVVVVVV', 'BBBBBBBBBBBBBB', 'VVVVVVVVVVVVVV', 'VVVVVVVVVVVVVV', '.VVVVVVVVVVVV.', '..VVVVVVVVVV..', '...VVVVVVVV...', '....VVVVVV....', '...VVVVVVVV...'];

export default [
  { id: 'wrench', label: 'Tightening a gear', run(p, t) {
    aside(p, 8);
    const done = part(t, 3400) > 0.65;
    const turn = done || frame(t, 280);
    grip(p, turn ? 1 : -3); p.mouth = 'tongue';
    if (done) happy(p);
    front(p, (b, f) => {
      rect(b, 46, 30, 15, 18, 'D'); rect(b, 48, 32, 11, 1, 'N');
      art(b, done ? GOLD : GEAR, 50, 35);
      // the jaws stay on the gear, the handle goes up and down with his claw
      const y = f.top + 5 + p.clawR.y;
      line(b, f.cx + 17, y, 49, 38, 'W'); line(b, f.cx + 17, y + 1, 49, 39, 'W');
      rect(b, 49, 36, 2, 2, 'W'); rect(b, 49, 40, 2, 2, 'W');
    });
  } },
  { id: 'bandage', label: 'Putting on plasters', run(p, t) {
    aside(p);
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
  } },
  { id: 'glueing', label: 'Gluing a vase', run(p, t) {
    aside(p); p.lookY = 1;
    const u = part(t, 2800);
    const gap = Math.round(Math.max(0, 1 - u * 1.7) * 7);
    grip(p, gap ? -4 : 2);
    if (!gap) { happy(p); p.lookY = 0; }
    front(p, (b, f) => {
      art(b, VASE.map((row) => `.......${row.slice(7)}`), 46, GROUND - 17);
      art(b, VASE.map((row) => row.slice(0, 7)), 46 - gap, GROUND - 17);
      if (!gap) for (let y = 0; y < 17; y++) set(b, 52 + [0, 1, 0, -1][y & 3], GROUND - 17 + y, 'Y'); // golden joinery
      else {
        rect(b, f.cx + 13, f.top - 8, 4, 8, 'W'); rect(b, f.cx + 14, f.top, 2, 2, 'O');
        set(b, f.cx + 15, f.top + 2 + ((t / 60) % 10), 'Y');
      }
    });
  } },
  { id: 'bugnet', label: 'Catching a bug', run(p, t) {
    const u = part(t, 3000);
    aside(p, 8);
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
  } },
  { id: 'soldering', label: 'Soldering a circuit', run(p, t) {
    aside(p); p.lookY = 1;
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
  } },
];
