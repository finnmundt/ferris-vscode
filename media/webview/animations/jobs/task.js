// Scene while a VS Code task runs.

import { art, rect } from '../../sprite.js';
import { front, frame, wave, busy } from '../kit.js';
import { GEAR, GOLD } from '../props.js';

export default [
  function machinery(p, t) {
    p.dx = -10; p.lookX = 1;
    p.clawR.y = -3 + wave(t, 500, 3); p.clawR.open = false; p.mouth = 'flat';
    front(p, (b) => {
      rect(b, 44, 28, 19, 20, 'D');
      art(b, GEAR, 45 + frame(t, 200), 30);
      art(b, GOLD, 54 - frame(t, 200), 36);
      rect(b, 46, 44, 15, 2, 'N');
      rect(b, 46 + (Math.floor(t / 120) % 12), 44, 3, 2, 'G');
    });
  },
];
