// Weather, nature and small visitors.

import { art, rect, set, line, GROUND, W } from '../../sprite.js';
import { front, frame, wave, clamp01, happy, claws, dots } from '../kit.js';

const UMBRELLA = ['.........D.........', '......RRRRRRR......', '...RRRWWRRRWWRRR...', '.RRRWWWRRRRRWWWRRR.', 'RRRWWWRRRRRRRWWWRRR', 'R..R..R..R..R..R..R'];
const WINGS_UP = ['VV...VV', 'VPV.VPV', '.VVKVV.', '..VKV..', '...K...'];
const WINGS_DOWN = ['.......', '...K...', 'VVVKVVV', 'VPVKVPV', '.V...V.'];
const FISH = ['.BBB..B', 'BEBBBBB', 'BBBBBBB', '.BBB..B'];
const SNOWMAN = ['..DDD..', '.DDDDD.', '..WWW..', '..EWE..', '..WOW..', '.WWWWW.', 'WWWEWWW', 'WWWWWWW', '.WWWWW.'];
const FLOWER = ['.P.P.', 'PPYPP', '.P.P.'];
const CAN = ['..NNNN....', '.N....N...', 'BBBBBBB..B', 'BBBBBBBBB.', 'BBBBBBB...'];
const FIRE = [['..R..', '.RYR.', 'RYYYR', 'CCCCC'], ['.R...', '.RYRR', 'RYYYR', 'CCCCC']];
const CHEST = ['.CCCCCCCC.', 'CCCCYYCCCC', 'CYYYYYYYYC', 'CCCCYYCCCC', 'CCCCCCCCCC'];
const GEM = ['.BBB.', 'BWBBB', '.BBB.', '..B..'];
const SNAIL = ['...VVV....', '..VPPPV...', '..VPVPV.E.', '..VPPPV.T.', 'TTTTTTTTT.'];
const BABY = ['.O..O.', 'O.OO.O', '.EOOE.', 'OOOOOO', '.K..K.'];

export default [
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
];
