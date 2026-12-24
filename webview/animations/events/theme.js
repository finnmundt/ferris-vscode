// You switch to a light colour theme. Triggered by lib/triggers/theme.js.

import { set, rect } from '../../sprite.js';
import { clamp01, front, disc } from '../kit.js';

export default [
  { id: 'lightTheme', label: 'Putting on sunglasses', ms: 3200, say: 'so bright!', run(p, t) {
    const on = clamp01((t - 700) / 500);
    if (on < 1) { p.eyes = 'closed'; p.mouth = 'wavy'; p.clawL.y = -5; }
    else { p.mouth = 'grin'; p.clawR.y = -3; }
    front(p, (b, f) => {
      disc(b, 8, 14, 4, 'Y');
      for (let k = 0; k < 8; k++) set(b, 8 + Math.cos((k * Math.PI) / 4 + t / 600) * 7, 14 + Math.sin((k * Math.PI) / 4 + t / 600) * 7, 'Y');
      if (!on) return;
      const y = f.top - 9 + on * 12;
      for (const side of [-7, 2]) { rect(b, f.cx + side, y, 6, 4, 'D'); set(b, f.cx + side + 1, y + 1, 'W'); }
      rect(b, f.cx - 1, y, 3, 1, 'D');
    });
  } },
];
