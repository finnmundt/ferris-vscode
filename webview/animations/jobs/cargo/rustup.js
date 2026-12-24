// Scenes while `rustup` runs.

import { GROUND, rect, text, art } from '../../../sprite.js';
import { frame, wave, part, clamp01, front, back, happy, grip, claws, spark } from '../../kit.js';
import { FLASK } from '../../props.js';

const UPARROW = ['...G...', '..GGG..', '.GGGGG.', 'GGGGGGG', '..GGG..', '..GGG..', '..GGG..'];
const STAR = ['..Y..', '.YYY.', 'YYYYY', '.YYY.', '.Y.Y.'];

export default [
  { id: 'uparrow', label: 'Lifting an arrow', run(p, t) {
    claws(p, -7); p.lookY = -1; happy(p);
    front(p, (b, f) => art(b, UPARROW, f.cx - 4, f.top - 8 - ((t / 110) % 5)));
  } },
  { id: 'ladder', label: 'Climbing a ladder', run(p, t) {
    const u = part(t, 3600);
    p.dy = -Math.round(clamp01(u * 1.4) * 13);
    p.legs = u < 0.72 ? (frame(t, 180) ? 'walk0' : 'walk1') : 'stand';
    p.clawL.y = u < 0.72 && frame(t, 180) ? -7 : -3; p.clawR.y = u < 0.72 && !frame(t, 180) ? -7 : -3;
    if (u > 0.72) { happy(p); claws(p, -8); }
    back(p, (b, f) => {
      for (const x of [-9, 8]) rect(b, f.cx + x, 20, 2, 28, 'C');
      for (let y = 23; y < GROUND; y += 4) rect(b, f.cx - 8, y, 16, 1, 'T');
    });
  } },
  { id: 'potion', label: 'Drinking a potion', run(p, t) {
    const u = part(t, 3200);
    p.clawR.x = 5; grip(p, u < 0.35 ? 2 : -1);
    if (u < 0.35) { p.eyes = 'closed'; p.mouth = 'open'; }
    else { p.eyes = 'star'; p.mouth = 'grin'; p.clawR.x = 0; claws(p, -7); p.dy = -Math.abs(wave(t, 500, 3)); }
    front(p, (b, f) => {
      if (u < 0.35) art(b, FLASK, f.cx + 4, f.top + 4);
      else for (let i = 0; i < 14; i++) rect(b, f.cx - 21 + i * 3 + (i % 2), 46 - ((t / 40 + i * 9) % 28), 1, 3, i % 2 ? 'G' : 'Y');
    });
  } },
  { id: 'levelup', label: 'Levelling up', run(p, t) {
    const u = part(t, 2600);
    p.dy = u > 0.5 ? -Math.round(Math.sin(((u - 0.5) * 2) * Math.PI) * 9) : 0;
    p.bob = u < 0.5 ? frame(t, 120) * 2 : 0;
    if (u > 0.5) { happy(p); claws(p, -7); p.legs = 'tuck'; } else p.eyes = 'closed';
    front(p, (b, f) => {
      const n = Math.min(3, Math.floor(u * 7));
      for (let i = 0; i < n; i++) art(b, STAR, f.cx - 12 + i * 10, 19 + (i === 1 ? -1 : 2));
      if (u > 0.5) text(b, 'UP!', f.cx + 17, f.top - 4, 'G');
    });
  } },
  { id: 'newshell', label: 'Getting a golden shell', run(p, t) {
    const u = part(t, 3400);
    const sweep = clamp01((u - 0.2) / 0.4);
    if (u > 0.6) { happy(p); p.tint = { O: 'Y', S: '#c99a12', L: '#fff1a8' }; claws(p, -6); }
    else p.eyes = 'closed';
    front(p, (b, f) => {
      const y = f.top - 6 + sweep * 24;
      if (u > 0.2 && u < 0.6) { rect(b, f.cx - 22, y, 44, 1, 'Y'); rect(b, f.cx - 18, y - 2, 36, 1, 'W'); }
      if (u > 0.6) for (let i = 0; i < 5; i++) if (frame(t + i * 130, 170, 3) === 0) spark(b, f.cx - 20 + i * 10, 22 + (i % 2) * 6, 'W');
    });
  } },
];
