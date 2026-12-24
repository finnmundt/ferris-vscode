// Scenes while `cargo test` runs.

import { GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, wave, part, clamp01, front, happy, aside, grip, disc, spark, dots } from '../../kit.js';
import { FLASK, BOARD } from '../../props.js';

export default [
  { id: 'lab', label: 'Testing in the lab', run(p, t) {
    grip(p, -2 + wave(t, 700, 1)); p.lookX = 1; p.mouth = 'flat';
    front(p, (b, f) => {
      art(b, FLASK, f.cx + 15, f.top - 2 + wave(t, 700, 1));
      for (let i = 0; i < 3; i++) set(b, f.cx + 17 + (i % 2), f.top - 4 - ((t / 90 + i * 4) % 9), 'G');
      art(b, BOARD, f.cx - 24, f.top + 2);
      for (let i = 0; i < frame(t, 500, 4); i++) set(b, f.cx - 20, f.top + 4 + i * 2, 'G');
    });
  } },
  { id: 'darts', label: 'Throwing darts', run(p, t) {
    aside(p);
    const u = part(t, 1500);
    grip(p, u < 0.35 ? -7 : 0);
    if (u > 0.75) happy(p);
    front(p, (b, f) => {
      disc(b, 55, 32, 7, 'W'); disc(b, 55, 32, 5, 'R'); disc(b, 55, 32, 3, 'W'); disc(b, 55, 32, 1, 'R');
      rect(b, 55, 40, 1, 8, 'C');
      const v = clamp01((u - 0.35) / 0.35);
      const x = f.cx + 15 + v * (52 - f.cx - 15);
      const y = f.top - 3 - Math.sin(v * Math.PI) * 6 + v * (35 - f.top);
      rect(b, x, y, 4, 1, 'Y'); set(b, x - 1, y - 1, 'B'); set(b, x - 1, y + 1, 'B');
    });
  } },
  { id: 'microscope', label: 'Looking through a microscope', run(p, t) {
    aside(p, 9); p.lookY = 1;
    p.eyes = t % 2200 > 1700 ? 'star' : 'open';
    grip(p, 4 + frame(t, 300));
    front(p, (b) => {
      rect(b, 48, GROUND - 2, 14, 2, 'D');
      line(b, 58, GROUND - 3, 58, 30, 'N'); line(b, 59, GROUND - 3, 59, 30, 'N');
      line(b, 57, 30, 49, 36, 'N'); line(b, 57, 29, 49, 35, 'N'); line(b, 58, 28, 51, 34, 'N');
      rect(b, 46, 36, 5, 2, 'D');
      rect(b, 46, 42, 12, 1, 'B');
      dots(b, 3, ['G', 'P', 'Y'], (i) => [48 + i * 3 + wave(t + i * 200, 600, 1), 41]);
    });
  } },
  { id: 'loadtest', label: 'Loading weights on a beam', run(p, t) {
    aside(p, 9);
    const n = 1 + frame(t, 600, 5);
    p.mouth = n > 3 ? 'wavy' : 'flat';
    if (n > 3) p.eyes = 'wide';
    grip(p, -4 + frame(t, 300) * 2);
    front(p, (b) => {
      const sag = n - 1;
      line(b, 44, 38, 54, 38 + sag, 'N'); line(b, 54, 38 + sag, 63, 38, 'N');
      for (const x of [44, 63]) rect(b, x, 38, 1, 10, 'C');
      for (let i = 0; i < n; i++) { rect(b, 50, 35 + sag - i * 3, 9, 2, 'D'); rect(b, 53, 34 + sag - i * 3, 3, 1, 'N'); }
    });
  } },
  { id: 'trafficlight', label: 'Waiting for green', run(p, t) {
    aside(p, 9); p.lookY = -1;
    const at = frame(t, 700, 4);
    const light = [0, 1, 2, 2][at];
    if (light === 2) happy(p); else p.mouth = 'flat';
    p.clawL.y = light === 2 ? -6 : 0;
    front(p, (b) => {
      rect(b, 50, 20, 9, 21, 'D');
      ['R', 'Y', 'G'].forEach((c, i) => disc(b, 54, 24 + i * 7, 2, i === light ? c : 'N'));
      rect(b, 54, 41, 1, 7, 'N');
      if (light === 2) for (const [x, y] of [[47, 36], [61, 40]]) spark(b, x, y, 'G');
    });
  } },
];
