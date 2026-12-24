// Scenes while `cargo build` runs.

import { GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, wave, part, front, aside, grip, box, dots } from '../../kit.js';
import { GEAR, CRATE, SMALL } from '../../props.js';

export default [
  { id: 'hammering', label: 'Hammering crates together', run(p, t) {
    const hit = frame(t, 300);
    grip(p, hit ? 3 : -6); p.lookX = 1;
    front(p, (b, f) => {
      art(b, CRATE, f.cx + 17, GROUND - 6);
      art(b, CRATE, f.cx + 19, GROUND - 12);
      const y = f.top + (hit ? 6 : -5);
      line(b, f.cx + 14, f.top + (hit ? 7 : 0), f.cx + 19, y + 2, 'C');
      rect(b, f.cx + 17, y, 6, 3, 'N');
      art(b, GEAR, f.cx - 26, f.top - 2 + frame(t, 200));
    });
  } },
  { id: 'bricklaying', label: 'Laying bricks', run(p, t) {
    aside(p, 8);
    const n = Math.floor(t / 320) % 24;
    grip(p, frame(t, 320) ? 3 : -3);
    front(p, (b, f) => {
      for (let i = 0; i <= n; i++) {
        const row = Math.floor(i / 3);
        rect(b, 45 + (i % 3) * 6 + (row % 2) * 2, GROUND - 3 - row * 3, 5, 2, row % 2 ? 'R' : 'C');
      }
      rect(b, f.cx + 12, f.top + (frame(t, 320) ? 6 : 0), 5, 2, 'R');
    });
  } },
  { id: 'crane', label: 'Working the crane', run(p, t) {
    aside(p); p.lookY = -1;
    grip(p, 1 + wave(t, 900, 2));
    const u = part(t, 2600);
    front(p, (b, f) => {
      rect(b, 60, 19, 2, 29, 'Y');
      rect(b, 34, 19, 28, 2, 'Y');
      const x = u < 0.5 ? 36 + u * 36 : 54;
      const y = u < 0.5 ? 27 : 27 + (u - 0.5) * 30;
      line(b, x + 3, 21, x + 3, y, 'N');
      art(b, SMALL, x + 1, y);
      art(b, SMALL, 52, GROUND - 5);
      rect(b, f.cx + 13, GROUND - 4, 4, 4, 'D');
      line(b, f.cx + 15, GROUND - 4, f.cx + 15 + wave(t, 900, 2), GROUND - 9, 'N');
    });
  } },
  { id: 'welding', label: 'Welding a frame', run(p, t) {
    aside(p, 8); grip(p, 2);
    front(p, (b, f) => {
      rect(b, f.cx - 8, f.top + 1, 17, 8, 'D');
      rect(b, f.cx - 5, f.top + 3, 11, 3, frame(t, 120) ? 'B' : 'N');
      box(b, 47, GROUND - 14, 14, 14, 'N');
      line(b, 47, GROUND - 14, 60, GROUND - 1, 'N');
      const y = GROUND - 13 + Math.floor(part(t, 2400) * 12);
      line(b, f.cx + 14, f.top + 6, 46, y, 'D');
      dots(b, 10, ['Y', 'W', 'O'], (i) => [47 + ((i * 5 + t / 30) % 9) - 4, Math.min(GROUND - 1, y + ((i * 7 + t / 45) % 9) - 3)]);
    });
  } },
  { id: 'conveyor', label: 'Running the conveyor belt', run(p, t) {
    p.dx = 9; p.lookX = -1;
    p.clawL.y = frame(t, 350) ? 2 : -4;
    front(p, (b) => {
      rect(b, 0, GROUND - 3, 26, 2, 'D');
      for (let x = 0; x < 26; x += 4) set(b, x + frame(t, 110, 4), GROUND - 1, 'N');
      for (let i = 0; i < 2; i++) art(b, SMALL, ((t / 60 + i * 15) % 28) - 4, GROUND - 8);
      rect(b, 52, GROUND - 16, 12, 16, 'N');
      rect(b, 55, GROUND - 12, 6, 5, frame(t, 260) ? 'G' : 'Y');
      art(b, GEAR, 54, GROUND - 22 + frame(t, 200));
    });
  } },
];
