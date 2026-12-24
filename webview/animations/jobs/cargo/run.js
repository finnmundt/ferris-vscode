// Scenes while `cargo run` runs.

import { W, GROUND, set, rect, line } from '../../../sprite.js';
import { frame, wave, part, front, back, happy, aside, grip, jog, disc, spark } from '../../kit.js';

export default [
  { id: 'jogging', label: 'Jogging', run(p, t) {
    jog(p, t);
    front(p, (b, f) => { for (let i = 0; i < 4; i++) rect(b, f.cx - 27 + ((i * 3 - t / 40) % 5), f.top + 2 + i * 3, 5, 1, 'N'); });
  } },
  { id: 'unicycle', label: 'Riding a unicycle', run(p, t) {
    p.dy = -8; p.legs = 'tuck'; p.dx = wave(t, 1500, 7);
    p.clawL.y = -4 + wave(t, 600, 3); p.clawR.y = -4 - wave(t, 600, 3);
    happy(p);
    front(p, (b, f) => {
      rect(b, f.cx - 1, f.top + 13, 2, 3, 'N');
      disc(b, f.cx, GROUND - 4, 3, 'D');
      const a = t / 120;
      line(b, f.cx, GROUND - 4, f.cx + Math.cos(a) * 3, GROUND - 4 + Math.sin(a) * 3, 'W');
    });
  } },
  { id: 'hamsterwheel', label: 'Running in a wheel', run(p, t) {
    jog(p, t, 70);
    p.dy = -3;
    back(p, (b, f) => {
      for (let i = 0; i < 90; i++) set(b, f.cx + Math.cos(i / 14.33) * 25, 34 + Math.sin(i / 14.33) * 14, 'N');
      for (let k = 0; k < 4; k++) {
        const a = t / 180 + (k * Math.PI) / 2;
        line(b, f.cx, 34, f.cx + Math.cos(a) * 25, 34 + Math.sin(a) * 14, 'D');
      }
    });
  } },
  { id: 'playbutton', label: 'Pressing play', run(p, t) {
    aside(p, 9);
    const pressed = part(t, 1400) > 0.45;
    p.clawR.x = pressed ? -3 : 3; grip(p, 0);
    if (pressed) happy(p);
    front(p, (b) => {
      rect(b, 46, 26, 17, 17, pressed ? 'G' : 'D');
      for (let i = 0; i < 9; i++) rect(b, 51 + i, 30 + i / 2, 1, 9 - i, 'W');
      rect(b, 53, 43, 3, 5, 'N');
      if (pressed) for (const [x, y] of [[44, 24], [62, 24], [44, 44], [62, 44]]) spark(b, x, y);
    });
  } },
  { id: 'toytrain', label: 'Riding a toy train', run(p, t) {
    p.dy = -9; p.legs = 'tuck'; grip(p, -5); happy(p);
    front(p, (b, f) => {
      rect(b, 0, GROUND - 1, W, 1, 'C');
      const x = f.cx - 14;
      rect(b, x, GROUND - 8, 28, 5, 'R');
      rect(b, x + 22, GROUND - 13, 4, 5, 'D');
      for (const w of [4, 13, 22]) { disc(b, x + w, GROUND - 3, 2, 'D'); set(b, x + w + frame(t, 90, 3) - 1, GROUND - 3, 'W'); }
      for (let i = 0; i < 4; i++) disc(b, x + 24 - ((t / 70 + i * 9) % 36), 22 - i, 1 + (i % 2), 'N');
    });
  } },
];
