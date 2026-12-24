// Scene while a git command runs (commit and push have their own reactions in events/git.js).

import { line } from '../../sprite.js';
import { front, grip, disc, frame } from '../kit.js';

export default [
  function branches(p, t) {
    p.dx = -10; p.lookX = 1;
    grip(p, -2 - frame(t, 350) * 3);
    front(p, (b) => {
      line(b, 49, 45, 49, 22, 'N');
      line(b, 49, 38, 58, 32, 'N'); line(b, 58, 32, 58, 27, 'N'); line(b, 58, 27, 49, 22, 'N');
      const lit = Math.floor(t / 350) % 6;
      [[49, 45], [49, 38], [58, 32], [58, 27], [49, 30], [49, 22]].forEach(([x, y], i) => disc(b, x, y, 2, i === lit ? 'Y' : 'O'));
    });
  },
];
