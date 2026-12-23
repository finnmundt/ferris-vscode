// What Ferris does while a cargo (or rustc / rustup) command runs, and how he takes the result.
// Every command has five scenes of its own; main.js deals them out in random order.

import { art, rect, set, line, text, textWidth, GROUND, W } from './sprite.js';

const frame = (t, ms, n = 2) => Math.floor(t / ms) % n;
const wave = (t, period, amp) => Math.round(Math.sin((t / period) * Math.PI * 2) * amp);
const part = (t, period) => (t % period) / period; // 0..1, repeating
const clamp01 = (u) => Math.min(Math.max(u, 0), 1);
const front = (p, paint) => p.front.push(paint);
const back = (p, paint) => p.back.push(paint);
const happy = (p) => { p.eyes = 'happy'; p.mouth = 'grin'; };
/** Hold something in the right claw at height y. */
const grip = (p, y) => { p.clawR.y = y; p.clawR.open = false; };
/** Both claws to the middle, working on something in front of him. */
const busy = (p, t, ms = 200) => {
  p.clawL.x = 5; p.clawR.x = 5;
  p.clawL.y = 4 + frame(t, ms); p.clawR.y = 5 - frame(t, ms);
  p.clawL.open = false; p.clawR.open = false;
  p.lookY = 1;
};
const box = (b, x, y, w, h, color) => {
  rect(b, x, y, w, 1, color); rect(b, x, y + h - 1, w, 1, color);
  rect(b, x, y, 1, h, color); rect(b, x + w - 1, y, 1, h, color);
};
const disc = (b, x, y, r, color) => {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1) set(b, x + i, y + j, color);
};
const spark = (b, x, y, color = 'Y') => {
  for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) set(b, x + dx, y + dy, color);
};
const dots = (b, n, colors, fn) => {
  for (let i = 0; i < n; i++) {
    const [x, y] = fn(i);
    set(b, x, y, colors[i % colors.length]);
  }
};

const GEAR = ['..N.N..', '.NNNNN.', 'NNDDDNN', '.ND.DN.', 'NNDDDNN', '.NNNNN.', '..N.N..'];
const GOLD = ['..Y.Y..', '.YYYYY.', 'YYDDDYY', '.YD.DY.', 'YYDDDYY', '.YYYYY.', '..Y.Y..'];
const CRATE = ['CCCCCCCC', 'CTCCCCTC', 'CCTCCTCC', 'CCCTTCCC', 'CCTCCTCC', 'CCCCCCCC'];
const SMALL = ['CCCCC', 'CTCTC', 'CCTCC', 'CTCTC', 'CCCCC'];
const FLASK = ['.WWW.', '..W..', '..W..', '.WGW.', 'WGGGW', 'WWWWW'];
const BOARD = ['..NNN..', 'CWWWWWC', 'CWNNWWC', 'CWWWWWC', 'CWNNNWC', 'CWWWWWC', 'CCCCCCC'];
const GLASS = ['.NNN.', 'NBBWN', 'NBBBN', 'NBBBN', '.NNN.', '....C', '.....C'];
const SPECS = ['DDDDD..DDDDD', 'D...DDDD...D', 'D...D..D...D', 'DDDDD..DDDDD'];
const BOOK = ['CCCCCCCCCCCC', 'CWWWWCCWWWWC', 'CWNNWCCWNNWC', 'CWWWWCCWWWWC', 'CCCCCCCCCCCC'];
const ROCKET = ['...R...', '..WWW..', '..WBW..', '..WWW..', '..WWW..', '.RWWWR.', 'RR.W.RR'];
const WATCH = ['..NN..', '.NWWN.', 'NWKWWN', 'NWKKWN', '.NWWN.', '..NN..'];
const WRENCH = ['NN.NN', 'NNNNN', '.NNN.', '..N..', '..N..', '..N..', '.NNN.'];
const ANVIL = ['NNNNNNNNN.', '.NNNNNNN..', '...DDD....', '...DDD....', '.DDDDDDD..'];
const UPARROW = ['...G...', '..GGG..', '.GGGGG.', 'GGGGGGG', '..GGG..', '..GGG..', '..GGG..'];
const TINY = ['O...O', '.OOO.', 'OEOEO', '.OOO.', 'K...K'];
const BUG = ['D.....D', '.DGGGD.', 'DGDGDGD', '.DGGGD.', 'D.....D'];
const SNAIL = ['..VVV...', '.VPPPV..', '.VPVPV.E', '.VPPPV.T', 'TTTTTTTT'];
const PIGEON = ['....NN.', '.WW.NEY', 'WWWNNN.', '.NNNNN.', '..R.R..'];
const BOTTLE = ['.C.', '.G.', 'GGG', 'GWG', 'GGG'];
const STAR = ['..Y..', '.YYY.', 'YYYYY', '.YYY.', '.Y.Y.'];

/** Verb on the progress label, per kind. */
export const VERBS = {
  build: 'BUILD', run: 'RUN', test: 'TEST', check: 'CHECK', clippy: 'CLIPPY', clean: 'CLEAN', new: 'NEW', add: 'ADD',
  remove: 'REMOVE', update: 'UPDATE', doc: 'DOC', fmt: 'FMT', publish: 'PUBLISH', install: 'INSTALL', bench: 'BENCH',
  fix: 'FIX', search: 'SEARCH', rustc: 'RUSTC', rustup: 'RUSTUP', cargo: 'CARGO',
};

const jog = (p, t, ms = 90) => {
  p.legs = frame(t, ms) ? 'walk0' : 'walk1';
  p.bob = frame(t, ms * 2);
  p.clawL.y = frame(t, ms * 2) ? -4 : 1;
  p.clawR.y = frame(t, ms * 2) ? 1 : -4;
  happy(p);
};

