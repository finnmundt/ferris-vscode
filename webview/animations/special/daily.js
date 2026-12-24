// Everyday life: naps, snacks, chores.

import { GROUND, set, rect, art, line } from '../../sprite.js';
import { frame, wave, part, ramp, front, happy, steps, flail, grip, bothClaws, disc, dots, floaters } from '../kit.js';
import { ZED, broom } from '../props.js';

const MUG = ['WWWWW..', 'WRRRWWW', 'WRRRW.W', 'WWWWWWW', '.WWW...'];
const PIZZA = ['CCCCCCCCC', 'YYYYYYYYY', 'YRRYYYRRY', '.RRYYYRR.', '.YYYRYYY.', '..YRRRY..', '...YRY...', '....Y....'];
const CONE = ['TTTTTT', '.TCTT.', '..TT..', '..TT..'];
const SCOOP = ['..PP..', '.PWPP.', '.PPPP.'];
const FEATHER = ['....BB', '..BBVB', '.BBVB.', '.BVB..', '.VB...', 'V.....'];
const BEE = ['..WW..', 'YCYCY.', 'YCYCYE', '.CYC..'];
const TISSUE = ['.WWW..WWW.', 'WWWWWWWWWW', 'WWNWWWWNWW', '.WWWNNWWW.', '..WWWWWW..'];
const RECEIVER = ['.RRRR', 'RRRRR', 'RR...', 'RR...', 'RR...', 'RR...', 'RRRRR', '.RRRR'];
const ENVELOPE = ['WWWWWWWWWW', 'WNWWWWWWNW', 'WWNWWWWNWW', 'WWWNRRNWWW', 'WWWWNNWWWW', 'WWWWWWWWWW'];
const SAND = [
  ['CCCCC', 'YYYYY', '.YYY.', '..Y..', '.W.W.', 'W...W', 'CCCCC'],
  ['CCCCC', 'W...W', '.YYY.', '..Y..', '.WYW.', 'WYYYW', 'CCCCC'],
  ['CCCCC', 'W...W', '.W.W.', '..W..', '.YYY.', 'YYYYY', 'CCCCC'],
];

