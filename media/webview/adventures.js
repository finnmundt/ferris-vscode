// The second batch of special animations. Many of these use the whole view: `path(u)` gives
// Ferris' place at progress u (0..1) as { x: 0 left .. 1 right, y: 0 floor .. 1 top }.

import { art, rect, set, line, GROUND, W } from './sprite.js';

const frame = (t, ms, n = 2) => Math.floor(t / ms) % n;
const wave = (t, period, amp) => Math.round(Math.sin((t / period) * Math.PI * 2) * amp);
const clamp01 = (u) => Math.min(Math.max(u, 0), 1);
const front = (p, paint) => p.front.push(paint);
const back = (p, paint) => p.back.push(paint);
const claws = (p, y, open) => {
  for (const c of [p.clawL, p.clawR]) {
    c.y = y;
    if (open !== undefined) c.open = open;
  }
};
const happy = (p) => { p.eyes = 'happy'; p.mouth = 'grin'; };
const ball = (b, x, y, color, shine = 'W') => {
  rect(b, x + 1, y, 3, 5, color);
  rect(b, x, y + 1, 5, 3, color);
  set(b, x + 1, y + 1, shine);
};
const dots = (b, n, colors, fn) => {
  for (let i = 0; i < n; i++) {
    const [x, y] = fn(i);
    set(b, x, y, colors[i % colors.length]);
  }
};

const FLAME = ['.YY.', 'YRRY', '.RY.', '..R.'];
const PLANE = ['W......', 'WWW....', '.WWWWWW', '..NWW..', '...W...'];
const SNAIL = ['...VVV....', '..VPPPV...', '..VPVPV.E.', '..VPPPV.T.', 'TTTTTTTTT.'];
const BABY = ['.O..O.', 'O.OO.O', '.EOOE.', 'OOOOOO', '.K..K.'];
const SAUCER = ['......BBBB......', '....BBWWBBBB....', '..NNNNNNNNNNNN..', 'NNYNNYNNYNNYNNNN', '..DDDDDDDDDDDD..'];
const PIZZA = ['YYYYYYY', 'CYRYYYC', '.YYYRY.', '.YRYYY.', '..YYY..', '...Y...'];
const CONE = ['..PP..', '.PPPP.', '.GGGG.', 'TTTTTT', '.TCTT.', '..TT..', '..TT..'];
const PHONE = ['DDD', 'DBD', 'DBD', 'DBD', 'DDD'];
const MAGNET = ['RRRRRRR', 'RR...RR', 'RR...RR', 'NN...NN'];
const CHEST = ['.CCCCCCCC.', 'CCCCYYCCCC', 'CYYYYYYYYC', 'CCCCYYCCCC', 'CCCCCCCCCC'];
const GEM = ['.BBB.', 'BWBBB', '.BBB.', '..B..'];
const ENVELOPE = ['WWWWWWWWWW', 'WNWWWWWWNW', 'WWNWWWWNWW', 'WWWNRRNWWW', 'WWWWNNWWWW', 'WWWWWWWWWW'];
const FLOWER = ['.P.P.', 'PPYPP', '.P.P.'];
const CAN = ['..NNNN....', '.N....N...', 'BBBBBBB..B', 'BBBBBBBBB.', 'BBBBBBB...'];
const EASEL = ['CCCCCCCCCCC', 'CWWWWWWWWWC', 'CWWWWWWWWWC', 'CWWWWWWWWWC', 'CWWWWWWWWWC', 'CCCCCCCCCCC', '.C.......C.', 'C.........C'];
const FIRE = [['..R..', '.RYR.', 'RYYYR', 'CCCCC'], ['.R...', '.RYRR', 'RYYYR', 'CCCCC']];
const TELESCOPE = ['.......NN', '.....NNNN', '...NNNN..', 'DNNNN....', 'DDN......', '..C......', '.C.C.....', 'C...C....'];
const HOOP = ['RRRRRRR', 'W.W.W.W', '.W.W.W.', '..W.W..'];
const SNOWMAN = ['..DDD..', '.DDDDD.', '..WWW..', '..EWE..', '..WOW..', '.WWWWW.', 'WWWEWWW', 'WWWWWWW', '.WWWWW.'];
const GUITAR = ['.........CC', '........CC.', '.......C...', '.TTT..C....', 'TTTTTC.....', 'TTDDTT.....', 'TTTTTT.....', '.TTTT......'];
const HOURGLASS = ['CCCCC', '.YYY.', '..Y..', '..W..', '.WWW.', 'CCCCC'];
const BAG = ['..N..', '..N..', '.RRR.', 'RRRRR', 'RRRRR', 'RRRRR', '.RRR.'];

