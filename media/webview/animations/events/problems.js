// Errors in the Problems panel appear, or the last one goes away. Triggered by lib/triggers/problems.js.

import { rect, set, text } from '../../sprite.js';
import { front, frame, wave, happy, bothClaws, confetti } from '../kit.js';

export default [
  { id: 'errors', label: 'Worried about errors', ms: 3000, say: 'uh oh', run(p, t) {
    p.eyes = 'wide'; p.mouth = 'wavy'; p.lookY = -1;
    bothClaws(p, 4, 0, false);
    p.dx = wave(t, 160, 1);
    front(p, (b, f) => {
      const y = f.top - 12 + frame(t, 300);
      rect(b, f.cx - 4, y, 9, 9, 'R');
      for (let i = 2; i < 7; i++) { set(b, f.cx - 4 + i, y + i, 'W'); set(b, f.cx + 4 - i, y + i, 'W'); }
    });
  } },
  { id: 'errorsFixed', label: 'No more errors', ms: 3200, say: 'all clear!', run(p, t) {
    happy(p);
    p.dy = -Math.abs(wave(t, 800, 6));
    p.dx = wave(t, 1600, 6);
    bothClaws(p, 0, -7 - frame(t, 200), true);
    confetti(p, t);
    front(p, (b, f) => text(b, 'OK', f.cx - 3, f.top - 13, 'G'));
  } },
];
