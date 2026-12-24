// Music and art.

import { GROUND, set, rect, art, line } from '../../sprite.js';
import { frame, wave, front, happy, aside, grip, claws, floaters } from '../kit.js';
import { NOTE } from '../props.js';

const GUITAR = ['...........WW', '..........WWW', '.........W...', '........W....', '.BBB...W.....', 'BBBBB.W.B....', 'BBWWBWBBB....', 'BBWWWBBB.....', 'BBBBBBB......', '.BBBBB.......'];
// himself by the sea, stroke by stroke: x, y, width, height, colour
const PAINTING = [[0, 8, 14, 3, 'B'], [1, 1, 3, 3, 'Y'], [5, 5, 5, 3, 'O'], [4, 3, 1, 3, 'O'], [10, 3, 1, 3, 'O'], [6, 6, 1, 1, 'E'], [8, 6, 1, 1, 'E']];

export default [
  { id: 'headphones', label: 'Listening to music', ms: 5200, run(p, t) {
    p.eyes = 'closed';
    p.bob = frame(t, 260);
    p.legs = frame(t, 520) ? 'walk0' : 'stand';
    front(p, (b, f) => {
      line(b, f.cx - 9, f.top - 2, f.cx + 8, f.top - 2, 'N');
      line(b, f.cx - 11, f.top + 3, f.cx - 9, f.top - 2, 'N');
      line(b, f.cx + 10, f.top + 3, f.cx + 8, f.top - 2, 'N');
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
      line(b, f.cx - 16, f.top + 5 + p.clawL.y, f.cx - 20, f.top + (hit ? -4 : 8), 'T'); line(b, f.cx + 15, f.top + 5 + p.clawR.y, f.cx + 19, f.top + (hit ? 8 : -4), 'T');
      line(b, f.cx + 24, f.top + 1, f.cx + 24, GROUND - 1, 'N'); rect(b, f.cx + 20, f.top + 1 - (hit ? 0 : 1), 9, 1, 'Y');
      const x = hit ? 16 : -17;
      for (const [dx, dy] of [[0, -11], [-3, -10], [3, -10]]) set(b, f.cx + x + dx, GROUND + dy, 'Y');
    });
  } },
  { id: 'guitar', label: 'Playing guitar', ms: 6500, say: '♪ three chords, zero nulls ♪', run(p, t) {
    p.dx = wave(t, 1300, 2);
    p.eyes = 'closed'; p.mouth = frame(t, 500) ? 'open' : 'smile';
    p.clawL.x = 6; p.clawL.y = 5 + frame(t, 150); p.clawR.y = -1 + frame(t, 600);
    front(p, (b, f) => {
      art(b, GUITAR, f.cx - 4, f.top + 4);
      for (let i = 0; i < 2; i++) art(b, ['..V', '..V', 'VVV', 'VV.'], f.cx - 24 + i * 44, f.top - 6 - ((t / 90 + i * 9) % 16));
    });
  } },
  { id: 'paint', label: 'Painting', ms: 8000, run(p, t) {
    aside(p);
    const done = t > 5500;
    if (done) { happy(p); claws(p, -7); }
    else { grip(p, wave(t, 700, 3) - 1); p.mouth = 'tongue'; }
    front(p, (b) => {
      line(b, 49, 34, 47, GROUND - 1, 'C'); line(b, 60, 34, 62, GROUND - 1, 'C'); // easel
      rect(b, 47, 21, 16, 13, 'C'); rect(b, 48, 22, 14, 11, 'W');
      PAINTING.slice(0, Math.floor(t / 700)).forEach(([x, y, w, h, color]) => rect(b, 48 + x, 22 + y, w, h, color));
    });
  } },
];
