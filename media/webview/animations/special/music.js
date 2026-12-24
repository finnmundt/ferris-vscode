// Music and art.

import { art, rect, set, line, GROUND } from '../../sprite.js';
import { front, frame, wave, happy, claws, floaters } from '../kit.js';
import { NOTE } from '../props.js';

const GUITAR = ['.........CC', '........CC.', '.......C...', '.TTT..C....', 'TTTTTC.....', 'TTDDTT.....', 'TTTTTT.....', '.TTTT......'];
const EASEL = ['CCCCCCCCCCC', 'CWWWWWWWWWC', 'CWWWWWWWWWC', 'CWWWWWWWWWC', 'CWWWWWWWWWC', 'CCCCCCCCCCC', '.C.......C.', 'C.........C'];

export default [
  { id: 'headphones', label: 'Listening to music', ms: 5200, run(p, t) {
    p.eyes = 'closed';
    p.bob = frame(t, 260);
    p.legs = frame(t, 520) ? 'walk0' : 'stand';
    front(p, (b, f) => {
      line(b, f.cx - 9, f.top - 2, f.cx + 8, f.top - 2, 'D');
      line(b, f.cx - 11, f.top + 3, f.cx - 9, f.top - 2, 'D');
      line(b, f.cx + 10, f.top + 3, f.cx + 8, f.top - 2, 'D');
      rect(b, f.cx - 13, f.top + 3, 3, 6, 'V');
      rect(b, f.cx + 10, f.top + 3, 3, 6, 'V');
    });
    floaters(p, t, NOTE, { count: 2, spread: 40 });
  } },
  { id: 'drums', label: 'Drum solo', ms: 6000, run(p, t) {
    const hit = frame(t, 170);
    p.clawL.y = hit ? -5 : 4; p.clawR.y = hit ? 4 : -5;
    p.clawL.open = false; p.clawR.open = false;
    p.eyes = 'closed'; p.mouth = 'grin'; p.bob = frame(t, 340);
    front(p, (b, f) => {
      for (const x of [-21, 12]) { rect(b, f.cx + x, GROUND - 6, 9, 6, 'R'); rect(b, f.cx + x, GROUND - 7, 9, 1, 'W'); rect(b, f.cx + x, GROUND - 3, 9, 1, 'Y'); }
      const x = hit ? 16 : -17;
      for (const [dx, dy] of [[0, -11], [-3, -10], [3, -10]]) set(b, f.cx + x + dx, GROUND + dy, 'Y');
    });
  } },
  { id: 'guitar', label: 'Playing guitar', ms: 6500, say: '♪ three chords, zero nulls ♪', run(p, t) {
    p.dx = wave(t, 1300, 2);
    p.eyes = 'closed'; p.mouth = frame(t, 500) ? 'open' : 'smile';
    p.clawL.x = 6; p.clawL.y = 5 + frame(t, 150); p.clawR.y = -1 + frame(t, 600);
    front(p, (b, f) => {
      art(b, GUITAR, f.cx - 5, f.top + 3);
      for (let i = 0; i < 2; i++) art(b, ['..V', '..V', 'VVV', 'VV.'], f.cx - 24 + i * 44, f.top - 6 - ((t / 90 + i * 9) % 16));
    });
  } },
  { id: 'paint', label: 'Painting', ms: 8000, run(p, t) {
    p.dx = -10;
    p.lookX = 1;
    const done = t > 5500;
    if (done) { happy(p); claws(p, -7); }
    else { p.clawR.y = wave(t, 700, 3) - 1; p.clawR.open = false; p.mouth = 'tongue'; }
    front(p, (b) => {
      const x = 48;
      art(b, EASEL, x, GROUND - 17);
      const strokes = [[4, 9, 'B'], [4, 7, 'B'], [4, 5, 'B'], [2, 3, 'Y'], [6, 5, 'O'], [7, 4, 'O'], [8, 5, 'O'], [7, 6, 'O']];
      strokes.slice(0, Math.floor(t / 600)).forEach(([sx, sy, c]) => rect(b, x + sx - 2, GROUND - 17 + sy - 2, 2, 2, c));
    });
  } },
];
