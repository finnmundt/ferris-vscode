// Scenes while `cargo bench` runs.

import { W, GROUND, set, rect, art, line } from '../../../sprite.js';
import { frame, part, clamp01, front, back, happy, aside, steps, grip, claws, jog, disc } from '../../kit.js';

const WATCH = ['..NN..', '.NWWN.', 'NWKWWN', 'NWKKWN', '.NWWN.', '..NN..'];
const SNAIL = ['..VVV...', '.VPPPV..', '.VPVPV.E', '.VPPPV.T', 'TTTTTTTT'];

export default [
  { id: 'stopwatch', label: 'Running against the clock', run(p, t) {
    jog(p, t);
    p.eyes = 'angry'; p.mouth = 'flat';
    front(p, (b, f) => {
      art(b, WATCH, f.cx + 17, f.top - 8);
      for (let i = 0; i < 4; i++) rect(b, f.cx - 27 + ((i * 3 - t / 40) % 5), f.top + 2 + i * 3, 5, 1, 'N');
    });
  } },
  { id: 'speedometer', label: 'Pushing the speedometer', run(p, t) {
    aside(p);
    const u = part(t, 2600);
    const v = u < 0.8 ? Math.pow(u / 0.8, 0.6) : 1 - (u - 0.8) * 5;
    grip(p, 3 - Math.round(v * 9));
    if (v > 0.8) { p.eyes = 'wide'; p.mouth = 'open'; }
    front(p, (b) => {
      for (let a = 0; a <= 1.001; a += 0.025) {
        const c = a < 0.5 ? 'G' : a < 0.8 ? 'Y' : 'R';
        for (const r of [9, 10]) set(b, 53 - Math.cos(a * Math.PI) * r, 38 - Math.sin(a * Math.PI) * r, c);
      }
      line(b, 53, 38, 53 - Math.cos(v * Math.PI) * 7 + (v > 0.95 ? frame(t, 60) : 0), 38 - Math.sin(v * Math.PI) * 7, 'W');
      disc(b, 53, 38, 1, 'N');
    });
  } },
  { id: 'snailrace', label: 'Racing a snail', run(p, t) {
    const u = part(t, 3600);
    p.dx = Math.round(-11 + u * 21);
    steps(p, t, 80);
    p.lookX = 1; p.mouth = 'grin';
    claws(p, -3);
    front(p, (b) => {
      art(b, SNAIL, 40 + u * 9, 21);
      rect(b, 0, 26, W, 1, 'N');
      for (let y = 19; y < GROUND; y += 2) rect(b, 61 + ((y >> 1) & 1), y, 1, 2, 'W');
    });
  } },
  { id: 'barchart', label: 'Growing a bar chart', run(p, t) {
    aside(p, 11); p.lookY = -1;
    const u = part(t, 3000);
    grip(p, -2 - Math.round(u * 6));
    if (u > 0.75) happy(p); else p.mouth = 'open';
    front(p, (b) => {
      rect(b, 43, GROUND - 1, 21, 1, 'W'); rect(b, 43, 22, 1, 26, 'W');
      [9, 14, 11, 18, 24].forEach((h, i) => {
        const tall = Math.round(h * clamp01(u * 2.2 - i * 0.22));
        rect(b, 45 + i * 4, GROUND - 1 - tall, 3, tall, ['B', 'G', 'Y', 'O', 'R'][i]);
      });
    });
  } },
  { id: 'startlights', label: 'Waiting for the start lights', run(p, t) {
    const u = part(t, 3000);
    const lit = Math.min(3, Math.floor(u * 8));
    const go = u > 0.55;
    p.dx = go ? Math.round(clamp01((u - 0.55) * 4) * 10) - 8 : -8;
    p.lookX = 1;
    if (go) { jog(p, t, 70); back(p, (b, f) => { for (let i = 0; i < 5; i++) rect(b, f.cx - 24 + (i % 3), f.top + 1 + i * 3, 12, 1, i % 2 ? 'O' : 'Y'); }); }
    else { p.bob = 3; p.eyes = 'angry'; p.mouth = 'flat'; p.legs = 'tuck'; }
    front(p, (b) => {
      rect(b, 52, 20, 11, 7, 'D');
      for (let i = 0; i < 3; i++) rect(b, 53 + i * 3, 22, 2, 3, go ? 'G' : i < lit ? 'R' : 'N');
      rect(b, 57, 27, 1, 21, 'N');
    });
  } },
];
