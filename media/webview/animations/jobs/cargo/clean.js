// Scenes while `cargo clean` runs.

import { rect, set, line, GROUND } from '../../../sprite.js';
import { front, frame, wave, part, clamp01, grip, disc, dots } from '../../kit.js';

export default [
  function broom(p, t) {
      const swing = wave(t, 450, 4);
      grip(p, 1); p.lookX = 1; p.lookY = 1; p.dx = wave(t, 1800, 4);
      front(p, (b, f) => {
        line(b, f.cx + 14, f.top + 4, f.cx + 18 + swing, GROUND - 4, 'C');
        rect(b, f.cx + 15 + swing, GROUND - 3, 7, 3, 'Y');
        dots(b, 12, ['N', 'T'], (i) => [f.cx + 20 + swing + ((i * 5 + t / 50) % 14), GROUND - 1 - ((i * 7 + t / 90) % 8)]);
      });
    },
  function mop(p, t) {
      const swing = wave(t, 1000, 8);
      p.dx = -6; grip(p, 1); p.lookX = 1; p.lookY = 1;
      front(p, (b, f) => {
        line(b, f.cx + 14, f.top + 4, f.cx + 20 + swing, GROUND - 3, 'C');
        for (let x = 0; x < 9; x++) rect(b, f.cx + 16 + swing + x, GROUND - 3, 1, 2 + frame(t + x * 70, 140), 'W');
        rect(b, 56, GROUND - 8, 8, 8, 'N'); rect(b, 57, GROUND - 8, 6, 2, 'B');
        dots(b, 10, ['B', 'W'], (i) => [f.cx + 8 + i * 3, GROUND - 1]);
      });
    },
  function vacuum(p, t) {
      p.dx = -8; grip(p, 2); p.lookX = 1; p.eyes = 'happy';
      p.bob = frame(t, 90);
      front(p, (b, f) => {
        line(b, f.cx + 15, f.top + 6, f.cx + 22, GROUND - 4, 'D');
        rect(b, f.cx + 19, GROUND - 3, 7, 3, 'R');
        rect(b, f.cx - 27 + 0, GROUND - 7, 8, 7, 'R'); line(b, f.cx - 19, GROUND - 4, f.cx - 13, f.top + 7, 'D');
        for (let i = 0; i < 9; i++) {
          const u = part(t + i * 170, 1500);
          set(b, 63 - u * (63 - f.cx - 24), 26 + ((i * 7) % 20) + u * (GROUND - 2 - 26 - ((i * 7) % 20)), i % 2 ? 'N' : 'T');
        }
      });
    },
  function bathtub(p, t) {
      p.dy = -2; p.legs = 'tuck'; p.eyes = 'closed'; p.blush = true;
      p.clawL.y = -5 + frame(t, 220) * 2; p.clawR.y = -3 - frame(t, 220) * 2;
      front(p, (b, f) => {
        rect(b, f.cx - 18, f.top + 8, 36, 8, 'W'); rect(b, f.cx - 16, f.top + 9, 32, 1, 'B');
        for (const x of [-15, 13]) rect(b, f.cx + x, GROUND - 2, 3, 2, 'N');
        for (let i = 0; i < 10; i++) disc(b, f.cx - 15 + i * 3 + wave(t + i * 300, 900, 1), f.top + 7 - (i % 3), 1 + (i % 2), 'W');
        dots(b, 6, ['B', 'W'], (i) => [f.cx - 12 + i * 5, f.top + 3 - ((t / 60 + i * 9) % 14)]);
      });
    },
  function trashbin(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 1100);
      grip(p, u < 0.4 ? -6 : 0);
      front(p, (b, f) => {
        rect(b, 49, GROUND - 13, 13, 13, 'N');
        for (let x = 52; x < 61; x += 3) rect(b, x, GROUND - 11, 1, 9, 'D');
        rect(b, 48, GROUND - 15 - (u > 0.75 ? 2 : 0), 15, 2, 'D');
        const v = clamp01((u - 0.4) / 0.5);
        if (v < 1) disc(b, f.cx + 16 + v * (55 - f.cx - 16), f.top - 4 - Math.sin(v * Math.PI) * 9 + v * (GROUND - 14 - f.top), 2, 'W');
        dots(b, 6, ['T', 'N'], (i) => [3 + ((i * 5) % 14), GROUND - 1 - (i % 2)]);
      });
    },
];
