// Rust and programming jokes.

import { GROUND, set, rect, art, line } from '../../sprite.js';
import { frame, wave, part, ramp, front, back, happy, aside, grip, bothClaws, disc, spark, dots, hat, floaters, sparkles } from '../kit.js';
import { HEART, GEAR, SMALL, BABY, BOOK } from '../props.js';

const LAPTOP = ['.DDDDDDDDDD.', '.DNNNNNNNND.', '.DNNNOONNND.', '.DNNNOONNND.', '.DNNNNNNNND.', 'DDDDDDDDDDDD', 'NNNNNNNNNNNN'];
const CHECK = ['......G', '.....GG', 'G...GG.', 'GG.GG..', '.GGG...', '..G....'];
const CODE = [
  ['.BB', '.B.', 'B..', '.B.', '.BB'],
  ['.P.', '...', '.P.', '.P.', 'P..'],
  ['.GG.', 'G...', '.GG.', 'G..G', '.GGG'],
  ['BB.', '.B.', '..B', '.B.', 'BB.'],
];
const DRAGON = ['.....G..G', '....GGGGG', '..GGGEGGG', 'GGGGGGGGG', 'GEGGGGGG.', 'RRR.YGGG.', 'GGGGYGGG.', '....YGGGG', '....YGGG.', '....YGGGG', '....YGGG.'];
const DUCK = ['..YY...', '.YEYOO.', '..YY...', 'YYYYYY.', 'YYYYYYY', '.YYYYY.'];
const HARDHAT = ['....YYYY....', '..YYYWYYYY..', '.YYYYWYYYYY.', 'YYYYYYYYYYYY'];
const WIZARD = ['.....V....', '....VV....', '....VVV...', '...VYVV...', '...VVVV...', '..VVVVYV..', 'VVVVVVVVVV'];
const GOLD_GEAR = ['...Y.Y...', '.YYYYYYY.', '.YYYWYYY.', 'YYYDDDYYY', '.YWDDDYY.', 'YYYDDDYYY', '.YYYYYYY.', '.YYYYYYY.', '...Y.Y...'];
const CROWN = ['Y..Y..Y', 'YY.Y.YY', 'YYYYYYY', 'YRYBYRY'];