export const WORK = {
  // ---------------------------------------------------------------- build
  build: [
    function hammering(p, t) {
      const hit = frame(t, 300);
      grip(p, hit ? 3 : -6); p.lookX = 1;
      front(p, (b, f) => {
        art(b, CRATE, f.cx + 17, GROUND - 6);
        art(b, CRATE, f.cx + 19, GROUND - 12);
        const y = f.top + (hit ? 6 : -5);
        line(b, f.cx + 14, f.top + (hit ? 7 : 0), f.cx + 19, y + 2, 'C');
        rect(b, f.cx + 17, y, 6, 3, 'N');
        art(b, GEAR, f.cx - 26, f.top - 2 + frame(t, 200));
      });
    },
    function bricklaying(p, t) {
      p.dx = -8; p.lookX = 1;
      const n = Math.floor(t / 320) % 24;
      grip(p, frame(t, 320) ? 3 : -3);
      front(p, (b, f) => {
        for (let i = 0; i <= n; i++) {
          const row = Math.floor(i / 3);
          rect(b, 45 + (i % 3) * 6 + (row % 2) * 2, GROUND - 3 - row * 3, 5, 2, row % 2 ? 'R' : 'C');
        }
        rect(b, f.cx + 12, f.top + (frame(t, 320) ? 6 : 0), 5, 2, 'R');
      });
    },
    function crane(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = -1;
      grip(p, 1 + wave(t, 900, 2));
      const u = part(t, 2600);
      front(p, (b, f) => {
        rect(b, 60, 19, 2, 29, 'Y');
        rect(b, 34, 19, 28, 2, 'Y');
        const x = u < 0.5 ? 36 + u * 36 : 54;
        const y = u < 0.5 ? 27 : 27 + (u - 0.5) * 30;
        line(b, x + 3, 21, x + 3, y, 'N');
        art(b, SMALL, x + 1, y);
        art(b, SMALL, 52, GROUND - 5);
        rect(b, f.cx + 13, GROUND - 4, 4, 4, 'D');
        line(b, f.cx + 15, GROUND - 4, f.cx + 15 + wave(t, 900, 2), GROUND - 9, 'N');
      });
    },
    function welding(p, t) {
      p.dx = -8; p.lookX = 1; grip(p, 2);
      front(p, (b, f) => {
        rect(b, f.cx - 8, f.top + 1, 17, 8, 'D');
        rect(b, f.cx - 5, f.top + 3, 11, 3, frame(t, 120) ? 'B' : 'N');
        box(b, 47, GROUND - 14, 14, 14, 'N');
        line(b, 47, GROUND - 14, 60, GROUND - 1, 'N');
        const y = GROUND - 13 + Math.floor(part(t, 2400) * 12);
        line(b, f.cx + 14, f.top + 6, 46, y, 'D');
        dots(b, 10, ['Y', 'W', 'O'], (i) => [47 + ((i * 5 + t / 30) % 9) - 4, y + ((i * 7 + t / 45) % 9) - 3]);
      });
    },
    function conveyor(p, t) {
      p.dx = 9; p.lookX = -1;
      p.clawL.y = frame(t, 350) ? 2 : -4;
      front(p, (b) => {
        rect(b, 0, GROUND - 3, 26, 2, 'D');
        for (let x = 0; x < 26; x += 4) set(b, x + frame(t, 110, 4), GROUND - 1, 'N');
        for (let i = 0; i < 2; i++) art(b, SMALL, ((t / 60 + i * 15) % 28) - 4, GROUND - 8);
        rect(b, 52, GROUND - 16, 12, 16, 'N');
        rect(b, 55, GROUND - 12, 6, 5, frame(t, 260) ? 'G' : 'Y');
        art(b, GEAR, 54, GROUND - 22 + frame(t, 200));
      });
    },
  ],

  // ---------------------------------------------------------------- run
  run: [
    function jogging(p, t) {
      jog(p, t);
      front(p, (b, f) => { for (let i = 0; i < 4; i++) rect(b, f.cx - 30 + ((i * 5 - t / 40) % 8), f.top + 2 + i * 3, 5, 1, 'N'); });
    },
    function unicycle(p, t) {
      p.dy = -8; p.legs = 'tuck'; p.dx = wave(t, 1500, 7);
      p.clawL.y = -4 + wave(t, 600, 3); p.clawR.y = -4 - wave(t, 600, 3);
      happy(p);
      front(p, (b, f) => {
        rect(b, f.cx - 1, f.top + 13, 2, 3, 'N');
        disc(b, f.cx, GROUND - 4, 3, 'D');
        const a = t / 120;
        line(b, f.cx, GROUND - 4, f.cx + Math.cos(a) * 3, GROUND - 4 + Math.sin(a) * 3, 'W');
      });
    },
    function hamsterwheel(p, t) {
      jog(p, t, 70);
      p.dy = -3;
      back(p, (b, f) => {
        for (let i = 0; i < 90; i++) set(b, f.cx + Math.cos(i / 14.33) * 25, 34 + Math.sin(i / 14.33) * 14, 'N');
        for (let k = 0; k < 4; k++) {
          const a = t / 180 + (k * Math.PI) / 2;
          line(b, f.cx, 34, f.cx + Math.cos(a) * 25, 34 + Math.sin(a) * 14, 'D');
        }
      });
    },
    function playbutton(p, t) {
      p.dx = -9; p.lookX = 1;
      const pressed = part(t, 1400) > 0.45;
      p.clawR.x = pressed ? -3 : 3; grip(p, 0);
      if (pressed) happy(p);
      front(p, (b) => {
        rect(b, 46, 26, 17, 17, pressed ? 'G' : 'D');
        for (let i = 0; i < 9; i++) rect(b, 51 + i, 30 + i / 2, 1, 9 - i, 'W');
        rect(b, 53, 43, 3, 5, 'N');
        if (pressed) for (const [x, y] of [[44, 24], [63, 24], [44, 44], [63, 44]]) spark(b, x, y);
      });
    },
    function toytrain(p, t) {
      p.dy = -9; p.legs = 'tuck'; grip(p, -5); happy(p);
      front(p, (b, f) => {
        rect(b, 0, GROUND - 1, W, 1, 'C');
        const x = f.cx - 14;
        rect(b, x, GROUND - 8, 28, 5, 'R');
        rect(b, x + 22, GROUND - 13, 4, 5, 'D');
        for (const w of [4, 13, 22]) { disc(b, x + w, GROUND - 3, 2, 'D'); set(b, x + w + frame(t, 90, 3) - 1, GROUND - 3, 'W'); }
        for (let i = 0; i < 4; i++) disc(b, x + 24 - ((t / 70 + i * 9) % 36), 22 - i, 1 + (i % 2), 'N');
      });
    },
  ],

  // ---------------------------------------------------------------- test
  test: [
    function lab(p, t) {
      grip(p, -2 + wave(t, 700, 1)); p.lookX = 1; p.mouth = 'flat';
      front(p, (b, f) => {
        art(b, FLASK, f.cx + 15, f.top - 2 + wave(t, 700, 1));
        for (let i = 0; i < 3; i++) set(b, f.cx + 17 + (i % 2), f.top - 4 - ((t / 90 + i * 4) % 9), 'G');
        art(b, BOARD, f.cx - 24, f.top + 2);
        for (let i = 0; i < frame(t, 500, 4); i++) set(b, f.cx - 20, f.top + 4 + i * 2, 'G');
      });
    },
    function darts(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 1500);
      grip(p, u < 0.35 ? -7 : 0);
      if (u > 0.75) happy(p);
      front(p, (b, f) => {
        disc(b, 55, 32, 7, 'W'); disc(b, 55, 32, 5, 'R'); disc(b, 55, 32, 3, 'W'); disc(b, 55, 32, 1, 'R');
        rect(b, 55, 40, 1, 8, 'C');
        const v = clamp01((u - 0.35) / 0.35);
        const x = f.cx + 15 + v * (52 - f.cx - 15);
        const y = f.top - 3 - Math.sin(v * Math.PI) * 6 + v * (35 - f.top);
        rect(b, x, y, 4, 1, 'Y'); set(b, x - 1, y - 1, 'B'); set(b, x - 1, y + 1, 'B');
      });
    },
    function microscope(p, t) {
      p.dx = -9; p.lookX = 1; p.lookY = 1;
      p.eyes = t % 2200 > 1700 ? 'star' : 'open';
      grip(p, 4 + frame(t, 300));
      front(p, (b) => {
        rect(b, 48, GROUND - 2, 14, 2, 'D');
        line(b, 58, GROUND - 3, 58, 30, 'N'); line(b, 59, GROUND - 3, 59, 30, 'N');
        line(b, 57, 30, 49, 36, 'N'); line(b, 57, 29, 49, 35, 'N'); line(b, 58, 28, 51, 34, 'N');
        rect(b, 46, 36, 5, 2, 'D');
        rect(b, 46, 42, 12, 1, 'B');
        dots(b, 3, ['G', 'P', 'Y'], (i) => [48 + i * 3 + wave(t + i * 200, 600, 1), 41]);
      });
    },
    function loadtest(p, t) {
      p.dx = -9; p.lookX = 1;
      const n = 1 + frame(t, 600, 5);
      p.mouth = n > 3 ? 'wavy' : 'flat';
      if (n > 3) p.eyes = 'wide';
      grip(p, -4 + frame(t, 300) * 2);
      front(p, (b) => {
        const sag = n - 1;
        line(b, 44, 38, 54, 38 + sag, 'N'); line(b, 54, 38 + sag, 63, 38, 'N');
        for (const x of [44, 63]) rect(b, x, 38, 1, 10, 'C');
        for (let i = 0; i < n; i++) { rect(b, 50, 35 + sag - i * 3, 9, 2, 'D'); rect(b, 53, 34 + sag - i * 3, 3, 1, 'N'); }
      });
    },
    function trafficlight(p, t) {
      p.dx = -9; p.lookX = 1; p.lookY = -1;
      const at = frame(t, 700, 4);
      const light = [0, 1, 2, 2][at];
      if (light === 2) happy(p); else p.mouth = 'flat';
      p.clawL.y = light === 2 ? -6 : 0;
      front(p, (b) => {
        rect(b, 50, 20, 9, 21, 'D');
        ['R', 'Y', 'G'].forEach((c, i) => disc(b, 54, 24 + i * 7, 2, i === light ? c : 'N'));
        rect(b, 54, 41, 1, 7, 'N');
        if (light === 2) for (const [x, y] of [[47, 36], [61, 40]]) spark(b, x, y, 'G');
      });
    },
  ],

  // ---------------------------------------------------------------- check
  check: [
    function magnifier(p, t) {
      const x = wave(t, 2000, 8);
      p.clawR.y = -1; p.mouth = 'flat';
      p.lookX = x > 2 ? 1 : x < -2 ? -1 : 0;
      front(p, (b, f) => art(b, GLASS, f.cx + x - 2, f.top + 2));
    },
    function ticklist(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = frame(t, 420, 6);
      grip(p, -5 + (n % 2) * 3);
      front(p, (b) => {
        rect(b, 46, 22, 17, 24, 'W');
        for (let i = 0; i < 5; i++) {
          const y = 24 + i * 4;
          box(b, 47, y, 3, 3, 'D');
          rect(b, 52, y + 1, 9, 1, 'N');
          if (i < n) { set(b, 48, y + 1, 'G'); set(b, 49, y, 'G'); set(b, 50, y - 1, 'G'); set(b, 47, y, 'G'); }
        }
      });
    },
    function scanner(p, t) {
      p.eyes = t % 1600 < 800 ? 'half' : 'open'; p.mouth = 'flat';
      const u = part(t, 1800);
      const y = 20 + Math.floor((u < 0.5 ? u * 2 : 2 - u * 2) * 27);
      front(p, (b) => {
        rect(b, 6, y, 52, 1, 'G');
        dots(b, 14, ['G'], (i) => [6 + ((i * 11 + t / 40) % 52), y - 1 - (i % 2)]);
        for (const x of [4, 58]) rect(b, x, 19, 2, 29, 'N');
      });
    },
    function binoculars(p, t) {
      const look = wave(t, 2600, 1);
      p.lookX = look; p.dx = look * 5;
      p.clawL.x = 5; p.clawR.x = 5; p.clawL.y = 0; p.clawR.y = 0; p.clawL.open = false; p.clawR.open = false;
      front(p, (b, f) => {
        const x = f.cx + look * 2;
        for (const side of [-7, 2]) { rect(b, x + side, f.top + 2, 6, 7, 'D'); disc(b, x + side + 2, f.top + 5, 1, 'B'); set(b, x + side + 2, f.top + 4, 'W'); }
        rect(b, x - 1, f.top + 4, 3, 2, 'D');
      });
    },
    function flashlight(p, t) {
      p.dx = -6; grip(p, 0); p.lookX = 1; p.mouth = 'open';
      const aim = wave(t, 2400, 9);
      p.lookY = aim > 3 ? 1 : aim < -3 ? -1 : 0;
      back(p, (b, f) => {
        for (let x = f.cx + 20; x < W; x++) {
          const spread = (x - f.cx - 20) / 2 + 1;
          const mid = f.top + 4 + (aim * (x - f.cx - 20)) / 20;
          for (let y = -spread; y <= spread; y++) set(b, x, mid + y, '#ffe98a55');
        }
      });
      front(p, (b, f) => { rect(b, f.cx + 14, f.top + 3, 7, 3, 'N'); rect(b, f.cx + 19, f.top + 2, 2, 5, 'Y'); });
    },
  ],

  // ---------------------------------------------------------------- clippy
  clippy: [
    function notes(p, t) {
      grip(p, 1); p.lookY = 1; p.mouth = 'flat';
      front(p, (b, f) => {
        art(b, SPECS, f.cx - 6, f.top + 3);
        art(b, BOARD, f.cx + 15, f.top + 1);
        line(b, f.cx + 14, f.top + 6, f.cx + 17 + frame(t, 150, 3), f.top + 3 + frame(t, 400, 3), 'Y');
      });
    },
    function redpen(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = frame(t, 550, 5);
      grip(p, -3 + n * 2);
      p.eyes = t % 2750 > 2200 ? 'angry' : 'half';
      front(p, (b, f) => {
        rect(b, 45, 22, 18, 26, 'W');
        for (let i = 0; i < 6; i++) rect(b, 47, 25 + i * 4, 9 + ((i * 3) % 6), 1, 'N');
        for (let i = 0; i < n; i++) box(b, 46 + (i % 2) * 4, 23 + i * 4, 11, 5, 'R');
        line(b, f.cx + 14, f.top + 3 + n, 46 + (n % 2) * 4, 25 + n * 4, 'R');
      });
    },
    function lintroller(p, t) {
      const at = wave(t, 2200, 13);
      p.clawR.y = -3; p.clawR.open = false; p.eyes = 'closed'; p.mouth = 'smile';
      front(p, (b, f) => {
        for (let i = 0; i < 9; i++) {
          const x = -11 + i * 3;
          if (Math.floor(t / 2200) % 2 === 0 ? x > at : x < at) set(b, f.cx + x, f.top + 2 + ((i * 5) % 8), 'W');
        }
        rect(b, f.cx + at - 2, f.top - 2, 5, 9, 'B');
        rect(b, f.cx + at - 2, f.top + frame(t, 80, 8) - 2, 5, 1, 'W');
        line(b, f.cx + at, f.top - 3, f.cx + at + 4, f.top - 9, 'N');
      });
    },
    function pruning(p, t) {
      p.dx = -9; p.lookX = 1;
      p.clawR.y = -6 + frame(t, 700, 3) * 4; p.clawR.open = frame(t, 160) === 0;
      front(p, (b) => {
        rect(b, 53, 40, 2, 8, 'C');
        const trimmed = part(t, 4200);
        for (const [x, y, r] of [[54, 30, 6], [50, 37, 4], [59, 37, 4]]) disc(b, x, y, r, 'G');
        if (trimmed < 0.6) for (const [x, y] of [[47, 26], [61, 28], [55, 21], [49, 44], [62, 42]]) disc(b, x, y, 1, 'G');
        dots(b, 8, ['G'], (i) => [45 + ((i * 7) % 16), 24 + ((t / 45 + i * 6) % 24)]);
      });
    },
    function referee(p, t) {
      p.mouth = 'open'; p.eyes = 'angry';
      const card = t % 2400 > 700;
      p.clawL.x = 6; p.clawL.y = 3; p.clawL.open = false;
      if (card) grip(p, -8 + frame(t, 250));
      front(p, (b, f) => {
        rect(b, f.cx - 5, f.top + 9, 5, 3, 'N'); set(b, f.cx - 1, f.top + 8, 'N');
        if (!card) dots(b, 9, ['W'], (i) => [f.cx - 8 - (i % 3) * 3, f.top + 5 + Math.floor(i / 3) * 3 + frame(t, 100)]);
        else rect(b, f.cx + 14, f.top - 16 + frame(t, 250), 8, 11, 'Y');
      });
    },
  ],

  // ---------------------------------------------------------------- clean
  clean: [
    function broom(p, t) {
      const swing = wave(t, 450, 4);
      grip(p, 1); p.lookX = 1; p.lookY = 1; p.dx = wave(t, 1800, 4);
      front(p, (b, f) => {
        line(b, f.cx + 14, f.top + 4, f.cx + 18 + swing, GROUND - 4, 'C');
        rect(b, f.cx + 15 + swing, GROUND - 3, 7, 3, 'Y');
        dots(b, 12, ['N', 'T'], (i) => [f.cx + 20 + swing + ((i * 5 + t / 50) % 14), GROUND - 1 - ((i * 7 + t / 90) % 8)]);
      });
    },
    function mop(p, t) {
      const swing = wave(t, 1000, 8);
      p.dx = -6; grip(p, 1); p.lookX = 1; p.lookY = 1;
      front(p, (b, f) => {
        line(b, f.cx + 14, f.top + 4, f.cx + 20 + swing, GROUND - 3, 'C');
        for (let x = 0; x < 9; x++) rect(b, f.cx + 16 + swing + x, GROUND - 3, 1, 2 + frame(t + x * 70, 140), 'W');
        rect(b, 56, GROUND - 8, 8, 8, 'N'); rect(b, 57, GROUND - 8, 6, 2, 'B');
        dots(b, 10, ['B', 'W'], (i) => [f.cx + 8 + i * 3, GROUND - 1]);
      });
    },
    function vacuum(p, t) {
      p.dx = -8; grip(p, 2); p.lookX = 1; p.eyes = 'happy';
      p.bob = frame(t, 90);
      front(p, (b, f) => {
        line(b, f.cx + 15, f.top + 6, f.cx + 22, GROUND - 4, 'D');
        rect(b, f.cx + 19, GROUND - 3, 7, 3, 'R');
        rect(b, f.cx - 27 + 0, GROUND - 7, 8, 7, 'R'); line(b, f.cx - 19, GROUND - 4, f.cx - 13, f.top + 7, 'D');
        for (let i = 0; i < 9; i++) {
          const u = part(t + i * 170, 1500);
          set(b, 63 - u * (63 - f.cx - 24), 26 + ((i * 7) % 20) + u * (GROUND - 2 - 26 - ((i * 7) % 20)), i % 2 ? 'N' : 'T');
        }
      });
    },
    function bathtub(p, t) {
      p.dy = -2; p.legs = 'tuck'; p.eyes = 'closed'; p.blush = true;
      p.clawL.y = -5 + frame(t, 220) * 2; p.clawR.y = -3 - frame(t, 220) * 2;
      front(p, (b, f) => {
        rect(b, f.cx - 18, f.top + 8, 36, 8, 'W'); rect(b, f.cx - 16, f.top + 9, 32, 1, 'B');
        for (const x of [-15, 13]) rect(b, f.cx + x, GROUND - 2, 3, 2, 'N');
        for (let i = 0; i < 10; i++) disc(b, f.cx - 15 + i * 3 + wave(t + i * 300, 900, 1), f.top + 7 - (i % 3), 1 + (i % 2), 'W');
        dots(b, 6, ['B', 'W'], (i) => [f.cx - 12 + i * 5, f.top + 3 - ((t / 60 + i * 9) % 14)]);
      });
    },
    function trashbin(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 1100);
      grip(p, u < 0.4 ? -6 : 0);
      front(p, (b, f) => {
        rect(b, 49, GROUND - 13, 13, 13, 'N');
        for (let x = 52; x < 61; x += 3) rect(b, x, GROUND - 11, 1, 9, 'D');
        rect(b, 48, GROUND - 15 - (u > 0.75 ? 2 : 0), 15, 2, 'D');
        const v = clamp01((u - 0.4) / 0.5);
        if (v < 1) disc(b, f.cx + 16 + v * (55 - f.cx - 16), f.top - 4 - Math.sin(v * Math.PI) * 9 + v * (GROUND - 14 - f.top), 2, 'W');
        dots(b, 6, ['T', 'N'], (i) => [3 + ((i * 5) % 14), GROUND - 1 - (i % 2)]);
      });
    },
  ],

  // ---------------------------------------------------------------- new
  new: [
    function sprout(p, t) {
      p.dx = -6; p.lookX = 1;
      const open = t % 2600 > 900;
      p.clawR.y = open ? -5 : 1;
      if (open) happy(p); else p.mouth = 'open';
      front(p, (b, f) => {
        art(b, CRATE, f.cx + 18, GROUND - 6);
        if (!open) return;
        rect(b, f.cx + 16, GROUND - 9, 4, 2, 'C'); rect(b, f.cx + 24, GROUND - 9, 4, 2, 'C');
        const up = Math.min(12, ((t % 2600) - 900) / 80);
        rect(b, f.cx + 21, GROUND - 7 - up, 1, 5, 'G'); set(b, f.cx + 20, GROUND - 6 - up, 'G'); set(b, f.cx + 22, GROUND - 7 - up, 'G');
        for (let i = 0; i < 6; i++) if (frame(t + i * 90, 180)) set(b, f.cx + 17 + i * 2, GROUND - 10 - ((i * 5) % 9), 'Y');
      });
    },
    function hatching(p, t) {
      p.dx = -9; p.lookX = 1; p.lookY = 1;
      const u = part(t, 3600);
      if (u > 0.6) { happy(p); p.blush = true; p.clawR.y = -5; }
      front(p, (b) => {
        const x = 50 + (u < 0.6 && u > 0.25 ? frame(t, 90) : 0);
        for (const [dx, w, dy] of [[3, 4, 0], [1, 8, 2], [0, 10, 5], [1, 8, 9]]) rect(b, x + dx, GROUND - 12 + dy, w, 3, 'W');
        if (u > 0.3) line(b, x + 2, GROUND - 7, x + 5, GROUND - 9, 'N');
        if (u > 0.45) line(b, x + 5, GROUND - 9, x + 8, GROUND - 6, 'N');
        if (u > 0.6) {
          rect(b, x, GROUND - 13, 10, 7, null); art(b, TINY, x + 2, GROUND - 13 - frame(t, 250));
          rect(b, x - 2, GROUND - 2, 3, 2, 'W'); rect(b, x + 10, GROUND - 2, 3, 2, 'W');
        }
      });
    },
    function blueprint(p, t) {
      p.clawL.y = 3; p.clawR.y = 3; p.clawL.x = 2; p.clawR.x = 2; p.lookY = 1;
      const open = Math.min(1, part(t, 3800) * 2.5);
      if (open === 1) { p.lookY = 0; happy(p); }
      front(p, (b, f) => {
        const half = 2 + Math.round(open * 15);
        rect(b, f.cx - half, f.top + 8, half * 2, 8, 'B');
        for (const x of [f.cx - half - 2, f.cx + half]) rect(b, x, f.top + 7, 2, 10, 'W');
        if (open > 0.6) {
          box(b, f.cx - 11, f.top + 9, 8, 6, 'W'); box(b, f.cx - 1, f.top + 11, 6, 4, 'W');
          line(b, f.cx + 6, f.top + 14, f.cx + 12, f.top + 9, 'W');
        }
      });
    },
    function firstflag(p, t) {
      p.dx = -9; p.lookX = 1;
      const u = part(t, 3200);
      const planted = u > 0.35;
      grip(p, planted ? -7 + frame(t, 250) : -8);
      if (planted) happy(p);
      front(p, (b, f) => {
        const x = planted ? 52 : f.cx + 18;
        const y = planted ? 25 : f.top - 12 + u * 20;
        rect(b, x, y, 1, 23, 'N');
        for (let i = 0; i < 9; i++) rect(b, x + 1 + i, y + wave(t + i * 60, 500, 1), 1, 7, 'R');
        rect(b, x + 3, y + 2, 4, 3, 'W');
        for (let i = 0; i < 4; i++) rect(b, 46 + i * 4 - (i > 1 ? 0 : 1), GROUND - 2, 3, 2, 'N');
        if (planted) dots(b, 5, ['T'], (i) => [48 + i * 2, GROUND - 3 - ((t / 70 + i) % 4)]);
      });
    },
    function giftbox(p, t) {
      p.dx = -9; p.lookX = 1;
      const u = part(t, 3000);
      grip(p, u < 0.45 ? 1 + frame(t, 130) : -7);
      if (u > 0.45) { p.eyes = 'star'; p.mouth = 'grin'; }
      front(p, (b) => {
        const lid = u > 0.45 ? Math.min(14, (u - 0.45) * 50) : 0;
        rect(b, 48, GROUND - 10, 14, 10, 'V'); rect(b, 54, GROUND - 10, 2, 10, 'Y');
        rect(b, 47, GROUND - 13 - lid, 16, 3, 'P'); rect(b, 54, GROUND - 13 - lid, 2, 3, 'Y');
        for (const x of [51, 52, 57, 58]) set(b, x, GROUND - 14 - lid - (x === 51 || x === 58 ? 1 : 0), 'Y');
        if (lid > 0) dots(b, 16, ['Y', 'R', 'G', 'B'], (i) => [55 + Math.cos(i) * (2 + lid / 2 + (i % 3)), GROUND - 14 - Math.abs(Math.sin(i * 1.7)) * lid]);
      });
    },
  ],

  // ---------------------------------------------------------------- add
  add: [
    function catching(p, t) {
      const u = part(t, 1800);
      const caught = u > 0.55;
      p.clawL.y = -7; p.clawR.y = -7; p.lookY = -1;
      p.bob = caught && u < 0.7 ? 2 : 0;
      if (caught) happy(p); else p.mouth = 'open';
      front(p, (b, f) => art(b, CRATE, f.cx - 4, caught ? f.top - 6 : 18 + (u / 0.55) * (f.top - 24)));
    },
    function puzzle(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = clamp01(part(t, 2400) * 1.6);
      grip(p, -3); p.clawR.x = u < 1 ? 1 - Math.round(u * 3) : 2;
      if (u === 1) happy(p);
      front(p, (b) => {
        rect(b, 47, 28, 15, 15, 'B'); rect(b, 47, 33, 4, 5, null);
        const x = 36 + u * 11;
        rect(b, x, 33, 4, 5, u === 1 ? 'B' : 'Y');
        if (u === 1) { box(b, 47, 33, 4, 5, 'W'); for (const [sx, sy] of [[45, 26], [63, 30]]) spark(b, sx, sy); }
      });
    },
    function tower(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = Math.floor(t / 700) % 5;
      const u = part(t, 700);
      grip(p, u < 0.5 ? -7 : 0);
      if (n === 4) happy(p);
      front(p, (b) => {
        const colors = ['R', 'Y', 'G', 'B', 'V'];
        for (let i = 0; i < n; i++) rect(b, 50 + (i % 2), GROUND - 5 - i * 5, 9, 5, colors[i]);
        rect(b, 50 + (n % 2), 19 + clamp01(u * 1.5) * (GROUND - 5 - n * 5 - 19), 9, 5, colors[n]);
      });
    },
    function shoppingcart(p, t) {
      p.dx = -11; p.lookX = 1; grip(p, 3);
      p.legs = frame(t, 180) ? 'walk0' : 'walk1';
      happy(p);
      front(p, (b) => {
        const n = Math.floor(t / 600) % 4;
        for (let i = 0; i < n; i++) art(b, SMALL, 47 + i * 4, GROUND - 14 - (i % 2) * 3);
        box(b, 45, GROUND - 11, 18, 8, 'N');
        for (let x = 48; x < 62; x += 3) rect(b, x, GROUND - 10, 1, 6, 'N');
        line(b, 45, GROUND - 11, 42, GROUND - 14, 'N');
        for (const x of [48, 59]) disc(b, x, GROUND - 1, 1, 'D');
        art(b, SMALL, 47 + n * 4, 19 + part(t, 600) * (GROUND - 34));
      });
    },
    function plusmagnet(p, t) {
      p.dx = 8; p.lookX = -1; p.clawL.y = -5; p.clawL.open = false;
      const u = part(t, 1600);
      if (u > 0.7) happy(p);
      front(p, (b, f) => {
        const plus = f.top - 12 + frame(t, 300);
        rect(b, f.cx - 2, plus, 4, 10, 'G'); rect(b, f.cx - 5, plus + 3, 10, 4, 'G');
        rect(b, f.cx - 22, f.top - 6, 6, 2, 'R'); rect(b, f.cx - 22, f.top - 2, 6, 2, 'R'); rect(b, f.cx - 17, f.top - 6, 2, 6, 'R');
        art(b, SMALL, -5 + Math.min(1, u / 0.7) * (f.cx - 18), f.top - 6 + wave(t, 400, 1));
        dots(b, 5, ['W'], (i) => [f.cx - 28 - i * 3 + ((t / 50) % 5), f.top - 7 + i * 2]);
      });
    },
  ],

  // ---------------------------------------------------------------- remove
  remove: [
    function toss(p, t) {
      const u = part(t, 1700);
      p.clawR.y = u < 0.4 ? -3 : -8; p.lookX = 1;
      p.mouth = u < 0.4 ? 'flat' : 'grin';
      front(p, (b, f) => {
        const v = Math.max(0, (u - 0.4) / 0.6);
        art(b, CRATE, f.cx + 13 + v * 30, f.top - 4 - Math.sin(v * Math.PI) * 14 + v * v * 18);
      });
    },
    function shredder(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = 1; grip(p, -2 + frame(t, 250));
      const u = part(t, 2000);
      front(p, (b) => {
        const top = 22 + u * 12;
        rect(b, 49, top, 11, 34 - top, 'W');
        for (let y = top + 2; y < 33; y += 3) rect(b, 51, y, 7, 1, 'N');
        rect(b, 46, 34, 17, 6, 'D'); rect(b, 48, 34, 13, 1, frame(t, 100) ? 'R' : 'N');
        for (let x = 48; x < 62; x += 2) rect(b, x, 40, 1, 2 + ((t / 90 + x) % 7), 'W');
      });
    },
    function eraser(p, t) {
      p.dx = -10; p.lookX = 1;
      const rub = wave(t, 260, 3);
      const gone = part(t, 3000);
      grip(p, -1 + Math.round(gone * 5)); p.mouth = 'tongue';
      front(p, (b) => {
        const left = 14 - Math.floor(gone * 15);
        rect(b, 47, GROUND - 14, 14, left, 'B');
        rect(b, 49 + rub, GROUND - 17 + left, 9, 3, 'P');
        dots(b, 10, ['P', 'N'], (i) => [46 + ((i * 7 + t / 50) % 18), GROUND - 1 - (i % 3)]);
      });
    },
    function trapdoor(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = 1;
      const u = part(t, 2400);
      const open = u > 0.35 && u < 0.9;
      p.clawR.y = u > 0.25 && u < 0.45 ? 4 : -2;
      p.mouth = open ? 'open' : 'flat';
      front(p, (b) => {
        line(b, 44, GROUND - 1, 44 + (u > 0.25 && u < 0.45 ? 3 : -3), GROUND - 7, 'N');
        rect(b, 49, GROUND - 1, 14, 1, open ? 'E' : 'C');
        if (open) { line(b, 49, GROUND, 49, GROUND + 8, 'C'); line(b, 62, GROUND, 62, GROUND + 8, 'C'); }
        const sink = Math.max(0, (u - 0.35) * 40);
        if (u < 0.6) {
          art(b, CRATE, 52, GROUND - 7 + sink);
          rect(b, 52, GROUND, 8, 12, null);
        }
      });
    },
    function poof(p, t) {
      const u = part(t, 2000);
      p.dx = -10; p.lookX = 1;
      grip(p, u < 0.45 ? -6 + frame(t, 90) * 2 : -3);
      p.eyes = u < 0.45 ? 'angry' : 'happy';
      front(p, (b, f) => {
        line(b, f.cx + 15, f.top - 1, f.cx + 20, f.top - 7, 'D'); set(b, f.cx + 20, f.top - 7, 'W');
        if (u < 0.45) { art(b, CRATE, 50, GROUND - 8); dots(b, 6, ['Y', 'W'], (i) => [50 + ((i * 3 + t / 40) % 9), GROUND - 12 - (i % 3) * 2]); }
        else {
          const r = (u - 0.45) * 2;
          for (let i = 0; i < 7; i++) disc(b, 54 + Math.cos(i) * r * 9, GROUND - 6 + Math.sin(i * 2) * r * 7 - r * 6, Math.max(0, Math.round(3 - r * 3)), i % 2 ? 'N' : 'W');
        }
      });
    },
  ],

  // ---------------------------------------------------------------- update
  update: [
    function arrows(p, t) {
      p.clawL.y = -6 + wave(t, 800, 3); p.clawR.y = -6 - wave(t, 800, 3); p.lookY = -1;
      front(p, (b, f) => {
        for (let i = 0; i < 16; i++) {
          if (i % 8 > 5) continue;
          const a = t / 300 + (i * Math.PI) / 8;
          rect(b, f.cx - 1 + Math.cos(a) * 7, f.top - 9 + Math.sin(a) * 6, 2, 2, i < 8 ? 'B' : 'G');
        }
      });
    },
    function gearswap(p, t) {
      p.dx = -9; p.lookX = 1;
      const u = part(t, 2600);
      grip(p, u < 0.5 ? -6 : -1);
      if (u > 0.7) happy(p);
      front(p, (b, f) => {
        rect(b, 46, 27, 17, 17, 'D');
        if (u < 0.45) art(b, GEAR, 51 + u * 36, 32 + u * u * 80);
        else art(b, GOLD, u < 0.7 ? f.cx + 15 + ((u - 0.45) / 0.25) * (51 - f.cx - 15) : 51, 32);
        if (u > 0.7) for (const [x, y] of [[48, 29], [61, 41], [61, 29]]) if (frame(t + x * 9, 200)) spark(b, x, y);
      });
    },
    function paintroller(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 3000);
      const y = 30 + wave(t, 500, 7);
      grip(p, (y - 33) / 2);
      front(p, (b, f) => {
        rect(b, 46, 24, 17, 22, 'N');
        rect(b, 46, 24, Math.ceil(u * 17), 22, 'G');
        const x = 46 + Math.floor(u * 14);
        rect(b, x, y, 6, 4, 'W'); line(b, x, y + 2, f.cx + 15, f.top + 4, 'D');
        dots(b, 6, ['G'], (i) => [46 + i * 3, 46 + ((t / 70 + i * 2) % 3)]);
      });
    },
    function calendar(p, t) {
      p.dx = -10; p.lookX = 1;
      const day = 1 + Math.floor(t / 350) % 30;
      grip(p, part(t, 350) < 0.5 ? -4 : 0);
      front(p, (b) => {
        rect(b, 46, 26, 17, 18, 'W'); rect(b, 46, 26, 17, 5, 'R');
        for (const x of [49, 59]) rect(b, x, 24, 1, 4, 'N');
        text(b, String(day), 55 - Math.floor(textWidth(String(day)) / 2), 35, 'D');
        const u = part(t, 350);
        rect(b, 46 + u * 10, 31 - u * 9, 17 - u * 12, 2, 'T');
      });
    },
    function satellite(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = -1; grip(p, -3 + frame(t, 500));
      front(p, (b) => {
        rect(b, 54, 36, 2, 12, 'N'); rect(b, 50, GROUND - 2, 10, 2, 'D');
        for (let i = -6; i <= 6; i++) rect(b, 55 + i, 36 - Math.floor((i * i) / 6) - 2, 1, 3, 'W');
        line(b, 55, 33, 51, 27, 'N'); disc(b, 51, 27, 1, 'R');
        for (let k = 0; k < 3; k++) {
          const r = 4 + ((t / 90 + k * 5) % 15);
          for (let a = 2.6; a < 4.4; a += 0.18) set(b, 51 + Math.cos(a) * r, 27 + Math.sin(a) * r, 'B');
        }
      });
    },
  ],

  // ---------------------------------------------------------------- doc
  doc: [
    function writing(p, t) {
      busy(p, t, 260); p.clawR.x = 5 + frame(t, 160, 3); p.mouth = 'tongue';
      front(p, (b, f) => {
        art(b, BOOK, f.cx - 6, f.top + 8);
        line(b, f.cx + 2 + frame(t, 160, 3), f.top + 9, f.cx + 9, f.top + 2, 'W');
      });
    },
    function typewriter(p, t) {
      busy(p, t, 110); p.mouth = 'flat';
      const u = part(t, 2600);
      front(p, (b, f) => {
        const h = 2 + Math.floor(u * 9);
        rect(b, f.cx - 6, f.top + 10 - h, 12, h, 'W');
        for (let y = f.top + 11 - h; y < f.top + 9; y += 2) rect(b, f.cx - 4, y, 4 + ((y * 3) % 5), 1, 'D');
        rect(b, f.cx - 10, f.top + 10, 20, 6, 'N');
        for (let x = -8; x < 9; x += 3) rect(b, f.cx + x, f.top + 12 + ((x + frame(t, 110)) & 1), 2, 2, 'D');
      });
    },
    function bookshelf(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = Math.floor(t / 420) % 13;
      grip(p, part(t, 420) < 0.5 ? -5 : 1);
      front(p, (b, f) => {
        box(b, 45, 25, 19, 23, 'C'); rect(b, 45, 36, 19, 1, 'C');
        for (let i = 0; i < n; i++) {
          const h = 7 + ((i * 5) % 3);
          rect(b, 46 + (i % 6) * 3, (i < 6 ? 36 : 47) - h, 2, h, ['R', 'B', 'G', 'Y', 'V', 'P'][i % 6]);
        }
        rect(b, f.cx + 14, f.top + (part(t, 420) < 0.5 ? -4 : 2), 2, 8, 'Y');
      });
    },
    function scroll(p, t) {
      p.dx = -5; p.clawR.x = 4; grip(p, -5); p.clawL.y = -3;
      p.mouth = frame(t, 220) ? 'open' : 'flat'; p.lookX = 1; p.lookY = 1;
      front(p, (b, f) => {
        const len = 4 + Math.floor(part(t, 3200) * 26);
        const x = f.cx + 14;
        rect(b, x - 1, 24, 14, 2, 'C');
        rect(b, x, 26, 12, Math.min(len, GROUND - 26), 'T');
        for (let y = 28; y < Math.min(26 + len, GROUND) - 1; y += 3) rect(b, x + 2, y, 5 + ((y * 7) % 4), 1, 'C');
        if (len > GROUND - 26) disc(b, x + 14 - (len - (GROUND - 26)), GROUND - 2, 2, 'T');
      });
    },
    function stamping(p, t) {
      p.dx = -10; p.lookX = 1;
      const n = Math.floor(t / 500) % 6;
      const down = part(t, 500) > 0.6;
      grip(p, down ? 4 : -6); if (down) p.bob = 1;
      front(p, (b, f) => {
        for (let i = 0; i <= n; i++) { rect(b, 46, GROUND - 3 - i * 3, 15, 2, 'W'); set(b, 57, GROUND - 3 - i * 3, i < n || down ? 'R' : 'W'); }
        const x = down ? 50 : f.cx + 13;
        const y = down ? GROUND - 10 - n * 3 : f.top - 6;
        rect(b, x + 2, y, 3, 4, 'C'); rect(b, x, y + 4, 7, 3, 'R');
      });
    },
  ],

  // ---------------------------------------------------------------- fmt
  fmt: [
    function tidying(p, t) {
      p.clawR.y = wave(t, 600, 3); p.lookX = 1; p.dx = -6; p.mouth = 'flat';
      front(p, (b, f) => {
        const tidy = Math.min(1, (t % 3200) / 2200);
        for (let i = 0; i < 5; i++) {
          const mess = [7, -3, 5, -5, 2][i] * (1 - tidy);
          rect(b, f.cx + 18 + mess, GROUND - 3 - i * 3, 10, 2, ['B', 'V', 'G', 'Y', 'R'][i]);
        }
      });
    },
    function ironing(p, t) {
      p.dx = -9; p.lookX = 1; p.lookY = 1;
      const u = part(t, 2400);
      const x = 43 + Math.floor((u < 0.5 ? u * 2 : 2 - u * 2) * 13);
      grip(p, 2);
      front(p, (b, f) => {
        for (let i = 42; i < 64; i++) set(b, i, GROUND - 9 + (i > x + 6 && u < 0.5 ? wave(i * 90, 500, 1) : 0), 'W');
        rect(b, 42, GROUND - 8, 22, 2, 'B');
        line(b, 45, GROUND - 6, 58, GROUND - 1, 'N'); line(b, 58, GROUND - 6, 45, GROUND - 1, 'N');
        rect(b, x, GROUND - 13, 8, 4, 'N'); rect(b, x + 2, GROUND - 16, 5, 1, 'D'); line(b, x + 2, GROUND - 16, f.cx + 15, f.top + 4, 'D');
        for (let i = 0; i < 4; i++) set(b, x - 2 + i * 3, GROUND - 18 - ((t / 90 + i * 3) % 7), 'W');
      });
    },
    function combing(p, t) {
      const at = wave(t, 1400, 10);
      p.clawR.y = -7; p.clawR.open = false; p.eyes = 'happy'; p.blush = true;
      p.clawR.x = Math.round((10 - at) / 3);
      front(p, (b, f) => {
        const x = f.cx + at - 4;
        rect(b, x, f.top - 4, 10, 2, 'V');
        for (let i = 0; i < 10; i += 2) rect(b, x + i, f.top - 2, 1, 3, 'V');
        for (let i = 0; i < 4; i++) if (frame(t + i * 170, 190, 3) === 0) spark(b, f.cx - 13 + i * 9, f.top - 7 - (i % 2) * 3, 'W');
      });
    },
    function ruler(p, t) {
      p.dx = -11; p.lookX = 1; p.mouth = 'tongue';
      const n = Math.floor(t / 450) % 7;
      grip(p, -5 + n * 2);
      front(p, (b) => {
        const indent = [0, 4, 8, 8, 4, 0];
        for (let i = 0; i < 6; i++) {
          const x = 45 + (i < n ? indent[i] : (i * 7) % 9);
          rect(b, x, 26 + i * 4, 9, 2, i < n ? 'G' : 'N');
        }
        rect(b, 43, 23, 2, 25, 'Y');
        for (let y = 24; y < 47; y += 3) set(b, 43, y, 'D');
      });
    },
    function jars(p, t) {
      p.dx = -11; p.lookX = 1; p.lookY = 1;
      const n = Math.floor(t / 380) % 10;
      const u = part(t, 380);
      grip(p, u < 0.5 ? -6 : -1);
      front(p, (b) => {
        const colors = ['R', 'G', 'B'];
        for (let k = 0; k < 3; k++) box(b, 43 + k * 7, GROUND - 16, 6, 16, 'W');
        for (let i = 0; i < n; i++) rect(b, 45 + (i % 3) * 7, GROUND - 4 - Math.floor(i / 3) * 4, 2, 3, colors[i % 3]);
        rect(b, 45 + (n % 3) * 7, 22 + u * (GROUND - 26 - Math.floor(n / 3) * 4), 2, 3, colors[n % 3]);
      });
    },
  ],

  // ---------------------------------------------------------------- publish
  publish: [
    function rocket(p, t) {
      p.dx = -8; p.lookX = 1; p.lookY = -1;
      const go = t > 1400;
      p.mouth = go ? 'open' : 'flat';
      if (go) p.clawL.y = -7;
      front(p, (b, f) => {
        const y = GROUND - 7 - (go ? ((t - 1400) % 2400) / 55 : 0);
        art(b, ROCKET, f.cx + 20, y);
        if (go) for (let i = 0; i < 9; i++) set(b, f.cx + 22 + (i % 3) + wave(t + i * 90, 250, 1), y + 7 + ((t / 30 + i * 3) % 8), i % 2 ? 'Y' : 'R');
      });
    },
    function bottle(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 3200);
      grip(p, u < 0.25 ? -7 : -1);
      if (u > 0.6) { p.clawR.y = -6 + wave(t, 300, 2); happy(p); }
      front(p, (b, f) => {
        for (let x = 43; x < 64; x++) rect(b, x, GROUND - 4 + wave(t + x * 80, 700, 1), 1, 5, x % 6 ? 'B' : 'W');
        const v = clamp01((u - 0.25) / 0.3);
        if (u < 0.25) art(b, BOTTLE, f.cx + 15, f.top - 6);
        else art(b, BOTTLE, f.cx + 15 + v * (50 - f.cx - 15) + Math.max(0, u - 0.55) * 26, v < 1 ? f.top - 6 - Math.sin(v * Math.PI) * 10 + v * (GROUND - f.top) : GROUND - 6 + wave(t, 700, 1));
      });
    },
    function pigeon(p, t) {
      p.dx = -9; p.lookX = 1;
      const u = part(t, 3000);
      grip(p, u < 0.3 ? -2 : -8 + wave(t, 300, 2));
      if (u > 0.3) { p.lookY = -1; happy(p); }
      front(p, (b) => {
        const v = Math.max(0, (u - 0.3) / 0.7);
        const x = 48 + v * 18;
        const y = 36 - v * 22 + wave(t, 500, 1);
        art(b, PIGEON, x, y);
        if (v > 0) rect(b, x + 1, y + (frame(t, 130) ? -2 : 3), 3, 2, 'W');
        line(b, x + 3, y + 5, x + 3, y + 6, 'C'); art(b, SMALL, x + 1, y + 7);
      });
    },
    function megaphone(p, t) {
      p.dx = -10; grip(p, -1); p.clawR.x = 2; p.lookX = 1;
      p.mouth = frame(t, 260) ? 'open' : 'grin';
      p.bob = frame(t, 520);
      front(p, (b, f) => {
        const x = f.cx + 15;
        for (let i = 0; i < 9; i++) rect(b, x + i, f.top + 2 - Math.floor(i / 2), 1, 4 + (Math.floor(i / 2) * 2), i === 8 ? 'W' : 'R');
        for (let k = 0; k < 3; k++) {
          const r = 4 + ((t / 70 + k * 5) % 14);
          for (let a = -0.8; a <= 0.8; a += 0.2) set(b, x + 9 + Math.cos(a) * r, f.top + 3 + Math.sin(a) * r, 'Y');
        }
      });
    },
    function mailbox(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 2600);
      const sent = u > 0.6;
      grip(p, sent ? -6 : 0);
      if (sent) happy(p);
      front(p, (b, f) => {
        rect(b, 53, 36, 2, 12, 'C');
        rect(b, 48, 27, 13, 10, 'B'); rect(b, 50, 25, 9, 2, 'B'); rect(b, 50, 30, 9, 1, 'D');
        rect(b, 61, sent ? 22 : 30, 1, 8, 'N'); rect(b, 62, sent ? 22 : 33, 2, 3, 'R');
        if (!sent) {
          const x = f.cx + 14 + clamp01(u / 0.6) * (50 - f.cx - 14);
          const y = f.top - 1 + clamp01(u / 0.6) * (29 - f.top);
          rect(b, x, y, 8, 5, 'W'); line(b, x, y, x + 4, y + 2, 'N'); line(b, x + 7, y, x + 4, y + 2, 'N');
        }
      });
    },
  ],

  // ---------------------------------------------------------------- install
  install: [
    function airdrop(p, t) {
      const u = Math.min(1, (t % 3200) / 2400);
      p.dx = -6; p.lookX = 1; p.lookY = u < 1 ? -1 : 1;
      if (u >= 1) happy(p);
      front(p, (b, f) => {
        const x = f.cx + 18 + wave(t, 900, u < 1 ? 2 : 0);
        const y = 27 + u * (GROUND - 33);
        if (u < 1) { rect(b, x - 1, y - 9, 10, 2, 'R'); rect(b, x - 3, y - 7, 14, 2, 'W'); line(b, x - 3, y - 5, x, y, 'N'); line(b, x + 10, y - 5, x + 7, y, 'N'); }
        art(b, CRATE, x, y);
      });
    },
    function screwdriver(p, t) {
      p.dx = -10; p.lookX = 1; p.mouth = 'tongue';
      const n = Math.floor(t / 900) % 4;
      const [sx, sy] = [[49, 29], [59, 29], [59, 41], [49, 41]][n];
      grip(p, (sy - 36) / 2 + frame(t, 120));
      front(p, (b, f) => {
        rect(b, 46, 26, 17, 19, 'N'); rect(b, 51, 32, 7, 7, 'D');
        for (let i = 0; i < 4; i++) set(b, [49, 59, 59, 49][i], [29, 29, 41, 41][i], i < n ? 'G' : 'D');
        line(b, f.cx + 15, f.top + 5, sx - 4, sy, 'R'); line(b, sx - 3, sy, sx - 1, sy, 'W');
        if (frame(t, 120)) { set(b, sx + 1, sy - 2, 'Y'); set(b, sx + 1, sy + 2, 'Y'); }
      });
    },
    function plugin(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 2800);
      const v = clamp01(u * 2);
      const on = v === 1;
      grip(p, 2); p.clawR.x = on ? -2 : 2 - Math.round(v * 3);
      if (on) { happy(p); p.lookY = -1; }
      front(p, (b, f) => {
        const x = f.cx + 15 + v * (55 - f.cx - 15);
        rect(b, 58, 34, 5, 10, 'W'); set(b, 59, 37, 'D'); set(b, 59, 40, 'D');
        line(b, f.cx - 10, GROUND - 1, x - 3, f.top + 6, 'D');
        rect(b, x - 3, f.top + 4, 4, 5, 'N');
        disc(b, 55, 23, 3, on ? 'Y' : 'D'); rect(b, 54, 27, 3, 2, 'N');
        if (on) for (const [x2, y2] of [[50, 20], [61, 19], [50, 27], [61, 27]]) if (frame(t + x2 * 7, 180)) set(b, x2, y2, 'Y');
      });
    },
    function flatpack(p, t) {
      p.dx = -10; p.lookX = 1;
      const step = Math.floor(t / 700) % 6;
      grip(p, part(t, 700) < 0.5 ? -4 : 3);
      if (step >= 5) happy(p); else p.mouth = 'wavy';
      front(p, (b) => {
        if (step > 0) rect(b, 47, 27, 2, 21, 'T');
        if (step > 1) rect(b, 60, 27, 2, 21, 'T');
        if (step > 2) rect(b, 49, 28, 11, 2, 'C');
        if (step > 3) rect(b, 49, 36, 11, 2, 'C');
        if (step > 4) { art(b, SMALL, 50, 31); art(b, SMALL, 52, 39); }
        for (let i = step; i < 4; i++) rect(b, 2 + i, GROUND - 1 - i, 10, 1, i % 2 ? 'C' : 'T');
      });
    },
    function drone(p, t) {
      const u = part(t, 3400);
      p.dx = -8; p.lookX = 1; p.lookY = u < 0.6 ? -1 : 1;
      p.clawR.y = u < 0.6 ? -7 + wave(t, 300, 2) : 1;
      if (u > 0.6) happy(p);
      front(p, (b) => {
        const drop = clamp01(u / 0.6);
        const x = 48;
        const y = u < 0.75 ? 21 + drop * 14 : 35 - (u - 0.75) * 70;
        rect(b, x + 1, y + 2, 9, 3, 'D'); set(b, x + 5, y + 3, frame(t, 200) ? 'R' : 'G');
        for (const px of [x - 2, x + 9]) rect(b, px + frame(t, 60) * 2, y, 3, 1, 'W');
        art(b, CRATE, x + 2, u < 0.6 ? y + 6 : GROUND - 6);
      });
    },
  ],

  // ---------------------------------------------------------------- bench
  bench: [
    function stopwatch(p, t) {
      jog(p, t);
      p.eyes = 'angry'; p.mouth = 'flat';
      front(p, (b, f) => {
        art(b, WATCH, f.cx + 17, f.top - 8);
        for (let i = 0; i < 4; i++) rect(b, f.cx - 30 + ((i * 5 - t / 40) % 8), f.top + 2 + i * 3, 5, 1, 'N');
      });
    },
    function speedometer(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 2600);
      const v = u < 0.8 ? Math.pow(u / 0.8, 0.6) : 1 - (u - 0.8) * 5;
      grip(p, 3 - Math.round(v * 9));
      if (v > 0.8) { p.eyes = 'wide'; p.mouth = 'open'; }
      front(p, (b) => {
        for (let a = 0; a <= 1.001; a += 0.025) {
          const c = a < 0.5 ? 'G' : a < 0.8 ? 'Y' : 'R';
          for (const r of [9, 10]) set(b, 53 - Math.cos(a * Math.PI) * r, 38 - Math.sin(a * Math.PI) * r, c);
        }
        line(b, 53, 38, 53 - Math.cos(v * Math.PI) * 7 + (v > 0.95 ? frame(t, 60) : 0), 38 - Math.sin(v * Math.PI) * 7, 'W');
        disc(b, 53, 38, 1, 'N');
      });
    },
    function snailrace(p, t) {
      const u = part(t, 3600);
      p.dx = Math.round(-14 + u * 24);
      p.legs = frame(t, 80) ? 'walk0' : 'walk1';
      p.lookX = 1; p.mouth = 'grin';
      p.clawL.y = -3; p.clawR.y = -3;
      front(p, (b) => {
        art(b, SNAIL, 40 + u * 9, 21);
        rect(b, 0, 26, W, 1, 'N');
        for (let y = 19; y < GROUND; y += 2) rect(b, 61 + ((y >> 1) & 1), y, 1, 2, 'W');
      });
    },
    function barchart(p, t) {
      p.dx = -11; p.lookX = 1; p.lookY = -1;
      const u = part(t, 3000);
      grip(p, -2 - Math.round(u * 6));
      if (u > 0.75) happy(p); else p.mouth = 'open';
      front(p, (b) => {
        rect(b, 43, GROUND - 1, 21, 1, 'W'); rect(b, 43, 22, 1, 26, 'W');
        [9, 14, 11, 18, 24].forEach((h, i) => {
          const tall = Math.round(h * clamp01(u * 2.2 - i * 0.22));
          rect(b, 45 + i * 4, GROUND - 1 - tall, 3, tall, ['B', 'G', 'Y', 'O', 'R'][i]);
        });
      });
    },
    function startlights(p, t) {
      const u = part(t, 3000);
      const lit = Math.min(3, Math.floor(u * 8));
      const go = u > 0.55;
      p.dx = go ? Math.round(clamp01((u - 0.55) * 4) * 10) - 8 : -8;
      p.lookX = 1;
      if (go) { jog(p, t, 70); back(p, (b, f) => { for (let i = 0; i < 5; i++) rect(b, f.cx - 30 - i, f.top + 1 + i * 3, 12, 1, i % 2 ? 'O' : 'Y'); }); }
      else { p.bob = 3; p.eyes = 'angry'; p.mouth = 'flat'; p.legs = 'tuck'; }
      front(p, (b) => {
        rect(b, 52, 20, 11, 7, 'D');
        for (let i = 0; i < 3; i++) rect(b, 53 + i * 3, 22, 2, 3, go ? 'G' : i < lit ? 'R' : 'N');
        rect(b, 57, 27, 1, 21, 'N');
      });
    },
  ],

  // ---------------------------------------------------------------- fix
  fix: [
    function wrench(p, t) {
      const turn = frame(t, 280);
      grip(p, turn ? 2 : -3); p.lookX = 1; p.mouth = 'tongue';
      front(p, (b, f) => { art(b, WRENCH, f.cx + 15, f.top + (turn ? 4 : -1)); art(b, GEAR, f.cx + 21, GROUND - 7); });
    },
    function bandage(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 3000);
      grip(p, u < 0.6 ? -4 + frame(t, 200) * 2 : -7);
      if (u > 0.6) happy(p); else p.mouth = 'wavy';
      front(p, (b) => {
        rect(b, 47, 30, 16, 18, 'B');
        line(b, 55, 30, 52, 36, 'E'); line(b, 52, 36, 57, 40, 'E'); line(b, 57, 40, 54, 47, 'E');
        for (let i = 0; i < Math.min(3, Math.floor(u * 6)); i++) {
          const y = 32 + i * 6;
          rect(b, 49, y, 12, 3, 'T'); rect(b, 53, y, 4, 3, 'W'); set(b, 51, y + 1, 'C'); set(b, 58, y + 1, 'C');
        }
      });
    },
    function glueing(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = 1;
      const u = part(t, 2800);
      const gap = Math.round(Math.max(0, 1 - u * 1.7) * 7);
      grip(p, gap ? -4 : 2);
      if (!gap) { happy(p); p.lookY = 0; }
      front(p, (b, f) => {
        disc(b, 53, GROUND - 9, 7, 'V');
        for (let y = GROUND - 17; y < GROUND; y++) {
          const jag = [0, 1, 0, -1][y & 3];
          set(b, 53 + jag, y, gap ? 'E' : 'Y');
        }
        if (gap) {
          rect(b, 54, GROUND - 17, 1, 17, null);
          rect(b, 54 - gap, GROUND - 17, gap, 17, null);
          disc(b, 53 - gap - 2, GROUND - 9, 3, 'V');
          rect(b, f.cx + 13, f.top - 8, 4, 8, 'W'); rect(b, f.cx + 14, f.top, 2, 2, 'O');
          set(b, f.cx + 15, f.top + 2 + ((t / 60) % 10), 'Y');
        }
      });
    },
    function bugnet(p, t) {
      const u = part(t, 3000);
      p.dx = -8; p.lookX = 1;
      const swung = u > 0.65;
      grip(p, swung ? 3 : -7 + wave(t, 400, 1));
      if (swung) happy(p); else p.mouth = 'flat';
      front(p, (b, f) => {
        const x = swung ? 54 : 52 + wave(t, 900, 7);
        const y = swung ? GROUND - 6 : GROUND - 8 - Math.abs(wave(t, 600, 9));
        art(b, BUG, x - 3, y);
        const nx = swung ? 54 : f.cx + 20;
        const ny = swung ? GROUND - 9 : f.top - 9;
        line(b, f.cx + 14, f.top + 5, nx - 4, ny + 4, 'C');
        for (let a = 0; a < 6.3; a += 0.2) set(b, nx + Math.cos(a) * 6, ny + Math.sin(a) * 6, 'W');
        if (swung) for (let k = -4; k <= 4; k += 3) line(b, nx + k, ny - 4, nx + k, ny + 4, 'N');
      });
    },
    function soldering(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = 1;
      const n = Math.floor(t / 600) % 6;
      const [sx, sy] = [[48, 34], [55, 32], [60, 37], [52, 40], [58, 43], [49, 43]][n];
      grip(p, (sy - 38) / 2);
      front(p, (b, f) => {
        rect(b, 45, 29, 18, 18, 'G');
        line(b, 48, 34, 55, 32, 'Y'); line(b, 55, 32, 60, 37, 'Y'); line(b, 60, 37, 52, 40, 'Y'); line(b, 52, 40, 58, 43, 'Y'); line(b, 58, 43, 49, 43, 'Y');
        rect(b, 50, 35, 5, 4, 'D');
        line(b, f.cx + 15, f.top + 5, sx - 1, sy - 1, 'N'); spark(b, sx, sy, frame(t, 90) ? 'W' : 'O');
        for (let i = 0; i < 4; i++) set(b, sx + wave(t + i * 150, 500, 2), sy - 4 - ((t / 80 + i * 3) % 10), 'N');
      });
    },
  ],

  // ---------------------------------------------------------------- search
  search: [
    function sweeping(p, t) {
      const sweep = wave(t, 2400, 1);
      p.lookX = sweep; p.dx = sweep * 6;
      p.clawL.y = -2; p.clawL.x = 4;
      front(p, (b, f) => art(b, GLASS, f.cx - 9 + sweep * 3, f.top + 1));
    },
    function spyglass(p, t) {
      const left = frame(t, 1800) === 1;
      p.lookX = left ? -1 : 1;
      const claw = left ? p.clawL : p.clawR;
      claw.y = -5; claw.open = false;
      front(p, (b, f) => {
        const dir = left ? -1 : 1;
        for (let i = 0; i < 18; i++) rect(b, f.cx + dir * (5 + i), f.top + 3 - Math.floor(i / 4) - (i > 11 ? 1 : 0), 1, i > 11 ? 5 : 3, i % 6 === 5 ? 'Y' : 'C');
        set(b, f.cx + dir * 23, f.top - 1, 'B'); set(b, f.cx + dir * 23, f.top, 'B');
        for (let i = 0; i < 4; i++) if (frame(t + i * 220, 300, 3) === 0) spark(b, f.cx + dir * (16 + i * 4), 20 + i * 3, 'W');
      });
    },
    function shovel(p, t) {
      p.dx = -9; p.lookX = 1; p.lookY = 1;
      const u = part(t, 900);
      grip(p, u < 0.5 ? 4 : -5);
      p.bob = u < 0.5 ? 2 : 0;
      front(p, (b, f) => {
        const x = u < 0.5 ? 51 : 47;
        const y = u < 0.5 ? GROUND - 5 : f.top - 3;
        line(b, f.cx + 14, f.top + 3, x, y, 'C'); rect(b, x - 1, y, 5, 4, 'N');
        for (let i = 0; i < 9; i++) rect(b, 56 - i, GROUND - 1 - Math.floor(i / 2), 1 + i, 1, 'C');
        if (u >= 0.5) dots(b, 8, ['C', 'T'], (i) => [x + 3 + i, y - 4 + i * (u - 0.5) * 6]);
      });
    },
    function cardindex(p, t) {
      p.dx = -10; p.lookX = 1; p.lookY = 1; p.mouth = 'flat';
      const n = Math.floor(t / 220) % 9;
      grip(p, -1 + frame(t, 110) * 2);
      const found = t % 1980 > 1600;
      if (found) happy(p);
      front(p, (b) => {
        rect(b, 45, GROUND - 12, 18, 12, 'C'); rect(b, 51, GROUND - 5, 6, 2, 'Y');
        for (let i = 0; i < 9; i++) rect(b, 46 + i * 2, GROUND - 16 + (i === n ? -4 : 0), 1, 4 + (i === n ? 4 : 0), i === n ? 'Y' : 'W');
        if (found) { rect(b, 49, 22, 9, 7, 'W'); rect(b, 51, 24, 5, 1, 'D'); rect(b, 51, 26, 4, 1, 'D'); }
      });
    },
    function radar(p, t) {
      p.dx = -11; p.lookX = 1;
      const a = t / 400;
      const found = frame(t, 1257, 2) === 1;
      p.clawR.y = found ? -5 : 1; p.mouth = found ? 'grin' : 'flat';
      front(p, (b) => {
        disc(b, 53, 33, 10, 'D');
        for (const r of [4, 7, 10]) for (let k = 0; k < 6.3; k += 0.12) set(b, 53 + Math.cos(k) * r, 33 + Math.sin(k) * r, '#2f7d4a');
        for (let k = 0; k < 0.7; k += 0.14) line(b, 53, 33, 53 + Math.cos(a - k) * 9, 33 + Math.sin(a - k) * 9, k ? '#3ecf6a66' : 'G');
        if (found) spark(b, 57, 28, 'Y');
        rect(b, 52, 44, 3, 4, 'N');
      });
    },
  ],

  // ---------------------------------------------------------------- rustc
  rustc: [
    function anvil(p, t) {
      const hit = frame(t, 320);
      p.dx = -6; grip(p, hit ? 4 : -7); p.lookX = 1; p.mouth = 'grin';
      front(p, (b, f) => {
        art(b, ANVIL, f.cx + 17, GROUND - 5);
        rect(b, f.cx + 17, f.top + (hit ? 7 : -5), 6, 3, 'N');
        if (hit) for (const [dx, dy] of [[14, 6], [26, 6], [24, 3], [16, 3]]) set(b, f.cx + dx, f.top + dy, 'Y');
      });
    },
    function furnace(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 2800);
      grip(p, u < 0.3 ? -3 : 1);
      if (u > 0.7) happy(p);
      front(p, (b, f) => {
        rect(b, 46, 28, 17, 20, 'N'); rect(b, 57, 19, 4, 9, 'D');
        rect(b, 49, 35, 11, 9, 'E');
        dots(b, 30, ['Y', 'O', 'R'], (i) => [50 + ((i * 7) % 9), 43 - ((i * 5 + t / 60) % 7)]);
        for (let i = 0; i < 3; i++) disc(b, 59 + wave(t + i * 300, 900, 2), 17 - ((t / 110 + i * 5) % 9), 1, 'N');
        if (u < 0.3) rect(b, f.cx + 14 + u * 36, f.top - 2 + u * 12, 4, 3, 'C');
        if (u > 0.7) art(b, GOLD, 51, 19 + frame(t, 200));
      });
    },
    function cauldron(p, t) {
      p.dx = -10; p.lookX = 1;
      const stir = wave(t, 800, 5);
      grip(p, -1); p.eyes = t % 2400 > 1900 ? 'closed' : 'happy'; p.mouth = 'tongue';
      front(p, (b, f) => {
        rect(b, 45, GROUND - 12, 18, 10, 'D'); rect(b, 44, GROUND - 13, 20, 2, 'N');
        rect(b, 47, GROUND - 2, 14, 2, frame(t, 150) ? 'O' : 'Y');
        line(b, f.cx + 15, f.top + 3, 54 + stir, GROUND - 13, 'C');
        for (let i = 0; i < 6; i++) disc(b, 47 + i * 3, GROUND - 15 - ((t / 90 + i * 4) % 14), i % 2, 'G');
        rect(b, 46, GROUND - 14, 16, 1, 'G');
      });
    },
    function pottery(p, t) {
      busy(p, t, 160); p.clawL.hidden = true; p.clawR.x = -1; p.lookX = 1; p.dx = -10; p.mouth = 'tongue';
      front(p, (b) => {
        rect(b, 47, GROUND - 5, 16, 2, 'N'); rect(b, 53, GROUND - 3, 4, 3, 'D');
        const tall = 5 + Math.floor(part(t, 3200) * 11);
        for (let y = 0; y < tall; y++) {
          const half = 3 + Math.round(Math.sin((y / tall) * Math.PI * 1.6) * 3);
          rect(b, 55 - half, GROUND - 6 - y, half * 2, 1, 'C');
          set(b, 55 - half + ((y + Math.floor(t / 80)) % (half * 2)), GROUND - 6 - y, 'T');
        }
      });
    },
    function bitpress(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 1000);
      const down = u > 0.4 && u < 0.65;
      grip(p, down ? 4 : -5);
      p.mouth = down ? 'wavy' : 'grin';
      front(p, (b, f) => {
        rect(b, 46, 22, 2, 26, 'D'); rect(b, 62, 22, 2, 26, 'D'); rect(b, 46, 22, 18, 2, 'D');
        const y = down ? 38 : 28;
        rect(b, 54, 24, 2, y - 24, 'N'); rect(b, 49, y, 12, 4, 'N');
        rect(b, 49, GROUND - 6, 12, down ? 2 : 4, 'W');
        line(b, f.cx + 14, f.top + 4, 46, down ? 40 : 30, 'R');
        if (u > 0.65) { text(b, '10', 48 + (u - 0.65) * 30, 18 + (1 - u) * 20, 'G'); }
      });
    },
  ],

  // ---------------------------------------------------------------- rustup
  rustup: [
    function uparrow(p, t) {
      p.clawL.y = -7; p.clawR.y = -7; p.lookY = -1; happy(p);
      front(p, (b, f) => art(b, UPARROW, f.cx - 4, f.top - 8 - ((t / 110) % 5)));
    },
    function ladder(p, t) {
      const u = part(t, 3600);
      p.dy = -Math.round(clamp01(u * 1.4) * 13);
      p.legs = u < 0.72 ? (frame(t, 180) ? 'walk0' : 'walk1') : 'stand';
      p.clawL.y = u < 0.72 && frame(t, 180) ? -7 : -3; p.clawR.y = u < 0.72 && !frame(t, 180) ? -7 : -3;
      if (u > 0.72) { happy(p); p.clawL.y = -8; p.clawR.y = -8; }
      back(p, (b, f) => {
        for (const x of [-9, 8]) rect(b, f.cx + x, 20, 2, 28, 'C');
        for (let y = 23; y < GROUND; y += 4) rect(b, f.cx - 8, y, 16, 1, 'T');
      });
    },
    function potion(p, t) {
      const u = part(t, 3200);
      p.clawR.x = 5; grip(p, u < 0.35 ? 2 : -1);
      if (u < 0.35) { p.eyes = 'closed'; p.mouth = 'open'; }
      else { p.eyes = 'star'; p.mouth = 'grin'; p.clawR.x = 0; p.clawL.y = -7; p.clawR.y = -7; p.dy = -Math.abs(wave(t, 500, 3)); }
      front(p, (b, f) => {
        if (u < 0.35) art(b, FLASK, f.cx + 4, f.top + 4);
        else for (let i = 0; i < 14; i++) rect(b, f.cx - 21 + i * 3 + (i % 2), 46 - ((t / 40 + i * 9) % 28), 1, 3, i % 2 ? 'G' : 'Y');
      });
    },
    function levelup(p, t) {
      const u = part(t, 2600);
      p.dy = u > 0.5 ? -Math.round(Math.sin(((u - 0.5) * 2) * Math.PI) * 9) : 0;
      p.bob = u < 0.5 ? frame(t, 120) * 2 : 0;
      if (u > 0.5) { happy(p); p.clawL.y = -7; p.clawR.y = -7; p.legs = 'tuck'; } else p.eyes = 'closed';
      front(p, (b, f) => {
        const n = Math.min(3, Math.floor(u * 7));
        for (let i = 0; i < n; i++) art(b, STAR, f.cx - 12 + i * 10, 19 + (i === 1 ? -1 : 2));
        if (u > 0.5) text(b, 'UP!', f.cx + 17, f.top - 4, 'G');
      });
    },
    function newshell(p, t) {
      const u = part(t, 3400);
      const sweep = clamp01((u - 0.2) / 0.4);
      if (u > 0.6) { happy(p); p.tint = { O: 'Y', S: '#c99a12', L: '#fff1a8' }; p.clawL.y = -6; p.clawR.y = -6; }
      else p.eyes = 'closed';
      front(p, (b, f) => {
        const y = f.top - 6 + sweep * 24;
        if (u > 0.2 && u < 0.6) { rect(b, f.cx - 22, y, 44, 1, 'Y'); rect(b, f.cx - 18, y - 2, 36, 1, 'W'); }
        if (u > 0.6) for (let i = 0; i < 5; i++) if (frame(t + i * 130, 170, 3) === 0) spark(b, f.cx - 20 + i * 10, 22 + (i % 2) * 6, 'W');
      });
    },
  ],

  // ---------------------------------------------------------------- cargo (anything else)
  cargo: [
    function carrying(p, t) {
      p.clawL.y = -8; p.clawR.y = -8;
      p.legs = frame(t, 180) ? 'walk0' : 'walk1';
      p.dx = wave(t, 2200, 5);
      front(p, (b, f) => art(b, CRATE, f.cx - 4, f.top - 6 + frame(t, 360)));
    },
    function ship(p, t) {
      p.dx = -10; p.lookX = 1;
      const u = part(t, 1800);
      grip(p, u < 0.5 ? -7 : -1);
      front(p, (b, f) => {
        const roll = wave(t, 1600, 1);
        for (let i = 0; i < 4; i++) rect(b, 43 + i, GROUND - 9 + i * 2 + roll, 21 - i, 2, i ? 'R' : 'D');
        art(b, SMALL, 56, GROUND - 14 + roll); art(b, SMALL, 58, GROUND - 19 + roll);
        for (let x = 41; x < 64; x++) rect(b, x, GROUND - 1 + wave(t + x * 90, 600, 1), 1, 3, 'B');
        const v = clamp01(u * 1.6);
        art(b, SMALL, f.cx + 13 + v * (50 - f.cx - 13), f.top - 6 - Math.sin(v * Math.PI) * 8 + v * (GROUND - 8 - f.top) + roll);
      });
    },
    function truck(p, t) {
      p.dy = -6; p.legs = 'tuck'; p.lookX = 1; happy(p);
      p.clawR.y = 1; p.clawR.open = false; p.clawL.y = -5 + frame(t, 300);
      p.bob = frame(t, 120);
      front(p, (b, f) => {
        const x = f.cx - 20;
        rect(b, x, GROUND - 9, 40, 6, 'B'); rect(b, x + 31, GROUND - 14, 9, 5, 'B'); rect(b, x + 33, GROUND - 13, 5, 3, 'W');
        art(b, SMALL, x - 1, GROUND - 14); art(b, SMALL, x + 2, GROUND - 19);
        for (const w of [7, 31]) { disc(b, x + w, GROUND - 3, 3, 'D'); set(b, x + w + wave(t, 240, 1), GROUND - 3 + wave(t + 60, 240, 1), 'W'); }
        for (let i = 0; i < 3; i++) set(b, x - 3 - ((t / 40 + i * 5) % 12), GROUND - 4 - i, 'N');
      });
    },
    function inventory(p, t) {
      p.dx = -10; p.lookX = 1; p.mouth = frame(t, 240) ? 'open' : 'flat';
      const n = 1 + Math.floor(t / 500) % 6;
      grip(p, -4 + frame(t, 500) * 4);
      front(p, (b, f) => {
        for (let i = 0; i < n; i++) art(b, SMALL, 46 + (i % 3) * 6, GROUND - 5 - Math.floor(i / 3) * 5);
        text(b, String(n), 53, f.top - 8, 'Y');
        art(b, BOARD, f.cx - 24, f.top + 2);
      });
    },
    function handcart(p, t) {
      const u = part(t, 3600);
      const back2 = u > 0.5;
      p.dx = Math.round((back2 ? 2 - u * 2 : u * 2) * 14) - 14;
      p.legs = frame(t, 150) ? 'walk0' : 'walk1';
      p.clawR.y = 3; p.clawR.open = false; p.lookX = back2 ? -1 : 1;
      p.mouth = 'wavy'; p.bob = frame(t, 300);
      front(p, (b, f) => {
        const x = f.cx + 16;
        line(b, x - 2, f.top + 6, x + 2, GROUND - 4, 'N'); rect(b, x, GROUND - 4, 13, 2, 'N');
        disc(b, x + 3, GROUND - 1, 1, 'D');
        art(b, CRATE, x + 4, GROUND - 10); art(b, SMALL, x + 5 + wave(t, 500, 1), GROUND - 15); art(b, SMALL, x + 6 - wave(t, 500, 1), GROUND - 20);
      });
    },
  ],
};

