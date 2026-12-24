// An extension is installed, removed, enabled or disabled. Triggered by lib/triggers/extensions.js.

import { rect } from '../../sprite.js';
import { frame, wave, clamp01, arc, front, happy, claws } from '../kit.js';

export default [
  { id: 'gadget', label: 'Testing a propeller cap', ms: 3600, polite: true, run(p, t) {
    const on = t > 700;
    const flying = t > 1300;
    if (!on) { p.clawR.x = 8; p.clawR.y = -9; p.clawR.open = false; p.lookY = -1; }
    else if (flying) { p.dy = arc((t - 1300) / 2100, 9) + wave(t, 500, 1); happy(p); p.legs = frame(t, 160) ? 'flail0' : 'flail1'; claws(p, -3 + frame(t, 160)); }
    front(p, (b, f) => {
      const y = f.top - 3 - Math.round((1 - clamp01(t / 600)) * 12);
      rect(b, f.cx - 5, y + 1, 10, 4, 'B'); rect(b, f.cx - 3, y, 6, 1, 'B'); rect(b, f.cx - 1, y, 2, 5, 'Y');
      rect(b, f.cx - 1, y - 3, 2, 3, 'N');
      const wide = !on ? 7 : flying ? [7, 4, 1, 4][frame(t, 40, 4)] : [7, 5, 1, 5][frame(t, 120, 4)];
      rect(b, f.cx - wide, y - 4, wide * 2, 1, 'R');
    });
  } },
];
