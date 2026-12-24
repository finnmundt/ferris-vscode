// The quiet repertoire Ferris uses almost all of the time: small movements only, nothing that
// pulls the eye away from code.

import { GROUND, set, rect, art, line } from '../sprite.js';
import { frame, wave, ramp, front, happy, grip, claws, bothClaws, busy, spark, ball } from './kit.js';
import { NOTE } from './props.js';

const LADYBIRD = ['..KKK...', '.KRERKK.', 'KRRRERKW', 'KKKKKKK.'];
const LEAF = ['..GG.', '.GGGG', 'GGGG.', 'C....'];
const BOWTIE = ['VV...VV', 'VVVWVVV', 'VVVWVVV', 'VV...VV'];
const CLOTH = ['.BWBWB.', 'BWBWBWB', 'WBWBWBW', '.WBWBW.'];
const CONCH = ['..PPPP..', '.PTTTTP.', 'PTPPPPTP', 'PTPTTPTP', 'PTPPTPTP', 'PTTTTPTP', '.PPPPTP.', 'WWWWWWP.'];

/** Slow breathing and the odd blink: the base under every calm animation. */
export function breathe(p, t) {
  p.bob = frame(t, 1200);
  p.clawL.y = frame(t + 480, 1200);
  p.clawR.y = frame(t + 480, 1200);
  if (t % 4320 >= 4080) p.eyes = 'closed';
}

const EVERY = 240; // ms between two pictures at least, so he hardly ever has to wake up

/** While nobody is working in this window: hardly a new picture. Not one of the idles he picks from. */
export const STILL = { id: 'still', label: 'Sitting still', ms: 14400, every: EVERY, run(p, t) {
  p.bob = 1;
  if (t % 7200 >= 6960) p.eyes = 'closed';
} };

const calm = (id, label, ms, run) => ({ id, label, ms, every: EVERY, run(p, t) { breathe(p, t); run?.(p, t); } });