/** The progress bar and its label, drawn in pixels above Ferris. */
export function hud(p, t, { label, fraction, color = 'O' }) {
  front(p, (b) => {
    const wide = Math.max(textWidth(label) + 4, 36);
    const x = Math.floor((W - wide) / 2);
    const y = 4 + p.hudY;
    rect(b, x, y, wide, 13, '#1c1c1cee');
    text(b, label, Math.floor((W - textWidth(label)) / 2), y + 1, 'W');
    rect(b, x + 2, y + 8, wide - 4, 3, 'D');
    const room = wide - 4;
    if (fraction === null) {
      const at = Math.floor(t / 45) % (room + 8);
      for (let i = 0; i < 8; i++) if (at - i >= 0 && at - i < room) rect(b, x + 2 + at - i, y + 8, 1, 3, color);
    } else rect(b, x + 2, y + 8, Math.round(room * Math.min(1, Math.max(0, fraction))), 3, color);
  });
}

export function jobLabel(job) {
  const verb = VERBS[job.kind] || 'CARGO';
  if (job.state === 'ok') return job.kind === 'test' && job.passed ? `${job.passed} PASSED` : `${verb} OK`;
  if (job.state === 'fail') return job.kind === 'test' && job.failed ? `${job.failed} FAILED` : `${verb} FAIL`;
  if (job.state === 'stopped') return `${verb} STOP`;
  if (job.phase === 'running') return 'RUNNING';
  if (job.phase === 'download') return 'FETCHING';
  return job.total ? `${verb} ${job.done}/${job.total}` : verb;
}

