// Short answers to a click. `spin` is kept for the double click, `startle` also wakes him up.

import { W, H, GROUND, rect, art, line, text } from '../sprite.js';
import { frame, wave, ramp, arc, front, happy, steps, flail, claws, bothClaws, squash, disc, spark, dots, hat, floaters } from './kit.js';
import { HEART } from './props.js';

const PALM = ['..KKK...KKK.', '.KOOOK.KOOOK', 'KOLOOK.KOOOK', 'KLOOOK.KOOOK', 'KLOOOKKKOOOK', 'KOOOOOOOOOOK', 'KOOOOOOOOOSK', 'KOOOOOOOOOSK', '.KOOOOOOOSK.', '..KSSSSSSK..', '...KKKKKK...'];
const POINTER = ['..EE....', '.EWWE...', '.EWWE...', '.EWWEEE.', '.EWWWWWE', 'EEWWWWWE', 'EWWWWWWE', '.EWWWWE.', '..EEEE..'];
const BOWLER = ['..DDDD..', '.DDDDDD.', '.RRRRRR.', 'DDDDDDDD'];
const NAVY = ['..WWWWWWWW..', '.WWWWYYWWWW.', '..WWWWWWWW..', '..EEEEEEEE..'];
const BLOOM = ['.PP.PP.', 'PPPPPPP', '.PYYYP.', 'PPPPPPP', '.PP.PP.'];
const BULB = ['.YYYYY.', 'YYYYYYY', 'YWYYYYY', 'YYYYYYY', '.YYYYY.', '..NNN..', '..NNN..'];
const STALK_EYE = ['.WWWW.', 'WWWWWW', 'WWEEWW', 'WWEEWW', 'WWWWWW', '.WWWW.'];
const TILTED = ['..RR....', '.RRRR...', 'YYRRRR..', '.YYYRR..', '..YYYY..', '...YY...'];