export default [
  { id: 'sleep', label: 'Sleeping', ms: 7000, run(p, t) {
    p.eyes = 'closed';
    p.mouth = frame(t, 1100) ? 'open' : 'flat';
    p.bob = 2 + frame(t, 1100);
    p.legs = 'tuck';
    p.dy = 2;
    bothClaws(p, 1, 3, false);
    floaters(p, t, ZED, { period: 2400, spread: 8, rise: 18 });
  } },
  { id: 'yawn', label: 'Yawning in a bee', ms: 5000, run(p, t) {
    const yawning = t > 900 && t < 2700;
    p.eyes = 'half'; p.mouth = 'flat';
    if (yawning) { p.eyes = 'closed'; p.mouth = 'none'; p.bob = -1; bothClaws(p, -1, -8, true); }
    if (t >= 2700 && t < 3900) { p.eyes = t < 3500 ? 'wide' : 'crossed'; p.blush = true; p.bob = frame(t, 200); }
    if (t >= 3900) { p.mouth = 'open'; p.eyes = 'happy'; }
    front(p, (b, f) => {
      if (yawning) { disc(b, f.cx - 1, f.top + 8, 3, 'E'); rect(b, f.cx - 2, f.top + 9, 3, 2, 'R'); }
      if (t >= 2700 && t < 3900) return;
      // buzzing about, then drawn into the mouth; at the end it gets away
      const inside = t < 2700 ? ramp(t, 1700, 2600) : 1 - ramp(t, 3900, 4700);
      const x = f.cx + 22 * (1 - inside) + wave(t, 300, 2) * (1 - inside);
      const y = f.top - 8 + 16 * inside + wave(t, 470, 2) * (1 - inside);
      art(b, frame(t, 60) ? BEE : BEE.slice(1), x - 2, y - 2 + (frame(t, 60) ? 0 : 1), { flip: t < 2700 });
      if (yawning) dots(b, 6, ['W'], (i) => { const u = 1 - part(t + i * 130, 780); return [f.cx + (6 + (i % 3) * 5) * u * (i % 2 ? 1 : -1), f.top + 8 - 9 * u]; });
    });
  } },
  { id: 'sneeze', label: 'A feather and a sneeze', ms: 4600, run(p, t) {
    const blown = ramp(t, 2000, 2300);
    if (t < 1200) { p.lookX = wave(t, 1200, 1); p.lookY = -1; }
    else if (t < 2000) { p.eyes = 'crossed'; p.mouth = 'wavy'; p.bob = -frame(t, 200); }
    else if (t < 2700) { p.eyes = 'closed'; p.mouth = 'open'; p.dx = -Math.round(8 * blown); p.bob = 2; bothClaws(p, -1, -5, true); flail(p, t, 90); }
    else { p.dx = -Math.round(8 * (1 - ramp(t, 2900, 3300))); p.eyes = t < 3300 ? 'dizzy' : 'closed'; p.clawR.x = t > 3300 ? 9 : 0; p.clawR.y = t > 3300 ? 2 : 0; }
    front(p, (b, f) => {
      if (t < 2700) art(b, FEATHER, f.cx - 2 + (t < 1200 ? wave(t, 1200, 7) : 0) + blown * 26, t < 1200 ? f.top - 18 + t / 60 : f.top + 2 - blown * 14);
      if (blown && t < 2700) dots(b, 34, ['B', 'W'], (i) => {
        const far = (4 + ((i * 7) % 26)) * ramp(t, 2000, 2400);
        return [f.cx + 4 + far, Math.min(GROUND, f.top + 9 + ((i % 7) - 3) * (far / 12) + ramp(t, 2300, 2700) * 6)];
      });
      if (t > 3300) art(b, TISSUE, f.cx - 5, f.top + 7 - frame(t, 150));
    });
  } },
  { id: 'coffee', label: 'One coffee too many', ms: 5600, say: 'compiling... coffee time', run(p, t) {
    const wired = t > 3600;
    const sip = !wired && frame(t, 900) === 1;
    grip(p, sip ? 1 : 3);
    p.clawR.x = sip ? 7 : 2;
    p.eyes = sip ? 'closed' : 'open';
    if (wired) { p.eyes = 'wide'; p.mouth = 'grin'; p.dx = frame(t, 60) ? 1 : -1; p.clawL.y = -4 + frame(t, 90) * 3; steps(p, t, 60); }
    front(p, (b, f) => {
      art(b, MUG, sip ? f.cx + 3 : f.cx + 13, sip ? f.top + 7 : f.top + 4);
      if (!sip) dots(b, 4, ['N'], (i) => [f.cx + 15 + wave(t + i * 200, 500, 1), f.top + 2 - i]);
      if (wired) for (const [x, y] of [[-14, -4], [-5, -8], [5, -8], [13, -4]]) if (frame(t + x * 40, 120)) line(b, f.cx + x, f.top + y, f.cx + x * 1.3, f.top + y - 4, 'Y');
    });
  } },
  { id: 'pizza', label: 'Pizza slice', ms: 6000, run(p, t) {
    const bites = Math.min(5, Math.floor(t / 900));
    p.clawR.x = 5; grip(p, 3);
    p.eyes = 'happy';
    p.mouth = bites < 5 && frame(t, 220) ? 'open' : 'grin';
    front(p, (b, f) => bites < 5 && art(b, PIZZA.slice(0, 8 - bites), f.cx + 5, f.top + 5));
  } },
  { id: 'icecream', label: 'Losing the ice cream', ms: 6200, run(p, t) {
    const falls = ramp(t, 3000, 3500);
    const lick = !falls && frame(t, 600);
    p.clawR.x = 3; grip(p, 0);
    p.blush = !falls;
    p.mouth = lick ? 'tongue' : 'smile';
    p.eyes = lick ? 'closed' : 'open';
    if (falls) { p.lookX = 1; p.lookY = t < 4700 ? 1 : 0; p.mouth = 'wavy'; p.eyes = t < 3900 ? 'wide' : 'open'; }
    if (t > 5000) { p.clawR.x = 6; p.clawR.y = 3; p.eyes = 'happy'; p.mouth = frame(t, 180) ? 'open' : 'smile'; }
    front(p, (b, f) => {
      const [x, y] = [f.cx + 14 - p.clawR.x, f.top + 6 + p.clawR.y];
      if (t < 5700) art(b, CONE, x, y);
      if (falls < 1) art(b, SCOOP, x + falls * 9, y - 3 + falls * falls * (GROUND - y));
      else { rect(b, f.cx + 17, GROUND - 1, 10, 1, 'P'); rect(b, f.cx + 19, GROUND - 2, 6, 1, 'P'); set(b, f.cx + 21, GROUND - 3, 'W'); }
      if (falls && t > 3700 && t < 4900) rect(b, f.cx - 8, f.top + 8 + ((t / 90) % 6), 1, 2, 'B');
    });
  } },
  { id: 'phone', label: 'Taking a call', ms: 6500, say: 'yes, it compiles. why?', sayAt: 1500,
    path: (u) => ({ x: 0.5 + 0.35 * Math.sin(u * Math.PI * 2), y: 0 }),
    run(p, t) {
      p.clawL.x = 3; p.clawL.y = 1; p.clawL.open = false;
      p.clawR.y = -4 + wave(t, 900, 3);
      steps(p, t, 260);
      p.mouth = frame(t, 230) ? 'open' : 'flat';
      p.lookY = -1;
      front(p, (b, f) => {
        art(b, RECEIVER, f.cx - 14, f.top + 1);
        for (let i = 0; i < 10; i++) set(b, f.cx - 13 + frame(i, 1), f.top + 9 + i / 2, 'R');
        if (frame(t, 230)) for (const [x, y] of [[4, 7], [5, 9], [4, 11]]) rect(b, f.cx + x, f.top + y, 3, 1, 'W');
      });
    } },
  { id: 'mail', label: 'You got mail', ms: 6000, run(p, t) {
    const open = t > 2600;
    bothClaws(p, 4, 4);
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
      grip(p, 1); p.lookX = 1; p.lookY = 1;
      steps(p, t, 250);
      front(p, (b, f) => {
        broom(b, f, swing);
        dots(b, 8, ['N', 'T'], (i) => [f.cx + 22 + swing + ((i * 3 + t / 60) % 5), GROUND - 1 - (i % 4)]);
      });
    } },
  { id: 'hourglass', label: 'Waiting for ages', ms: 7000, say: 'waiting on a Future...', run(p, t) {
    // so long that he grows a beard; when the sand is through, it drops off
    const done = t > 5600;
    grip(p, -3); p.lookX = 1; p.lookY = -1; p.mouth = 'none';
    p.eyes = t % 2400 > 1700 ? 'half' : 'open';
    p.legs = frame(t, 300) ? 'walk0' : 'stand';
    if (done) { happy(p); p.clawL.y = -7; p.legs = 'stand'; }
    front(p, (b, f) => {
      art(b, SAND[Math.min(2, Math.floor(t / 1900))], f.cx + 14, f.top - 8);
      const long = done ? 9 : Math.floor(ramp(t, 900, 5200) * 9);
      const drop = done ? ((t - 5600) / 45) ** 1.3 : 0;
      for (let y = 0; y < long; y++) {
        const half = y < 2 ? 5 : Math.max(1, 6 - Math.ceil(y / 1.6));
        if (f.top + 8 + y + drop < GROUND) rect(b, f.cx - half, f.top + 8 + y + drop, half * 2, 1, (y + half) % 4 ? 'W' : 'T');
      }
    });
  } },
];
