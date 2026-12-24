// You switch between light and dark colour themes. Triggered by lib/triggers/theme.js.

import { set, rect } from '../../sprite.js';
import { frame, clamp01, front, back, happy, grip, disc, spark } from '../kit.js';

export default [
  { id: 'lightTheme', label: 'Putting on sunglasses', ms: 3200, say: 'so bright!', run(p, t) {
    const on = clamp01((t - 700) / 500);
    if (on < 1) { p.eyes = 'closed'; p.mouth = 'wavy'; p.clawL.y = -5; }
    else { p.mouth = 'grin'; p.clawR.y = -3; }
    front(p, (b, f) => {
      disc(b, 9, 14, 4, 'Y');
      for (let k = 0; k < 8; k++) set(b, 9 + Math.cos((k * Math.PI) / 4 + t / 600) * 7, 14 + Math.sin((k * Math.PI) / 4 + t / 600) * 7, 'Y');
      if (!on) return;
      const y = f.top - 9 + on * 12;
      for (const side of [-7, 2]) { rect(b, f.cx + side, y, 6, 4, 'D'); set(b, f.cx + side + 1, y + 1, 'W'); }
      rect(b, f.cx - 1, y, 3, 1, 'D');
    });
  } },
  { id: 'darkTheme', label: 'Lighting a lantern', ms: 3400, run(p, t) {
    const lit = t > 1100;
    const up = clamp01(t / 900);
    grip(p, lit ? -3 : 2);
    if (lit) happy(p); else { p.eyes = 'wide'; p.mouth = 'wavy'; p.lookX = frame(t, 300) ? 1 : -1; }
    back(p, (b, f) => {
      disc(b, 9, 24 - up * 14, 5, 'Y'); disc(b, 12, 22 - up * 14, 4, null);
      [[24, 6], [38, 11], [52, 5]].forEach(([x, y], i) => t > 500 + i * 250 && (frame(t + i * 400, 700) ? spark(b, x, y, 'W') : set(b, x, y, 'W')));
      if (lit) disc(b, f.cx + 17, f.top + 9, 6 + frame(t, 300), '#ffd23f44');
    });
    front(p, (b, f) => {
      const [x, y] = [f.cx + 14, f.top + (lit ? 6 : 8)];
      rect(b, x + 2, y - 2, 3, 1, 'N'); rect(b, x, y, 7, 1, 'C'); rect(b, x, y + 7, 7, 1, 'C');
      rect(b, x + 1, y + 1, 5, 6, lit ? 'Y' : 'N');
      if (lit) rect(b, x + 3, y + 3 - frame(t, 150), 1, 3, 'R');
    });
  } },
];
