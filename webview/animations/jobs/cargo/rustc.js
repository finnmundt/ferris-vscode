// Scenes while `rustc` runs.

import { GROUND, set, rect, text, art, line } from '../../../sprite.js';
import { frame, wave, part, front, happy, aside, grip, busy, disc, dots, clamp01 } from '../../kit.js';
import { GOLD } from '../../props.js';

const ANVIL = ['NNNNNNNNN.', '.NNNNNNN..', '...DDD....', '...DDD....', '.DDDDDDD..'];

export default [
  { id: 'anvil', label: 'Forging on the anvil', run(p, t) {
    const hit = frame(t, 320);
    p.dx = -6; grip(p, hit ? 4 : -7); p.lookX = 1; p.mouth = 'grin';
    front(p, (b, f) => {
      art(b, ANVIL, f.cx + 17, GROUND - 5);
      rect(b, f.cx + 17, f.top + (hit ? 7 : -5), 6, 3, 'N');
      if (hit) for (const [dx, dy] of [[14, 6], [26, 6], [24, 3], [16, 3]]) set(b, f.cx + dx, f.top + dy, 'Y');
    });
  } },
  { id: 'furnace', label: 'Feeding the furnace', run(p, t) {
    aside(p);
    const u = part(t, 2800);
    grip(p, u < 0.3 ? -3 : 1);
    if (u > 0.7) happy(p);
    front(p, (b, f) => {
      rect(b, 46, 32, 17, 16, 'N'); rect(b, 57, 25, 4, 7, 'D');
      rect(b, 49, 37, 11, 8, 'E');
      dots(b, 30, ['Y', 'O', 'R'], (i) => [50 + ((i * 7) % 9), 44 - ((i * 5 + t / 60) % 6)]);
      for (let i = 0; i < 3; i++) disc(b, 59 + wave(t + i * 300, 900, 2), 23 - ((t / 110 + i * 1.7) % 5), 1, 'N');
      if (u < 0.3) rect(b, f.cx + 14 + u * 36, f.top + 1 + u * 12, 4, 3, 'C');
      if (u > 0.7) art(b, GOLD, 48, 23 + frame(t, 200));
    });
  } },
  { id: 'cauldron', label: 'Stirring a cauldron', run(p, t) {
    aside(p);
    const stir = wave(t, 800, 5);
    grip(p, -1); p.eyes = t % 2400 > 1900 ? 'closed' : 'happy'; p.mouth = 'tongue';
    front(p, (b, f) => {
      rect(b, 45, GROUND - 12, 18, 10, 'D'); rect(b, 44, GROUND - 13, 20, 2, 'N');
      rect(b, 47, GROUND - 2, 14, 2, frame(t, 150) ? 'O' : 'Y');
      line(b, f.cx + 15, f.top + 3, 54 + stir, GROUND - 13, 'C');
      for (let i = 0; i < 6; i++) disc(b, 47 + i * 3, GROUND - 15 - ((t / 90 + i * 4) % 14), i % 2, 'G');
      rect(b, 46, GROUND - 14, 16, 1, 'G');
    });
  } },
  { id: 'pottery', label: 'Shaping a pot', run(p, t) {
    busy(p, t, 160); p.clawL.hidden = true; p.clawR.x = -1; p.lookX = 1; p.dx = -10; p.mouth = 'tongue';
    front(p, (b) => {
      rect(b, 47, GROUND - 5, 16, 2, 'N'); rect(b, 53, GROUND - 3, 4, 3, 'D');
      // from a lump to a vase with neck and rim
      const u = clamp01(part(t, 3600) * 1.25);
      const tall = 4 + Math.round(u * 11);
      for (let y = 0; y < tall; y++) {
        const v = y / (tall - 1);
        const vase = v > 0.92 ? 4 : v > 0.7 ? 2 : 3 + Math.sin(v * 4.2) * 3;
        const half = Math.round(6 * (1 - v * 0.6) * (1 - u) + vase * u);
        rect(b, 55 - half, GROUND - 6 - y, half * 2, 1, 'T');
        rect(b, 55 - half + ((y + Math.floor(t / 70)) % (half * 2)), GROUND - 6 - y, 1, 1, 'C'); // it spins
        set(b, 54 + half, GROUND - 6 - y, 'N');
      }
    });
  } },
  { id: 'bitpress', label: 'Pressing bits', run(p, t) {
    aside(p);
    const u = part(t, 1000);
    const down = u > 0.4 && u < 0.65;
    grip(p, down ? 4 : -5);
    p.mouth = down ? 'wavy' : 'grin';
    front(p, (b, f) => {
      rect(b, 46, 22, 2, 26, 'D'); rect(b, 62, 22, 2, 26, 'D'); rect(b, 46, 22, 18, 2, 'D');
      const y = down ? 38 : 28;
      rect(b, 54, 24, 2, y - 24, 'N'); rect(b, 49, y, 12, 4, 'N');
      rect(b, 49, GROUND - 6, 12, down ? 2 : 4, 'W');
      line(b, f.cx + 14, f.top + 4, 46, down ? 40 : 30, 'R');
      if (u > 0.65) { text(b, '10', 48 + (u - 0.65) * 21, 18 + (1 - u) * 20, 'G'); }
    });
  } },
];