/** Which set of scenes a job draws from right now. */
export const kindOf = (job) => (job.phase === 'running' ? 'run' : WORK[job.kind] ? job.kind : 'cargo');

/** The animation for a job that is still running: scene number `variant` of its kind. */
export function working(job, variant = 0) {
  const kind = kindOf(job);
  const scene = WORK[kind][variant % WORK[kind].length];
  return { id: `job-${kind}-${scene.name}`, label: kind, ms: Infinity, run(p, t) {
    scene(p, t);
    const fraction = job.total && job.phase !== 'running' ? job.done / job.total : null;
    // the command may be over already; the verdict waits until the scene has had its time
    hud(p, t, { label: jobLabel({ ...job, state: 'running' }), fraction, color: job.phase === 'running' ? 'G' : 'O' });
  } };
}

export const RESULTS = {
  ok: { id: 'result-ok', label: 'Success', ms: 3800, run(p, t) {
    happy(p);
    p.clawL.y = -8 - frame(t, 200); p.clawR.y = -8 - frame(t, 200);
    p.dy = -Math.round(Math.abs(Math.sin(t / 190)) * 4);
    front(p, (b) => {
      for (let i = 0; i < 18; i++) set(b, (i * 23) % W, 18 + ((t / 40 + i * 17) % (GROUND - 20)), ['R', 'Y', 'G', 'B', 'V', 'P'][i % 6]);
    });
  } },
  fail: { id: 'result-fail', label: 'Failure', ms: 4600, run(p, t) {
    p.eyes = t < 1200 ? 'wide' : 'half';
    p.mouth = 'wavy'; p.bob = t < 1200 ? 0 : 2;
    p.clawL.y = t < 1200 ? -5 : 5; p.clawR.y = t < 1200 ? -5 : 5;
    front(p, (b, f) => {
      for (const [dx, w, dy] of [[-8, 16, 2], [-5, 9, 0], [-11, 22, 4]]) rect(b, f.cx + dx, f.top - 11 + dy, w, 3, 'N');
      for (let i = 0; i < 6; i++) rect(b, f.cx - 9 + i * 3 + (i % 2), f.top - 4 + ((t / 60 + i * 3) % 6), 1, 2, 'B');
    });
  } },
  stopped: { id: 'result-stopped', label: 'Stopped', ms: 2400, run(p, t) {
    p.mouth = 'flat'; p.lookY = t > 800 ? -1 : 0;
    p.clawL.y = t < 1400 ? -3 : 0; p.clawR.y = t < 1400 ? -3 : 0;
  } },
};

export function result(job) {
  const base = RESULTS[job.state] || RESULTS.stopped;
  const color = job.state === 'ok' ? 'G' : job.state === 'fail' ? 'R' : 'N';
  return { ...base, run(p, t) {
    base.run(p, t);
    hud(p, t, { label: jobLabel(job), fraction: 1, color });
  } };
}
