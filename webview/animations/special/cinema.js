// Romance, comedy, musicals and silent films.

import { W, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, arc, part, front, back, happy, claws, disc, dots, spark, steps, grip } from '../kit.js';
import { GEAR, HEART } from '../props.js';
import { mini, tiny, wear } from '../crew.js';
import { scene, shape, oval, ring, panel, moon, stars, sea, rain, smoke, bricks } from '../scenery.js';

const MINI_HEART = ['R.R', 'RRR', '.R.'];
const BOWLER = ['..DDDDD..', '..DDDDD..', 'DDDDDDDDD'];
const STETSON = ['..CCCCC..', '..CCCCC..', 'CCCCCCCCC'];

export default [
  { id: 'shipbow', label: 'Arms wide at the bow', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const roll = wave(t, 2300, 1);
      disc(b, 13, 33, 10, '#ff9e5e'); disc(b, 13, 33, 8, 'Y');
      rect(b, 0, 34, 64, 14, '#2a5f9e'); for (let i = 0; i < 6; i++) rect(b, 8 - i + (frame(t + i * 300, 700) ? 1 : 0), 35 + i * 2, 9 + i, 1, i % 2 ? '#ff9e5e' : 'Y'); // the sun in the water
      const y = 28 + roll;
      shape(b, 'D', 21, y, 63, y - 3, 63, 48, 33, 48); shape(b, 'M', 31, 43, 63, 41, 63, 48, 33, 48); line(b, 21, y, 63, y - 3, 'W'); line(b, 21, y + 1, 63, y - 2, 'N');
      for (let i = 0; i < 4; i++) disc(b, 40 + i * 7, y + 8, 1, 'Y');
      for (let x = 47; x < 63; x += 5) rect(b, x, y - 8, 1, 6, 'W'); line(b, 46, y - 8, 63, y - 9, 'W');
      const open = ramp(t, 1200, 1900);
      // the second one stands right behind and holds on
      mini(b, 41, y - 3, { color: 'B', eyes: 'happy', mouth: 'smile', l: 2, r: 0, lx: 2, rx: 1, look: -1 });
      mini(b, 28, y - 1, { eyes: open ? 'happy' : 'closed', mouth: open ? 'open' : 'smile', l: open ? -3 : 2, r: open ? -4 : 2, lx: open ? -2 : 2, rx: open ? 0 : 2 });
      if (t > 2600) for (let i = 0; i < 2; i++) { const u = part(t + i * 1200, 2400); art(b, MINI_HEART, 34 + wave(t + i * 500, 900, 2), y - 15 - u * 10); }
      sea(b, t, 44); dots(b, 12, ['W', 'A'], (i) => [25 + ((i * 5) % 13), 45 - ((t / 50 + i * 3) % 7)]);
    });
  } },
  { id: 'iceberg', label: 'Meeting an iceberg', ms: 7500, run(p, t) {
    p.clip = true;
    scene(p, t, 7500, (b) => {
      const u = ramp(t, 0, 2700);
      const tilt = ramp(t, 3300, 5200);
      const down = ramp(t, 4400, 7000);
      stars(b, t, 14, 0, 0, 64, 20);
      const a = -tilt * 0.75;
      const [ox, oy] = [3 + u * 15 + 11, 38 + down * 27];
      const ship = (dx, dy, w, h, c) => { for (let i = 0; i < w; i += 0.6) for (let j = 0; j < h; j += 0.6) { const [px, py] = [dx + i, dy + j]; set(b, ox + Math.cos(a) * -px - Math.sin(a) * py * -1, oy - Math.sin(a) * -px * -1 + Math.cos(a) * py, c); } };
      ship(-13, 0, 27, 3, 'E'); ship(-12, 3, 25, 2, 'M'); ship(-9, -3, 19, 3, 'W'); ship(-6, -5, 12, 2, 'W'); for (let i = 0; i < 6; i++) ship(-8 + i * 3, -2, 1, 1, 'Y');
      for (const x of [-5, 0, 5]) { ship(x, -10, 3, 5, 'O'); ship(x, -11, 3, 2, 'E'); }
      if (t < 4200) for (const x of [-3, 6]) smoke(b, t, ox + x, 26, { color: 'N', rise: 10, drift: -4, size: 1 });
      if (t > 2700 && t < 3300) { for (let i = 0; i < 9; i++) spark(b, 39 + (i % 3) * 2, 34 + (i * 5) % 8, 'W'); }
      shape(b, 'A', 38, 48, 42, 30, 47, 24, 50, 12, 55, 20, 58, 32, 63, 48); shape(b, 'W', 42, 48, 45, 31, 50, 14, 52, 26, 50, 48); shape(b, '#6fc3df', 55, 48, 54, 22, 58, 32, 63, 48);
      sea(b, t, 41, 0, 64, '#1f5c94');
      if (t > 5200) { const x = 27; const y = 43 + wave(t, 900, 1); rect(b, x - 8, y, 17, 2, 'C'); mini(b, x, y - 1, { eyes: 'open', mouth: 'flat', l: 1, r: 1, lx: 2, rx: 2, step: null }); if (frame(t, 200)) dots(b, 3, ['A'], (i) => [x - 4 + i * 4, y - 11]); }
    });
  } },
  { id: 'singingrain', label: 'Singing in the rain', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      rain(b, t, 'B', 26);
      rect(b, 40, 12, 2, 36, 'D'); rect(b, 38, 46, 6, 2, 'D'); rect(b, 38, 11, 6, 1, 'D'); shape(b, 'Y', 38, 10, 44, 10, 43, 4, 39, 4); rect(b, 38, 3, 7, 1, 'D');
      const swing = t > 1800 && t < 5200;
      const splash = !swing && t % 500 < 200;
      const [x, y] = swing ? [33 + wave(t, 1700, 1), 30] : [t < 1800 ? 21 + ramp(t, 0, 1800) * 9 : 34 - ramp(t, 5200, 7000) * 12, 47 - (frame(t, 250) ? 2 : 0)];
      mini(b, x, y, { eyes: 'happy', mouth: 'open', l: swing ? -4 : -3, r: swing ? 0 : -2 + frame(t, 250) * 3, rx: swing ? -1 : 0, step: frame(t, 250) });
      wear(b, x, y, ['..CCCCC..', '..TTTTT..', 'CCCCCCCCC']);
      const [ux, uy] = [x - 11, y - 15];
      line(b, ux + 3, uy + 5, ux, uy - 5, 'C'); shape(b, 'V', ux - 9, uy - 3, ux + 8, uy - 6, ux + 4, uy - 11, ux - 2, uy - 12, ux - 7, uy - 9); for (const k of [-9, -5, -1, 3, 7]) set(b, ux + k, uy - 2 - (k + 9) / 6, 'V'); line(b, ux - 4, uy - 9, ux - 6, uy - 4, 'P'); line(b, ux + 1, uy - 10, ux + 2, uy - 5, 'P');
      for (const [px, w] of [[6, 11], [47, 13], [25, 9]]) { rect(b, px, 47, w, 1, 'B'); set(b, px + ((t / 200) % w), 47, 'W'); }
      if (splash) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) set(b, x + s * (7 + i), 46 - ((i * 3) % 5), i % 2 ? 'B' : 'W');
      for (let i = 0; i < 2; i++) { const u = part(t + i * 900, 1800); art(b, ['.VV', '.V.', 'VV.'], 47 + i * 7 + wave(t + i * 300, 800, 1), 30 - u * 20); }
    });
  } },
  { id: 'spaghetti', label: 'One noodle for two', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const near = ramp(t, 1500, 4300);
      const kiss = t > 4400;
      stars(b, t, 9, 0, 0, 64, 14);
      const left = 13 + near * 9;
      const right = 50 - near * 9;
      mini(b, left, 36, { eyes: kiss ? 'closed' : 'open', mouth: 'flat', look: 1, l: 1, r: 2, rx: 3, lx: 1, step: null });
      mini(b, right, 36, { color: 'P', eyes: kiss ? 'closed' : 'open', mouth: 'flat', look: -1, l: 2, r: 1, lx: 3, rx: 1, step: null }); rect(b, right + 1, 26, 3, 2, 'R');
      const [x0, x1] = [left + 6, right - 6];
      if (x1 - x0 > 2) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0); set(b, x, 34 + Math.sin(u * Math.PI) * (1 + (1 - near) * 1.5), 'Y'); }
      if (kiss) for (let i = 0; i < 3; i++) { const u = part(t + i * 700, 2100); art(b, i ? MINI_HEART : HEART, 29 + ((i * 5) % 8) + wave(t + i * 400, 900, 1), 24 - u * 20); }
      shape(b, 'W', 6, 38, 57, 38, 60, 48, 3, 48); for (let x = 5; x < 59; x += 6) for (let y = 39; y < 48; y += 4) rect(b, x + ((y - 39) % 8 ? 3 : 0), y, 3, 2, 'R'); rect(b, 5, 37, 54, 1, 'W');
      oval(b, 32, 37, 9, 2, '#dfe4ea'); oval(b, 32, 35.5, 6, 1.6, 'Y'); for (const [x, y] of [[29, 34], [34, 34], [32, 33]]) rect(b, x, y, 2, 2, 'M');
      rect(b, 52, 30, 3, 8, 'F'); rect(b, 53, 24, 1, 6, 'W'); rect(b, 53, 21 + frame(t, 170), 1, 3 - frame(t, 170), 'Y');
    });
  } },
  { id: 'longrun', label: 'He just kept running', ms: 8000, run(p, t) {
    scene(p, t, 8000, (b) => {
      const day = Math.floor(t / 2000);
      const road = (t / 25) % 12;
      if (day === 0) { disc(b, 52, 10, 5, 'Y'); shape(b, 'F', 0, 38, 14, 28, 30, 38, 46, 30, 63, 38); }
      if (day === 1) { shape(b, 'N', 0, 38, 12, 14, 24, 38); shape(b, 'D', 18, 38, 34, 18, 48, 38); shape(b, 'N', 40, 38, 54, 12, 63, 38); shape(b, 'W', 9, 20, 12, 14, 15, 20); shape(b, 'W', 51, 18, 54, 12, 57, 18); }
      if (day === 2) { disc(b, 14, 14, 6, '#ff7a4a'); shape(b, '#c9703a', 26, 38, 29, 16, 40, 16, 42, 38); shape(b, '#a85428', 48, 38, 50, 24, 57, 24, 60, 38); }
      if (day === 3) { stars(b, t, 16, 0, 0, 64, 28); moon(b, 49, 11, 6, 'W', 'N'); shape(b, 'I', 0, 38, 20, 26, 40, 38, 52, 32, 63, 38); }
      rect(b, 0, 38, 64, 10, '#5a5f68'); rect(b, 0, 38, 64, 1, 'W'); for (let i = -1; i < 6; i++) { const x = i * 12 - road + 12; for (let k = 0; k < 6; k++) if (x + k >= 0 && x + k < 64) set(b, x + k, 47, 'Y'); }
      const x = 44;
      const followers = day;
      for (let i = 0; i < followers; i++) tiny(b, 27 - i * 10, 45 - (frame(t + i * 70, 130) ? 1 : 0), ['B', 'G', 'V', 'P', 'Y'][i], { step: frame(t + i * 70, 130), down: frame(t + i * 70, 260) === 1 });
      const y = 46 - (frame(t, 130) ? 1 : 0);
      mini(b, x, y, { eyes: 'open', mouth: day > 1 ? 'none' : 'smile', step: frame(t, 130), l: frame(t, 260) ? -4 : 1, r: frame(t, 260) ? 1 : -4, look: 1 });
      if (day) { const long = day * 3 - 1; for (let i = 0; i < 9; i++) { const tall = Math.min(7, 2 + long * 0.7 - Math.abs(i - 4) * 0.9 + (i % 2)); if (tall > 0) rect(b, x - 4 + i, y - 3, 1, tall, i % 3 === 1 ? '#a8612a' : 'C'); } rect(b, x - 1, y - 2, 3, 1, 'E'); }
      rect(b, x - 4, y - 10, 9, 3, 'R'); rect(b, x - 1, y - 10, 3, 2, 'W'); rect(b, x - 4, y - 7, 14, 1, 'R'); if (day > 1) for (const k of [-6, 5]) rect(b, x + k, y - 6, 2, 5, 'C');
    });
  } },
  { id: 'cuecards', label: 'Saying it with cards', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      rect(b, 40, 3, 23, 45, 'M'); bricks(b, 40, 3, 23, 45); rect(b, 45, 12, 16, 36, '#fff1b0'); rect(b, 44, 11, 18, 1, 'W'); for (const x of [44, 61]) rect(b, x, 11, 1, 37, 'W');
      rect(b, 43, 45, 20, 3, 'N');
      for (let i = 0; i < 16; i++) set(b, (i * 11 + wave(t + i * 300, 1900, 1) + 1) % 39, (t / 90 + i * 13) % 47, 'W'); // it is snowing
      const n = Math.min(3, Math.floor(t / 1700));
      const flip = t % 1700 < 180 && n > 0 && t < 5300;
      mini(b, 53, 44, { color: 'P', eyes: n === 3 ? 'happy' : 'open', mouth: n > 1 ? 'smile' : 'flat', l: n === 3 ? -4 : 1, r: n === 3 ? -4 : 1, lx: 2, rx: 2, look: -1 });
      mini(b, 17, 47, { eyes: 'open', mouth: 'smile', l: -3, r: -3, lx: 1, rx: 1 });
      wear(b, 17, 47, ['.WWWWW.', 'RRRRRRR']);
      const y = flip ? 12 : 10;
      rect(b, 4, y, 27, 24, 'N'); rect(b, 5, y, 25, 23, 'W');
      if (n === 0) { text(b, 'TO', 14, y + 5, 'E'); text(b, 'ME', 14, y + 13, 'E'); }
      if (n === 1) { text(b, 'YOU', 12, y + 5, 'E'); text(b, 'ARE', 12, y + 13, 'E'); }
      if (n === 2) { text(b, '200', 12, y + 5, 'G'); text(b, 'OK', 14, y + 13, 'G'); }
      if (n === 3) { const big = ['.RRR.RRR.', 'RRRRRRRRR', 'RPPRRRRRR', 'RPRRRRRRR', '.RRRRRRR.', '..RRRRR..', '...RRR...', '....R....']; art(b, big, 13, y + 7 - frame(t, 300)); }
      if (n === 3) for (let i = 0; i < 2; i++) art(b, MINI_HEART, 34 + wave(t + i * 300, 800, 1), 30 - part(t + i * 700, 1400) * 22);
    });
  } },
  { id: 'boombox', label: 'A song under the window', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      stars(b, t, 9, 0, 0, 36, 18);
      const awake = t > 2600;
      rect(b, 40, 4, 24, 44, 'T'); for (let y = 8; y < 48; y += 5) rect(b, 40, y, 24, 1, '#c4b18b'); rect(b, 38, 2, 26, 3, 'M');
      rect(b, 45, 9, 15, 14, 'W'); rect(b, 46, 10, 13, 12, awake ? '#ffe9a8' : 'I'); if (!awake) rect(b, 52, 10, 1, 12, 'W');
      if (awake) mini(b, 52, 23, { color: 'P', eyes: t > 3600 ? 'happy' : 'open', mouth: t > 3600 ? 'open' : 'flat', l: t > 3600 ? -3 : 2, r: t > 3600 ? -3 : 2, lx: 3, rx: 3, look: -1, step: null }); rect(b, 44, 22, 17, 2, 'W');
      const beat = frame(t, 260);
      const x = 18;
      mini(b, x, 47, { eyes: 'open', mouth: 'flat', l: -7, r: -7, lx: 1, rx: 1, look: 1 });
      shape(b, '#b39c66', x - 5, 43, x - 1, 47, x - 6, 47); shape(b, '#b39c66', x + 5, 43, x + 1, 47, x + 6, 47);
      const y = 21 - beat;
      rect(b, x - 10, y, 21, 11, 'D'); rect(b, x - 10, y, 21, 2, 'N'); rect(b, x - 5, y - 2, 11, 1, 'N'); set(b, x - 6, y - 1, 'N'); set(b, x + 6, y - 1, 'N');
      for (const s of [-6, 6]) { disc(b, x + s, y + 6, 3, 'N'); disc(b, x + s, y + 6, beat ? 2 : 1, 'E'); } rect(b, x - 2, y + 4, 5, 3, 'E'); set(b, x - 1, y + 5, 'W'); set(b, x + 1, y + 5, 'W'); for (const i of [-2, 0, 2]) set(b, x + i, y + 9, 'R');
      for (let i = 0; i < 4; i++) { const u = part(t + i * 500, 2000); art(b, ['.BB', '.B.', 'BB.'], x + 8 + u * 22, y - 3 - Math.sin(u * 2.4) * 9 + wave(t + i * 200, 500, 1), { swap: { B: ['B', 'V', 'P', 'Y'][i] } }); }
    });
  } },
  { id: 'lift', label: 'The big lift', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const run = ramp(t, 900, 2200);
      const up = ramp(t, 2200, 2800) - ramp(t, 5300, 5800);
      for (const [x, c] of [[8, 'Y'], [32, 'P'], [56, 'A']]) { rect(b, x - 2, 0, 5, 3, 'D'); rect(b, x - 1, 3, 3, 1, c); shape(b, { Y: '#ffd23f2a', P: '#ff8fb12a', A: '#8fe9ff2a' }[c], x - 1, 4, x + 1, 4, x + (25 - x) * 0.6 + 6, 45, x + (25 - x) * 0.6 - 6, 45); }
      rect(b, 4, 46, 56, 2, 'C');
      const him = 25;
      const x = t < 2200 ? 46 - run * 5 : him + 16 - Math.min(1, up * 1.6) * 16;
      const y = 45 - up * 16 - (t < 2200 && run ? frame(t, 120) : 0);
      mini(b, him, 45, { eyes: up > 0.9 ? 'happy' : 'open', mouth: 'smile', l: up ? -7 : 0, r: up ? -7 : 0, lx: up ? 2 : 0, rx: up ? 2 : 0, look: up ? 0 : 1 }); shape(b, 'D', him - 5, 42, him + 5, 42, him + 3, 44, him - 3, 44);
      if (up > 0.5) { // she lies in the air, arms and legs stretched out
        const sway = wave(t, 1100, 1);
        shape(b, '#ffd3df', him - 4, y - 5, him - 12, y - 6 + sway, him - 12, y - 1 + sway, him - 4, y - 1); line(b, him - 12, y - 6 + sway, him - 12, y - 1 + sway, 'W'); line(b, him - 13, y - 4 + sway, him - 18, y - 5 + sway, 'P'); line(b, him - 13, y - 3 + sway, him - 18, y - 4 + sway, '#d8628a');
        mini(b, him, y + 1, { color: 'P', eyes: 'happy', mouth: 'open', claws: 'r', r: -1 - sway, rx: -5, step: null });
      } else { mini(b, x, y, { color: 'P', eyes: 'open', mouth: 'open', l: -2, r: -2, rx: 2, look: -1, step: frame(t, 110) }); shape(b, '#ffd3df', x - 4, y - 2, x + 4, y - 2, x + 6, y + 1, x - 6, y + 1); }
      if (up === 1) dots(b, 24, ['Y', 'W', 'P'], (i) => [4 + ((i * 17) % 56), 4 + ((t / 50 + i * 11) % 38)]);
      for (const cx of [6, 59]) tiny(b, cx, 45, cx === 6 ? 'B' : 'G', { down: up < 0.9 || !frame(t + cx * 9, 200) });
    });
  } },
  { id: 'disco', label: 'Saturday night', ms: 6500, run(p, t) {
    const beat = Math.floor(t / 480);
    const right = beat % 2 === 0;
    p.dy = -4;
    p.dx = right ? 2 : -2;
    p.eyes = 'happy'; p.mouth = 'smile';
    p.legs = right ? 'walk0' : 'walk1';
    p.clawR.open = p.clawL.open = false;
    p.clawR.y = right ? -11 : 5; p.clawR.x = right ? -2 : 3;
    p.clawL.y = beat % 4 === 3 ? -11 : 4; p.clawL.x = 4;
    back(p, (b) => {
      line(b, 10, 0, 10, 4, 'N'); disc(b, 10, 10, 6, 'N'); for (let y = 5; y < 16; y += 2) for (let x = 5; x < 16; x += 2) if ((x - 10) ** 2 + (y - 10) ** 2 < 34) set(b, x + frame(t, 240), y, ['W', 'A', 'P', 'Y'][(x + y + beat) % 4]);
      for (let i = 0; i < 7; i++) { const a = i * 0.9 + t / 1600; for (let k = 9; k < 40; k += 3) { const [x, y] = [10 + Math.cos(a) * k, 10 + Math.sin(a) * k]; if (x > 0 && x < 63 && y > 0 && y < 42) set(b, x, y, ['P', 'A', 'Y'][i % 3]); } }
      const c = ['R', 'Y', 'B', 'G', 'P', 'V'];
      for (let row = 0; row < 2; row++) for (let i = 0; i < 9; i++) rect(b, 1 + i * 7, 44 + row * 2, 6, 2, c[(i * 2 + row * 3 + beat) % 6]);
    });
    front(p, (b, f) => { // the white suit
      for (const s of [-1, 1]) { const x = f.cx - 0.5; shape(b, 'W', x + s * 11, f.top + 7, x + s * 4, f.top + 11, x + s * 2, f.top + 15, x + s * 9, f.top + 15); shape(b, 'N', x + s * 10, f.top + 8, x + s * 4, f.top + 11, x + s * 8, f.top + 12); } set(b, f.cx - 1, f.top + 14, 'Y'); set(b, f.cx, f.top + 14, 'Y'); // open collar, golden chain
      art(b, ['...CCCCCCCCC..', '..CCCCCCCCCCC.', '.CCCCCCCCCCCCC', 'CCCC......CCCC', 'CC..........CC'], f.cx - 7, f.top - 3);
    });
  } },
  { id: 'alarmclock', label: 'The same morning again', ms: 7800, run(p, t) {
    scene(p, t, 7800, (b) => {
      const day = t % 2600;
      const n = Math.floor(t / 2600);
      const six = day > 900;
      const ring2 = day > 900 && day < 1900;
      const hit = day > 1700 && day < 2300;
      const j = ring2 && !hit ? wave(t, 70, 1) : 0;
      rect(b, 8, 43, 48, 2, 'C'); rect(b, 11, 45, 3, 3, '#54310f'); rect(b, 50, 45, 3, 3, '#54310f');
      panel(b, 8 + j, 6, 48, 22, 'C'); rect(b, 10 + j, 8, 44, 18, '#54310f'); rect(b, 12 + j, 10, 31, 13, 'E');
      const flip = day > 840 && day < 980;
      const digit = (d, x) => { const own = new Uint32Array(b.length); text(own, d, 0, 0, 'W'); for (let y = 0; y < 5; y++) for (let i = 0; i < 3; i++) if (own[y * W + i]) rect(b, x + j + i * 2, 12 + y * 2 - (flip ? 1 : 0), 2, 2, six ? '#ffb347' : '#e08a2a'); };
      const [h, m1, m2] = six ? ['6', '0', '0'] : ['5', '5', '9'];
      digit(h, 14); digit(m1, 25); digit(m2, 34); for (const y of [14, 18]) rect(b, 22 + j, y, 1, 2, six ? '#ffb347' : '#e08a2a');
      for (let i = 0; i < 4; i++) rect(b, 46 + j, 11 + i * 3, 6, 1, 'T');
      if (ring2 && !hit) for (let i = 0; i < 2; i++) line(b, 5 - i * 3, 13 + i, 5 - i * 3, 21 - i, 'Y');
      // the bed below, and an arm that comes out of it
      const tired = n > 0;
      mini(b, 18, 43, { eyes: day < 900 ? 'closed' : day < 1700 ? 'wide' : tired ? 'angry' : 'open', mouth: day < 900 ? 'flat' : tired ? 'flat' : 'open', claws: false, step: null });
      rect(b, 24, 37, 30, 6, 'B'); rect(b, 24, 37, 30, 1, 'W'); for (let x = 27; x < 54; x += 5) rect(b, x, 38, 2, 5, '#2a74bd'); rect(b, 9, 39, 6, 4, 'W');
      if (hit) { line(b, 24, 38, 30, 26, 'S'); line(b, 25, 38, 31, 26, 'O'); art(b, ['OOOO', 'OOOO', '.OO.'], 29, 25); }
      else if (day < 900) for (let i = 0; i < 2; i++) art(b, ['WWW', '.W.', 'WWW'], 24 + i * 5, 32 - ((day / 200 + i * 2) % 4));
      for (let i = 0; i <= n; i++) { rect(b, 58, 5 + i * 9, 5, 8, 'W'); rect(b, 58, 5 + i * 9, 5, 1, 'R'); text(b, `${i + 1}`, 59, 7 + i * 9, 'E'); }
    });
  } },
  { id: 'clockhang', label: 'Hanging from the big clock', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const g = ['#f2f0ea', '#b9b6ad', '#77746c', '#2c2a27'];
      const slip = t > 2400 ? ramp(t, 2400, 2600) + ramp(t, 4200, 4400) : 0;
      rect(b, 0, 0, 40, 48, g[1]); for (let y = 0; y < 48; y += 6) { rect(b, 0, y, 40, 1, g[2]); for (let x = (y % 12 ? 4 : 9); x < 40; x += 10) rect(b, x, y, 1, 6, g[2]); }
      rect(b, 40, 0, 24, 48, '#cfccc3'); rect(b, 40, 0, 1, 48, g[3]);
      for (const [x, y, h] of [[45, 40, 8], [51, 36, 12], [57, 42, 6]]) { rect(b, x, y, 5, h, g[2]); set(b, x + 2, y + 2, g[0]); }
      if (t % 1700 < 900) rect(b, 44 + (t % 1700) / 60, 46, 3, 2, g[3]);
      disc(b, 24, 18, 16, g[3]); disc(b, 24, 18, 14, g[0]); for (let i = 0; i < 12; i++) rect(b, 24 + Math.cos(i * 0.5236) * 12, 18 + Math.sin(i * 0.5236) * 12, i % 3 ? 1 : 2, i % 3 ? 1 : 2, g[3]);
      const a = -0.25 + slip * 0.42;
      const [hx, hy] = [24 + Math.cos(a) * 15, 18 + Math.sin(a) * 15];
      for (const d of [0, 1]) { line(b, 24, 18 + d, hx, hy + d, g[3]); line(b, 24 + d, 18, 20 + d, 11, g[3]); }
      const sway = wave(t, 900, 2);
      const y = hy + 17;
      mini(b, hx + sway / 2, y, { color: '#3f3c36', eyes: 'wide', mouth: 'open', l: -7, r: -7, lx: 3, rx: 3, step: frame(t, 160) }); shape(b, g[3], hx - 4 + sway / 2, y - 3, hx + 4 + sway / 2, y - 3, hx + 3 + sway / 2, y - 1, hx - 3 + sway / 2, y - 1);
      rect(b, hx + sway / 2 - 3, y - 6, 3, 1, g[3]); rect(b, hx + sway / 2 + 1, y - 6, 3, 1, g[3]);
      rect(b, hx + sway / 2 - 5, y - 8, 11, 1, g[0]); rect(b, hx + sway / 2 - 3, y - 10, 7, 2, g[0]); rect(b, hx + sway / 2 - 3, y - 9, 7, 1, g[3]);
      if (t % 1900 < 60) rect(b, 11, 0, 1, 48, '#ffffff');
    });
  } },
  { id: 'leader', label: 'Three, two, one, film', ms: 5500, run(p, t) {
    scene(p, t, 5500, (b) => {
      const g = ['#efece2', '#bab6a8', '#6b685e', '#23211d'];
      panel(b, 1, 0, 62, 48, g[3]); for (let y = 2; y < 46; y += 6) for (const x of [3, 58]) rect(b, x, y, 3, 3, g[0]);
      const n = Math.floor((t - 200) / 1200);
      rect(b, 8, 1, 48, 46, t < 200 ? g[3] : g[1]);
      if (t >= 200 && n < 3) {
        const u = part(t - 200, 1200);
        for (let y = 1; y < 47; y++) for (let x = 8; x < 56; x++) { const a = (Math.atan2(x - 32, -(y - 24)) / (Math.PI * 2) + 1) % 1; if (a < u) set(b, x, y, '#98947f'); }
        rect(b, 8, 24, 48, 1, g[2]); rect(b, 32, 1, 1, 46, g[2]); ring(b, 32, 24, 19, 19, g[0]); ring(b, 32, 24, 15, 15, g[0]);
        const own = new Uint32Array(b.length); text(own, `${3 - n}`, 0, 0, 'W'); for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (own[j * W + i]) rect(b, 26 + i * 4, 14 + j * 4, 4, 4, g[3]);
      } else if (n >= 3) {
        rect(b, 8, 1, 48, 46, g[0]); disc(b, 32, 26, 18, '#d8d3c2');
        mini(b, 32, 38, { eyes: 'happy', mouth: 'open', l: -5 + frame(t, 200) * 2, r: -3 - frame(t, 200) * 2 }); rect(b, 8, 39, 48, 8, g[2]);
        const c = ramp(t, 3800, 4300); rect(b, 8, 1, 24 - c * 20, 46, 'R'); rect(b, 32 + c * 20, 1, 24 - c * 20, 46, 'R'); for (let i = 0; i < 24 - c * 20; i += 4) { rect(b, 8 + i, 1, 1, 46, 'M'); rect(b, 55 - i, 1, 1, 46, 'M'); }
      }
      if (t % 900 < 70) rect(b, 20 + (t % 7) * 4, 1, 1, 46, g[0]); set(b, 12 + (Math.floor(t / 90) * 17) % 40, 4 + (Math.floor(t / 90) * 7) % 38, g[3]);
    });
  } },
  { id: 'roar', label: 'The crab roars', ms: 5500, run(p, t) {
    scene(p, t, 5500, (b) => {
      const roar = (t > 1100 && t < 2300) || (t > 3000 && t < 4400);
      // a strip of film runs through the picture
      panel(b, 1, 0, 62, 48, 'E'); for (const x of [3, 57]) for (let i = 0; i < 7; i++) { const y = (i * 8 + Math.floor(t / 90)) % 56 - 6; for (let k = 0; k < 4; k++) if (y + k >= 0 && y + k < 48) rect(b, x, y + k, 4, 1, 'W'); }
      rect(b, 10, 2, 44, 37, '#7a5a1c'); rect(b, 11, 3, 42, 35, '#3a1f0c'); for (let i = 0; i < 12; i++) { const a = i * 0.5236 + t / 2600; for (let k = 15; k < 22; k++) { const [px, py] = [32 + Math.cos(a) * k, 21 + Math.sin(a) * k]; if (px > 11 && px < 52 && py > 3 && py < 37) rect(b, px, py, 1, 1, '#7a5a1c'); } }
      const x = 32 + (roar ? 1 : 0); const y = 20 + (roar ? wave(t, 80, 1) : 0);
      for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; const r = 12.5 + (i % 2) * 1.8 + (roar ? 1 : 0); line(b, x + Math.cos(a) * 7, y + Math.sin(a) * 6, x + Math.cos(a) * Math.min(r, 15), y + Math.sin(a) * Math.min(r, 15), i % 2 ? 'C' : '#a8612a'); }
      oval(b, x, y + 1, 9, 7, 'O'); oval(b, x, y + 5, 6, 3, 'S');
      for (const e of [-6, 3]) { if (roar) { line(b, x + e, y - 1, x + e + 3, y - (e < 0 ? 0 : 2), 'E'); } else { rect(b, x + e, y - 2, 3, 4, 'E'); set(b, x + e, y - 1, 'W'); } }
      if (roar) { oval(b, x, y + 5, 5, 4, 'E'); oval(b, x, y + 6, 3, 2, 'R'); for (const k of [-3, 3]) rect(b, x + k, y + 2, 1, 2, 'W'); } else rect(b, x - 2, y + 4, 5, 1, 'E');
      for (const s of [-1, 1]) { const cy = y + (roar ? 3 : 8) ; line(b, x + s * 7, y + 6, x + s * 13, cy + 4, 'S'); art(b, ['OO..OO', 'O...OO', 'OO.OOO', 'OOOOOO', '.OOOO.'], x + s * 15 - 3, cy, { flip: s > 0 }); }
      if (roar) for (let i = 0; i < 2; i++) for (const s of [-1, 1]) { const far = 16 + ((t / 90 + i * 2) % 4); for (const dy of [-9, -5]) line(b, 32 + s * far, y + dy * 0.8, 32 + s * (far + 2), y + dy, 'Y'); }
      text(b, 'RRR', 27, 41, roar ? 'Y' : 'N');
    });
  } },
  { id: 'nanny', label: 'Down on an umbrella', ms: 7500,
    path: (u) => ({ x: 0.2 + u * 0.6 + 0.06 * Math.sin(u * 14), y: u < 0.1 ? u / 0.1 : u < 0.9 ? 1 - (u - 0.1) / 0.8 : 0 }), run(p, t) {
      p.legs = t < 6700 ? 'tuck' : 'stand';
      grip(p, -8); p.clawR.x = 6;
      p.clawL.y = 5; p.clawL.open = false;
      p.eyes = t % 2300 > 1700 ? 'happy' : 'open'; p.mouth = 'smile';
      const sway = wave(t, 1300, 1);
      front(p, (b, f) => {
        const x = f.cx + 12;
        line(b, x, f.top - 2, x + sway, f.top - 13, 'C'); shape(b, 'B', x - 14 + sway, f.top - 12, x + 14 + sway, f.top - 12, x + 9 + sway, f.top - 17, x + sway, f.top - 20, x - 9 + sway, f.top - 17); for (const i of [-12, -6, 0, 6, 12]) set(b, x + sway + i, f.top - 11, 'B'); set(b, x + sway, f.top - 21, 'W'); for (const s of [-1, 1]) { line(b, x + sway + s, f.top - 19, x + sway + s * 5, f.top - 12, '#2a74bd'); line(b, x + sway + s * 3, f.top - 18, x + sway + s * 10, f.top - 12, '#8fc8ff'); }
        art(b, ['..R.P.R........', '..GRGPG........', '...TTTTTTT.....', '...TTTTTTT.....', '...RRRRRRR.....', 'TTTTTTTTTTTTT..'], f.cx - 9, f.top - 4); // a straw hat with flowers
        const bag = f.cx - 29; const low = f.top + 6; for (const k of [0, 1]) { line(b, bag + 4 + k, low, bag + 6 + k, low - 3, 'T'); line(b, bag + 10 + k, low - 3, bag + 12 + k, low, 'T'); } rect(b, bag + 6, low - 3, 6, 1, 'T');
        panel(b, bag, low + 1, 17, 9, 'V'); rect(b, bag + 1, low, 15, 2, 'C'); rect(b, bag + 7, low, 3, 3, 'Y'); for (const [i, j] of [[3, 4], [13, 4], [8, 6], [3, 8], [13, 8]]) { set(b, bag + i, low + j, 'Y'); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (j + dy < 10) set(b, bag + i + dx, low + j + dy, 'P'); } // the carpet bag
        shape(b, 'R', f.cx - 3, f.top + 11, f.cx + 2, f.top + 13, f.cx + 2, f.top + 11, f.cx - 3, f.top + 13);
      });
    } },
  { id: 'couch', label: 'Everybody on the couch', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const crew = [['O', 0, 20, 1], ['B', 250, 32, 1], ['G', 450, 44, 1]];
      rect(b, 23, 5, 18, 12, 'C'); rect(b, 24, 6, 16, 10, '#fff1b0'); art(b, GEAR, 28, 8); // a picture on the wall
      rect(b, 55, 36, 6, 8, 'M'); for (const [dx, dy] of [[-4, -12], [0, -15], [4, -12]]) { line(b, 57, 36, 57 + dx, 36 + dy, 'F'); line(b, 58, 36, 58 + dx, 36 + dy, 'G'); }
      // one crab too many: the couch gives in
      const crash = t > 4200; const bounce = (t > 1500 && t < 1800 ? 1 : 0) + (crash ? 3 : 0);
      const sink = crash ? 3 : 0;
      panel(b, 8, 26 + sink, 48, 16, 'V'); rect(b, 8, 38 + sink, 48, 7, '#6c45c4'); if (!crash) for (const x of [11, 50]) rect(b, x, 45, 3, 3, 'C'); for (const x of [24, 39]) rect(b, x, 27 + sink, 1, 11, '#6c45c4');
      crew.forEach(([color, delay, seat], i) => {
        const from = i === 1 ? 32 : i ? 54 : 9;
        const run = ramp(t, 200 + delay, 1000 + delay);
        const hop = ramp(t, 1000 + delay, 1400 + delay);
        const x = from + (seat - from) * (run * 0.6 + hop * 0.4);
        const y = 47 - hop * 9 + arc(hop, 6) + bounce;
        const watching = t > 2400;
        mini(b, x, y, { color, eyes: crash && t < 5400 ? 'wide' : watching ? 'happy' : 'open', mouth: crash ? 'open' : 'smile', step: hop < 1 ? frame(t, 80) : null, l: hop < 1 ? -3 : 1, r: hop < 1 ? -3 : 1, lx: hop === 1 ? 2 : 0, rx: hop === 1 ? 2 : 0 });
      });
      const last = ramp(t, 1900, 2300);
      const jump = arc(ramp(t, 3500, 4200), 9); // the small one jumps on the back rest
      if (last) tiny(b, 32, 26 + (1 - last) * 18 + arc(last, 4) + sink + jump, 'P', { step: 0, down: !jump && !crash });
      panel(b, 4, 28 + sink, 6, 17, 'V'); panel(b, 54, 28 + sink, 6, 17, 'V');
      if (crash && t < 5200) { const u = ramp(t, 4200, 5200); for (const s of [-1, 1]) { rect(b, 32 + s * (22 + u * 7) - 1, 44 - Math.sin(u * 3) * 8, 3, 3, 'C'); for (let i = 0; i < 4; i++) disc(b, Math.round(32 + s * (8 + i * 6 + u * 2)), 47, u < 0.7 ? 1 : 0, 'T'); } }
    });
  } },
  { id: 'camper', label: 'Cooking in the desert', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const bang = t > 4300;
      disc(b, 55, 9, 5, 'Y'); shape(b, '#c9703a', 0, 40, 3, 26, 13, 26, 16, 40); shape(b, '#e2a052', 0, 40, 63, 40, 63, 48, 0, 48);
      const j = t > 3400 && !bang ? wave(t, 80, 1) : 0;
      panel(b, 10 + j, 18, 36, 23, '#efe4c8'); rect(b, 10 + j, 29, 36, 2, 'O'); rect(b, 10 + j, 32, 36, 1, 'C'); shape(b, '#efe4c8', 45 + j, 26, 53 + j, 31, 53 + j, 41, 45 + j, 41); shape(b, 'A', 46 + j, 28, 51 + j, 31, 51 + j, 33, 46 + j, 33); rect(b, 24 + j, 15, 7, 3, 'N');
      rect(b, 14 + j, 21, 12, 7, 'I'); const glow = frame(t, 200) ? 'G' : '#8ff0ac'; rect(b, 15 + j, 26, 10, 1, glow); rect(b, 34 + j, 22, 7, 19, '#d8caa4'); rect(b, 39 + j, 32, 1, 2, 'D');
      if (!bang) { rect(b, 17 + j, 23, 5, 4, 'Y'); rect(b, 18 + j, 24, 3, 1, 'E'); }
      for (const x of [17, 45]) { disc(b, x, 42, 4, 'E'); disc(b, x, 42, 1, 'N'); }
      for (const [color, dx, d] of [[bang ? 'G' : 'N', 0, 0], [bang ? 'V' : 'N', 2, 350]]) smoke(b, t + d, 27 + dx + j, 13, { color, rise: 12, drift: -10, size: bang ? 3 : 2 });
      if (bang) { const u = ramp(t, 4300, 4800); const x = 41 + u * 14; mini(b, 41 + u * 14, 47, { color: 'O', eyes: 'happy', mouth: 'open', l: -4, r: -4, step: frame(t, 120), lx: 1, rx: 1 }); rect(b, x - 4, 44, 9, 3, 'Y'); rect(b, x - 5, 40, 11, 1, 'Y'); rect(b, x - 5, 39, 11, 1, 'Y'); if (t < 4700) dots(b, 20, ['G', 'V', 'Y'], (i) => [37 + Math.cos(i) * (4 + i % 9), 32 + Math.sin(i) * (4 + i % 9)]); }
      rect(b, 3, 34, 2, 12, 'F'); rect(b, 1, 37, 2, 1, 'F'); rect(b, 0, 35, 1, 3, 'F'); rect(b, 5, 38, 2, 1, 'F'); rect(b, 7, 35, 1, 4, 'F');
    });
  } },
  { id: 'stairs', label: 'Up all the steps', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const u = ramp(t, 300, 3300);
      const top = u === 1;
      const n = Math.floor(u * 8);
      disc(b, 48, 22, 12, '#ff9e5e'); disc(b, 48, 22, 9, 'Y');
      for (let i = 0; i < 8; i++) { rect(b, 6 + i * 5, 44 - i * 3, 64 - (6 + i * 5), 48 - (44 - i * 3), i % 2 ? '#aab3bd' : 'N'); rect(b, 6 + i * 5, 44 - i * 3, 64 - (6 + i * 5), 1, 'W'); }
      const x = top ? 48 : 11 + u * 37;
      const y = (top ? 23 : 47 - n * 3) - (top ? Math.abs(wave(t, 620, 4)) : frame(t, 140));
      mini(b, x, y, { eyes: top ? 'happy' : 'angry', mouth: top ? 'open' : 'flat', l: top ? -6 : frame(t, 140) ? -4 : 0, r: top ? -6 : frame(t, 140) ? 0 : -4, open: false, step: frame(t, 140) });
      rect(b, x - 5, y - 7, 11, 1, 'R'); rect(b, x - 4, y - 2, 9, 2, 'N');
      if (!top) dots(b, 3, ['A'], (i) => [Math.max(0, x - 7 - i * 2), y - 6 + ((t / 50 + i * 3) % 6)]);
      else for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + i * 0.1); line(b, x + Math.cos(a) * 13, 16 + Math.sin(a) * 10, x + Math.cos(a) * 15.4, 16 + Math.sin(a) * 13, 'Y'); }
    });
  } },
  { id: 'cranekick', label: 'One kick at sunset', ms: 6500, run(p, t) {
    const kick = ramp(t, 4000, 4120) - ramp(t, 4600, 4800);
    const broken = t > 4120;
    p.dx = -11; p.dy = -10 + (kick ? 0 : wave(t, 1800, 1)); p.legs = 'none';
    p.eyes = kick ? 'angry' : t < 3400 ? 'closed' : 'open'; p.mouth = kick ? 'open' : t > 5000 ? 'smile' : 'flat'; p.lookX = t < 3400 ? 0 : 1;
    // both claws up like wings, on one leg
    claws(p, -12 + (kick ? 6 : wave(t, 1500, 1)), false); p.clawL.x = p.clawR.x = 1;
    back(p, (b, f) => {
      disc(b, 21, 24, 20, '#ffb35c'); disc(b, 21, 24, 17, '#ffd98a');
      sea(b, t, 42, 0, 64, '#2a5f9e');
      rect(b, 18, 39, 7, 9, 'C'); rect(b, 18, 39, 7, 1, 'T'); rect(b, 21, 41, 1, 7, '#54310f');
      for (const [k, c] of [[-1, 'S'], [0, 'O'], [1, 'S']]) line(b, f.cx - 2 + k, f.top + 11, 21 + k, 38, c); rect(b, 19, 38, 5, 1, 'S');
    });
    front(p, (b, f) => {
      const [hx, hy] = [f.cx + 7, f.top + 11];
      for (const [k, c] of [[-1, 'S'], [0, 'O'], [1, 'S']]) {
        if (kick) line(b, hx, hy + k, hx + kick * 18, hy - 3 + k, c);
        else { line(b, hx + k, hy, hx + 5 + k, hy - 1, c); line(b, hx + 5 + k, hy - 1, hx + 4 + k, hy + 5, c); }
      }
      if (kick) rect(b, hx + kick * 18 - 1, hy - 6, 2, 6, 'S');
      rect(b, f.cx - 10, f.top + 1, 20, 2, 'W'); rect(b, f.cx - 1, f.top + 1, 2, 2, 'R'); for (const k of [0, 3]) line(b, f.cx - 10, f.top + 2, f.cx - 16, f.top + 3 + k + frame(t, 260), 'W');
      // somebody holds up a board for him
      mini(b, 54, 46, { color: 'V', eyes: broken ? 'wide' : 'open', mouth: broken ? 'open' : 'flat', l: -5, r: -5, lx: 2, rx: 2, look: -1 });
      if (!broken) { rect(b, 47, 28, 15, 5, 'T'); rect(b, 47, 30, 15, 1, 'C'); }
      else { const u = Math.min(1, (t - 4120) / 700); const drop = u * u * 15; rect(b, 46 - u * 3, 28 + drop, 7, 5, 'T'); rect(b, 56 + u, 28 + drop, 6, 5, 'T'); if (t < 4450) for (const [dx, dy] of [[0, 0], [-4, -5], [5, -4], [1, -8]]) spark(b, 53 + dx, 28 + dy, 'Y'); }
    });
  } },
  { id: 'bombride', label: 'Riding a bomb', ms: 7000,
    path: (u) => ({ x: 0.5 + 0.45 * Math.sin(u * Math.PI * 3), y: u < 0.1 ? u * 10 : Math.max(0, 1 - ((u - 0.1) / 0.75)) }), run(p, t) {
      const down = t > 5950;
      p.dy = down ? 0 : -9;
      if (down) { p.eyes = t > 6400 ? 'happy' : 'wide'; p.mouth = 'open'; claws(p, -5); }
      else { p.legs = 'tuck'; happy(p); p.clawR.y = -8 + frame(t, 250) * 2; p.clawL.y = 4; p.clawL.x = 4; p.bob = frame(t, 250); }
      front(p, (b, f) => {
        const hy = f.top - 2;
        if (!down) {
          const y = f.top + 16; const x = f.cx;
          oval(b, x + 1, y + 1, 19, 6, 'F'); shape(b, 'F', x - 24, y - 5, x - 16, y - 2, x - 16, y + 4, x - 24, y + 7); rect(b, x - 25, y - 1, 3, 4, 'D'); rect(b, x + 9, y - 4, 2, 11, 'Y'); oval(b, x + 6, y - 2, 6, 1, '#3f9d63'); rect(b, x - 13, y - 2, 15, 7, 'W'); text(b, 'BUG', x - 11, y - 1, 'R');
          art(b, ['...CCCCCC...', '...CCCCCC...', '...EEEEEE...', 'CCCCCCCCCCCC'], f.cx - 6, hy - 2 - frame(t, 250));
          for (let i = 0; i < 5; i++) { const lx = x - 22 + i * 10; line(b, lx, f.top - 9 - ((t / 40 + i * 4) % 6), lx, f.top - 6 - ((t / 40 + i * 4) % 6), 'W'); }
        } else {
          art(b, ['...CCCCCC...', '...CCCCCC...', '...EEEEEE...', 'CCCCCCCCCCCC'], f.cx - 6, hy - 1);
          for (let i = 0; i < 22; i++) { const u = ramp(t, 5950, 6900); const a = -Math.PI * (i / 21); set(b, f.cx + Math.cos(a) * (12 + u * 16) * (0.6 + (i % 3) * 0.2), 44 + Math.sin(a) * (10 + u * 24) * (0.6 + (i % 3) * 0.2), ['R', 'Y', 'G', 'B', 'P'][i % 5]); }
          rect(b, f.cx - 3, f.top - 15, 7, 7, 'W'); rect(b, f.cx, f.top - 8, 1, 6, 'N'); text(b, '0', f.cx - 1, f.top - 14, 'G');
        }
      });
    } },
];
