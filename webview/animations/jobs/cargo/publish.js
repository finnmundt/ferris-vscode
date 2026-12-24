// Scenes while `cargo publish` runs.

import { GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, wave, part, clamp01, front, happy, aside, grip } from '../../kit.js';
import { SMALL, rocket } from '../../props.js';

const BOTTLE = ['.C.', '.G.', 'GGG', 'GWG', 'GGG'];
const PIGEON = ['....NN.', '.WW.NEY', 'WWWNNN.', '.NNNNN.', '..R.R..'];

export default [
  { id: 'rocket', label: 'Launching a rocket', run(p, t) {
    aside(p, 8); p.lookY = -1;
    const airborne = (t % 2900) - 1200;
    const go = airborne > 0;
    p.mouth = go ? 'open' : 'flat';
    if (go) p.clawL.y = -7;
    // it curves away to the right, below the progress bar
    const rise = go ? airborne / 55 : 0;
    front(p, (b, f) => rocket(b, f.cx + 20 + (rise / 5.4) ** 2, t, go, rise));
  } },
  { id: 'bottle', label: 'Sending a message in a bottle', run(p, t) {
    aside(p);
    const u = part(t, 3200);
    grip(p, u < 0.25 ? -7 : -1);
    if (u > 0.6) { p.clawR.y = -6 + wave(t, 300, 2); happy(p); }
    front(p, (b, f) => {
      for (let x = 43; x < 64; x++) rect(b, x, GROUND - 4 + wave(t + x * 80, 700, 1), 1, 5, x % 6 ? 'B' : 'W');
      const v = clamp01((u - 0.25) / 0.3);
      if (u < 0.25) art(b, BOTTLE, f.cx + 15, f.top - 6);
      else art(b, BOTTLE, f.cx + 15 + v * (50 - f.cx - 15) + Math.max(0, u - 0.55) * 22, v < 1 ? f.top - 6 - Math.sin(v * Math.PI) * 10 + v * (GROUND - f.top) : GROUND - 6 + wave(t, 700, 1));
    });
  } },
  { id: 'pigeon', label: 'Sending a carrier pigeon', run(p, t) {
    aside(p, 9);
    const u = part(t, 3000);
    grip(p, u < 0.3 ? -2 : -8 + wave(t, 300, 2));
    if (u > 0.3) { p.lookY = -1; happy(p); }
    front(p, (b) => {
      const v = Math.max(0, (u - 0.3) / 0.7);
      const x = 48 + v * 18;
      const y = 36 - v * 22 + wave(t, 500, 1);
      art(b, PIGEON, x, y);
      if (v > 0) rect(b, x + 1, y + (frame(t, 130) ? -2 : 3), 3, 2, 'W');
      line(b, x + 3, y + 5, x + 3, y + 6, 'C'); art(b, SMALL, x + 1, y + 7);
    });
  } },
  { id: 'megaphone', label: 'Announcing by megaphone', run(p, t) {
    p.dx = -10; grip(p, -1); p.clawR.x = 2; p.lookX = 1;
    p.mouth = frame(t, 260) ? 'open' : 'grin';
    p.bob = frame(t, 520);
    front(p, (b, f) => {
      const x = f.cx + 15;
      for (let i = 0; i < 9; i++) rect(b, x + i, f.top + 2 - Math.floor(i / 2), 1, 4 + (Math.floor(i / 2) * 2), i === 8 ? 'W' : 'R');
      for (let k = 0; k < 3; k++) {
        const r = 4 + ((t / 70 + k * 4.3) % 13);
        for (let a = -0.8; a <= 0.8; a += 0.2) set(b, x + 9 + Math.cos(a) * r, f.top + 3 + Math.sin(a) * r, 'Y');
      }
    });
  } },
  { id: 'mailbox', label: 'Posting a letter', run(p, t) {
    aside(p);
    const u = part(t, 2600);
    const sent = u > 0.6;
    grip(p, sent ? -6 : 0);
    if (sent) happy(p);
    front(p, (b, f) => {
      rect(b, 53, 36, 2, 12, 'C');
      rect(b, 48, 27, 13, 10, 'B'); rect(b, 50, 25, 9, 2, 'B'); rect(b, 50, 30, 9, 1, 'D');
      rect(b, 61, sent ? 22 : 30, 1, 8, 'N'); rect(b, 62, sent ? 22 : 33, 2, 3, 'R');
      if (!sent) {
        const x = f.cx + 14 + clamp01(u / 0.6) * (50 - f.cx - 14);
        const y = f.top - 1 + clamp01(u / 0.6) * (29 - f.top);
        rect(b, x, y, 8, 5, 'W'); line(b, x, y, x + 4, y + 2, 'N'); line(b, x + 7, y, x + 4, y + 2, 'N');
      }
    });
  } },
];