export default [
  { id: 'pet', label: 'Petted', ms: 1600, say: '*happy crab noises*', run(p, t) {
    p.eyes = 'happy'; p.blush = true; p.mouth = 'grin'; p.bob = frame(t, 160);
    floaters(p, t, HEART, { count: 3, period: 1200 });
  } },
  { id: 'startle', label: 'Startled', ms: 1200, say: 'eek!', run(p, t) {
    p.dy = arc(t / 600, 12); p.eyes = 'wide'; p.mouth = 'open'; bothClaws(p, 0, -7, true);
    p.legs = p.dy < 0 ? (frame(t, 100) ? 'flail0' : 'flail1') : 'stand';
  } },
  { id: 'giggle', label: 'Giggling', ms: 1500, say: 'hehe, that tickles', run(p, t) {
    p.dx = wave(t, 140, 1); p.eyes = 'happy'; p.mouth = 'open'; bothClaws(p, 3, 2, false);
  } },
  { id: 'pinch', label: 'Pinching back', ms: 1400, say: 'snip!', run(p, t) {
    p.eyes = 'angry'; p.mouth = 'flat'; bothClaws(p, 3 * frame(t, 140), -4, frame(t, 140) === 0);
  } },
  { id: 'spin', label: 'Spinning', ms: 900, say: 'wooo', run(p, t) {
    p.dy = arc(t / 900, 17); p.turn = Math.floor(ramp(t, 180, 720) * 4) % 4; p.legs = 'tuck';
  } },
  { id: 'greet', label: 'Introducing himself', ms: 2000, say: 'I\'m Ferris, the Rust crab!', run(p, t) {
    // one claw waves, the other points at himself
    p.clawR.y = -8 + wave(t, 420, 2); happy(p); p.blush = true;
    p.clawL.x = 8; p.clawL.y = 6 + frame(t, 250); p.clawL.open = false;
  } },
  { id: 'bashful', label: 'Bashful', ms: 1600, run(p, t) {
    p.blush = true; p.eyes = 'closed'; p.bob = 1; p.dx = wave(t, 800, 2);
    bothClaws(p, 9, 3, false);
    front(p, (b, f) => { for (const x of [-9, 6]) rect(b, f.cx + x, f.top + 7, 3, 2, 'P'); });
  } },
  { id: 'bow', label: 'Taking a bow', ms: 1700, run(p, t) {
    // hat off, one claw across his front
    const low = Math.min(ramp(t, 0, 350), ramp(t, 1700, 1350));
    p.bob = Math.round(4 * low); p.eyes = low > 0.5 ? 'closed' : 'open'; p.mouth = 'none';
    p.clawR.x = Math.round(9 * low); p.clawR.y = Math.round(3 * low); p.clawR.open = false;
    p.clawL.y = -Math.round(11 * low); p.clawL.open = false; p.clawL.x = 1;
    front(p, (b, f) => {
      if (low === 1) art(b, BOWLER, f.cx - 21, f.top - 14);
      else art(b, BOWLER, f.cx - 4 - Math.round(17 * low), f.top - 3 - Math.round(11 * low));
    });
  } },
  { id: 'salute', label: 'Saluting', ms: 1400, run(p, t) {
    hat(p, NAVY);
    if (t < 150 || t > 1250) return;
    p.clawR.x = 9; p.clawR.y = -4; p.clawR.open = false; p.clawL.y = 5; p.clawL.x = 2;
    p.mouth = 'flat'; p.bob = -1;
  } },
  { id: 'raspberry', label: 'Blowing a raspberry', ms: 1400, run(p, t) {
    p.eyes = 'closed'; p.mouth = 'none';
    bothClaws(p, 3, -6 + frame(t, 140) * 2, frame(t, 140) === 0);
    front(p, (b, f) => {
      rect(b, f.cx - 4, f.top + 8, 8, 1, 'E'); rect(b, f.cx - 3, f.top + 9, 6, 4 + frame(t, 80), 'P'); rect(b, f.cx - 0.5, f.top + 9, 1, 3, 'R');
      dots(b, 8, ['W', 'B'], (i) => { const far = 5 + ((t / 35 + i * 3) % 9); return [f.cx + (i % 2 ? far : -far), f.top + 8 + (i % 4) * (far / 8)]; });
    });
  } },
  { id: 'flex', label: 'Flexing', ms: 1600, run(p, t) {
    const pump = frame(t, 260);
    p.eyes = 'angry'; p.mouth = 'grin';
    bothClaws(p, 4, -8 - pump, false);
    front(p, (b, f) => {
      for (const side of [-1, 1]) {
        disc(b, f.cx - 0.5 + side * 13.5, f.top + 3, 2 + pump, 'O');
        line(b, f.cx - 0.5 + side * 12.5, f.top + 1, f.cx - 0.5 + side * 14.5, f.top + 1, 'L');
      }
    });
  } },
  { id: 'highfive', label: 'High five', ms: 1300, run(p, t) {
    // his claw meets the mouse pointer
    const up = ramp(t, 0, 350);
    const hit = up === 1;
    p.clawR.hidden = true; p.mouth = 'open'; p.eyes = hit ? 'happy' : 'open'; p.lookX = 1; p.lookY = -1;
    p.clawL.x = 1; p.dx = hit && t < 450 ? -1 : 0;
    front(p, (b, f) => {
      const y = f.top + 2 - Math.round(up * 14);
      line(b, f.cx + 9, f.top + 7, f.cx + 8, y + 9, 'O'); line(b, f.cx + 10, f.top + 7, f.cx + 9, y + 9, 'S');
      art(b, PALM, f.cx + 2, y);
      const back2 = hit ? Math.min(5, Math.floor((t - 350) / 120)) : Math.round((1 - up) * 8);
      art(b, POINTER, f.cx + 12 + Math.min(1, back2), y + 1 - back2);
      if (hit && t < 900) for (const [x0, y0, x1, y1] of [[12, -2, 12, -5], [8, -2, 6, -4], [17, -1, 19, -3]]) line(b, f.cx + x0, y + y0, f.cx + x1, y + y1, 'Y');
    });
  } },
  { id: 'squish', label: 'Wobbling like jelly', ms: 1400, run(p, t) {
    squash(p, Math.cos(t / 75) * 0.38 * (1 - t / 1400));
    bothClaws(p, 5, 3);
    p.eyes = t < 700 ? 'closed' : 'happy';
  } },
  { id: 'puff', label: 'Puffing himself up', ms: 1700, run(p, t) {
    const air = t < 1100 ? ramp(t, 0, 700) : 1 - ramp(t, 1100, 1350);
    p.squash = { wide: 1 + air * 0.35, tall: 1 + air * 0.5 };
    bothClaws(p, 6, 2, false);
    p.eyes = t < 1100 ? 'wide' : 'half'; p.mouth = t < 1100 ? 'flat' : 'open'; p.blush = t < 1100;
    if (t > 1100) front(p, (b, f) => dots(b, 9, ['W', 'N'], (i) => [f.cx - 8 + ((i * 7) % 17), f.top + 6 - ((t - 1100) / 40) * (0.4 + (i % 3) * 0.3)]));
  } },
  { id: 'shell', label: 'Hiding in his shell', ms: 1700, run(p, t) {
    if (t > 1500) return;
    p.clawL.hidden = p.clawR.hidden = true; p.legs = 'tuck'; p.dy = 2; p.eyes = 'none'; p.mouth = 'none';
    front(p, (b, f) => {
      rect(b, f.cx - 9, f.top + 3, 18, 6, 'K');
      // two eyes in the dark, first one, then both
      if (t > 500) rect(b, f.cx - 6, f.top + 5, 3, 2, 'W');
      if (t > 900) rect(b, f.cx + 3, f.top + 5, 3, 2, 'W');
    });
  } },
  { id: 'starstruck', label: 'Starstruck', ms: 1500, run(p, t) {
    p.eyes = 'star'; p.mouth = 'open'; p.dx = wave(t, 120, 1);
    bothClaws(p, 6, 2, false);
    front(p, (b, f) => { for (let i = 0; i < 4; i++) if (frame(t + i * 130, 260)) spark(b, f.cx - 16 + i * 10, f.top - 6 - (i % 2) * 5, i % 2 ? 'W' : 'Y'); });
  } },
  { id: 'bellydrum', label: 'Drumming on his belly', ms: 1500, run(p, t) {
    const beat = frame(t, 130);
    bothClaws(p, 9, 6, false);
    p.clawL.y = beat ? 7 : 4; p.clawR.y = beat ? 4 : 7;
    p.bob = frame(t, 260); happy(p);
    front(p, (b, f) => { for (const side of [-1, 1]) for (let i = 0; i < 2; i++) if ((side > 0) === (beat === 1)) line(b, f.cx + side * (15 + i * 3), f.top + 4 - i, f.cx + side * (15 + i * 3), f.top + 8 + i, 'Y'); });
  } },
  { id: 'popper', label: 'Popping confetti', ms: 1700, run(p, t) {
    const pop = t > 450;
    p.clawR.x = 3; p.clawR.y = pop ? -4 : 0; p.clawR.open = false;
    p.eyes = pop ? 'happy' : 'closed'; p.mouth = pop ? 'open' : 'flat';
    front(p, (b, f) => {
      art(b, TILTED, f.cx + 9, f.top - 6 + (pop ? 0 : 4), { flip: true });
      if (pop) dots(b, 24, ['R', 'Y', 'G', 'B', 'V', 'P'], (i) => {
        // out in a fan, then down
        const u = (t - 450) / 1250;
        const angle = Math.PI * (1.05 + ((i * 7) % 24) / 55);
        const far = (9 + ((i * 11) % 24)) * Math.min(1, u * 3);
        return [f.cx + 8 + Math.cos(angle) * far, Math.min(GROUND, f.top - 6 + Math.sin(angle) * far * 0.8 + u * u * 26)];
      });
    });
  } },
  { id: 'flower', label: 'A flower for you', ms: 1700, run(p, t) {
    const out = ramp(t, 100, 450);
    p.blush = true; p.eyes = t > 450 ? 'happy' : 'open'; p.lookX = 1;
    p.clawR.x = 4; p.clawR.y = 5 - Math.round(out * 5); p.clawR.open = false;
    if (out) front(p, (b, f) => {
      const y = f.top + 4 - out * 12;
      line(b, f.cx + 15, y + 4, f.cx + 15, f.top + 5, 'G'); rect(b, f.cx + 16, y + 7, 2, 1, 'G');
      art(b, BLOOM, f.cx + 12, y);
    });
  } },
  { id: 'puzzled', label: 'Puzzled', ms: 1500, run(p, t) {
    p.lookX = frame(t, 500, 3) - 1; p.lookY = -1; p.mouth = 'wavy';
    p.clawR.x = 9; p.clawR.y = -7 + frame(t, 160); p.clawR.open = false; // scratches his head
    front(p, (b, f) => text(b, '?', f.cx - 9, f.top - 9 - frame(t, 300), 'Y'));
  } },
  { id: 'shock', label: 'Static shock', ms: 1000, run(p, t) {
    if (t > 800) { p.eyes = 'dizzy'; return; }
    p.eyes = 'wide'; p.mouth = 'wavy'; bothClaws(p, 1, -6); p.dx = wave(t, 80, 1); flail(p, t, 60);
    if (frame(t, 200)) p.tint = { O: 'D', S: 'E', L: 'D', K: 'W' };
    front(p, (b, f) => {
      for (const side of [-1, 1]) {
        const x = f.cx - 0.5 + side * 14.5;
        const kink = frame(t, 100) ? 2 : -2;
        line(b, x, f.top - 10, x + kink, f.top - 7, 'Y'); line(b, x + kink, f.top - 7, x - kink, f.top - 5, 'Y'); line(b, x - kink, f.top - 5, x, f.top - 2, 'Y');
      }
    });
  } },
  { id: 'glitch', label: 'Glitching', ms: 1200, run(p, t) {
    if (t > 1000) return;
    p.eyes = 'wide'; p.mouth = 'flat'; p.clawL.x = p.clawR.x = 5;
    if (frame(t, 200) === 0) p.tint = { O: 'B', S: 'V', L: 'W' };
    // slices of him slip sideways
    const step = Math.floor(t / 100);
    front(p, (b, f) => {
      for (let y = f.top - 2; y < GROUND; y++) {
        const slip = [0, 4, 0, -3, 0, -5, 2][(Math.floor((y - f.top + 2) / 3) + step * 3) % 7];
        if (!slip) continue;
        const row = b.slice(y * W, (y + 1) * W);
        for (let x = 0; x < W; x++) b[y * W + x] = row[x - slip] ?? 0;
      }
    });
  } },
  { id: 'vanish', label: 'Vanishing act', ms: 1700, run(p, t) {
    const seen = t < 700 ? 1 - ramp(t, 150, 600) : ramp(t, 1100, 1550);
    p.eyes = t < 800 ? 'closed' : 'happy';
    // fewer and fewer of his pixels are left
    if (seen < 1) front(p, (b, f) => {
      for (let i = 0; i < W * H; i++) if (Math.abs(Math.sin(i * 12.9898) * 43758.5) % 1 >= seen) b[i] = 0;
      if (t > 450 && t < 1300) dots(b, 7, ['Y', 'W', 'V'], (i) => [f.cx - 14 + ((i * 11 + Math.floor(t / 120) * 5) % 29), f.top - 3 + ((i * 5 + Math.floor(t / 120) * 3) % 17)]);
    });
  } },
  { id: 'faint', label: 'Playing dead', ms: 1700, run(p, t) {
    if (t < 250) { p.eyes = 'wide'; p.mouth = 'open'; claws(p, -5); return; }
    if (t > 1450) { p.eyes = 'half'; p.bob = 2; return; }
    p.turn = 2; p.dy = 1; p.eyes = t > 1000 && t < 1300 ? 'open' : 'dizzy'; p.mouth = 'tongue';
    p.legs = t < 500 && frame(t, 80) ? 'flail0' : 'stand';
  } },
  { id: 'jig', label: 'Dancing a jig', ms: 1600, run(p, t) {
    steps(p, t, 90); happy(p);
    p.dy = -Math.abs(wave(t, 360, 3)); p.dx = wave(t, 720, 2);
    p.clawL.x = p.clawR.x = 5; p.clawL.y = p.clawR.y = 4; p.clawL.open = p.clawR.open = false; // claws on his hips
  } },
  { id: 'steam', label: 'Letting off steam', ms: 1700, run(p, t) {
    p.eyes = 'angry'; p.mouth = 'flat'; bothClaws(p, 2, 3, false); p.bob = frame(t, 120);
    if (t > 200) p.tint = { O: '#d8142a', S: '#980c1c', L: '#ff6a6a' };
    if (t > 350) front(p, (b, f) => {
      for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
        const u = ((t - 350 + i * 200) % 600) / 600;
        disc(b, f.cx + side * (7 + u * 9), f.top - 2 - u * 10, 1 + Math.round(u), u > 0.6 ? 'N' : 'W');
      }
    });
  } },
  { id: 'nope', label: 'Nope', ms: 1300, run(p, t) {
    // claws crossed, head shaking
    p.eyes = 'closed'; p.mouth = 'none'; p.dx = wave(t, 320, 2);
    p.clawL.hidden = p.clawR.hidden = true;
    front(p, (b, f) => {
      for (let i = 0; i < 3; i++) { line(b, f.cx - 11, f.top + 8 + i, f.cx + 7, f.top + 13 + i, i < 2 ? 'L' : 'K'); line(b, f.cx + 10, f.top + 8 + i, f.cx - 8, f.top + 13 + i, i < 2 ? 'L' : 'K'); }
      if (frame(t, 260) === 0) for (const side of [-1, 1]) for (const thick of [0, 1]) line(b, f.cx - 4 * side + thick, f.top - 12, f.cx + 4 * side + thick, f.top - 4, 'R');
    });
  } },
  { id: 'goggle', label: 'Eyes on stalks', ms: 1400, run(p, t) {
    const out = Math.round(Math.min(ramp(t, 100, 250), ramp(t, 1300, 1050)) * 9) + (t > 250 && t < 700 ? wave(t, 150, 1) : 0);
    p.eyes = 'none'; p.mouth = 'open'; claws(p, -3);
    front(p, (b, f) => {
      for (const x of [-8, 2]) {
        rect(b, f.cx + x + 2, f.top + 6 - out, 2, out + 1, 'S');
        art(b, STALK_EYE, f.cx + x, f.top + 2 - out);
      }
    });
  } },
  { id: 'tiptoe', label: 'Standing tall', ms: 1500, run(p, t) {
    const up = Math.min(ramp(t, 0, 300), ramp(t, 1500, 1200));
    p.squash = { wide: 1 - up * 0.2, tall: 1 + up * 0.55 };
    p.lookY = -1; p.lookX = frame(t, 350) ? 1 : -1; claws(p, 3);
  } },
  { id: 'idea', label: 'Bright idea', ms: 1600, run(p, t) {
    const lit = t > 450;
    if (lit) { happy(p); p.clawR.y = -8; p.clawR.open = false; } else { p.lookY = -1; p.mouth = 'flat'; }
    front(p, (b, f) => {
      const y = f.top - 13;
      art(b, BULB, f.cx - 4, y, lit ? {} : { swap: { Y: 'N' } });
      if (lit && frame(t, 220) === 0) for (const [x0, y0, x1, y1] of [[-7, 2, -9, 2], [6, 2, 8, 2], [-6, -2, -8, -4], [5, -2, 7, -4], [-1, -3, -1, -5]]) line(b, f.cx + x0, y + y0, f.cx + x1, y + y1, 'Y');
    });
  } },
];
