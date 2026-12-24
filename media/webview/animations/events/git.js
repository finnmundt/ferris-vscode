// Commits, pushes, merge conflicts and branch switches. Triggered by lib/triggers/git.js.

import { art, rect, set, line, GROUND } from '../../sprite.js';
import { front, frame, wave, clamp01, happy, grip, hat } from '../kit.js';

const ROCKET = ['...R...', '..WWW..', '..WBW..', '..WWW..', '..WWW..', '.RWWWR.', 'RR.W.RR'];
const CAP = ['...BBBB...', '.BBBBBBBB.', 'BBBBBBBBBB', '.....BBBBBBB'];
const TOPPER = ['.VVVVVV.', '.VVVVVV.', '.VVVVVV.', '.YYYYYY.', 'VVVVVVVV'];
const BEANIE = ['....WW....', '..GGGGGG..', '.GGGGGGGG.', 'DGDGDGDGDG'];

export default [
  { id: 'commit', label: 'Planting a commit flag', ms: 3000, say: 'committed!', run(p, t) {
    p.dx = -8; p.lookX = 1;
    const planted = t > 700;
    grip(p, planted ? -7 + frame(t, 250) : -8);
    if (planted) happy(p);
    front(p, (b, f) => {
      const x = planted ? 52 : f.cx + 18;
      const y = planted ? 25 : f.top - 12 + (t / 700) * 14;
      rect(b, x, y, 1, 23, 'N');
      for (let i = 0; i < 9; i++) rect(b, x + 1 + i, y + wave(t + i * 60, 500, 1), 1, 7, 'G');
      if (planted) for (let i = 0; i < 4; i++) set(b, 47 + i * 4, GROUND - 2 - ((t / 70 + i) % 4), 'T');
    });
  } },
  { id: 'push', label: 'Launching a push', ms: 3000, say: 'to the remote!', run(p, t) {
    p.dx = -8; p.lookX = 1; p.lookY = -1;
    const go = t > 900;
    p.mouth = go ? 'open' : 'flat';
    if (go) p.clawL.y = -7;
    front(p, (b, f) => {
      const y = GROUND - 7 - (go ? (t - 900) / 40 : 0);
      art(b, ROCKET, f.cx + 20, y);
      if (go) for (let i = 0; i < 9; i++) set(b, f.cx + 22 + (i % 3) + wave(t + i * 90, 250, 1), y + 7 + ((t / 30 + i * 3) % 8), i % 2 ? 'Y' : 'R');
    });
  } },
  { id: 'conflict', label: 'Untangling a merge conflict', ms: 3600, say: 'who wrote this?', run(p, t) {
    const pull = wave(t, 700, 2);
    p.eyes = t < 2600 ? 'half' : 'angry'; p.mouth = 'wavy';
    p.clawL.y = -1 + pull; p.clawR.y = -1 - pull;
    front(p, (b, f) => {
      for (const [color, phase] of [['R', 0], ['B', 2.1], ['Y', 4.2]]) {
        let last = [f.cx - 17, f.top + 11];
        for (let i = 1; i <= 17; i++) {
          const next = [f.cx - 17 + i * 2, f.top + 11 + Math.sin(i * 1.9 + phase + t / 260) * 3];
          line(b, ...last, ...next, color);
          last = next;
        }
      }
    });
  } },
  { id: 'branch', label: 'Changing hats', ms: 3000, say: 'new branch, new hat', run(p, t) {
    const n = Math.min(2, Math.floor(t / 900));
    const u = clamp01((t - n * 900) / 300);
    if (n === 2 && u === 1) happy(p);
    p.clawR.y = u < 1 ? -8 : 0;
    if (u === 1) hat(p, [CAP, TOPPER, BEANIE][n]);
    else front(p, (b, f) => {
      const rows = [CAP, TOPPER, BEANIE][n];
      art(b, rows, f.cx - rows[0].length / 2, f.top - rows.length + 2 - (1 - u) * 10);
    });
  } },
];
