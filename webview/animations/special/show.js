// Tricks, costumes and small acts for one crab or a whole troupe.

import { W, ink, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, arc, part, front, back, happy, claws, disc, dots, spark, box } from '../kit.js';
import { GEAR } from '../props.js';
import { mini, tiny, wear } from '../crew.js';
import { scene, shape, oval, ring, panel, moon, stars } from '../scenery.js';

export default [
  { id: 'crossing', label: 'Four crabs on a zebra crossing', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      for (const [x, r] of [[9, 9], [21, 7], [45, 7], [54, 9]]) disc(b, x, 14, r, 'F'); for (const [x, r] of [[8, 6], [22, 4], [55, 6]]) disc(b, x, 12, r, 'G'); for (const x of [8, 20, 44, 54]) rect(b, x, 20, 2, 9, 'C');
      rect(b, 0, 28, 64, 20, '#4a4d57'); rect(b, 0, 28, 64, 2, 'N'); shape(b, '#5d616c', 26, 28, 38, 28, 60, 48, 4, 48);
      rect(b, 27, 21, 13, 5, 'W'); rect(b, 29, 18, 8, 3, 'W'); rect(b, 30, 19, 6, 2, 'A'); disc(b, 30, 26, 1, 'E'); disc(b, 37, 26, 1, 'E'); // a parked car
      for (let i = 0; i < 8; i++) rect(b, 1 + i * 8, 36, 5, 11, '#cfd6dd');
      const way = (t / 7000 - 0.5) * 44; // they come in on the left and leave on the right
      ['V', 'B', 'O', 'Y'].forEach((color, i) => { const step = frame(t + i * 40, 220); mini(b, 8 + i * 16 + way, 45 - step, { color, mouth: 'flat', step, l: step ? -2 : 1, r: step ? 1 : -2, lx: 3, rx: 3, look: 1 }); });
    });
  } },
  { id: 'moonwalk', label: 'Gliding backwards', ms: 7000,
    path: (u) => ({ x: 0.85 - 0.7 * Math.min(1, u / 0.72), y: 0 }), run(p, t) {
      const glide = t < 5000;
      p.lookX = 1; p.dy = -2;
      if (glide) { p.legs = frame(t, 180) ? 'walk0' : 'walk1'; p.eyes = 'half'; p.mouth = 'smile'; p.clawR.y = 3; p.clawL.y = 4; p.dy -= frame(t, 360); }
      else { p.eyes = t < 6400 ? 'closed' : 'happy'; p.mouth = 'smile'; p.legs = 'stand'; p.clawR.y = -12; p.clawR.x = -1; p.clawR.open = false; p.clawL.y = 2; p.clawL.open = false; p.dy -= 1; }
      back(p, (b, f) => { for (let i = 0; i < 9; i++) rect(b, 1 + i * 7, 45, 6, 3, Math.abs(1 + i * 7 + 3 - f.cx) < 14 ? (frame(t + i * 130, 260) ? 'Y' : '#fff7c9') : 'D'); shape(b, '#fff7c91c', f.cx - 6, 0, f.cx + 6, 0, f.cx + 23, 45, f.cx - 23, 45); });
      front(p, (b, f) => {
        // a hat with a wide brim, pulled down in front
        art(b, ['......DDDD.DDDD.....', '.....DDDDDDDDDDD....', '.....DDDDDDDDDDD....', '.....DDDDDDDDDDD....', '.....WWWWWWWWWWW....', '..DDDDDDDDDDDDDDDD..', 'DDDDDDDDDDDDDDDDDDDD', '..............DDDDDD'], f.cx - 10, f.top - 5);
        // one white glove
        const [gx, gy] = [f.cx + 17 - p.clawR.x, f.top + 5 + p.clawR.y];
        const GLOVE = new Map([['O', 'W'], ['L', 'W'], ['S', 'N'], ['K', 'D']].map(([from, to]) => [ink(from), to]));
        for (let y = gy - 5; y < gy + 6; y++) for (let x = gx - 5; x < gx + 6; x++) { const white = GLOVE.get(b[y * W + x]); if (white && x < W && x > f.cx + 11) set(b, x, y, white); }
        if (frame(t, 200) || !glide) for (const [dx, dy] of [[-6, -4], [6, -3], [4, -7]].slice(0, glide ? 1 : 3)) spark(b, gx + dx, Math.max(1, gy + dy), frame(t, 200) ? 'A' : 'Y');
      });
    } },
  { id: 'trenchcoat', label: 'Certainly one tall person', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const u = ramp(t, 300, 2700); const go = ramp(t, 5000, 7200);
      const x = 12 + u * 17 + go * 6; const walking = (u > 0 && u < 1) || (go > 0 && go < 1);
      const sway = walking ? wave(t, 700, 1) : wave(t, 2300, 1); const step = walking ? frame(t, 180) : 0;
      // the door man
      rect(b, 45, 14, 19, 34, 'M'); rect(b, 47, 17, 15, 31, 'E'); rect(b, 47, 17, 15, 5, '#3b1a4a'); panel(b, 47, 3, 15, 9, 'R'); box(b, 48, 4, 13, 7, frame(t, 400) ? 'Y' : 'P'); text(b, '18', 51, 5, 'W'); // adults only
      if (go < 0.2) { mini(b, 54, 47, { color: 'B', eyes: t > 3000 && t < 4300 ? 'half' : 'open', mouth: 'flat', look: -1, l: 1, r: 1, lx: 3, rx: 3 }); wear(b, 54, 47, ['.DDDDD.', 'YDDDDDY']); } else { mini(b, 54, 47, { color: 'B', eyes: 'happy', mouth: 'smile', l: -4, r: 1, lx: 3, rx: 3 }); wear(b, 54, 47, ['.DDDDD.', 'YDDDDDY']); }
      // three of them, one coat
      const c = '#b08d57'; const d = '#8a6a3a';
      const top = 14 + step;
      mini(b, x + sway, top + 7, { eyes: t % 1900 > 1750 ? 'closed' : 'open', mouth: 'smile', claws: false, step: null, look: 1 });
      art(b, ['...CCCCCCC...', '...CCCCCCC...', '...EEEEEEE...', 'CCCCCCCCCCCCC'], Math.round(x + sway) - 6, top - 4);
      shape(b, c, x - 7 + sway, top + 7, x + 7 + sway, top + 7, x + 10, 44, x - 10, 44); shape(b, d, x - 3 + sway, top + 7, x + 3 + sway, top + 7, x + sway, top + 13); line(b, x + sway, top + 12, x, 44, d); for (let i = 0; i < 4; i++) { set(b, x + 2, top + 15 + i * 5, 'Y'); } rect(b, x - 9, 32, 19, 2, d);
      // the middle one looks out between two buttons
      const gap = (t > 1500 && t < 2500) || t > 3300; if (gap) { rect(b, x - 5, 26, 10, 5, 'E'); rect(b, x - 4, 27, 3, 3, 'W'); rect(b, x + 1, 27, 3, 3, 'W'); set(b, x - 2, 28, 'E'); set(b, x + 3, 28, 'E'); }
      for (const s of [-1, 1]) { line(b, x + s * 7 + sway, top + 10, x + s * 11, top + 20, c); line(b, x + s * 7 + sway, top + 11, x + s * 11, top + 21, d); art(b, ['G.G', 'GGG', '.G.'], x + s * 11 - 1, top + 21); }
      for (const [i, k] of [-6, -2, 2, 6].entries()) line(b, x + k, 44, x + k + ((i + step) % 2 ? 1 : -1), 47, 'V');
    });
  } },
  { id: 'knife', label: 'Do not touch the crab', ms: 6400, run(p, t) {
    // the pointer of a mouse comes closer, and closer, and has to run
    const round = t % 3200;
    const swing = ramp(round, 1900, 2050) * (1 - ramp(round, 2350, 2500));
    const away = ramp(round, 1960, 2300);
    p.dx = -12 + Math.round(swing * 3); p.clawL.x = 2;
    p.eyes = 'angry'; p.mouth = round > 2300 ? 'smile' : 'flat'; p.lookX = 1;
    p.clawR.open = false; p.clawR.y = swing > 0.5 ? 1 : -6; p.clawL.y = -3 + wave(t, 900, 1);
    if (swing) p.legs = 'walk1';
    front(p, (b, f) => {
      const [x, y] = [f.x + 29, f.top + 5 + p.clawR.y];
      if (swing > 0.5) {
        rect(b, x + 1, y - 1, 4, 3, 'C'); shape(b, 'W', x + 5, y - 2, x + 15, y - 2, x + 18, y, x + 14, y + 2, x + 5, y + 2); rect(b, x + 5, y + 2, 9, 1, 'N');
        for (let i = 0; i < 26; i++) { const a = -1.5 + i * 0.05; const far = 18 + i * 0.05; for (let k = 0; k < i / 8; k++) set(b, x - 2 + Math.cos(a) * (far - k), y - 1 + Math.sin(a) * (far - k), i > 16 ? 'W' : 'A'); } // the way of the blade
      } else {
        rect(b, x, y - 5, 3, 5, 'C'); shape(b, 'W', x - 1, y - 6, x + 4, y - 6, x + 4, y - 15, x + 2, y - 19, x - 1, y - 15); rect(b, x - 1, y - 15, 1, 10, 'N'); if (round > 900 && round < 1200) spark(b, x + 3, y - 14, 'Y');
      }
      const near = ramp(round, 200, 1800);
      const px = Math.round(56 - near * 9 + away * 9); const py = Math.round(20 + near * 6 - away * 14 + (away && away < 1 ? wave(t, 60, 1) : 0));
      if (round > 2650) return;
      art(b, ['E......', 'EE.....', 'EWE....', 'EWWE...', 'EWWWE..', 'EWWWWE.', 'EWWEEEE', 'EWEWE..', 'EE.EWE.', '....E..'].map((row) => row.replaceAll('E', 'N')), px, py);
      if (away) text(b, '!', px + 3, Math.max(0, py - 7), 'R');
    });
  } },
  { id: 'rainbow', label: 'Leaving a rainbow behind', ms: 7000,
    path: (u) => ({ x: 0.05 + 0.9 * u, y: u < 0.08 ? u * 8 : u > 0.9 ? (1 - u) * 6.4 : 0.64 + 0.2 * Math.sin(u * 20) }), run(p, t) {
      p.dx = 9; p.dy = -5; happy(p); p.legs = frame(t, 130) ? 'flail0' : 'flail1'; p.clawR.y = -3; p.clawL.y = 2; p.clawL.x = 4;
      back(p, (b, f) => {
        const C = ['R', '#ff9f43', 'Y', 'G', 'B', 'V'];
        C.forEach((c, i) => { for (let x = 1; x < f.cx; x++) { const wob = (Math.floor((x + t / 40) / 5) % 2) ? 1 : 0; rect(b, x, f.top + i * 2.6 + wob, 1, 3, c); } });
        for (let i = 0; i < 7; i++) { const x = 61 - ((t / 22 + i * 23) % 59); const y = [3, 12, 19, 7, 44, 15, 46][i]; const k = Math.floor(t / 120 + i) % 3; if (k === 0) set(b, x, y, 'W'); else if (k === 1) spark(b, Math.max(2, x), y, 'W'); else for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) set(b, x + dx, y + dy, 'W'); }
      });
    } },
  { id: 'vacuumride', label: 'A ride on the robot vacuum', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      // a room seen from above: along the wall to the right, then back along the front
      panel(b, 0, 0, 64, 48, '#c99a62'); rect(b, 0, 0, 64, 15, '#52688f'); rect(b, 0, 15, 64, 2, 'W');
      for (let y = 22; y < 48; y += 6) { rect(b, 0, y, 64, 1, '#a87a45'); for (let x = (y % 4) * 9 + 6; x < 64; x += 24) rect(b, x, y - 5, 1, 5, '#a87a45'); }
      rect(b, 40, 4, 14, 9, 'C'); rect(b, 41, 5, 12, 7, '#fff1b0'); art(b, GEAR, 44, 5); rect(b, 3, 8, 10, 10, 'W'); rect(b, 5, 10, 6, 1, frame(t, 500) ? 'G' : 'N'); rect(b, 2, 17, 12, 2, 'N'); // its dock
      const there = ramp(t, 500, 3000); const turn = ramp(t, 3500, 4100); const home = ramp(t, 4100, 7000);
      const x = 17 + there * 30 - home * 30; const y = 28 + turn * 11;
      const bump = t > 3000 && t < 3500;
      for (let i = 0; i < 26; i++) {
        const [cx, cy] = [4 + ((i * 19 + (i >> 2) * 5) % 57), 23 + (i % 2) * 13 + ((i * 11) % 9)];
        const eaten = i % 2 ? home && cx > x - 12 : cx < 18 + there * 30 + 12 && t > 500;
        if (!eaten) { set(b, cx, cy, i % 3 ? '#5b3515' : 'W'); if (i % 4 === 0) set(b, cx + 1, cy, '#5b3515'); }
      }
      const jolt = bump ? wave(t, 90, 1) : 0;
      oval(b, x + jolt, y + 3, 14, 6, '#39434e'); oval(b, x + jolt, y + 1, 14, 6, 'N'); oval(b, x + jolt, y, 14, 6, 'W'); ring(b, x + jolt, y, 11, 4.4, 'N');
      const ahead = t < 3500 ? 1 : -1; ring(b, x + jolt, y + 2, 14, 6, '#39434e', ahead > 0 ? 0 : 0.38, ahead > 0 ? 0.12 : 0.5); disc(b, x + jolt - ahead * 9, y, 1, frame(t, 300) ? 'G' : 'B');
      for (let i = 0; i < 3; i++) line(b, x + ahead * 12, y + 5, x + ahead * (13 + ((i + frame(t, 80)) % 3)), y + 4 + i, 'E');
      mini(b, x + jolt, y - 1, { eyes: bump ? 'dead' : t % 2000 > 1000 ? 'happy' : 'open', mouth: bump ? 'open' : 'smile', l: bump ? -4 : -1, r: bump ? -4 : -1, look: ahead, step: null });
      if (bump) for (let i = 0; i < 3; i++) spark(b, 61, 20 + i * 5, 'Y');
    });
  } },
  { id: 'snowglobe', label: 'Shaken, not stirred', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const shake = t > 1300 && t < 2700; const s = shake ? wave(t, 170, 3) : 0;
      const x = 32 + s; const storm = t < 1300 ? 0 : 1 - ramp(t, 3000, 6600) * 0.9;
      disc(b, x, 21, 20, '#16324a'); 
      shape(b, 'W', x - 17, 32, x - 9, 30, x + 4, 31, x + 17, 32, x + 12, 37, x, 40, x - 12, 37);
      rect(b, x + 5, 24, 9, 8, 'C'); shape(b, 'M', x + 3, 24, x + 15, 24, x + 9, 18); rect(b, x + 8, 28, 3, 4, '#54310f'); rect(b, x + 6, 25, 2, 2, 'Y'); rect(b, x + 11, 25, 2, 2, 'Y'); rect(b, x + 4, 23, 11, 1, 'W');
      for (const [k, w] of [[0, 3], [3, 5], [6, 7]]) shape(b, 'F', x - 13 - w / 2, 22 + k, x - 13 + w / 2, 22 + k, x - 13, 18 + k); rect(b, x - 13, 28, 1, 3, 'C');
      mini(b, x - 3, 34 - (shake ? 2 + frame(t, 90) * 2 : 0), { eyes: shake ? 'wide' : storm > 0.2 && t > 2700 ? 'happy' : 'open', mouth: shake ? 'open' : 'smile', l: shake ? -4 : t > 2700 ? -3 : 0, r: shake ? -4 : t > 2700 ? -3 : 0, lx: 4, rx: 4 }); if (!shake) wear(b, x - 3, 34, ['...W...', '..RRR..', '.RRRRR.', 'WWWWWWW']);
      const n = t < 1300 ? 6 : 46;
      for (let i = 0; i < n * (t < 1300 ? 1 : 0.25 + storm); i++) { const fast = shake ? 16 : 70; const a = i * 2.4 + (shake ? t / 90 : 0); const r = Math.sqrt(((i * 37) % 100) / 100) * 18; let [dx, dy] = [Math.cos(a) * r + wave(t + i * 90, 1100, 1), shake ? Math.sin(a) * r : (((i * i * 7 + i * 5) % 34) + t / fast) % 34 - 18]; if (dx * dx + dy * dy < 330 && dy < 12) set(b, x + dx, 21 + dy, 'W'); }
      ring(b, x, 21, 20.4, 20.4, 'A'); line(b, x - 14, 13, x - 10, 8, 'W'); set(b, x - 15, 15, 'W');
      shape(b, 'M', x - 14, 39, x + 14, 39, x + 17, 47, x - 17, 47); rect(b, x - 14, 39, 29, 1, 'Y'); rect(b, x - 17, 46, 35, 1, 'Y');
    });
  } },
  { id: 'matryoshka', label: 'A crab in a crab in a crab', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const SIZES = [[10, 38, 'R', 11], [6, 26, 'B', 28], [4, 18, 'G', 39], [2.6, 12, 'Y', 47]];
      const doll = (x, y, r, h, c, lift = 0) => {
        // a skittle with a painted face, in two halves
        const own = new Uint32Array(b.length); const top = y - h;
        oval(own, x, y - h * 0.32, r, h * 0.32, c); oval(own, x, top + h * 0.27, r * 0.74, h * 0.28, c); rect(own, x - r * 0.72, top + h * 0.3, r * 1.44, h * 0.25, c);
        oval(own, x, top + h * 0.28, r * 0.55, h * 0.19, 'O');
        const e = Math.max(1, Math.round(r * 0.24)); for (const s of [-1, 1]) rect(own, Math.round(x + s * r * 0.26) - (s < 0 ? e - 1 : 0), top + h * 0.22, r > 8 ? 2 : 1, r > 5 ? 2 : 1, 'E'); if (r > 5) rect(own, x - 1, top + h * 0.37, 3, 1, 'E');
        if (r > 5) { oval(own, x, y - h * 0.26, r * 0.5, h * 0.17, 'W'); disc(own, x, Math.round(y - h * 0.26), r > 8 ? 2 : 1, 'P'); set(own, x, Math.round(y - h * 0.26), 'Y'); for (const s of [-1, 1]) set(own, x + s * Math.round(r * 0.7), y - h * 0.34, 'Y'); }
        const seam = Math.round(y - h * 0.5); own.forEach((pixel, i) => { if (!pixel) return; const row = Math.floor(i / W); if (row > 47) return; const to = row < seam ? row - lift : row; if (to >= 0) b[to * W + (i % W)] = pixel; }); rect(b, x - r * 0.74, seam, r * 1.48 + 1, 1, 'Y');
      };
      SIZES.forEach(([r, h, c, home], i) => {
        const born = i * 1500; if (t < born) return;
        const from = i ? SIZES[i - 1][3] : home; const u = i ? ramp(t, born + 300, born + 1000) : 1;
        const x = from + (home - from) * u; const y = 47 + (u < 1 && u > 0 ? arc(u, 13) : 0);
        const opens = i < 3 ? ramp(t, born + 1200, born + 1500) - ramp(t, born + 2300, born + 2600) : 0;
        if (t > born + 200 || !i) doll(Math.round(x), y, r, h, c, Math.round(opens * 5));
      });
      if (t > 5600) { const u = ramp(t, 5600, 6100); tiny(b, 47 + u * 9, 36 + u * u * 11 + arc(u, 8), 'O', { down: frame(t, 220) === 1 && u === 1, step: frame(t, 220) }); }
    });
  } },
  { id: 'cradle', label: 'Click, clack, click', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      for (const x of [2, 60]) rect(b, x, 4, 2, 42, 'N'); rect(b, 2, 3, 60, 2, 'W'); rect(b, 2, 45, 60, 3, 'C'); rect(b, 2, 45, 60, 1, '#93602f');
      const s = Math.sin((t / 1150) * Math.PI * 2);
      const COLORS = ['O', 'B', 'G', 'P', 'V'];
      for (let i = 0; i < 5; i++) {
        const a = i === 0 ? Math.max(0, s) * 0.25 : i === 4 ? Math.max(0, -s) * -0.25 : 0;
        const [px, py] = [16 + i * 8, 5]; const long = 27;
        const [x, y] = [px - Math.sin(a) * long, py + Math.cos(a) * long];
        line(b, px, py, x, y, 'N');
        disc(b, Math.round(x), Math.round(y) + 2, 3, COLORS[i]); rect(b, x - 2, y + 1, 1, 2, 'E'); rect(b, x + 2, y + 1, 1, 2, 'E'); const hit = Math.abs(s) < 0.3; rect(b, x - (hit ? 0 : 1), y + 4, hit ? 1 : 3, 1, 'E'); for (const k of [-1, 1]) { set(b, x + k * 4, y - 1, COLORS[i]); set(b, x + k * 4, y - 2, COLORS[i]); }
      }
      if (Math.abs(s) < 0.22) { const x = Math.cos((t / 1150) * Math.PI * 2) > 0 ? 20 : 44; spark(b, x, 29, 'Y'); }
    });
  } },
  { id: 'cannon', label: 'Out of the cannon, into the net', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const fire = t > 2300; const u = ramp(t, 2300, 3500); const recoil = fire && t < 2600 ? 2 : 0;
      for (let i = 0; i < 8; i++) { const c = i % 2 ? 'W' : 'R'; const up = (x) => 32 + (x - 32) * 0.75; shape(b, c, up(i * 8), 0, up(i * 8 + 7), 0, i * 8 + 7, 5, i * 8, 5); for (let k = 0; k < 6; k++) rect(b, i * 8 + 1 + k, 6, 1, k > 0 && k < 5 ? 2 : 1, c); }
      rect(b, 46, 34, 1, 13, 'N'); rect(b, 62, 34, 1, 13, 'N'); const sag = t > 3500 && t < 5000 ? Math.abs(Math.sin((t - 3500) / 260)) * (5 - (t - 3500) / 300) : 0; for (let x = 46; x < 63; x++) { const y = 35 + Math.sin(((x - 46) / 16) * Math.PI) * (1 + sag); set(b, x, y, 'W'); if (x % 3 === 0) set(b, x, y + 2, 'W'); set(b, x, y + 3, 'N'); }
      const x = 13 - recoil;
      const inside = t > 1300 && !fire;
      if (!fire) mini(b, t < 1300 ? 34 - ramp(t, 200, 900) * 8 : 21, t < 1300 ? 47 + arc(ramp(t, 900, 1300), 22) : 26, { eyes: inside ? 'wide' : 'open', mouth: 'smile', l: -2, r: -2, lx: 3, rx: 3, step: inside ? null : frame(t, 100) }); if (!fire && inside) wear(b, 21, 26, ['.RRRRR.', 'WWWWWWW']);
      for (let k = -4; k <= 4; k++) line(b, x - 5 + k * 0.6, 42 + k * 0.7, x + 9 + k * 0.6, 26 + k * 0.7, Math.abs(k) > 3 ? 'E' : 'D'); for (let k = -5; k <= 5; k++) line(b, x + 7 + k * 0.6, 27 + k * 0.7, x + 9 + k * 0.6, 25 + k * 0.7, 'N'); disc(b, x, 42, 5, 'R'); disc(b, x, 42, 3, 'Y'); disc(b, x, 42, 1, 'R');
      if (!fire && t > 1300) { line(b, x - 6, 43, x - 9, 40, 'T'); spark(b, x - 9, 39 + frame(t, 100), 'Y'); }
      if (fire) {
        if (t < 2800) for (let i = 0; i < 9; i++) disc(b, 24 + Math.round(Math.cos(i * 0.7) * (t - 2300) / 60), 22 + Math.round(Math.sin(i * 0.7) * (t - 2300) / 80), 2, i % 2 ? 'N' : 'W');
        const landed = u === 1; const hop = landed ? arc(part(t - 3500, 700), Math.max(0, 14 - (t - 3500) / 130)) : 0;
        const [cx, cy] = [22 + u * 32, landed ? 34 + hop : 24 + u * 11 - Math.sin(u * Math.PI) * 13];
        mini(b, cx, cy, { eyes: landed ? 'happy' : 'wide', mouth: 'open', l: landed ? -4 : -2, r: landed ? -4 : -2, lx: landed ? 2 : 0, rx: landed ? 2 : 0, step: frame(t, 90) }); wear(b, cx, cy, ['.RRRRR.', 'WWWWWWW']);
      }
    });
  } },
  { id: 'sleigh', label: 'A sleigh in front of the moon', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      stars(b, t, 12, 0, 0, 64, 40); moon(b, 34, 19, 17, '#fff1c0', '#ecd99a');
      shape(b, 'W', 0, 48, 0, 44, 16, 42, 36, 45, 52, 42, 63, 44, 63, 48); for (const x of [7, 54]) { rect(b, x - 3, 38, 7, 6, 'C'); shape(b, 'W', x - 5, 38, x + 5, 38, x, 33); set(b, x, 41, 'Y'); }
      const bob = wave(t, 1500, 2);
      const y = 22 + bob;
      // two crabs with antlers in front, the big sack behind
      for (const [i, x] of [8, 22].entries()) { const cy = y - 1 + wave(t + i * 260, 900, 1) - (1 - i) * 2; mini(b, x, cy + 4, { color: 'O', eyes: 'open', mouth: 'smile', claws: false, step: frame(t + i * 110, 160), look: 0 }); for (const s of [-1, 1]) { line(b, x + s * 3, cy - 4, x + s * 5, cy - 9, '#c98a4a'); set(b, x + s * 3, cy - 8, '#c98a4a'); set(b, x + s * 6, cy - 6, '#c98a4a'); set(b, x + s * 5, cy - 6, '#c98a4a'); } if (!i) rect(b, x - 1, cy, 2, 2, frame(t, 300) ? 'R' : '#ff8080'); }
      line(b, 28, y, 40, y + 3, '#8a4b1d'); line(b, 13, y - 1, 17, y, '#8a4b1d');
      mini(b, 45, y + 5, { eyes: 'happy', mouth: 'open', l: 0, r: -4, lx: 2, rx: 4, step: null }); wear(b, 45, y + 5, ['...W...', '..RRR..', '.RRRRR.', 'WWWWWWW']);
      disc(b, 55, Math.round(y) - 1, 5, 'C'); rect(b, 53, y - 7, 5, 2, '#54310f'); rect(b, 51, y - 6, 3, 3, 'G'); 
      shape(b, 'R', 38, y + 2, 41, y + 5, 60, y + 5, 62, y - 2, 60, y + 9, 41, y + 9, 38, y + 6); line(b, 38, y + 12, 60, y + 12, 'Y'); line(b, 38, y + 12, 36, y + 10, 'Y'); rect(b, 43, y + 9, 1, 3, 'Y'); rect(b, 56, y + 9, 1, 3, 'Y');
      dots(b, 14, ['W', 'Y'], (i) => { const u = part(t + i * 170, 2400); return [40 + ((i * 7) % 22) + wave(t + i * 99, 900, 1), y + 13 + u * 10]; });
    });
  } },
  { id: 'pyramid', label: 'Three, two, one on top', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const SPOTS = [[14, 47, 'B', 0], [32, 47, 'G', 250], [50, 47, 'V', 500], [23, 36, 'P', 1100], [41, 36, 'Y', 1500], [32, 25, 'O', 2300]];
      const crash = ramp(t, 5000, 5600); const wobble = t > 3300 && !crash ? 1 : 0;
      SPOTS.forEach(([x, y, color, at], i) => {
        const u = ramp(t, at, at + 600); if (!u && i > 2) return;
        const level = (47 - y) / 11; const top = i === 5;
        let [px, py] = [x + (i < 3 ? 0 : (1 - u) * (i % 2 ? -14 : 14)), i < 3 ? y : 47 - (47 - y) * u + arc(u, 5)];
        px += wobble * wave(t, 420, 1) * level;
        if (crash) { px = [9, 32, 55, 19, 45, 32][i]; const down = [0, 0, 0, 0, 0, 9][i]; py = y + (47 - down - y) * crash + (crash < 1 ? arc(crash, 4) : 0); }
        mini(b, px, py, { color, eyes: crash ? (crash < 1 ? 'wide' : i === 5 ? 'happy' : 'dead') : wobble ? (top ? 'happy' : 'wide') : 'open', mouth: crash || wobble ? 'open' : 'smile', l: top ? -5 : level < 2 && t > 1000 && !crash ? -3 : 0, r: top ? -5 : level < 2 && t > 1000 && !crash ? -3 : 0, lx: top ? 0 : 4, rx: top ? 0 : 4 });
      });
      if (t > 3000 && t < 5000) dots(b, 14, ['Y', 'W', 'R', 'B'], (i) => [(i * 19 + 5) % 64, (t / 40 + i * 13) % 44]);
      if (crash === 1) for (let i = 0; i < 6; i++) set(b, 8 + i * 9.6 + Math.cos(t / 150 + i) * 3, 33 + Math.sin(t / 150 + i), 'Y');
    });
  } },
];
