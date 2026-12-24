// Scene while npm, npx, pnpm or yarn runs.

import { rect, art } from '../../sprite.js';
import { part, clamp01, front, aside, grip } from '../kit.js';
import { SMALL } from '../props.js';

export default [
  { id: 'packing', label: 'Packing boxes', run(p, t) {
    aside(p);
    const u = part(t, 900);
    grip(p, u < 0.5 ? -7 : 0);
    front(p, (b, f) => {
      const v = clamp01(u * 1.7);
      art(b, SMALL, f.cx + 13 + v * (52 - f.cx - 13), f.top - 8 - Math.sin(v * Math.PI) * 9 + v * (36 - f.top));
      rect(b, 46, 38, 17, 10, 'R');
      rect(b, 45, 37, 19, 2, 'N');
      rect(b, 50, 42, 9, 3, 'W');
    });
  } },
];
