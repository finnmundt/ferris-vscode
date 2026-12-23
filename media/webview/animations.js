// Every idle animation and reaction. Each one mutates a fresh pose for time t (ms since it started).

import { art, rect, set, line, GROUND, W } from './sprite.js';

const HEART = ['RR.RR', 'RPRRR', 'RRRRR', '.RRR.', '..R..'];
const NOTE = ['..VV', '..V.', '..V.', 'VVV.', 'VV..'];
const ZED = ['BBBB', '..B.', '.B..', 'BBBB'];
const MUG = ['WWWWW..', 'WRRRWWW', 'WRRRW.W', 'WWWWWWW', '.WWW...'];
const BOOK = ['CCCCCCCCCCCCCC', 'CWWWWWCCWWWWWC', 'CWNNNWCCWNNNWC', 'CWWWWWCCWWWWWC', 'CWNNWWCCWNNNWC', 'CCCCCCCCCCCCCC'];
const LAPTOP = ['.DDDDDDDDDD.', '.DNNNNNNNND.', '.DNNNOONNND.', '.DNNNOONNND.', '.DNNNNNNNND.', 'DDDDDDDDDDDD', 'NNNNNNNNNNNN'];
const GEAR = ['..N.N..', '.NNNNN.', 'NNDDDNN', '.ND.DN.', 'NNDDDNN', '.NNNNN.', '..N.N..'];
const CHECK = ['......G', '.....GG', 'G...GG.', 'GG.GG..', '.GGG...', '..G....'];
const PARTY = ['...Y...', '...V...', '..VYV..', '..VVV..', '.VYVYV.', '.VVVVV.'];
const WIZARD = ['.....V....', '....VV....', '....VVV...', '...VYVV...', '...VVVV...', '..VVVVYV..', 'VVVVVVVVVV'];
const TOPHAT = ['.DDDDDD.', '.DDDDDD.', '.DDDDDD.', '.RRRRRR.', 'DDDDDDDD'];
const CROWN = ['Y..Y..Y', 'YY.Y.YY', 'YYYYYYY', 'YRYBYRY'];
const HARDHAT = ['....YYYY....', '..YYYWYYYY..', '.YYYYWYYYYY.', 'YYYYYYYYYYYY'];
const SHADES = ['DDDDDDDDDDDDDDDD', 'DWDDDD....DWDDDD', '.DDDD......DDDD.'];
const GLASS = ['.NNN.', 'NBBWN', 'NBBBN', 'NBBBN', '.NNN.', '....C', '.....C'];
const BALLOON = ['.RRRR.', 'RRWRRR', 'RWRRRR', 'RRRRRR', 'RRRRRR', '.RRRR.', '..RR..'];
const UMBRELLA = ['.........D.........', '......RRRRRRR......', '...RRRWWRRRWWRRR...', '.RRRWWWRRRRRWWWRRR.', 'RRRWWWRRRRRRRWWWRRR', 'R..R..R..R..R..R..R'];
const FISH = ['.BBB..B', 'BEBBBBB', 'BBBBBBB', '.BBB..B'];
const DUCK = ['..YY...', '.YEYOO.', '..YY...', 'YYYYYY.', 'YYYYYYY', '.YYYYY.'];
const WINGS_UP = ['VV...VV', 'VPV.VPV', '.VVKVV.', '..VKV..', '...K...'];
const WINGS_DOWN = ['.......', '...K...', 'VVVKVVV', 'VPVKVPV', '.V...V.'];
const DUMBBELL = ['DD..........DD', 'DDNNNNNNNNNNDD', 'DD..........DD'];
const WARNING = ['......K......', '.....KYK.....', '....KYKYK....', '...KYYKYYK...', '..KYYYKYYYK..', '.KYYYYYYYYYK.', 'KYYYYYKYYYYYK', 'KKKKKKKKKKKKK'];
const GOLD_GEAR = ['...Y.Y...', '.YYYYYYY.', '.YYYWYYY.', 'YYYDDDYYY', '.YWDDDYY.', 'YYYDDDYYY', '.YYYYYYY.', '.YYYYYYY.', '...Y.Y...'];
const CAMERA = ['..DD......', 'DDDDDDDDDD', 'DNNDDDDDRD', 'DNDDBBDDDD', 'DDDBBBBDDD', 'DDDDBBDDDD', 'DDDDDDDDDD'];

