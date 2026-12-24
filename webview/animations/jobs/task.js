// Scene while a VS Code task runs.

import { rect, art } from '../../sprite.js';
import { frame, wave, front, aside, grip } from '../kit.js';
import { GEAR, GOLD } from '../props.js';

export default [
  { id: 'machinery', label: 'Running a machine', run(p, t) {
    aside(p);
    grip(p, -3 + wave(t, 500, 3)); p.mouth = 'flat';
    front(p, (b) => {
      rect(b, 44, 28, 19, 20, 'D');
      art(b, GEAR, 45 + frame(t, 200), 30);
      art(b, GOLD, 54 - frame(t, 200), 36);
      rect(b, 46, 44, 15, 2, 'N');
      rect(b, 46 + (Math.floor(t / 120) % 12), 44, 3, 2, 'G');
    });
  } },
];
