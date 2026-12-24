// Everyday life: naps, snacks, chores.

import { art, rect, set, line, GROUND } from '../../sprite.js';
import { front, frame, wave, bothClaws, dots, floaters } from '../kit.js';

const ZED = ['BBBB', '..B.', '.B..', 'BBBB'];
const MUG = ['WWWWW..', 'WRRRWWW', 'WRRRW.W', 'WWWWWWW', '.WWW...'];
const PIZZA = ['YYYYYYY', 'CYRYYYC', '.YYYRY.', '.YRYYY.', '..YYY..', '...Y...'];
const CONE = ['..PP..', '.PPPP.', '.GGGG.', 'TTTTTT', '.TCTT.', '..TT..', '..TT..'];
const PHONE = ['DDD', 'DBD', 'DBD', 'DBD', 'DDD'];
const ENVELOPE = ['WWWWWWWWWW', 'WNWWWWWWNW', 'WWNWWWWNWW', 'WWWNRRNWWW', 'WWWWNNWWWW', 'WWWWWWWWWW'];
const HOURGLASS = ['CCCCC', '.YYY.', '..Y..', '..W..', '.WWW.', 'CCCCC'];

export default [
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
  { id: 'sneeze', label: 'Sneezing', ms: 2400, run(p, t) {
    if (t < 1100) { p.eyes = 'half'; p.mouth = 'wavy'; p.bob = -frame(t, 250); }
    else if (t < 1600) {
      p.eyes = 'closed'; p.mouth = 'open'; p.bob = 3; bothClaws(p, -2, -3, true);
      front(p, (b, f) => {
        for (let i = 0; i < 12; i++) set(b, f.cx - 12 + i * 2, f.top + 13 + ((i * 5) % 4) + (t - 1100) / 80, 'B');
      });
    } else p.mouth = 'flat';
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
  { id: 'hourglass', label: 'Waiting patiently', ms: 7000, say: 'waiting on a Future...', run(p, t) {
    p.lookY = -1; p.mouth = 'flat';
    p.eyes = t % 2400 > 1900 ? 'half' : 'open';
    p.legs = frame(t, 400) ? 'walk0' : 'stand';
    front(p, (b, f) => art(b, HOURGLASS, f.cx - 2, f.top - 9 - frame(t, 900)));
  } },
];