const front = (p, paint) => p.front.push(paint);
const back = (p, paint) => p.back.push(paint);
const frame = (t, ms, n = 2) => Math.floor(t / ms) % n;
const wave = (t, period, amp) => Math.round(Math.sin((t / period) * Math.PI * 2) * amp);
const arc = (u, height) => -Math.round(Math.sin(Math.min(Math.max(u, 0), 1) * Math.PI) * height);
const clamp01 = (u) => Math.min(Math.max(u, 0), 1);

function hat(p, rows) {
  front(p, (b, f) => art(b, rows, f.cx - rows[0].length / 2, f.top - rows.length + 2));
}

/** Little particles that rise from above Ferris' head. */
function floaters(p, t, rows, { count = 3, period = 1800, spread = 20, rise = 16 } = {}) {
  front(p, (b, f) => {
    for (let i = 0; i < count; i++) {
      const u = ((t + (i * period) / count) % period) / period;
      if (t < (i * period) / count) continue;
      const x = f.cx - spread / 2 + ((i * 7) % (spread + 1)) - 2 + wave(u * period, 900, 2);
      art(b, rows, x, f.top - 4 - u * rise);
    }
  });
}

function confetti(p, t) {
  front(p, (b) => {
    const colors = ['R', 'Y', 'G', 'B', 'V', 'P'];
    for (let i = 0; i < 28; i++) {
      const y = ((t / 45 + i * 17) % (GROUND - 4)) + 4;
      set(b, (i * 23) % W + wave(t + i * 99, 700, 2), y, colors[i % colors.length]);
    }
  });
}

function sparkles(p, t, n = 6) {
  front(p, (b, f) => {
    for (let i = 0; i < n; i++) {
      const phase = frame(t + i * 170, 150, 4);
      if (phase === 3) continue;
      const x = f.cx - 24 + ((i * 29 + Math.floor((t + i * 170) / 600) * 11) % 48);
      const y = f.top - 14 + ((i * 13 + Math.floor((t + i * 170) / 600) * 7) % 22);
      set(b, x, y, 'Y');
      if (phase === 1) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) set(b, x + dx, y + dy, 'W');
    }
  });
}

const bothClaws = (p, x, y, open) => {
  for (const c of [p.clawL, p.clawR]) {
    c.x = x;
    c.y = y;
    if (open !== undefined) c.open = open;
  }
};

/** Calm breathing and blinking used between the bigger animations. */
export function rest(p, t) {
  p.bob = frame(t, 700);
  p.clawL.y = frame(t + 350, 700);
  p.clawR.y = frame(t + 350, 700);
  if (t % 3100 > 2950) p.eyes = 'closed';
}

