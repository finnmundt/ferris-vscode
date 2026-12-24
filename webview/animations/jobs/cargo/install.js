// Scenes while `cargo install` runs.

import { GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, wave, part, clamp01, front, happy, aside, grip, disc } from '../../kit.js';
import { CRATE, SMALL } from '../../props.js';

export default [
  { id: 'airdrop', label: 'Receiving an airdrop', run(p, t) {
    const u = Math.min(1, (t % 3200) / 2400);
    aside(p, 6); p.lookY = u < 1 ? -1 : 1;
    if (u >= 1) happy(p);
    front(p, (b, f) => {
      const x = f.cx + 18 + wave(t, 900, u < 1 ? 2 : 0);
      const y = 27 + u * (GROUND - 33);
      if (u < 1) { rect(b, x - 1, y - 9, 10, 2, 'R'); rect(b, x - 3, y - 7, 14, 2, 'W'); line(b, x - 3, y - 5, x, y, 'N'); line(b, x + 10, y - 5, x + 7, y, 'N'); }
      art(b, CRATE, x, y);
    });
  } },
  { id: 'screwdriver', label: 'Screwing on a panel', run(p, t) {
    aside(p); p.mouth = 'tongue';
    const n = Math.floor(t / 900) % 4;
    const [sx, sy] = [[49, 29], [59, 29], [59, 41], [49, 41]][n];
    grip(p, sy - 37);
    front(p, (b, f) => {
      rect(b, 46, 26, 17, 19, 'N'); rect(b, 51, 32, 7, 7, 'D');
      for (let i = 0; i < 4; i++) set(b, [49, 59, 59, 49][i], [29, 29, 41, 41][i], i < n ? 'G' : 'D');
      rect(b, f.cx + 19, sy - 1, 5, 3, frame(t, 120) ? 'R' : 'P'); rect(b, f.cx + 24, sy, sx - f.cx - 24, 1, 'W'); // it turns
      if (frame(t, 120)) { set(b, sx + 1, sy - 2, 'Y'); set(b, sx + 1, sy + 2, 'Y'); }
    });
  } },
  { id: 'plugin', label: 'Plugging in a light', run(p, t) {
    aside(p);
    const u = part(t, 2800);
    const v = clamp01(u * 2);
    const on = v === 1;
    grip(p, 2); p.clawR.x = on ? -2 : 2 - Math.round(v * 3);
    if (on) { happy(p); p.lookY = -1; }
    front(p, (b, f) => {
      const x = f.cx + 15 + v * (55 - f.cx - 15);
      rect(b, 58, 34, 5, 10, 'W'); set(b, 59, 37, 'D'); set(b, 59, 40, 'D');
      line(b, f.cx - 10, GROUND - 1, x - 3, f.top + 6, 'D');
      rect(b, x - 3, f.top + 4, 4, 5, 'N');
      disc(b, 55, 23, 3, on ? 'Y' : 'D'); rect(b, 54, 27, 3, 2, 'N');
      if (on) for (const [x2, y2] of [[50, 20], [61, 19], [50, 27], [61, 27]]) if (frame(t + x2 * 7, 180)) set(b, x2, y2, 'Y');
    });
  } },
  { id: 'flatpack', label: 'Building a shelf', run(p, t) {
    aside(p);
    const step = Math.floor(t / 700) % 6;
    grip(p, part(t, 700) < 0.5 ? -4 : 3);
    if (step >= 5) happy(p); else p.mouth = 'wavy';
    front(p, (b) => {
      if (step > 0) rect(b, 47, 27, 2, 21, 'T');
      if (step > 1) rect(b, 60, 27, 2, 21, 'T');
      if (step > 2) rect(b, 49, 28, 11, 2, 'C');
      if (step > 3) rect(b, 49, 36, 11, 2, 'C');
      if (step > 4) { art(b, SMALL, 50, 31); art(b, SMALL, 52, 39); }
      for (let i = step; i < 4; i++) rect(b, 2 + i, GROUND - 1 - i, 10, 1, i % 2 ? 'C' : 'T');
    });
  } },
  { id: 'drone', label: 'Guiding a delivery drone', run(p, t) {
    const u = part(t, 3400);
    aside(p, 8); p.lookY = u < 0.6 ? -1 : 1;
    p.clawR.y = u < 0.6 ? -7 + wave(t, 300, 2) : 1;
    if (u > 0.6) happy(p);
    front(p, (b) => {
      const drop = clamp01(u / 0.6);
      const x = 48;
      const y = u < 0.75 ? 21 + drop * 14 : 35 - (u - 0.75) * 70;
      rect(b, x + 1, y + 2, 9, 3, 'D'); set(b, x + 5, y + 3, frame(t, 200) ? 'R' : 'G');
      for (const px of [x - 2, x + 9]) rect(b, px + frame(t, 60) * 2, y, 3, 1, 'W');
      art(b, CRATE, x + 2, u < 0.6 ? y + 6 : GROUND - 6);
    });
  } },
];