export default [
  { id: 'love', label: 'Hugging a rusty gear', ms: 4000, say: 'I ♥ Rust', run(p, t) {
    p.eyes = t % 1600 > 1100 ? 'closed' : 'heart';
    p.blush = true;
    p.dx = wave(t, 1600, 2);
    p.mouth = 'none';
    bothClaws(p, 7, 6 - frame(t, 400), false);
    front(p, (b, f) => art(b, GEAR, f.cx - 4, f.top + 9, { swap: { D: 'C' } }));
    floaters(p, t, HEART, { spread: 28 });
  } },
  { id: 'typing', label: 'Typing until it smokes', ms: 5600, say: 'fn main() { 🦀 }', run(p, t) {
    const speed = t < 2600 ? 160 : 70;
    const smoking = t > 3400;
    bothClaws(p, 5, 4, false);
    p.clawL.y = 4 + frame(t, speed);
    p.clawR.y = 4 + frame(t + speed, speed);
    p.lookY = 1;
    p.mouth = 'flat';
    if (t > 4700) { p.eyes = 'wide'; p.lookY = 0; p.mouth = 'open'; bothClaws(p, 0, -5, true); }
    front(p, (b, f) => {
      art(b, LAPTOP, f.cx - 6, f.ground - 7);
      CODE.forEach((sign, i) => {
        const u = part(t + i * 400, 1600);
        if (t > 300 && t < 4700) art(b, sign, f.cx - 17 + i * 10 + wave(t + i * 300, 900, 1), f.top - 2 - u * 14);
      });
      if (smoking) for (let i = 0; i < 4; i++) disc(b, f.cx - 4 + i * 3 + wave(t + i * 200, 700, 1), f.ground - 9 - part(t + i * 230, 920) * 16, 1, 'N');
      if (t > 4300) dots(b, 40, ['R', 'Y', 'R'], (i) => [f.cx - 5 + (i % 11), f.ground - 7 - ((t / 50 + i * 5) % (7 - Math.abs(i % 11 - 5)))]);
    });
  } },
  { id: 'book', label: 'A book with a dragon in it', ms: 6200, say: 'chapter 4: ownership', run(p, t) {
    const up = Math.min(ramp(t, 2600, 3300), ramp(t, 5400, 4900));
    aside(p, 8);
    p.clawR.x = 4; grip(p, 4);
    p.lookY = 1;
    p.eyes = up ? 'wide' : 'half';
    p.mouth = up ? 'open' : 'flat';
    if (up) { p.lookY = 0; p.clawL.y = -7; p.dx -= 2; }
    if (t > 5400) happy(p);
    front(p, (b, f) => {
      const x = 33;
      if (up) {
        const rise = Math.round(up * 11);
        art(b, DRAGON.slice(0, rise), x + 2, f.top + 7 - rise);
        if (up === 1 && t % 1000 < 600) dots(b, 14, ['R', 'Y'], (i) => { const far = (t / 40 + i * 5) % 11; return [x + 1 - far, f.top + 1 + ((i % 3) - 1) * (far / 5)]; });
      }
      art(b, BOOK, x, f.top + 7);
      if (!up && t % 900 > 700) rect(b, x + 6, f.top + 4, 2, 8, 'W');
    });
  } },
  { id: 'compile', label: 'Compiling', ms: 4800, say: 'cargo build', run(p, t) {
    const done = t > 3400;
    p.lookY = -1;
    if (done) { happy(p); bothClaws(p, 0, -7); front(p, (b, f) => art(b, CHECK, f.cx - 3, f.top - 10)); }
    else front(p, (b, f) => {
      art(b, GEAR, f.cx - 8, f.top - 11 + frame(t, 200));
      art(b, GEAR, f.cx + 1, f.top - 9 - frame(t, 200));
      rect(b, f.cx - 9, f.top - 2, 18, 1, 'D');
      rect(b, f.cx - 9, f.top - 2, Math.round((t / 3400) * 18), 1, 'G');
    });
  } },
  { id: 'inspect', label: 'Borrow checking', ms: 5000, say: 'borrow checking...', run(p, t) {
    // the glass passes over his face and shows whatever is behind it, much bigger
    const x = -wave(t + 1100, 3400, 11);
    p.clawR.x = Math.round(6 - x / 3); p.clawR.y = 6; p.clawR.open = false;
    p.mouth = 'flat';
    front(p, (b, f) => {
      const [cx, cy] = [f.cx + x, f.top + 5];
      line(b, cx + 3, cy + 4, cx + 7, cy + 9, 'C');
      disc(b, cx, cy, 6, 'N');
      disc(b, cx, cy, 5, 'O');
      line(b, cx - 4, cy - 1, cx - 1, cy - 4, 'W');
      const eye = x < 0 ? -5 : 5;
      const off = (eye - x) * 2;
      if (Math.abs(off) > 7) return;
      for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) {
        const far = Math.hypot(i, j);
        if (far <= 4.3 && Math.hypot(i + off, j) <= 5.2) set(b, cx + off + i, cy + j, far <= 2.6 && !(i === -1 && j === -1) ? 'E' : 'W');
      }
    });
  } },
  { id: 'unsafe', label: 'Guarding unsafe code', ms: 4200, say: 'careful: unsafe!', run(p, t) {
    // behind a barrier, waving you away
    p.eyes = 'wide'; p.mouth = 'open';
    p.lookX = frame(t, 700) ? 1 : -1;
    p.dx = wave(t, 1400, 2);
    bothClaws(p, 0, -7);
    p.clawL.x = p.clawR.x = wave(t, 350, 2);
    front(p, (b) => {
      for (const x of [9, 53]) {
        rect(b, x, GROUND - 9, 2, 9, 'N');
        disc(b, x + 0.5, GROUND - 13, 2, frame(t + x * 8, 350) ? 'R' : 'D');
      }
      for (let y = 0; y < 5; y++) for (let x = 7; x < 57; x++) set(b, x, GROUND - 9 + y, (x + y) % 8 < 4 ? 'Y' : 'E');
    });
  } },
  { id: 'duck', label: 'Rubber duck debugging', ms: 5600, say: 'so the lifetime is...', run(p, t) {
    aside(p, 4);
    p.mouth = frame(t, 200) && t < 4000 ? 'open' : 'flat';
    p.clawL.y = -3 + (t < 4000 ? wave(t, 500, 2) : 0);
    if (t > 4200) { p.eyes = 'star'; p.mouth = 'grin'; bothClaws(p, 0, -7); }
    front(p, (b) => art(b, DUCK, 52, GROUND - 6));
  } },
  { id: 'hardhat', label: 'Under construction', ms: 4400, say: 'safety first', run(p, t) {
    hat(p, HARDHAT);
    const hit = frame(t, 350);
    grip(p, hit ? 2 : -7);
    p.lookX = 1;
    front(p, (b, f) => {
      const hx = f.cx + 17;
      const hy = f.top + (hit ? 5 : -6);
      line(b, f.cx + 15, f.top + (hit ? 6 : -1), hx + 2, hy + 3, 'T');
      rect(b, hx, hy, 6, 3, 'N');
      if (hit) for (const [dx, dy] of [[5, 7], [7, 5], [-1, 8]]) set(b, hx + dx, hy + dy, 'Y');
    });
  } },
  { id: 'wizard', label: 'Casting a macro', ms: 5200, say: 'macro_rules!', run(p, t) {
    // one crate goes in, a whole pile comes out
    const cast = t > 2000;
    aside(p, 9);
    hat(p, WIZARD);
    grip(p, t < 1500 ? -7 + wave(t, 500, 2) : -3);
    p.eyes = t > 3200 ? 'star' : 'open';
    if (t > 3200) { p.mouth = 'grin'; p.clawL.y = -7; }
    front(p, (b, f) => {
      const tip = f.top + (t < 1500 ? -9 + wave(t, 500, 2) : 1);
      line(b, f.cx + 15, f.top + 5 + p.clawR.y, f.cx + 21, tip, 'T');
      spark(b, f.cx + 22, tip, 'Y');
      const pile = cast ? [[45, 5], [51, 5], [57, 5], [48, 10], [54, 10], [51, 15]] : [[51, 5]];
      pile.slice(0, 1 + Math.floor((t - 2000) / 160)).forEach(([x, up]) => art(b, SMALL, x, GROUND - up));
      if (!cast) pile.forEach(([x, up]) => art(b, SMALL, x, GROUND - up));
      if (t > 1500 && t < 3200) dots(b, 18, ['Y', 'W', 'V'], (i) => {
        const far = 4 + ((t / 50 + i * 3) % 9);
        return [53 + Math.cos(i * 2.4) * far * 0.8, GROUND - 8 + Math.sin(i * 2.4) * far * 0.7];
      });
    });
  } },
  { id: 'gear', label: 'Showing off a golden gear', ms: 3600, say: 'Rust!', run(p, t) {
    bothClaws(p, 1, -9, true);
    p.eyes = 'happy';
    front(p, (b, f) => art(b, GOLD_GEAR, f.cx - 4, f.top - 11 + frame(t, 400)));
    sparkles(p, t, 4);
  } },
  { id: 'crown', label: 'Feeling royal', ms: 5000, say: 'most loved language', run(p, t) {
    // red carpet, a cape, and a subject that bows
    const bowing = t > 2200 && t < 4200;
    p.dx = -6;
    hat(p, CROWN);
    p.eyes = 'half'; p.lookX = t > 1800 ? 1 : 0;
    p.clawL.y = -2;
    p.clawR.y = t > 2600 ? -7 + wave(t, 800, 1) : 0;
    back(p, (b, f) => {
      rect(b, f.cx - 15, f.top + 4, 30, 9, 'R');
      for (let x = -15; x < 15; x++) set(b, f.cx + x, f.top + 13, x % 3 ? 'W' : 'E');
      const long = Math.round(ramp(t, 0, 900) * 46);
      rect(b, 8, GROUND, long, 1, 'R'); rect(b, 8, GROUND + 1, long, 1, 'Y');
    });
    front(p, (b) => art(b, bowing ? [...BABY.slice(1, 5), BABY[6]] : BABY, Math.max(47, 64 - t / 90), GROUND - (bowing ? 5 : 7)));
  } },
];
