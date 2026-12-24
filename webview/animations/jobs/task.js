// Scene while a VS Code task runs.

import { rect, art, line } from '../../sprite.js';
import { frame, front, aside, grip } from '../kit.js';
import { GEAR, GOLD } from '../props.js';

export default [
  { id: 'machinery', label: 'Cranking a machine', run(p, t) {
    aside(p);
    const a = t / 180;
    p.clawR.x = -Math.round(Math.cos(a) * 2); grip(p, 1 + Math.round(Math.sin(a) * 3)); p.mouth = 'flat';
    front(p, (b, f) => {
      rect(b, 48, 27, 15, 21, 'D');
      line(b, f.cx + 18 - p.clawR.x, f.top + 5 + p.clawR.y, 48, 38, 'N'); // the crank
      art(b, GEAR, 48 + frame(t, 200), 29);
      art(b, GOLD, 55 - frame(t, 200), 35);
      rect(b, 49, 44, 13, 2, 'N');
      rect(b, 49 + (Math.floor(t / 120) % 11), 44, 2, 2, 'G');
    });
  } },
];
