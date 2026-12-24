// Rust and programming jokes.

import { art, rect, set, line, GROUND } from '../../sprite.js';
import { front, frame, wave, bothClaws, hat, floaters, sparkles } from '../kit.js';
import { HEART, GEAR, GLASS } from '../props.js';

const LAPTOP = ['.DDDDDDDDDD.', '.DNNNNNNNND.', '.DNNNOONNND.', '.DNNNOONNND.', '.DNNNNNNNND.', 'DDDDDDDDDDDD', 'NNNNNNNNNNNN'];
const BOOK = ['CCCCCCCCCCCCCC', 'CWWWWWCCWWWWWC', 'CWNNNWCCWNNNWC', 'CWWWWWCCWWWWWC', 'CWNNWWCCWNNNWC', 'CCCCCCCCCCCCCC'];
const CHECK = ['......G', '.....GG', 'G...GG.', 'GG.GG..', '.GGG...', '..G....'];
const WARNING = ['......K......', '.....KYK.....', '....KYKYK....', '...KYYKYYK...', '..KYYYKYYYK..', '.KYYYYYYYYYK.', 'KYYYYYKYYYYYK', 'KKKKKKKKKKKKK'];
const DUCK = ['..YY...', '.YEYOO.', '..YY...', 'YYYYYY.', 'YYYYYYY', '.YYYYY.'];
const HARDHAT = ['....YYYY....', '..YYYWYYYY..', '.YYYYWYYYYY.', 'YYYYYYYYYYYY'];
const WIZARD = ['.....V....', '....VV....', '....VVV...', '...VYVV...', '...VVVV...', '..VVVVYV..', 'VVVVVVVVVV'];
const GOLD_GEAR = ['...Y.Y...', '.YYYYYYY.', '.YYYWYYY.', 'YYYDDDYYY', '.YWDDDYY.', 'YYYDDDYYY', '.YYYYYYY.', '.YYYYYYY.', '...Y.Y...'];
const CROWN = ['Y..Y..Y', 'YY.Y.YY', 'YYYYYYY', 'YRYBYRY'];

export default [
  { id: 'love', label: 'Loving Rust', ms: 3400, say: 'I ♥ Rust', run(p, t) {
    p.eyes = 'heart';
    p.blush = true;
    p.mouth = 'grin';
    p.bob = frame(t, 300);
    bothClaws(p, 3, 1, false);
    floaters(p, t, HEART, { spread: 28 });
  } },
  { id: 'typing', label: 'Writing Rust', ms: 5000, say: 'fn main() { 🦀 }', run(p, t) {
    bothClaws(p, 5, 4, false);
    p.clawL.y = 4 + frame(t, 130);
    p.clawR.y = 4 + frame(t + 130, 130);
    p.lookY = 1;
    p.mouth = 'flat';
    front(p, (b, f) => art(b, LAPTOP, f.cx - 6, f.ground - 7));
  } },
  { id: 'book', label: 'Reading The Book', ms: 5200, say: 'chapter 4: ownership', run(p, t) {
    bothClaws(p, 4, 4, false);
    p.eyes = 'half';
    p.lookX = frame(t, 650, 3) - 1;
    p.mouth = 'flat';
    front(p, (b, f) => {
      art(b, BOOK, f.cx - 7, f.top + 8);
      if (t % 1800 > 1600) rect(b, f.cx - 1, f.top + 6, 2, 7, 'W');
    });
  } },
  { id: 'compile', label: 'Compiling', ms: 4800, say: 'cargo build', run(p, t) {
    const done = t > 3400;
    p.lookY = -1;
    if (done) { p.eyes = 'happy'; p.mouth = 'grin'; bothClaws(p, 0, -7); front(p, (b, f) => art(b, CHECK, f.cx - 3, f.top - 10)); }
    else front(p, (b, f) => {
      art(b, GEAR, f.cx - 8, f.top - 11 + frame(t, 200));
      art(b, GEAR, f.cx + 1, f.top - 9 - frame(t, 200));
      rect(b, f.cx - 9, f.top - 2, 18, 1, 'D');
      rect(b, f.cx - 9, f.top - 2, Math.round((t / 3400) * 18), 1, 'G');
    });
  } },
  { id: 'inspect', label: 'Borrow checking', ms: 4600, say: 'borrow checking...', run(p, t) {
    const x = wave(t, 2300, 7);
    p.clawR.y = -1;
    p.lookX = x > 2 ? 1 : x < -2 ? -1 : 0;
    p.mouth = 'flat';
    front(p, (b, f) => art(b, GLASS, f.cx + x - 2, f.top + 2));
  } },
  { id: 'unsafe', label: 'Guarding unsafe code', ms: 3800, say: 'careful: unsafe!', run(p, t) {
    bothClaws(p, -1, frame(t, 180) ? -2 : -5, true);
    p.eyes = 'wide';
    p.mouth = 'wavy';
    p.dx = wave(t, 180, 1);
    front(p, (b, f) => {
      rect(b, f.cx - 1, f.top - 5, 2, 7, 'C');
      art(b, WARNING, f.cx - 6, f.top - 12);
    });
  } },
  { id: 'duck', label: 'Rubber duck debugging', ms: 5600, say: 'so the lifetime is...', run(p, t) {
    p.dx = -4;
    p.lookX = 1;
    p.mouth = frame(t, 200) && t < 4000 ? 'open' : 'flat';
    p.clawL.y = -3 + (t < 4000 ? wave(t, 500, 2) : 0);
    if (t > 4200) { p.eyes = 'star'; p.mouth = 'grin'; bothClaws(p, 0, -7); }
    front(p, (b) => art(b, DUCK, 52, GROUND - 6));
  } },
  { id: 'hardhat', label: 'Under construction', ms: 4400, say: 'safety first', run(p, t) {
    hat(p, HARDHAT);
    const hit = frame(t, 350);
    p.clawR.y = hit ? 2 : -7;
    p.clawR.open = false;
    p.lookX = 1;
    front(p, (b, f) => {
      const hx = f.cx + 17;
      const hy = f.top + (hit ? 5 : -6);
      line(b, f.cx + 15, f.top + (hit ? 6 : -1), hx + 2, hy + 3, 'C');
      rect(b, hx, hy, 6, 3, 'N');
      if (hit) for (const [dx, dy] of [[5, 7], [7, 5], [-1, 8]]) set(b, hx + dx, hy + dy, 'Y');
    });
  } },
  { id: 'wizard', label: 'Casting a macro', ms: 4200, say: 'macro_rules!', run(p, t) {
    hat(p, WIZARD);
    p.clawR.y = -7 + wave(t, 600, 1);
    p.clawR.open = false;
    p.eyes = t > 2000 ? 'star' : 'open';
    front(p, (b, f) => line(b, f.cx + 15, f.top - 2, f.cx + 22 + wave(t, 600, 1), f.top - 10, 'C'));
    if (t > 900) sparkles(p, t, 10);
  } },
  { id: 'gear', label: 'Showing off a golden gear', ms: 3600, say: 'Rust!', run(p, t) {
    bothClaws(p, 1, -9, true);
    p.eyes = 'happy';
    front(p, (b, f) => art(b, GOLD_GEAR, f.cx - 4, f.top - 11 + frame(t, 400)));
    sparkles(p, t, 4);
  } },
  { id: 'crown', label: 'Feeling royal', ms: 3600, say: 'most loved language', run(p, t) {
    hat(p, CROWN);
    p.eyes = 'half';
    p.clawL.y = -2;
    p.clawR.y = -6 + wave(t, 1000, 1);
    sparkles(p, t, 3);
  } },
];
