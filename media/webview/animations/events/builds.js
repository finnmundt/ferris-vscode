// Every hundredth successful cargo build. Triggered by lib/triggers/builds.js.

import { art, rect, text } from '../../sprite.js';
import { front, frame, wave, happy, bothClaws, sparkles } from '../kit.js';

const TROPHY = ['YYYYYYYYY', 'Y.YYWYY.Y', 'Y.YYWYY.Y', '.YYYWYYY.', '...YYY...', '....Y....', '..CCCCC..', '..CCCCC..'];

export default [
  { id: 'trophy', label: 'A hundred good builds', ms: 4000, say: '100 builds!', run(p, t) {
    happy(p);
    bothClaws(p, 4, -9, false);
    p.dy = -Math.abs(wave(t, 900, 3));
    sparkles(p, t, 8);
    front(p, (b, f) => {
      art(b, TROPHY, f.cx - 4, f.top - 9);
      text(b, '100', f.cx - 5, f.top - 16, frame(t, 300) ? 'Y' : 'W');
    });
  } },
];
