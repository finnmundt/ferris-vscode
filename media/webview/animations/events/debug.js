// The debugger stops at a breakpoint. Triggered by lib/triggers/debug.js.

import { rect, text } from '../../sprite.js';
import { front, grip, frame } from '../kit.js';

export default [
  { id: 'breakpoint', label: 'Hit a breakpoint', ms: 2800, run(p, t) {
    p.eyes = 'wide'; p.mouth = 'open';
    p.bob = 0;
    grip(p, -5);
    p.clawL.y = -3;
    front(p, (b, f) => {
      const x = f.cx + 9;
      const y = f.top - 19 + (t < 200 ? frame(t, 50) * 2 : 0);
      rect(b, x + 3, y, 13, 17, 'R');
      rect(b, x, y + 3, 19, 11, 'R');
      for (let i = 1; i < 3; i++) rect(b, x + 3 - i, y + i, 13 + i * 2, 17 - i * 2, 'R');
      text(b, 'STOP', x + 2, y + 6, 'W');
      rect(b, x + 8, y + 17, 3, 8, 'N');
    });
  } },
];
