// Commits, pushes, pulls, merge conflicts and branch switches. Triggered by lib/triggers/git.js.

import { GROUND, set, art, line } from '../../sprite.js';
import { frame, wave, clamp01, front, happy, aside, grip, bothClaws, hat } from '../kit.js';
import { CRATE, flag, rocket } from '../props.js';

const CAP = ['...BBBB...', '.BBBBBBBB.', 'BBBBBBBBBB', '.....BBBBBBB'];
const TOPPER = ['.VVVVVV.', '.VVVVVV.', '.VVVVVV.', '.YYYYYY.', 'VVVVVVVV'];
const DOWN = ['.G.', '.G.', 'GGG', '.G.'];
const LEFT_HALF = ['RRRRRRR..', 'RRRRRRR..', 'RRRRRRRRR', 'RRRRRRRRR', 'RRRRRRRRR', 'RRRRRRR..', 'RRRRRRR..'];
const RIGHT_HALF = ['.BBBBBBBB', '.BBBBBBBB', '...BBBBBB', '...BBBBBB', '...BBBBBB', '.BBBBBBBB', '.BBBBBBBB'];
const BEANIE = ['....WW....', '..GGGGGG..', '.GGGGGGGG.', 'DGDGDGDGDG'];

export default [
  { id: 'commit', label: 'Planting a commit flag', ms: 3000, say: 'committed!', run(p, t) {
    aside(p, 8);
    p.clip = true; // the end of the pole is in the ground
    const planted = t > 700;
    grip(p, planted ? -7 + frame(t, 250) : -8);
    if (planted) happy(p);
    front(p, (b, f) => {
      const x = planted ? 52 : f.cx + 18;
      const y = planted ? 25 : f.top - 12 + (t / 700) * 14;
      flag(b, x, y, t, 'G');
      if (planted) for (let i = 0; i < 4; i++) set(b, 47 + i * 4, GROUND - 2 - ((t / 70 + i) % 4), 'T');
    });
  } },
  { id: 'push', label: 'Launching a push', ms: 3000, say: 'to the remote!', run(p, t) {
    aside(p, 8); p.lookY = -1;
    const go = t > 900;
    p.mouth = go ? 'open' : 'flat';
    if (go) p.clawL.y = -7;
    front(p, (b, f) => rocket(b, f.cx + 20, t, go, go ? (t - 900) / 40 : 0));
  } },
  { id: 'pull', label: 'Hauling in a pull', ms: 3200, run(p, t) {
    aside(p, 8);
    const u = clamp01(t / 2200);
    const there = u === 1;
    // hand over hand
    p.clawL.x = 5; p.clawL.y = there ? -8 : 3 - frame(t, 220) * 5; p.clawL.open = there;
    p.clawR.x = there ? 0 : 2; p.clawR.y = there ? -8 : -2 + frame(t, 220) * 5; p.clawR.open = there;
    if (there) happy(p); else { p.mouth = 'flat'; p.dx -= frame(t, 220); }
    front(p, (b, f) => {
      const x = 66 - Math.floor(u * 11) * 2;
      if (!there) line(b, f.cx + 13, f.top + 7, x + 1, GROUND - 5, 'T');
      art(b, CRATE, x, GROUND - 6);
      art(b, DOWN, x + 2, GROUND - 13 - frame(t, 300));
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
  { id: 'conflictSolved', label: 'Making both sides fit', ms: 3000, run(p, t) {
    const u = clamp01((t - 300) / 900);
    const fits = u === 1;
    bothClaws(p, -1 + Math.round(u * 6), -9, false);
    p.lookY = fits ? 0 : -1;
    if (fits) happy(p); else p.mouth = 'tongue';
    front(p, (b, f) => {
      const gap = Math.round((1 - u) * 9);
      const y = f.top - 12;
      art(b, LEFT_HALF, f.cx - 8 - gap, y, fits ? { swap: { R: 'V' } } : {});
      art(b, RIGHT_HALF, f.cx - 2 + gap, y, fits ? { swap: { B: 'V' } } : {});
      if (fits && t < 2200) for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const r = 10 + Math.min(4, (t - 1200) / 120);
        set(b, f.cx + Math.cos(a) * r * 1.3, y + 4 + Math.sin(a) * r * 0.8, 'Y');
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
