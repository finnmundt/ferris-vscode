// Scenes while `cargo update` runs.

import { GROUND, set, rect, textWidth, text, art, line } from '../../../sprite.js';
import { frame, wave, part, front, happy, aside, grip, disc, spark, dots } from '../../kit.js';
import { GEAR, GOLD } from '../../props.js';

export default [
  { id: 'arrows', label: 'Turning the update arrows', run(p, t) {
    p.clawL.y = -6 + wave(t, 800, 3); p.clawR.y = -6 - wave(t, 800, 3); p.lookY = -1;
    front(p, (b, f) => {
      for (let i = 0; i < 16; i++) {
        if (i % 8 > 5) continue;
        const a = t / 300 + (i * Math.PI) / 8;
        rect(b, f.cx - 1 + Math.cos(a) * 7, f.top - 9 + Math.sin(a) * 6, 2, 2, i < 8 ? 'B' : 'G');
      }
    });
  } },
  { id: 'gearswap', label: 'Swapping an old gear', run(p, t) {
    aside(p, 9);
    p.clip = true; // the old gear drops out of sight
    const u = part(t, 2600);
    grip(p, u < 0.5 ? -6 : -1);
    if (u > 0.7) happy(p);
    front(p, (b, f) => {
      rect(b, 46, 27, 17, 17, 'D');
      if (u < 0.45) art(b, GEAR, 51 + u * 10, 32 + u * u * 90);
      else art(b, GOLD, u < 0.7 ? f.cx + 15 + ((u - 0.45) / 0.25) * (51 - f.cx - 15) : 51, 32);
      if (u > 0.7) for (const [x, y] of [[48, 29], [61, 41], [61, 29]]) if (frame(t + x * 9, 200)) spark(b, x, y);
    });
  } },
  { id: 'paintroller', label: 'Painting a wall', run(p, t) {
    aside(p);
    const u = part(t, 3000);
    const y = 30 + wave(t, 500, 7);
    grip(p, (y - 33) / 2);
    front(p, (b, f) => {
      rect(b, 46, 24, 17, 22, 'N');
      rect(b, 46, 24, Math.ceil(u * 17), 22, 'G');
      const x = 46 + Math.floor(u * 11);
      rect(b, x, y, 6, 4, 'W'); line(b, x, y + 2, f.cx + 15, f.top + 4, 'D');
      dots(b, 6, ['G'], (i) => [46 + i * 3, 46 + ((t / 70 + i * 2) % 3)]);
    });
  } },
  { id: 'calendar', label: 'Tearing off the calendar', run(p, t) {
    aside(p);
    const day = 1 + Math.floor(t / 350) % 30;
    grip(p, part(t, 350) < 0.5 ? -4 : 0);
    front(p, (b) => {
      rect(b, 46, 26, 17, 18, 'W'); rect(b, 46, 26, 17, 5, 'R');
      for (const x of [49, 59]) rect(b, x, 24, 1, 4, 'N');
      text(b, String(day), 55 - Math.floor(textWidth(String(day)) / 2), 35, 'D');
      const u = part(t, 350);
      rect(b, 46 + u * 10, 31 - u * 9, 17 - u * 12, 2, 'T');
    });
  } },
  { id: 'satellite', label: 'Listening with a satellite dish', run(p, t) {
    aside(p); p.lookY = -1; grip(p, -3 + frame(t, 500));
    front(p, (b) => {
      rect(b, 54, 40, 2, 8, 'N'); rect(b, 50, GROUND - 2, 10, 2, 'D');
      for (let i = -6; i <= 6; i++) rect(b, 55 + i, 40 - Math.floor((i * i) / 6) - 2, 1, 3, 'W');
      line(b, 55, 37, 51, 31, 'N'); disc(b, 51, 31, 1, 'R');
      for (let k = 0; k < 3; k++) {
        const r = 4 + ((t / 90 + k * 3.3) % 10);
        for (let a = 2.6; a < 4.4; a += 0.18) set(b, 51 + Math.cos(a) * r, 31 + Math.sin(a) * r, 'B');
      }
    });
  } },
];
