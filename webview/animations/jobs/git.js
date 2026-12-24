// Scene while a git command runs (commit and push have their own reactions in events/git.js).

import { line } from '../../sprite.js';
import { frame, front, aside, grip, disc } from '../kit.js';

export default [
  { id: 'branches', label: 'Following the branches', run(p, t) {
    aside(p);
    grip(p, -2 - frame(t, 350) * 3);
    front(p, (b) => {
      line(b, 49, 45, 49, 22, 'N');
      line(b, 49, 38, 58, 32, 'N'); line(b, 58, 32, 58, 27, 'N'); line(b, 58, 27, 49, 22, 'N');
      const lit = Math.floor(t / 350) % 6;
      [[49, 45], [49, 38], [58, 32], [58, 27], [49, 30], [49, 22]].forEach(([x, y], i) => disc(b, x, y, 2, i === lit ? 'Y' : 'B'));
    });
  } },
];