export default [
  calm('breathe', 'Just breathing', 9000),
  calm('blink', 'Blinking', 6000, (p, t) => {
    if ([6, 8, 18].includes(Math.floor(t / EVERY))) p.eyes = 'closed';
  }),
  calm('look', 'Looking around', 8000, (p, t) => {
    p.lookX = [0, -1, -1, 0, 0, 1, 1, 0][Math.floor(t / 1000)] || 0;
  }),
  calm('code', 'Peeking at your code', 9000, (p, t) => {
    if (t > 1500 && t < 7000) { p.lookX = -1; p.lookY = -1; }
    if (t > 4000 && t < 5500) p.mouth = 'flat';
  }),
  calm('terminal', 'Watching the terminal', 8000, (p, t) => {
    if (t > 1200 && t < 6500) p.lookY = 1;
  }),
  calm('tap', 'Tapping a claw', 7000, (p, t) => {
    p.clawR.open = !(t > 1500 && t < 5500 && frame(t, 480));
  }),
  calm('feet', 'Shuffling his feet', 6000, (p, t) => {
    if (t > 1000 && t < 5000) p.legs = ['walk0', 'stand', 'walk1', 'stand'][frame(t, 480, 4)];
  }),
  calm('sit', 'Sitting down', 14000, (p, t) => {
    if (t > 600 && t < 13000) { p.bob = 2 + frame(t, 1440); p.legs = 'tuck'; p.dy = 2; claws(p, 3); }
  }),
  calm('sway', 'Swaying', 9000, (p, t) => {
    p.dx = Math.round(Math.sin(t / 900));
    p.clawL.x = p.clawR.x = 1;
    p.eyes = t > 2000 && t < 7000 ? 'happy' : p.eyes;
  }),
  calm('rub', 'Cleaning his claws', 7000, (p, t) => {
    if (t > 900 && t < 6000) busy(p, t, 480);
  }),
  calm('ponder', 'Pondering', 9000, (p, t) => {
    if (t < 800 || t > 8000) return;
    p.clawL.x = 6; p.clawL.y = 4; p.clawL.open = false;
    p.lookX = 1; p.lookY = -1; p.mouth = 'flat';
    front(p, (b, f) => { for (let i = 0; i < frame(t, 960, 4); i++) rect(b, f.cx + 5 + i * 4, f.top - 4 - i * 2, 2, 2, 'W'); });
  }),
  calm('content', 'Feeling content', 7000, (p, t) => {
    if (t > 1500 && t < 5500) { p.eyes = 'happy'; p.blush = true; }
  }),
  calm('stretch', 'A small stretch', 5000, (p, t) => {
    if (t > 1200 && t < 3200) { claws(p, -4); p.eyes = 'closed'; p.bob = -1; }
  }),
  calm('drowsy', 'Getting drowsy', 12000, (p, t) => {
    if (t > 2000 && t < 9500) { p.eyes = t % 3000 > 2300 ? 'closed' : 'half'; p.mouth = 'flat'; p.bob = 1 + frame(t, 1500); }
    if (t > 9500 && t < 10000) p.eyes = 'wide';
  }),
  calm('whistle', 'Whistling quietly', 7000, (p, t) => {
    if (t < 1000 || t > 5800) return;
    p.mouth = 'open'; p.eyes = 'half'; p.lookX = 1;
    const n = frame(t - 1000, 720, 4);
    if (n) front(p, (b, f) => art(b, NOTE, f.cx + 5 + n * 3, f.top + 2 - n * 4));
  }),
  calm('knit', 'Knitting a scarf', 13000, (p, t) => {
    if (t < 800 || t > 12000) return;
    const rows = Math.floor((t - 800) / 2300);
    bothClaws(p, 5, 5, false);
    p.clawR.y = 5 - frame(t, 720);
    p.lookY = 1; p.mouth = 'none';
    front(p, (b, f) => {
      const tip = frame(t, 720);
      line(b, f.cx - 9, f.top + 7, f.cx + 3, f.top + 10, 'W'); line(b, f.cx + 9, f.top + 7 - tip, f.cx - 3, f.top + 10, 'W');
      for (let i = 0; i <= rows; i++) rect(b, f.cx - 4, f.top + 11 + i, 9, 1, i % 2 ? 'P' : 'V');
      ball(b, f.cx - 17, GROUND - 5, 'V');
      line(b, f.cx - 13, GROUND - 2, f.cx - 4, f.top + 11, 'V');
    });
  }),
  calm('ladybird', 'Company from a ladybird', 12000, (p, t) => {
    const u = ramp(t, 800, 11000);
    if (u === 0 || u === 1) return;
    // up one side of his shell, along the top and down the other
    const x = Math.round(-13 + u * 26);
    p.lookX = Math.sign(Math.round(x / 6)); p.lookY = -1;
    front(p, (b, f) => art(b, LADYBIRD, f.cx - 4 + x, f.top - 3 + Math.max(0, Math.abs(x) - 7)));
  }),
  calm('polish', 'Polishing his shell', 9000, (p, t) => {
    if (t > 800 && t < 5200) {
      p.clawR.x = 11 + wave(t, 1200, 3); p.clawR.y = -8; p.clawR.open = false;
      p.eyes = 'half';
      front(p, (b, f) => art(b, CLOTH, f.cx + 1 - wave(t, 1200, 3), f.top - 2));
    } else if (t > 5200 && t < 8000) {
      happy(p); p.mouth = 'smile';
      // spotless
      const n = frame(t - 5200, 480, 4);
      if (n < 3) front(p, (b, f) => spark(b, f.cx + [-8, 6, -1][n], f.top + [1, 0, -2][n], 'W'));
    }
  }),
  calm('burrow', 'Snug in the sand', 14000, (p, t) => {
    const deep = Math.round(5 * Math.min(ramp(t, 800, 2800), ramp(t, 13400, 12200)));
    if (!deep) return;
    p.clip = true; p.dy = deep; p.lookX = t > 6000 && t < 7500 ? -1 : t > 8500 && t < 10000 ? 1 : 0;
    p.bob = 0;
    if (deep < 5) { claws(p, frame(t, 480) * 2); p.eyes = 'half'; } else claws(p, 3);
    front(p, (b, f) => {
      for (let i = 0; i < 3; i++) rect(b, f.cx - 20 + i * 3, GROUND - 1 - i, 40 - i * 6, 1, i % 2 ? 'C' : 'T');
    });
  }),
  calm('back', 'Turning his back', 10000, (p, t) => {
    if (t < 1000 || t > 8800) { if (t > 700 && t < 9100) p.lookX = -1; return; }
    p.eyes = 'none'; p.mouth = 'none';
    front(p, (b, f) => {
      // the grooves of his shell
      for (const side of [-1, 1]) line(b, f.cx - 0.5 + side * 3, f.top + 3, f.cx - 0.5 + side * 6, f.top + 9, 'S');
      line(b, f.cx - 4, f.top + 6, f.cx + 3, f.top + 6, 'S');
      for (const [x, y] of [[-9, 4], [8, 4], [-1, 3], [0, 9]]) rect(b, f.cx + x, f.top + y, 1, 1, 'L');
    });
  }),
  calm('compare', 'Comparing his claws', 9000, (p, t) => {
    if (t < 800 || t > 8200) return;
    if (t > 6500) { claws(p, -4); p.eyes = 'happy'; return; } // both are fine
    const right = frame(t - 800, 1400);
    p.lookX = right ? 1 : -1; p.lookY = -1; p.mouth = 'flat';
    p.clawL.y = right ? 0 : -6; p.clawR.y = right ? -6 : 0;
  }),
  calm('wink', 'Winking', 6000, (p, t) => {
    if (t < 2200 || t > 2900) return;
    p.mouth = 'grin';
    front(p, (b, f) => { rect(b, f.cx + 3, f.top + 3, 4, 5, 'O'); rect(b, f.cx + 3, f.top + 6, 4, 1, 'E'); });
  }),
  calm('nosefly', 'A fly on his nose', 9000, (p, t) => {
    const here = Math.min(ramp(t, 1000, 2200), ramp(t, 7600, 6800));
    if (!here) return;
    if (here === 1) { p.eyes = 'crossed'; p.mouth = 'none'; } else p.lookY = -1;
    front(p, (b, f) => {
      const [x, y] = [f.cx + Math.round((1 - here) * 14), f.top + 6 - Math.round((1 - here) * 16)];
      const flap = here < 1 ? frame(t, 60) : t % 1800 > 1500;
      rect(b, x - 1, y, 3, 2, 'E');
      for (const side of [-2, 1]) rect(b, x + side, y - 1 - flap, 2, 1, 'W');
    });
  }),
  calm('leaf', 'A leaf comes down', 10000, (p, t) => {
    const down = ramp(t, 600, 4000);
    const off = ramp(t, 7000, 7800);
    if (off === 1) return;
    if (down < 1) p.lookY = -1; else p.lookY = t > 5200 ? -1 : 0;
    if (off) { p.dx = frame(t, 200) ? 1 : -1; p.clawL.x = p.clawR.x = 1; }
    front(p, (b, f) => {
      const x = down < 1 ? 32 - 3 + wave(down * 2500, 1250, 9) * (1 - down) : f.cx - 3 + off * 14;
      art(b, LEAF, x, 6 + down * (f.top - 8) + off * 16, { flip: down < 1 && Math.floor(down * 4) % 2 === 1 });
    });
  }),
  calm('hiccup', 'Hiccups', 8000, (p, t) => {
    for (const at of [1440, 3600, 5760]) {
      if (t >= at && t < at + EVERY) { p.dy = -2; p.mouth = 'open'; p.eyes = 'wide'; claws(p, -2); }
      if (t >= at + EVERY && t < at + 1200) { p.mouth = 'flat'; p.lookY = 1; }
    }
  }),
  calm('bowtie', 'Trying a bow tie', 10000, (p, t) => {
    if (t < 900 || t > 9300) return;
    const fixing = t < 2600 || (t > 6000 && t < 7200);
    if (fixing) { bothClaws(p, 8, 4 + frame(t, 480), false); p.lookY = 1; } else happy(p);
    p.mouth = 'none';
    front(p, (b, f) => art(b, BOWTIE, f.cx - 4, f.top + 9));
  }),
  calm('pebble', 'Rolling a pebble', 11000, (p, t) => {
    if (t < 700 || t > 10200) return;
    // from one claw to the other and back
    const x = Math.round(Math.cos(((t - 700) / 3800) * Math.PI * 2) * 13);
    p.lookX = Math.sign(Math.round(x / 5)); p.lookY = 1;
    p.clawL.y = x < -9 ? 6 : 4; p.clawR.y = x > 9 ? 6 : 4;
    p.clawL.x = p.clawR.x = 2; p.clawL.open = p.clawR.open = false;
    front(p, (b) => { ball(b, 30 + x, GROUND - 5, 'N'); });
  }),
  calm('fan', 'Cooling down', 9000, (p, t) => {
    if (t < 800 || t > 8200) return;
    const swing = frame(t, 480);
    p.clawR.x = 2; grip(p, -1); p.eyes = 'half'; p.blush = true;
    front(p, (b, f) => {
      // a folding fan, spread out above his claw
      for (let a = 0.5; a < 2.65; a += 0.06) line(b, f.cx + 13, f.top + 1, f.cx + 13 + Math.cos(a + swing * 0.3 - 0.15) * 8, f.top + 1 - Math.sin(a + swing * 0.3 - 0.15) * 9, Math.floor(a * 3.5) % 2 ? 'P' : 'R');
      rect(b, f.cx + 12, f.top, 2, 2, 'C');
      for (const [y, wide] of [[-6, 5], [-3, 3]]) line(b, f.cx + 4 - swing * 3 - wide, f.top + y, f.cx + 4 - swing * 3, f.top + y - 1, 'B'); // the breeze
      if (frame(t, 1920) === 0) rect(b, f.cx - 11, f.top - 2 + frame(t, 480), 1, 2, 'B'); // sweat
    });
  }),
  calm('seashell', 'Listening to the sea', 11000, (p, t) => {
    if (t < 900 || t > 10000) return;
    p.clawR.x = 7; p.clawL.x = 1; grip(p, 2); p.eyes = 'closed'; p.dx = Math.round(Math.sin(t / 900));
    front(p, (b, f) => {
      art(b, CONCH, f.cx + 8, f.top - 1);
      // the sea he hears
      const n = frame(t, 960, 4);
      for (let i = 0; i < n; i++) for (let x = 0; x < 9; x++) set(b, f.cx + 7 + x, f.top - 4 - i * 3 + (x % 4 < 2 ? 0 : 1), 'B');
    });
  }),
  calm('seaweed', 'Nibbling seaweed', 10000, (p, t) => {
    const left = 12 - Math.floor(ramp(t, 1500, 8500) * 12);
    if (t < 700 || !left) { if (t > 8500 && t < 9500) happy(p); return; }
    p.clawL.x = 9; p.clawL.y = 4; p.clawL.open = false; p.lookY = 1;
    p.mouth = frame(t, 480) ? 'open' : 'flat';
    front(p, (b, f) => { for (let i = 0; i < left; i++) rect(b, f.cx - 2 - i + 1, f.top + 9 + ((i + (t % 960 >= 480 ? 1 : 0)) % 4 < 2 ? 0 : 1), 1, 2, 'G'); });
  }),
];