export const SPECIAL = [
  { id: 'wave', label: 'Waving', ms: 2600, say: 'Hi! I\'m Ferris!', run(p, t) {
    p.clawR.y = -8 + wave(t, 420, 2);
    p.clawR.x = -wave(t, 420, 1);
    p.eyes = 'happy';
    p.mouth = 'grin';
  } },
  { id: 'snap', label: 'Claw snapping', ms: 2400, say: 'clack clack', run(p, t) {
    bothClaws(p, 0, -5, frame(t, 220) === 0);
    p.bob = frame(t, 220);
  } },
  { id: 'cheer', label: 'Cheering', ms: 2400, say: '0 warnings!!', run(p, t) {
    bothClaws(p, 0, -9 - frame(t, 200), true);
    p.dy = arc((t % 600) / 600, 3);
    p.eyes = 'happy';
    p.mouth = 'open';
  } },
  { id: 'dance', label: 'Dancing', ms: 4000, run(p, t) {
    const beat = frame(t, 320, 4);
    p.dx = [-2, 0, 2, 0][beat];
    p.bob = beat % 2;
    p.clawL.y = beat < 2 ? -8 : 1;
    p.clawR.y = beat < 2 ? 1 : -8;
    p.legs = beat % 2 ? 'walk0' : 'walk1';
    p.eyes = 'happy';
    floaters(p, t, NOTE, { spread: 34 });
  } },
  { id: 'hop', label: 'Hopping', ms: 2100, run(p, t) {
    const u = (t % 700) / 700;
    p.dy = arc((u - 0.2) / 0.8, 9);
    p.bob = u < 0.2 ? 2 : 0;
    p.legs = p.dy < -2 ? 'tuck' : 'stand';
    p.eyes = p.dy < -5 ? 'happy' : 'open';
  } },
  { id: 'backflip', label: 'Backflip', ms: 1600, say: 'watch this', run(p, t) {
    const u = clamp01((t - 400) / 800);
    p.bob = t < 400 ? 2 : 0;
    p.dy = arc(u, 18);
    p.turn = u > 0 && u < 1 ? -Math.floor(u * 4) : 0;
    p.legs = p.dy < 0 ? 'tuck' : 'stand';
    if (t > 1200) { p.eyes = 'happy'; p.mouth = 'grin'; bothClaws(p, 0, -6); }
  } },
  { id: 'sleep', label: 'Sleeping', ms: 7000, run(p, t) {
    p.eyes = 'closed';
    p.mouth = frame(t, 1100) ? 'open' : 'flat';
    p.bob = 2 + frame(t, 1100);
    p.legs = 'tuck';
    p.dy = 2;
    bothClaws(p, 1, 5, false);
    floaters(p, t, ZED, { period: 2400, spread: 8, rise: 18 });
  } },
  { id: 'yawn', label: 'Yawning', ms: 2800, run(p, t) {
    if (t > 500 && t < 1900) { p.mouth = 'open'; p.eyes = 'closed'; bothClaws(p, -1, -8, true); p.bob = -1; }
    else p.eyes = 'half';
  } },
  { id: 'coffee', label: 'Coffee break', ms: 4800, say: 'compiling... coffee time', run(p, t) {
    const sip = frame(t, 1200) === 1;
    p.clawR.y = sip ? 1 : 3;
    p.clawR.x = sip ? 7 : 2;
    p.eyes = sip ? 'closed' : 'open';
    front(p, (b, f) => art(b, MUG, sip ? f.cx + 3 : f.cx + 13, sip ? f.top + 7 : f.top + 4));
    if (!sip) front(p, (b, f) => {
      for (let i = 0; i < 4; i++) set(b, f.cx + 15 + wave(t + i * 200, 500, 1), f.top + 2 - i, 'N');
    });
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
  { id: 'juggle', label: 'Juggling crates', ms: 4200, say: 'cargo juggle', run(p, t) {
    bothClaws(p, 0, -1, true);
    p.clawL.y += frame(t, 250);
    p.clawR.y += frame(t + 250, 250);
    p.lookY = -1;
    front(p, (b, f) => {
      for (let i = 0; i < 3; i++) {
        const a = (t / 1100 + i / 3) * Math.PI * 2;
        const x = f.cx - 2 + Math.cos(a) * 15;
        const y = f.top - 9 + Math.sin(a) * 7;
        rect(b, x, y, 4, 4, 'C');
        line(b, x, y, x + 3, y + 3, 'T');
      }
    });
  } },
  { id: 'bubbles', label: 'Blowing bubbles', ms: 4500, run(p, t) {
    p.mouth = 'open';
    p.eyes = frame(t, 1500) ? 'happy' : 'open';
    front(p, (b, f) => {
      for (let i = 0; i < 5; i++) {
        if (t < i * 400) continue;
        const u = ((t - i * 400) % 2000) / 2000;
        const x = f.cx + 2 + u * 20 + wave(t + i * 300, 800, 2);
        const y = f.top + 8 - u * 24;
        for (const [dx, dy] of [[0, 1], [0, 2], [1, 0], [2, 0], [3, 1], [3, 2], [1, 3], [2, 3]]) set(b, x + dx, y + dy, 'B');
        set(b, x + 1, y + 1, 'W');
      }
    });
  } },
  { id: 'sneeze', label: 'Sneezing', ms: 2400, run(p, t) {
    if (t < 1100) { p.eyes = 'half'; p.mouth = 'wavy'; p.bob = -frame(t, 250); }
    else if (t < 1600) {
      p.eyes = 'closed'; p.mouth = 'open'; p.bob = 3; bothClaws(p, -2, -3, true);
      front(p, (b, f) => {
        for (let i = 0; i < 12; i++) set(b, f.cx - 12 + i * 2, f.top + 13 + ((i * 5) % 4) + (t - 1100) / 80, 'B');
      });
    } else p.mouth = 'flat';
  } },
  { id: 'peek', label: 'Hide and seek', ms: 4200, say: 'peekaboo!', sayAt: 2900, run(p, t) {
    p.clip = true;
    if (t < 800) p.dy = Math.round((t / 800) * 18);
    else if (t < 1700) p.dy = 18;
    else if (t < 2900) { p.dy = 9; p.lookX = frame(t, 400, 3) - 1; }
    else { p.dy = -arc((t - 2900) / 500, 4); p.dy = Math.min(0, arc((t - 2900) / 500, 6)); p.eyes = 'happy'; p.mouth = 'grin'; }
  } },
  { id: 'love', label: 'Loving Rust', ms: 3400, say: 'I ♥ Rust', run(p, t) {
    p.eyes = 'heart';
    p.blush = true;
    p.mouth = 'grin';
    p.bob = frame(t, 300);
    bothClaws(p, 3, 1, false);
    floaters(p, t, HEART, { spread: 28 });
  } },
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
  { id: 'weights', label: 'Lifting weights', ms: 4200, say: 'getting stronger typed', run(p, t) {
    const up = frame(t, 700);
    bothClaws(p, 3, up ? -10 : -3, false);
    p.bob = up ? -1 : 2;
    p.eyes = up ? 'open' : 'closed';
    p.mouth = up ? 'grin' : 'wavy';
    front(p, (b, f) => {
      const y = f.top + (up ? -10 : -3);
      art(b, DUMBBELL, f.cx - 20, y);
      art(b, DUMBBELL, f.cx + 6, y);
      line(b, f.cx - 8, y + 1, f.cx + 7, y + 1, 'N');
    });
  } },
  { id: 'fishing', label: 'Fishing in the terminal', ms: 6500, say: 'gone fishing in stdout', run(p, t) {
    p.clawR.y = -3;
    p.lookX = 1;
    const bite = t > 4200;
    if (bite) { p.eyes = 'star'; p.mouth = 'grin'; }
    front(p, (b, f) => {
      const tipX = f.cx + 28;
      const tipY = f.top - 8;
      line(b, f.cx + 15, f.top + 6, tipX, tipY, 'C');
      const hookY = bite ? Math.max(f.top, GROUND + 6 - (t - 4200) / 40) : GROUND + 6 + wave(t, 900, 1);
      line(b, tipX, tipY, tipX, hookY, 'N');
      if (bite) art(b, FISH, tipX - 3, hookY);
      else set(b, tipX - 1, hookY, 'N');
    });
  } },
  { id: 'inspect', label: 'Borrow checking', ms: 4600, say: 'borrow checking...', run(p, t) {
    const x = wave(t, 2300, 7);
    p.clawR.y = -1;
    p.lookX = x > 2 ? 1 : x < -2 ? -1 : 0;
    p.mouth = 'flat';
    front(p, (b, f) => art(b, GLASS, f.cx + x - 2, f.top + 2));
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
  { id: 'party', label: 'Party time', ms: 4200, say: 'release day!', run(p, t) {
    hat(p, PARTY);
    confetti(p, t);
    bothClaws(p, 0, frame(t, 250) ? -8 : -3, true);
    p.eyes = 'happy';
    p.mouth = 'grin';
    p.dy = arc((t % 500) / 500, 3);
  } },
  { id: 'shades', label: 'Being cool', ms: 3800, say: 'memory safe. very cool.', run(p, t) {
    const y = Math.min(4, Math.round(t / 120) - 8);
    p.mouth = 'grin';
    p.clawL.y = 2;
    p.clawR.y = -4;
    p.clawR.open = false;
    front(p, (b, f) => art(b, SHADES, f.cx - 8, f.top + y));
  } },
  { id: 'umbrella', label: 'Rainy day', ms: 5000, run(p, t) {
    p.clawR.y = -6;
    p.clawR.open = false;
    p.lookY = -1;
    front(p, (b, f) => {
      art(b, UMBRELLA, f.cx - 8, f.top - 13);
      line(b, f.cx + 1, f.top - 8, f.cx + 16, f.top + 2, 'N');
      for (let i = 0; i < 16; i++) {
        const x = (i * 13) % W;
        const y = (t / 30 + i * 19) % GROUND;
        const covered = x > f.cx - 10 && x < f.cx + 13 && y > f.top - 12;
        if (!covered) rect(b, x, y, 1, 2, 'B');
      }
    });
  } },
  { id: 'butterfly', label: 'Chasing a butterfly', ms: 6500,
    path: (u) => ({ x: 0.5 + 0.42 * Math.sin(u * Math.PI * 3), y: 0 }), run(p, t) {
    const a = t / 800;
    const x = Math.sin(a) * 22;
    const y = -13 + Math.sin(a * 2.3) * 4;
    p.lookX = x > 6 ? 1 : x < -6 ? -1 : 0;
    p.lookY = -1;
    p.mouth = 'open';
    if (Math.abs(x) > 16) (x < 0 ? p.clawL : p.clawR).y = -6;
    front(p, (b, f) => art(b, frame(t, 140) ? WINGS_UP : WINGS_DOWN, f.cx + x - 3, f.top + y));
  } },
  { id: 'balloon', label: 'Floating with a balloon', ms: 7000,
    path: (u) => ({ x: 0.5 + 0.3 * Math.sin(u * Math.PI * 2), y: u > 0.15 && u < 0.9 ? Math.sin(((u - 0.15) / 0.75) * Math.PI) * 0.7 : 0 }),
    run(p, t) {
    const lift = t > 1100 && t < 6300 ? -5 : 0;
    p.legs = lift < 0 ? (frame(t, 250) ? 'flail0' : 'flail1') : 'stand';
    p.clawR.y = -6;
    p.clawR.open = false;
    p.mouth = lift < -4 ? 'open' : 'smile';
    front(p, (b, f) => {
      const x = f.cx + 15 + wave(t, 1400, 2);
      line(b, f.cx + 16, f.top - 2, x + 3, f.top - 9, 'N');
      art(b, BALLOON, x, f.top - 16);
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
  { id: 'pushups', label: 'Push-ups', ms: 4400, run(p, t) {
    const down = frame(t, 550);
    p.bob = down ? 3 : -1;
    bothClaws(p, 0, down ? 4 : 7, false);
    p.eyes = down ? 'closed' : 'open';
    p.mouth = down ? 'wavy' : 'flat';
    if (down) front(p, (b, f) => { rect(b, f.cx - 16, f.top, 1, 2, 'B'); rect(b, f.cx + 15, f.top + 2, 1, 2, 'B'); });
  } },
  { id: 'skate', label: 'Skateboarding', ms: 6000, say: 'wheee',
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: u > 0.22 && u < 0.3 ? Math.sin(((u - 0.22) / 0.08) * Math.PI) * 0.12 : 0 }),
    run(p, t) {
      p.dy = -3;
      p.legs = 'tuck';
      p.clawL.y = -4 + wave(t, 700, 2);
      p.clawR.y = -4 - wave(t, 700, 2);
      p.eyes = 'happy';
      p.mouth = 'grin';
      front(p, (b, f) => {
        rect(b, f.cx - 13, GROUND - 3, 26, 1, 'V');
        for (const x of [-10, 8]) { rect(b, f.cx + x, GROUND - 2, 3, 2, 'D'); set(b, f.cx + x + frame(t, 80, 3), GROUND - 2 + frame(t, 80), 'W'); }
      });
    } },
  { id: 'scuttle', label: 'Scuttling sideways', ms: 5000,
    path: (u) => ({ x: 0.5 + 0.5 * Math.sin(u * Math.PI * 3), y: 0 }),
    run(p, t) {
      p.legs = frame(t, 90) ? 'walk0' : 'walk1';
      p.lookX = Math.cos((t / 5000) * Math.PI * 3) > 0 ? 1 : -1;
      p.bob = frame(t, 180);
    } },
  { id: 'crown', label: 'Feeling royal', ms: 3600, say: 'most loved language', run(p, t) {
    hat(p, CROWN);
    p.eyes = 'half';
    p.clawL.y = -2;
    p.clawR.y = -6 + wave(t, 1000, 1);
    sparkles(p, t, 3);
  } },
  { id: 'magic', label: 'Top hat trick', ms: 4600, run(p, t) {
    const off = t > 1400 && t < 3400;
    if (off) {
      p.clawR.y = -5;
      p.eyes = 'happy';
      front(p, (b, f) => {
        art(b, ['RRRRRRRR', '.DDDDDD.', '.DDDDDD.', '.DDDDDD.'], f.cx + 12, f.top);
        art(b, HEART, f.cx + 14, f.top - 6 - frame(t, 250) * 2);
      });
    } else hat(p, TOPHAT);
    if (off) sparkles(p, t, 5);
  } },
  { id: 'selfie', label: 'Taking a selfie', ms: 3600, say: 'say "cheese"... or "cargo"', run(p, t) {
    p.clawL.y = -2;
    p.clawL.x = -1;
    p.lookX = -1;
    p.eyes = 'happy';
    p.mouth = 'tongue';
    front(p, (b, f) => {
      art(b, CAMERA, f.cx - 26, f.top - 4);
      if (t > 2200 && t < 2450) for (let i = 0; i < 60; i++) set(b, f.cx - 26 + ((i * 7) % 24), f.top - 12 + ((i * 11) % 22), 'W');
    });
  } },
  { id: 'rave', label: 'Crab rave', ms: 7000, say: '🦀🦀🦀',
    path: (u) => ({ x: 0.5 + 0.45 * Math.sin(u * Math.PI * 4), y: 0 }), run(p, t) {
    const beat = frame(t, 260, 4);
    const tints = [null, { O: 'V', S: '#6d3fd6', L: '#c3a5ff' }, { O: 'G', S: '#25a04c', L: '#8ff0ac' }, { O: 'B', S: '#2378c4', L: '#97d0ff' }];
    p.tint = tints[frame(t, 520, 4)];
    bothClaws(p, 0, beat % 2 ? -10 : -2, beat % 2 === 0);
    p.dx = [-3, 0, 3, 0][beat];
    p.legs = beat % 2 ? 'walk0' : 'walk1';
    p.eyes = 'happy';
    p.mouth = 'open';
    confetti(p, t);
    back(p, (b) => {
      for (let i = 0; i < 3; i++) line(b, 8 + i * 24, 0, 8 + i * 24 + wave(t + i * 400, 1600, 14), GROUND - 1, ['#ff4fd855', '#4fd8ff55', '#ffe14f55'][i]);
    });
  } },
];

/** Short responses to clicks. */
export const REACTIONS = [
  { id: 'pet', label: 'Petted', ms: 1600, say: '*happy crab noises*', run(p, t) {
    p.eyes = 'happy'; p.blush = true; p.mouth = 'grin'; p.bob = frame(t, 160);
    floaters(p, t, HEART, { count: 3, period: 1200 });
  } },
  { id: 'startle', label: 'Startled', ms: 1200, say: 'eek!', run(p, t) {
    p.dy = arc(t / 600, 12); p.eyes = 'wide'; p.mouth = 'open'; bothClaws(p, -1, -7, true);
    p.legs = p.dy < 0 ? (frame(t, 100) ? 'flail0' : 'flail1') : 'stand';
  } },
  { id: 'giggle', label: 'Giggling', ms: 1500, say: 'hehe, that tickles', run(p, t) {
    p.dx = wave(t, 140, 1); p.eyes = 'happy'; p.mouth = 'open'; bothClaws(p, 3, 2, false);
  } },
  { id: 'pinch', label: 'Pinching back', ms: 1400, say: 'snip!', run(p, t) {
    p.eyes = 'angry'; p.mouth = 'flat'; bothClaws(p, -2 - frame(t, 140), -4, frame(t, 140) === 0);
  } },
  { id: 'spin', label: 'Spinning', ms: 900, say: 'wooo', run(p, t) {
    p.dy = arc(t / 900, 14); p.turn = Math.floor(t / 110) % 4; p.legs = 'tuck';
    if (t > 880) p.turn = 0;
  } },
  { id: 'greet', label: 'Introducing himself', ms: 2600, say: 'I\'m Ferris, the Rust crab!', run(p, t) {
    p.clawR.y = -8 + wave(t, 420, 2); p.eyes = 'happy'; p.mouth = 'grin'; p.blush = true;
  } },
];

export const DIZZY = { id: 'dizzy', label: 'Dizzy', ms: 2400, say: 'too many borrows...', run(p, t) {
  p.eyes = 'dizzy'; p.mouth = 'wavy'; p.dx = wave(t, 700, 2); p.clawL.y = 2; p.clawR.y = 2;
  front(p, (b, f) => {
    for (let i = 0; i < 3; i++) {
      const a = t / 180 + (i * Math.PI * 2) / 3;
      art(b, ['.Y.', 'YWY', '.Y.'], f.cx - 1 + Math.cos(a) * 11, f.top - 3 + Math.sin(a) * 3);
    }
  });
} };

export const DRAGGED = { id: 'dragged', label: 'Picked up', ms: Infinity, run(p, t) {
  p.eyes = 'wide'; p.mouth = 'open';
  p.legs = frame(t, 110) ? 'flail0' : 'flail1';
  p.clawL.y = -5 + wave(t, 260, 3);
  p.clawR.y = -5 - wave(t, 260, 3);
} };

export const LANDING = { id: 'landing', label: 'Landing', ms: 500, run(p, t) {
  p.bob = t < 200 ? 3 : t < 350 ? 1 : 0;
  p.eyes = t < 200 ? 'closed' : 'open';
  p.clawL.y = t < 200 ? 4 : 0;
  p.clawR.y = t < 200 ? 4 : 0;
} };

export const WALK = { id: 'walk', label: 'Walking', ms: Infinity, run(p, t) {
  p.legs = frame(t, 160) ? 'walk0' : 'walk1';
  p.bob = frame(t, 160);
  p.clawL.y = frame(t, 320);
  p.clawR.y = 1 - frame(t, 320);
} };
