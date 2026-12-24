// Scenes while `cargo check` runs.

import { W, GROUND, set, rect, art } from '../../../sprite.js';
import { frame, wave, part, front, back, aside, grip, bothClaws, box, disc, dots } from '../../kit.js';
import { GLASS } from '../../props.js';

export default [
  { id: 'magnifier', label: 'Looking closely', run(p, t) {
    const x = wave(t, 2000, 8);
    p.clawR.y = -1; p.mouth = 'flat';
    p.lookX = x > 2 ? 1 : x < -2 ? -1 : 0;
    front(p, (b, f) => art(b, GLASS, f.cx + x - 2, f.top + 2));
  } },
  { id: 'ticklist', label: 'Ticking off a list', run(p, t) {
    aside(p);
    const n = frame(t, 420, 6);
    grip(p, -5 + (n % 2) * 3);
    front(p, (b) => {
      rect(b, 46, 22, 17, 24, 'W');
      for (let i = 0; i < 5; i++) {
        const y = 24 + i * 4;
        box(b, 47, y, 3, 3, 'D');
        rect(b, 52, y + 1, 9, 1, 'N');
        if (i < n) { set(b, 48, y + 1, 'G'); set(b, 49, y, 'G'); set(b, 50, y - 1, 'G'); set(b, 47, y, 'G'); }
      }
    });
  } },
  { id: 'scanner', label: 'Going through the scanner', run(p, t) {
    p.eyes = t % 1600 < 800 ? 'half' : 'open'; p.mouth = 'flat';
    const u = part(t, 1800);
    const y = 20 + Math.floor((u < 0.5 ? u * 2 : 2 - u * 2) * 27);
    front(p, (b) => {
      rect(b, 6, y, 52, 1, 'G');
      dots(b, 14, ['G'], (i) => [6 + ((i * 11 + t / 40) % 52), y - 1 - (i % 2)]);
      for (const x of [4, 58]) rect(b, x, 19, 2, 29, 'N');
    });
  } },
  { id: 'binoculars', label: 'Looking through binoculars', run(p, t) {
    const look = wave(t, 2600, 1);
    p.lookX = look; p.dx = look * 5;
    bothClaws(p, 5, 0); p.clawL.open = false; p.clawR.open = false;
    front(p, (b, f) => {
      const x = f.cx + look * 2;
      for (const side of [-7, 2]) { rect(b, x + side, f.top + 2, 6, 7, 'D'); disc(b, x + side + 2, f.top + 5, 1, 'B'); set(b, x + side + 2, f.top + 4, 'W'); }
      rect(b, x - 1, f.top + 4, 3, 2, 'D');
    });
  } },
  { id: 'flashlight', label: 'Shining a torch around', run(p, t) {
    p.dx = -6; grip(p, 0); p.lookX = 1; p.mouth = 'open';
    const aim = wave(t, 2400, 9);
    p.lookY = aim > 3 ? 1 : aim < -3 ? -1 : 0;
    back(p, (b, f) => {
      for (let x = f.cx + 20; x < W; x++) {
        const spread = (x - f.cx - 20) / 2 + 1;
        const mid = f.top + 4 + (aim * (x - f.cx - 20)) / 20;
        const glow = '#ffe98a' + (88 - Math.min(76, (x - f.cx - 20) * 5)).toString(16).padStart(2, '0'); // fades out
        for (let y = -spread; y <= spread; y++) if (mid + y < GROUND) set(b, x, mid + y, glow);
      }
    });
    front(p, (b, f) => { rect(b, f.cx + 14, f.top + 3, 7, 3, 'N'); rect(b, f.cx + 19, f.top + 2, 2, 5, 'Y'); });
  } },
];