export const ADVENTURES = [
  { id: 'jetpack', label: 'Jetpack flight', ms: 7000, say: 'wheee, lift-off!',
    path: (u) => ({ x: 0.5 + 0.48 * Math.sin(u * Math.PI * 3), y: Math.sin(u * Math.PI) * 0.85 }),
    run(p, t) {
      happy(p);
      p.legs = 'tuck';
      claws(p, -4 + wave(t, 500, 2));
      back(p, (b, f) => {
        for (const x of [-12, 9]) {
          rect(b, f.cx + x, f.top + 1, 4, 9, 'N');
        }
      });
      front(p, (b, f) => { for (const x of [-12, 9]) art(b, FLAME, f.cx + x, f.top + 12 + frame(t, 90)); });
    } },
  { id: 'parachute', label: 'Parachute jump', ms: 7600,
    path: (u) => ({ x: clamp01(0.12 + u * 0.76 + Math.sin(u * 14) * 0.07), y: u < 0.12 ? u / 0.12 : 1 - (u - 0.12) / 0.88 }),
    run(p, t) {
      if (t < 900) { p.eyes = 'wide'; p.mouth = 'open'; claws(p, -8); return; }
      happy(p);
      p.legs = frame(t, 300) ? 'flail0' : 'flail1';
      claws(p, -6, false);
      front(p, (b, f) => {
        const y = f.top - 20;
        [4, 8, 10, 12, 13, 13].forEach((half, row) => {
          for (let x = -half; x < half; x++) set(b, f.cx + x, y - 1 + row, Math.floor((x + 13) / 5) % 2 ? 'W' : 'R');
        });
        line(b, f.cx - 13, y + 5, f.cx - 15, f.top - 4, 'N');
        line(b, f.cx + 12, y + 5, f.cx + 14, f.top - 4, 'N');
      });
    } },
  { id: 'trampoline', label: 'Trampoline', ms: 6000, say: 'higher!',
    path: (u) => ({ x: 0.5 + 0.3 * Math.sin(u * Math.PI * 2), y: Math.abs(Math.sin(u * Math.PI * 6)) * (0.2 + 0.6 * u) * (u > 0.95 ? 0 : 1) }),
    run(p, t) {
      happy(p);
      const high = frame(t, 500);
      claws(p, high ? -8 : 0);
      p.legs = high ? 'tuck' : 'stand';
      front(p, (b, f) => {
        rect(b, f.cx - 15, GROUND - 1, 30, 1, 'B');
        for (const x of [-15, 14]) rect(b, f.cx + x, GROUND - 1, 1, 3, 'N');
      });
    } },
  { id: 'fireworks', label: 'Fireworks', ms: 6500, run(p, t) {
    p.lookY = -1;
    p.mouth = 'open';
    claws(p, frame(t, 600) ? -8 : -2);
    back(p, (b) => {
      for (let i = 0; i < 4; i++) {
        const u = ((t + i * 500) % 1800) / 1800;
        const x = 8 + ((i * 17 + Math.floor((t + i * 500) / 1800) * 13) % 48);
        if (u < 0.35) rect(b, x, 34 - u * 70, 1, 3, 'Y');
        else {
          const r = (u - 0.35) * 16;
          dots(b, 12, [['R', 'Y'], ['G', 'W'], ['B', 'W'], ['P', 'V']][i], (k) => [x + Math.cos((k / 12) * 6.283) * r, 10 + i * 2 + Math.sin((k / 12) * 6.283) * r]);
        }
      }
    });
  } },
  { id: 'paperplane', label: 'Paper plane chase', ms: 6500,
    path: (u) => ({ x: u < 0.2 ? 0.1 : clamp01(0.1 + (u - 0.2) * 1.15), y: 0 }),
    run(p, t) {
      if (t < 1300) { p.clawR.y = -7; p.clawR.open = false; p.lookX = 1; }
      else { p.legs = frame(t, 120) ? 'walk0' : 'walk1'; p.lookX = 1; p.lookY = -1; p.mouth = 'open'; claws(p, -3); }
      front(p, (b, f) => art(b, PLANE, f.cx + (t < 1300 ? 14 : 18 + wave(t, 900, 5)), f.top - 6 + wave(t, 700, 4)));
    } },
  { id: 'kite', label: 'Flying a kite', ms: 7000,
    path: (u) => ({ x: 0.3 + 0.18 * Math.sin(u * Math.PI * 4), y: 0 }),
    run(p, t) {
      p.clawR.y = -4; p.clawR.open = false; p.lookX = 1; p.lookY = -1;
      front(p, (b, f) => {
        const x = f.cx + 22 + wave(t, 1700, 5);
        const y = 6 + wave(t, 1100, 3);
        line(b, f.cx + 15, f.top, x, y + 5, 'N');
        for (let i = 0; i < 5; i++) { const half = i < 3 ? i : 4 - i; rect(b, x - half * 2, y + i * 2, half * 4 + 1, 2, i % 2 ? 'Y' : 'B'); }
        dots(b, 8, ['R', 'P'], (i) => [x + wave(t + i * 130, 600, 2), y + 11 + i]);
      });
    } },
  { id: 'surf', label: 'Surfing', ms: 6500, say: 'surf the borrow checker',
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: Math.sin(u * Math.PI) * (0.1 + Math.sin(u * Math.PI * 8) * 0.05) }),
    run(p, t) {
      happy(p);
      p.legs = 'tuck';
      p.dy = -3;
      p.clawL.y = -5 + wave(t, 800, 3); p.clawR.y = -5 - wave(t, 800, 3);
      front(p, (b, f) => {
        rect(b, f.cx - 15, GROUND - 3, 30, 2, 'Y');
        rect(b, f.cx - 12, GROUND - 2, 24, 1, 'R');
        for (let x = -24; x < 24; x++) rect(b, f.cx + x, GROUND + wave(t + x * 70, 500, 2), 1, 5, x % 5 ? 'B' : 'W');
      });
    } },
  { id: 'cartwheel', label: 'Cartwheels', ms: 5000,
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: Math.abs(Math.sin(u * Math.PI * 10)) * 0.08 }),
    run(p, t) {
      p.turn = t > 4800 ? 0 : (t < 2500 ? 1 : -1) * Math.floor(t / 160);
      p.legs = 'tuck';
      happy(p);
    } },
  { id: 'soccer', label: 'Playing football', ms: 6500, say: 'goal!', sayAt: 4600,
    path: (u) => ({ x: 0.15 + 0.6 * (u < 0.5 ? u * 1.4 : 0.7), y: 0 }),
    run(p, t) {
      p.legs = t < 3200 ? (frame(t, 140) ? 'walk0' : 'walk1') : 'stand';
      p.lookX = 1;
      if (t > 4600) { happy(p); claws(p, -9); }
      front(p, (b, f) => {
        const u = clamp01((t - 3200) / 1400);
        const x = f.cx + 12 + wave(t, 500, 2) + u * 16;
        const y = GROUND - 5 - Math.sin(u * Math.PI) * 20 - (t < 3200 ? Math.abs(wave(t, 700, 4)) : 0);
        ball(b, x, y, 'W', 'D');
        set(b, x + 2, y + 2, 'D');
      });
    } },
  { id: 'basketball', label: 'Shooting hoops', ms: 5600, run(p, t) {
    p.dx = -12;
    const shot = t > 2600;
    p.clawR.y = shot ? -9 : -1 + frame(t, 280) * 3;
    p.lookX = 1;
    if (t > 3900) { happy(p); claws(p, -9); }
    front(p, (b, f) => {
      art(b, HOOP, 52, 18);
      rect(b, 59, 14, 1, 34, 'N');
      const u = clamp01((t - 2600) / 1200);
      if (!shot) ball(b, f.cx + 15, f.top + 2 + Math.abs(wave(t, 560, 10)), 'C', 'T');
      else ball(b, f.cx + 15 + u * (53 - f.cx - 15), f.top - 4 - Math.sin(u * Math.PI) * 24 + u * 8 + clamp01((t - 3800) / 700) * 16, 'C', 'T');
    });
  } },
  { id: 'snail', label: 'A snail friend', ms: 8000,
    path: (u) => ({ x: 0.2 + u * 0.35, y: 0 }),
    run(p, t) {
      p.lookX = 1; p.lookY = 1;
      p.legs = frame(t, 500) ? 'walk0' : 'stand';
      if (t > 3000 && t < 4600) { p.clawR.y = -6 + wave(t, 400, 2); happy(p); }
      front(p, (b, f) => art(b, SNAIL, Math.max(f.cx + 13, 63 - t / 260), GROUND - 5));
    } },
  { id: 'babycrab', label: 'A tiny visitor', ms: 7000,
    path: (u) => ({ x: 0.5 - 0.3 * Math.sin(u * Math.PI), y: 0 }),
    run(p, t) {
      p.lookX = 1; p.lookY = 1; p.blush = true;
      if (t > 2500) { p.mouth = 'grin'; p.eyes = t % 2000 > 1500 ? 'happy' : 'open'; }
      front(p, (b, f) => {
        art(b, BABY, Math.min(66 - t / 60, f.cx + 17), GROUND - 5 - (frame(t, 200) && t < 3000 ? 1 : 0));
        if (t > 3500) art(b, ['R.R', 'RRR', '.R.'], f.cx + 18, GROUND - 14 - frame(t, 400));
      });
    } },
  { id: 'ufo', label: 'Abducted!', ms: 8000, say: 'put me down, aliens',
    path: (u) => ({ x: 0.5 + 0.25 * Math.sin(u * Math.PI * 2), y: u > 0.25 && u < 0.8 ? Math.sin(((u - 0.25) / 0.55) * Math.PI) * 0.75 : 0 }),
    run(p, t) {
      p.lookY = -1;
      p.eyes = 'wide';
      p.mouth = 'open';
      const beamed = t > 1700 && t < 6400;
      if (beamed) { p.legs = frame(t, 130) ? 'flail0' : 'flail1'; claws(p, -6 + wave(t, 500, 3)); }
      if (t > 6600) happy(p);
      if (t < 6600) {
        back(p, (b, f) => {
          if (!beamed) return;
          for (let y = 9; y < GROUND; y++) {
            const half = 6 + (y - 9) / 3;
            for (let x = -half; x < half; x++) if ((Math.round(x) + y + frame(t, 120)) % 3 === 0) set(b, f.cx + x, y, '#7fe7ff66');
          }
        });
        front(p, (b, f) => art(b, SAUCER, f.cx - 8, 3 + wave(t, 700, 2)));
      }
    } },
  { id: 'snorkel', label: 'Snorkelling', ms: 6500,
    path: (u) => ({ x: 0.5 + 0.45 * Math.sin(u * Math.PI * 2), y: Math.sin(u * Math.PI) * 0.35 }),
    run(p, t) {
      p.eyes = 'wide';
      p.legs = frame(t, 300) ? 'flail0' : 'flail1';
      p.clawL.y = wave(t, 900, 4); p.clawR.y = -wave(t, 900, 4);
      front(p, (b, f) => {
        for (const x of [-8, 2]) { rect(b, f.cx + x, f.top + 2, 6, 1, 'G'); rect(b, f.cx + x, f.top + 8, 6, 1, 'G'); rect(b, f.cx + x, f.top + 2, 1, 7, 'G'); rect(b, f.cx + x + 5, f.top + 2, 1, 7, 'G'); }
        rect(b, f.cx + 9, f.top - 8, 2, 14, 'Y');
        dots(b, 10, ['B', 'W'], (i) => [f.cx + 8 + wave(t + i * 210, 800, 4), f.top - 8 - ((t / 70 + i * 5) % 24)]);
      });
    } },
  { id: 'snow', label: 'Building a snowman', ms: 7500, run(p, t) {
    p.dx = -7;
    p.lookX = 1;
    if (t < 4200) { p.clawR.y = frame(t, 350) ? 3 : -2; p.clawR.open = false; }
    else { happy(p); claws(p, -6); }
    front(p, (b, f) => {
      const rows = Math.min(SNOWMAN.length, 1 + Math.floor(t / 450));
      art(b, SNOWMAN.slice(-rows), f.cx + 19, GROUND - rows);
      dots(b, 22, ['W'], (i) => [(i * 19 + wave(t + i * 300, 1400, 3)) % W, (t / 90 + i * 11) % GROUND]);
    });
  } },
  { id: 'garden', label: 'Gardening', ms: 7500, say: 'growing a tree... of crates', run(p, t) {
    p.dx = -7;
    p.lookX = 1; p.lookY = 1;
    const watering = t < 4200;
    p.clawR.y = -1; p.clawR.open = false;
    if (!watering) { happy(p); p.blush = true; }
    front(p, (b, f) => {
      const grown = Math.min(14, Math.floor(t / 320));
      rect(b, f.cx + 23, GROUND - grown, 1, grown, 'G');
      if (grown > 6) set(b, f.cx + 22, GROUND - 5, 'G');
      if (grown >= 14) art(b, FLOWER, f.cx + 21, GROUND - 17);
      rect(b, f.cx + 20, GROUND - 2, 7, 2, 'C');
      if (watering) {
        art(b, CAN, f.cx + 9, f.top - 2);
        dots(b, 8, ['B'], (i) => [f.cx + 19 + (i % 4), f.top + 2 + ((t / 50 + i * 3) % 12)]);
      }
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
  { id: 'campfire', label: 'Toasting a marshmallow', ms: 8000, say: 'do not let it panic', run(p, t) {
    p.dx = -8;
    p.lookX = 1;
    p.legs = 'tuck'; p.dy = 2;
    p.clawR.y = 1; p.clawR.open = false;
    const toasted = t > 3500 ? (t > 5200 ? 'C' : 'T') : 'W';
    if (t > 6000) { p.clawR.y = -2; p.eyes = 'happy'; p.mouth = frame(t, 300) ? 'open' : 'smile'; }
    front(p, (b, f) => {
      const tip = t > 6000 ? f.cx + 12 : f.cx + 24;
      line(b, f.cx + 16, f.top + 5, tip, t > 6000 ? f.top + 6 : GROUND - 7, 'C');
      rect(b, tip - 1, t > 6000 ? f.top + 5 : GROUND - 9, 3, 3, toasted);
      art(b, FIRE[frame(t, 160)], f.cx + 22, GROUND - 4);
    });
  } },
  { id: 'telescope', label: 'Stargazing', ms: 8500, run(p, t) {
    p.dx = -6;
    p.lookX = 1; p.lookY = -1;
    if (t > 5000) { p.eyes = 'star'; p.mouth = 'open'; }
    back(p, (b) => {
      for (let i = 0; i < 18; i++) if (t > i * 150 && frame(t + i * 230, 500, 4)) set(b, (i * 23) % W, (i * 13) % 26, i % 4 ? 'W' : 'Y');
      if (t > 5000 && t < 6200) { const u = (t - 5000) / 1200; line(b, 4 + u * 46, 2 + u * 14, 10 + u * 46, 4 + u * 14, 'Y'); }
    });
    front(p, (b, f) => art(b, TELESCOPE, f.cx + 12, GROUND - 9));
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
  { id: 'levitate', label: 'Meditating', ms: 9000,
    path: (u) => ({ x: 0.5, y: Math.sin(clamp01((u - 0.1) / 0.8) * Math.PI) * 0.45 + (u > 0.1 && u < 0.9 ? Math.sin(u * 40) * 0.015 : 0) }),
    run(p, t) {
      p.eyes = 'closed'; p.mouth = 'smile'; p.legs = 'tuck';
      claws(p, 3, false);
      back(p, (b, f) => {
        dots(b, 16, ['V', 'B', 'W'], (i) => [f.cx + Math.cos(t / 900 + (i * 6.283) / 16) * 22, f.top + 6 + Math.sin(t / 900 + (i * 6.283) / 16) * 13]);
      });
    } },
  { id: 'pizza', label: 'Pizza slice', ms: 6000, run(p, t) {
    const bites = Math.min(5, Math.floor(t / 900));
    p.clawR.x = 5; p.clawR.y = 3; p.clawR.open = false;
    p.eyes = 'happy';
    p.mouth = bites < 5 && frame(t, 220) ? 'open' : 'grin';
    front(p, (b, f) => bites < 5 && art(b, PIZZA.slice(0, 6 - bites), f.cx + 5, f.top + 6));
  } },
  { id: 'icecream', label: 'Ice cream', ms: 6000, run(p, t) {
    p.clawR.x = 3; p.clawR.y = 0; p.clawR.open = false;
    p.blush = true;
    const lick = frame(t, 700);
    p.mouth = lick ? 'tongue' : 'smile';
    p.eyes = lick ? 'closed' : 'open';
    front(p, (b, f) => art(b, CONE, f.cx + 11, f.top + 3));
  } },
  { id: 'phone', label: 'Taking a call', ms: 6500, say: 'yes, it compiles. why?', sayAt: 1500,
    path: (u) => ({ x: 0.5 + 0.35 * Math.sin(u * Math.PI * 2), y: 0 }),
    run(p, t) {
      p.clawL.x = 4; p.clawL.y = 1; p.clawL.open = false;
      p.legs = frame(t, 260) ? 'walk0' : 'walk1';
      p.mouth = frame(t, 230) ? 'open' : 'flat';
      p.lookY = -1;
      front(p, (b, f) => art(b, PHONE, f.cx - 15, f.top + 3));
    } },
  { id: 'magnet', label: 'Magnet mishap', ms: 6000, run(p, t) {
    p.clawR.y = -5; p.clawR.open = false; p.lookX = 1;
    const stuck = t > 2600;
    if (stuck) { p.eyes = 'wide'; p.mouth = 'wavy'; p.dx = wave(t, 150, 1); }
    front(p, (b, f) => {
      art(b, MAGNET, f.cx + 13, f.top - 9);
      for (let i = 0; i < 6; i++) {
        const u = clamp01((t - 400 - i * 300) / 900);
        const x = (i % 2 ? 2 : 60) + u * (f.cx + 14 + (i % 3) * 2 - (i % 2 ? 2 : 60));
        rect(b, x, GROUND - 2 - u * (GROUND - 2 - (f.top - 4 + i)), 3, 2, i % 2 ? 'N' : 'D');
      }
    });
  } },
  { id: 'treasure', label: 'Digging for treasure', ms: 7500, say: 'found a gem!', sayAt: 4600,
    path: (u) => ({ x: 0.15 + 0.55 * clamp01(u * 2.6), y: 0 }),
    run(p, t) {
      if (t < 2900) { p.legs = frame(t, 160) ? 'walk0' : 'walk1'; p.lookX = 1; return; }
      if (t < 4600) {
        const dig = frame(t, 240);
        claws(p, dig ? 6 : 0); p.bob = dig * 2; p.lookY = 1; p.mouth = 'flat';
        front(p, (b, f) => dots(b, 12, ['C', 'T'], (i) => [f.cx + (i - 6) * 3, GROUND - 2 - ((t / 40 + i * 7) % 12)]));
        return;
      }
      p.eyes = 'star'; p.mouth = 'grin'; claws(p, -8);
      front(p, (b, f) => { art(b, CHEST, f.cx + 12, GROUND - 5); art(b, GEM, f.cx - 2, f.top - 8 - frame(t, 300)); });
    } },
  { id: 'mail', label: 'You got mail', ms: 6000, run(p, t) {
    const open = t > 2600;
    p.clawL.x = 4; p.clawR.x = 4; p.clawL.y = 4; p.clawR.y = 4;
    p.lookY = 1;
    if (open) { p.eyes = 'heart'; p.mouth = 'grin'; p.lookY = 0; }
    front(p, (b, f) => {
      const y = Math.min(f.top + 8, -6 + t / 25);
      art(b, ENVELOPE, f.cx - 5, y);
      if (open) art(b, ['RR.RR', 'RRRRR', '.RRR.', '..R..'], f.cx - 2, f.top - 5 - Math.min(8, (t - 2600) / 120));
    });
  } },
  { id: 'sweep', label: 'Sweeping the floor', ms: 8000,
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: 0 }),
    run(p, t) {
      const swing = wave(t, 600, 4);
      p.clawR.y = 1; p.clawR.open = false; p.lookX = 1; p.lookY = 1;
      p.legs = frame(t, 250) ? 'walk0' : 'walk1';
      front(p, (b, f) => {
        line(b, f.cx + 14, f.top + 4, f.cx + 18 + swing, GROUND - 4, 'C');
        rect(b, f.cx + 15 + swing, GROUND - 3, 7, 3, 'Y');
        dots(b, 8, ['N', 'T'], (i) => [f.cx + 22 + swing + ((i * 3 + t / 60) % 9), GROUND - 1 - (i % 4)]);
      });
    } },
  { id: 'jumprope', label: 'Skipping rope', ms: 5500, run(p, t) {
    const a = (t / 560) * Math.PI * 2;
    const up = Math.sin(a);
    p.dy = Math.cos(a) > 0.5 ? -4 : 0;
    p.legs = p.dy ? 'tuck' : 'stand';
    claws(p, 2, false);
    happy(p);
    const rope = (b, f) => {
      for (let x = -15; x <= 15; x++) set(b, f.cx + x, f.top + 8 + Math.round(Math.cos(a) * 14 * (1 - (x / 16) ** 2)), 'Y');
    };
    (up > 0 ? front : back)(p, rope);
  } },
  { id: 'yoyo', label: 'Yo-yo tricks', ms: 5500, run(p, t) {
    p.clawR.y = -2; p.clawR.open = false; p.lookX = 1; p.lookY = 1;
    if (t > 4200) { happy(p); p.lookY = 0; }
    front(p, (b, f) => {
      const len = Math.abs(Math.sin(t / 420)) * 10;
      const x = f.cx + 18 + (t > 2800 ? wave(t, 500, 7) : 0);
      line(b, f.cx + 16, f.top + 3, x, f.top + 3 + len, 'W');
      ball(b, x - 2, f.top + 3 + len, 'V');
    });
  } },
  { id: 'boxing', label: 'Boxing practice', ms: 5500, say: 'take that, segfault', run(p, t) {
    p.dx = -7;
    const jab = frame(t, 260, 4);
    p.clawR.x = jab === 1 ? -5 : 0; p.clawL.x = jab === 3 ? 6 : 0;
    claws(p, 1, false);
    p.eyes = 'angry'; p.mouth = 'flat';
    p.legs = frame(t, 260) ? 'walk0' : 'stand';
    front(p, (b, f) => {
      const swing = jab === 2 ? 4 : jab === 0 ? 1 : 0;
      line(b, f.cx + 23, 0, f.cx + 23 + swing, f.top - 4, 'N');
      art(b, BAG, f.cx + 21 + swing, f.top - 4);
    });
  } },
  { id: 'hourglass', label: 'Waiting patiently', ms: 7000, say: 'waiting on a Future...', run(p, t) {
    p.lookY = -1; p.mouth = 'flat';
    p.eyes = t % 2400 > 1900 ? 'half' : 'open';
    p.legs = frame(t, 400) ? 'walk0' : 'stand';
    front(p, (b, f) => art(b, HOURGLASS, f.cx - 2, f.top - 9 - frame(t, 900)));
  } },
];
