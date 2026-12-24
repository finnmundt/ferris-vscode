// Scenes while `cargo fmt` runs.

import { GROUND, set, rect, line } from '../../../sprite.js';
import { frame, wave, part, front, aside, grip, box, spark } from '../../kit.js';

export default [
  { id: 'tidying', label: 'Straightening a stack', run(p, t) {
    p.clawR.y = wave(t, 600, 3); p.lookX = 1; p.dx = -6; p.mouth = 'flat';
    front(p, (b, f) => {
      const tidy = Math.min(1, (t % 3200) / 2200);
      for (let i = 0; i < 5; i++) {
        const mess = [7, -3, 5, -5, 2][i] * (1 - tidy);
        rect(b, f.cx + 18 + mess, GROUND - 3 - i * 3, 10, 2, ['B', 'V', 'G', 'Y', 'R'][i]);
      }
    });
  } },
  { id: 'ironing', label: 'Ironing', run(p, t) {
    aside(p, 9); p.lookY = 1;
    const u = part(t, 2400);
    const x = 43 + Math.floor((u < 0.5 ? u * 2 : 2 - u * 2) * 13);
    grip(p, 2);
    front(p, (b, f) => {
      for (let i = 42; i < 64; i++) set(b, i, GROUND - 9 + (i > x + 6 && u < 0.5 ? wave(i * 90, 500, 1) : 0), 'W');
      rect(b, 42, GROUND - 8, 22, 2, 'B');
      line(b, 45, GROUND - 6, 58, GROUND - 1, 'N'); line(b, 58, GROUND - 6, 45, GROUND - 1, 'N');
      rect(b, x, GROUND - 13, 8, 4, 'N'); rect(b, x + 2, GROUND - 16, 5, 1, 'D'); line(b, x + 2, GROUND - 16, f.cx + 15, f.top + 4, 'D');
      for (let i = 0; i < 4; i++) set(b, x - 2 + i * 3, GROUND - 18 - ((t / 90 + i * 3) % 7), 'W');
    });
  } },
  { id: 'combing', label: 'Combing his shell', run(p, t) {
    const at = wave(t, 1400, 10);
    grip(p, -7); p.eyes = 'happy'; p.blush = true;
    p.clawR.x = Math.round((10 - at) / 3);
    front(p, (b, f) => {
      const x = f.cx + at - 4;
      rect(b, x, f.top - 4, 10, 2, 'V');
      for (let i = 0; i < 10; i += 2) rect(b, x + i, f.top - 2, 1, 3, 'V');
      for (let i = 0; i < 4; i++) if (frame(t + i * 170, 190, 3) === 0) spark(b, f.cx - 13 + i * 9, f.top - 7 - (i % 2) * 3, 'W');
    });
  } },
  { id: 'ruler', label: 'Lining up the indents', run(p, t) {
    aside(p, 11); p.mouth = 'tongue';
    const n = Math.floor(t / 450) % 7;
    grip(p, -5 + n * 2);
    front(p, (b) => {
      const indent = [0, 4, 8, 8, 4, 0];
      for (let i = 0; i < 6; i++) {
        const x = 45 + (i < n ? indent[i] : (i * 7) % 9);
        rect(b, x, 26 + i * 4, 9, 2, i < n ? 'G' : 'N');
      }
      rect(b, 43, 23, 2, 25, 'Y');
      for (let y = 24; y < 47; y += 3) set(b, 43, y, 'D');
    });
  } },
  { id: 'jars', label: 'Sorting by colour', run(p, t) {
    aside(p, 11); p.lookY = 1;
    const n = Math.floor(t / 380) % 10;
    const u = part(t, 380);
    grip(p, u < 0.5 ? -6 : -1);
    front(p, (b) => {
      const colors = ['R', 'G', 'B'];
      for (let k = 0; k < 3; k++) box(b, 43 + k * 7, GROUND - 16, 6, 16, 'W');
      for (let i = 0; i < n; i++) rect(b, 45 + (i % 3) * 7, GROUND - 4 - Math.floor(i / 3) * 4, 2, 3, colors[i % 3]);
      rect(b, 45 + (n % 3) * 7, 22 + u * (GROUND - 26 - Math.floor(n / 3) * 4), 2, 3, colors[n % 3]);
    });
  } },
];
