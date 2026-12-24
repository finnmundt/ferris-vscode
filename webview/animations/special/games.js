// He plays, or is inside the game himself.

import { W, set, rect, art, line, text, textWidth } from '../../sprite.js';
import { frame, wave, ramp, arc, part, happy, disc, dots, spark, box } from '../kit.js';
import { CRATE } from '../props.js';
import { mini, tiny } from '../crew.js';
import { scene, shape, oval, panel, cloud } from '../scenery.js';

const BUG = [['G...G', '.GGG.', 'GEGEG', 'GGGGG', 'G.G.G'], ['.G.G.', '.GGG.', 'GEGEG', 'GGGGG', '.G.G.']];
const INVADERS = [
  // a ladybird and a beetle
  [['.E....E.', '..EEEE..', '.RREERR.', 'RRERRERR', 'RERRRRER', '.E.E.E..'], ['E......E', '..EEEE..', '.RREERR.', 'RRERRERR', 'RERRRRER', '..E.E.E.']],
  [['.G.VV.G.', '..VVVV..', 'GVWVVWVG', '.VVVVVV.', 'GVVVVVVG', '..VVVV..'], ['G..VV..G', '..VVVV..', '.VWVVWV.', 'GVVVVVVG', '.VVVVVV.', 'G.VVVV.G']],
];
const TRUCK = ['BBBBBBBB.AA', 'BBBBBBBB.AAA', 'BBBBBBBBNNNN', 'BBBBBBBBNNNN', '.EE...EE.EE.'].map((row) => row.padEnd(12, '.'));
const TAXI = ['...YYYYY...', '..YAAYAAY..', 'YYYYYYYYYYY', 'YYYYYYYYYYR', '..EE...EE..'];
const big = (b, str, x, y, color, scale = 2) => { const own = new Uint32Array(b.length); text(own, str, 0, 0, 'W'); for (let j = 0; j < 5; j++) for (let i = 0; i < textWidth(str); i++) if (own[j * W + i]) rect(b, x + i * scale, y + j * scale, scale, scale, color); };

export default [
  { id: 'muncher', label: 'Eating his way through the maze', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      panel(b, 0, 6, 64, 38, '#070a18');
      const wall = (x, y, w, h) => box(b, x, y, w, h, '#2f9e63');
      wall(1, 7, 62, 36); wall(7, 13, 20, 6); wall(37, 13, 20, 6); wall(7, 31, 20, 6); wall(37, 31, 20, 6); rect(b, 31, 7, 1, 9, '#2f9e63'); rect(b, 31, 34, 1, 9, '#2f9e63');
      const hunting = t > 3500;
      const x = t < 3500 ? 8 + (t / 3500) * 44 : 52 - Math.min(1, (t - 3500) / 3300) * 43;
      for (let i = 0; i < 12; i++) { const dx = 6 + i * 4.7; if (i < 11 ? (hunting ? false : dx > x + 3) : !hunting) { if (i === 11) { if (frame(t, 200)) { rect(b, 55, 23, 5, 5, 'C'); rect(b, 56, 24, 3, 3, 'T'); } } else rect(b, dx, 25, 1, 1, 'T'); } }
      for (const y of [10, 40]) for (let i = 0; i < 12; i++) if (Math.abs(i * 5 + 4 - 31) > 1) set(b, 4 + i * 5, y, 'T');
      for (let i = 0; i < 3; i++) {
        const caught = t > 4700 + i * 800;
        const at = hunting ? 39 - i * 9 - ramp(t, 3500, 4700 + i * 800) * (6 + i * 1.5) : x - 13 - i * 9;
        if (at > 2 && at < 60 && !caught) art(b, BUG[frame(t + i * 90, 160)], at - 2, 23, { swap: hunting ? { G: frame(t, 240) && t > 5600 ? 'W' : 'N', E: 'W' } : { G: ['G', 'V', 'Y'][i] } });
        if (caught && t < 5400 + i * 800) text(b, `${2 << i}00`, 50, 0, 'A');
      }
      const chomp = frame(t, 130);
      const side = hunting ? -1 : 1;
      oval(b, x, 25, 4, 3.6, 'O'); set(b, x - side, 23, 'E'); set(b, x - side, 22, 'E');
      if (chomp) shape(b, '#070a18', x + side * 5, 22, x + side * 5, 28, x, 25); else line(b, x, 25, x + side * 4, 25, '#070a18');
      for (const k of [-2, 0, 2]) set(b, x + k, 29, 'S'); for (const s of [-1, 1]) { set(b, x + s * 4, 21, 'O'); set(b, x + s * 5, 20, 'O'); }
      text(b, `${Math.min(990, Math.floor(t / 60) * 10)}`, 3, 0, 'W');
    });
  } },
  { id: 'invaders', label: 'Bugs from outer space', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      for (let i = 0; i < 9; i++) set(b, (i * 23 + 5) % 64, (i * 13 + 3) % 30, 'D');
      const step = Math.floor(t / 450);
      const sx = [0, 1, 2, 3, 4, 3, 2, 1][step % 8] * 2;
      const y = 6 + Math.floor(step / 8) * 3;
      const DEAD = [[6, 800], [7, 1500], [8, 2200], [2, 2900], [5, 3600], [1, 4300], [3, 5000], [0, 5600], [4, 6200]];
      const x = (time) => { const next = DEAD.find(([, at]) => time < at) || DEAD.at(-1); const place = next[0] % 5; return 7 + place * 11 + 2; };
      let gun = 32;
      for (let time = 0; time <= t; time += 60) gun += Math.max(-1.6, Math.min(1.6, x(time) - gun));
      for (let i = 0; i < 10; i++) {
        const died = DEAD.find(([n]) => n === i)?.[1] ?? 1e9;
        const [ix, iy] = [2 + sx + (i % 5) * 11, y + Math.floor(i / 5) * 9];
        if (t < died) art(b, INVADERS[Math.floor(i / 5)][step % 2], ix, iy);
        else if (t < died + 260) for (let k = 0; k < 8; k++) set(b, ix + 4 + Math.cos(k * 0.785) * (2 + (t - died) / 70), iy + 3 + Math.sin(k * 0.785) * (2 + (t - died) / 70), 'Y');
        if (t > died - 260 && t < died) rect(b, ix + 4, iy + 6 + ((died - t) / 260) * (34 - iy), 1, 3, 'W');
      }
      if (t % 1700 < 900) { const bx = 14 + ((step * 7) % 35); rect(b, bx, 24 + (t % 1700) / 50, 1, 3, 'R'); }
      for (const cx of [8, 28, 48]) { rect(b, cx, 33, 9, 3, 'G'); rect(b, cx, 36, 3, 2, 'G'); rect(b, cx + 6, 36, 3, 2, 'G'); }
      mini(b, gun, 47, { eyes: 'angry', mouth: 'flat', l: 1, r: 1, lx: 2, rx: 2, look: 0, step: frame(t, 120) }); rect(b, gun - 1, 37, 3, 3, 'N');
    });
  } },
  { id: 'pong', label: 'Table tennis with two lines', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      panel(b, 0, 2, 64, 44, '#0a0a0c'); for (let y = 4; y < 45; y += 5) rect(b, 31, y, 2, 3, 'N');
      const over = t > 5600;
      const round = 1100;
      const u = part(Math.min(t, 5599), round);
      const right = Math.floor(Math.min(t, 5599) / round) % 2 === 0;
      const HITS = [24, 12, 34, 18, 30, 40];
      const n = Math.min(5, Math.floor(Math.min(t, 5599) / round));
      const by = HITS[n] + ((HITS[n + 1] ?? 40) - HITS[n]) * u;
      const bx = right ? 13 + u * 38 : 51 - u * 38;
      const goal = (side) => { const mine = right === (side > 0); return mine ? by : HITS[n] + (HITS[n + 2] !== undefined ? (HITS[n + 2] - HITS[n]) * u * 0.8 : 0); };
      const ly = Math.min(36, goal(-1) - 5); const ry = Math.min(36, over ? 16 : goal(1) - 5);
      rect(b, 10, ly, 2, 10, 'W'); rect(b, 53, ry, 2, 10, 'W');
      tiny(b, 5, ly + 8, 'O', { down: false }); tiny(b, 59, ry + 8, 'B', { down: false });
      if (!over) rect(b, bx, by, 2, 2, 'W');
      big(b, over ? '1' : '0', 20, 5, 'W'); big(b, '0', 38, 5, 'W');
      if (over && frame(t, 200)) spark(b, 60, 40, 'Y');
    });
  } },
  { id: 'snakegame', label: 'The snake gets longer', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      panel(b, 2, 2, 60, 46, '#9bbc5a'); box(b, 4, 4, 56, 42, '#2f4a1c');
      const at = (i) => { // a way through the field, in steps of 4 pixels
        const WAY = [[1, 5], [9, 5], [9, 2], [3, 2], [3, 8], [11, 8], [11, 1], [12, 1], [12, 6], [7, 6], [7, 3], [5, 3], [5, 7], [1, 7]];
        let left = Math.max(0, i);
        for (let k = 0; k + 1 < WAY.length; k++) { const [[x0, y0], [x1, y1]] = [WAY[k], WAY[k + 1]]; const long = Math.abs(x1 - x0) + Math.abs(y1 - y0); if (left <= long) return [x0 + Math.sign(x1 - x0) * left, y0 + Math.sign(y1 - y0) * left]; left -= long; }
        return WAY.at(-1);
      };
      const head = Math.floor(t / 125);
      const FOOD = [7, 14, 24, 32, 41, 50];
      const eaten = FOOD.filter((f) => head >= f).length;
      const next = FOOD[eaten];
      const cell = (x, y, c) => rect(b, 5 + x * 4, 6 + y * 4, 3, 3, c);
      if (next) { const [x, y] = at(next); tiny(b, 6 + x * 4, 8 + y * 4 + 1, 'S', { down: true }); }
      for (let i = 3 + eaten * 2; i > 0; i--) { const [x, y] = at(head - i); cell(x, y, '#2f4a1c'); const [nx, ny] = at(head - i + 1); rect(b, 5 + ((x + nx) / 2) * 4, 6 + ((y + ny) / 2) * 4, 3, 3, '#2f4a1c'); }
      const [hx, hy] = at(head); rect(b, 4 + hx * 4, 5 + hy * 4, 5, 5, '#1b2e10'); set(b, 5 + hx * 4, 6 + hy * 4, 'W'); set(b, 7 + hx * 4, 6 + hy * 4, 'W');
      text(b, `${eaten}`, 55, 39, '#2f4a1c');
    });
  } },
  { id: 'platformer', label: 'Jump, hit, collect', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const cam = Math.max(0, ramp(t, 3600, 5600) * 26);
      cloud(b, 34 - Math.round(cam / 3), 1); cloud(b, 9, 5);
      shape(b, 'F', 0, 42, 8, 32, 17, 42);
      for (let x = 0; x < 64; x++) { const k = Math.floor(x + cam); rect(b, x, 42, 1, 6, k % 8 === 7 ? '#54310f' : 'C'); set(b, x, 42, 'G'); set(b, x, 43, 'G'); if (k % 8 !== 7) set(b, x, 45 + (k % 2), '#54310f'); }
      const jumps = [900, 1900, 2900];
      const n = jumps.filter((at) => t > at + 260).length;
      const x = t < 700 ? 10 + (t / 700) * 18 : 28 + ramp(t, 3600, 5600) * 5;
      const j = jumps.find((at) => t > at && t < at + 620);
      const leap = t > 4300 && t < 5000 ? (t - 4300) / 700 : 0;
      const y = 41 + (j ? arc((t - j) / 620, 9) : 0) + (leap ? arc(leap, 17) : 0);
      const bx = 24 - cam;
      const bump = j && t > j + 220 && t < j + 400 ? -2 : 0;
      if (bx > -0.4) { rect(b, bx, 14 + bump, 9, 9, n >= 3 ? 'D' : 'P'); box(b, bx, 14 + bump, 9, 9, n >= 3 ? 'N' : '#d8628a'); if (n < 3) text(b, '!', bx + 3, 16 + bump, 'W'); for (const s of [-1, 1]) if (bx + s * 10 > 0) { art(b, CRATE, bx + s * 10, 15); rect(b, bx + s * 10, 14, 8, 1, 'T'); rect(b, bx + s * 10, 21, 8, 1, '#54310f'); } }
      jumps.forEach((at) => { const u = ramp(t, at + 260, at + 900); if (u && u < 1) { const gy = 8 + arc(u, 4); const w = [7, 4, 1, 4][Math.floor(t / 70) % 4]; oval(b, bx + 4, gy, w / 2, 3.4, 'Y'); if (w > 4) rect(b, bx + 3, gy - 1, 2, 3, '#d19c12'); } });
      // a flag at the end of the way, and a bug that walks
      const px = 74 - cam * 0.8;
      if (px < 62) { rect(b, px, 18, 1, 24, 'W'); set(b, px, 17, 'Y'); for (let k = 1; k < 9; k++) if (px + k < 63.4) rect(b, px + k, 19 + wave(t + k * 70, 500, 1), 1, 6, (Math.floor(k / 2)) % 2 ? 'W' : 'B'); }
      const flat = t > 4980;
      const gx = 44 - ramp(t, 3600, 5000) * 6;
      if (t > 1200 && t < 5600) { if (flat) rect(b, gx - 3, 40, 7, 2, 'V'); else art(b, BUG[frame(t, 220)], gx - 2, 37, { swap: { G: 'V' } }); }
      mini(b, flat ? Math.max(x, gx) : x + leap * 6, y, { eyes: 'open', mouth: j || leap ? 'open' : 'smile', step: t < 700 || t > 3600 ? frame(t, 90) : 0, l: j || leap ? -4 : 0, r: j || leap ? -5 : 0, look: 0 });
      text(b, `${n}`, 57, 1, 'Y'); oval(b, 52, 3, 1.5, 2, 'Y');
    });
  } },
  { id: 'asteroids', label: 'Alone among the rocks', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      panel(b, 0, 0, 64, 48, '#050509');
      const rock = (x, y, r, turn, color = 'W') => { let last; for (let i = 0; i <= 9; i++) { const a = (i / 9) * Math.PI * 2 + turn; const far = r * (0.75 + ((i % 9) * 7 % 4) / 9); const next = [x + Math.cos(a) * far, y + Math.sin(a) * far]; if (last) line(b, ...last, ...next, color); last = next; } };
      const SHOTS = [1400, 2900, 4400];
      const ROCKS = [[13, 11, 8, 900], [51, 14, 9, 1100], [47, 38, 7, 1500]];
      const aim = [[13, 11], [51, 14], [47, 38]];
      const n = SHOTS.filter((at) => t > at + 250).length;
      const want = aim.map(([x, y]) => Math.atan2(y - 27, x - 27));
      const from = n ? want[n - 1] : -Math.PI / 2;
      const to = want[Math.min(n, 2)];
      let diff = ((to - from + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const a = from + diff * ramp(t, (n ? SHOTS[n - 1] + 350 : 300), (SHOTS[Math.min(n, 2)] - 200));
      ROCKS.forEach(([x, y, r, speed], i) => {
        const hit = t - (SHOTS[i] + 250);
        if (hit < 0) rock(x + Math.sin(t / speed) * 2, y + Math.cos(t / speed) * 2, r, t / speed);
        else for (const k of [0, 1, 2]) { const out = Math.min(16, 3 + hit / 170); const [rx, ry] = [x + Math.cos(k * 2.1 + i) * out, y + Math.sin(k * 2.1 + i) * out]; if (rx > 4 && rx < 60 && ry > 4 && ry < 44) rock(rx, ry, 3, t / 400 + k, 'N'); if (hit < 300) dots(b, 9, ['Y', 'W'], (m) => [x + Math.cos(m * 0.7) * (hit / 30), y + Math.sin(m * 0.7) * (hit / 30)]); }
        const shot = (t - SHOTS[i]) / 250; if (shot > 0 && shot < 1) { const [sx, sy] = [27 + (x - 27) * shot, 27 + (y - 27) * shot]; rect(b, sx, sy, 2, 2, 'Y'); }
      });
      const c = (d, s) => [27 + Math.cos(a + d) * s, 27 + Math.sin(a + d) * s];
      const [nose, left, tail, right] = [c(0, 10), c(2.5, 9), c(Math.PI, 4), c(-2.5, 9)];
      line(b, ...nose, ...left, 'W'); line(b, ...left, ...tail, 'W'); line(b, ...tail, ...right, 'W'); line(b, ...right, ...nose, 'W');
      tiny(b, 27, 29, 'O', { down: true });
      if (frame(t, 90)) line(b, ...c(Math.PI, 6), ...c(Math.PI, 10), 'O');
      text(b, `${n * 100}`, 2, 2, 'W');
    });
  } },
  { id: 'barrels', label: 'Jumping over barrels', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const FLOORS = [[46, 0], [32, 0], [18, 0]];
      const tilt = (n, x) => FLOORS[n][0] + (n % 2 ? -(32 - x) / 16 : (32 - x) / 16) * (n ? 1 : 0);
      FLOORS.forEach((_, n) => { for (let x = n === 1 ? 6 : 0; x < (n === 2 ? 56 : 64); x++) { const y = tilt(n, x); set(b, x, y, 'C'); set(b, x, y + 1, x % 8 === 7 ? '#54310f' : '#a8612a'); set(b, x, y + 2, '#54310f'); } });
      for (const [x, n] of [[54, 0], [10, 1]]) { const [y0, y1] = [tilt(n + 1, x), tilt(n, x)]; rect(b, x, y0 + 3, 1, y1 - y0 - 3, 'T'); rect(b, x + 5, y0 + 3, 1, y1 - y0 - 3, 'T'); for (let y = y0 + 4; y < y1; y += 3) rect(b, x, y, 6, 1, 'T'); }
      // up there a big grumpy one throws barrels
      const throwing = t % 2300 < 500;
      mini(b, 10, 16, { color: 'V', eyes: 'angry', mouth: 'fangs', l: throwing ? -4 : frame(t, 300) * -3, r: throwing ? 1 : -3 + frame(t, 300) * 3 }); 
      const roll = (at) => {
        if (at < 0) return;
        const way = at / 26;
        let [x, y] = [20 + way, tilt(2, 20 + way) - 2];
        if (x > 58) { const d = way - 38; const fall = Math.min(1, d / 10); x = 58; y = 16 + fall * 13; if (fall === 1) { x = 58 - (d - 10); y = tilt(1, x) - 2; } if (x < 4) return; }
        disc(b, Math.round(x), Math.round(y), 2, 'B'); const a = t / 90; line(b, x - Math.cos(a) * 2, y - Math.sin(a) * 2, x + Math.cos(a) * 2, y + Math.sin(a) * 2, 'W');
        return [x, y];
      };
      for (const start of [300, 2600, 4900]) roll(t - start);
      const climb = ramp(t, 1500, 2300);
      const x = t < 1500 ? 14 + (t / 1500) * 42 : 56 - ramp(t, 2300, 6200) * 34;
      const n = climb < 1 ? 0 : 1;
      const base = climb > 0 && climb < 1 ? 45 - climb * 13 : tilt(n, x) - 1;
      const near = [300, 2600, 4900].some((s) => { const d = (t - s) / 26 - 48; const bx = 58 - d; return d > 0 && Math.abs(bx - x) < 8; });
      const hop = near ? -5 : 0;
      const over = t > 6200;
      mini(b, x, base + hop, { eyes: over ? 'happy' : 'open', mouth: hop || over ? 'open' : 'smile', step: over ? 0 : frame(t, 100), l: over || (climb && climb < 1) ? -3 : hop ? 1 : 0, r: over ? -3 : hop ? 1 : 0, lx: 2, rx: 2, look: n ? -1 : 0 });
      if (hop) text(b, '100', 50, 2, 'W');
    });
  } },
  { id: 'roadcrossing', label: 'Why did the crab cross the road?', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      rect(b, 0, 0, 64, 8, 'G'); rect(b, 0, 40, 64, 8, 'G'); rect(b, 0, 8, 64, 32, '#3a3f47'); for (const y of [18, 29]) for (let x = 2; x < 64; x += 9) rect(b, x, y, 5, 1, 'Y');
      for (const [x, y] of [[5, 3], [17, 5], [47, 2], [58, 5], [13, 44], [50, 45]]) { set(b, x, y, 'W'); set(b, x + 1, y, 'Y'); }
      // the traffic and his hops are timed so that he always gets through
      const lanes = [[31, 1, 26, 34, TAXI], [20, -1, 21, 92, TRUCK], [10, 1, 31, 83, TAXI]];
      lanes.forEach(([y, side, speed, phase, car], n) => {
        const wide = car[0].length;
        for (let i = 0; i < 2; i++) {
          const raw = ((t * speed) / 1000 + i * 56 + phase) % 112;
          const x = Math.round(side > 0 ? raw - 24 : 88 - raw);
          car.forEach((row, j) => [...row].forEach((c, k) => { const px = x + (side > 0 ? k : wide - 1 - k); if (c !== '.' && px >= 0 && px < 64) set(b, px, y + 1 + j, n === 2 && c === 'Y' ? 'R' : c); }));
        }
      });
      const HOPS = [1150, 2050, 3050, 3700];
      const SPOTS = [47, 38, 27, 17, 7];
      const n = HOPS.filter((at) => t > at).length;
      const u = n ? Math.min(1, (t - HOPS[n - 1]) / 200) : 1;
      const from = SPOTS[Math.max(0, n - 1)];
      const safe = n === 4 && u === 1;
      tiny(b, 32, from + (SPOTS[n] - from) * u - (safe ? frame(t, 200) : 0), 'O', { down: u === 1 && !safe, step: u < 1 || t % 700 < 200 ? frame(t, 100) : 0 });
      if (safe) dots(b, 10, ['Y', 'W', 'P'], (i) => [32 + Math.cos(i * 0.63) * (7 + ((t / 90) % 5)), Math.max(0, 5 + Math.sin(i * 0.63) * (5 + ((t / 90) % 4)))]);
    });
  } },
  { id: 'racer', label: 'Racing into the sunset', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const curve = Math.sin(t / 1100) * 14;
      panel(b, 1, 1, 62, 47, '#6a3fa0'); rect(b, 1, 11, 62, 6, '#c4508f'); rect(b, 1, 17, 62, 5, '#ff8a5a');
      const sun = 32 - curve * 0.5; disc(b, Math.round(sun), 14, 7, 'Y'); for (const y of [13, 16, 19]) rect(b, sun - 7, y, 15, 1, y < 17 ? '#c4508f' : '#ff8a5a');
      for (let y = 22; y < 48; y++) {
        const near = (y - 21) / 27;
        const z = 1 / near;
        const mid = 32 + curve * (1 - near) ** 2;
        const half = 2 + near * 27;
        const band = Math.floor(z * 5 + t / 90) % 2;
        for (let x = 1; x < 63; x++) { const d = Math.abs(x - mid); set(b, x, y, d < half - 1 - near * 2 ? (d < near * 1.2 && band ? 'W' : '#4a4d57') : d < half ? (band ? 'R' : 'W') : band ? '#1f7d45' : '#2a9a55'); }
      }
      for (let i = 0; i < 2; i++) { const u = part(t + i * 800, 1600) ** 2; const y = 22 + u * 25; const side = i ? 1 : -1; const x = 32 + curve * (1 - u) ** 2 + side * (5 + u * 36); const h = 3 + u * 15; if (x > 4 && x < 59) { rect(b, x, y - h, Math.max(1, u * 3), h, 'C'); for (const [dx, dy] of [[-1, 0], [1, 0], [0, -0.6], [-0.7, 0.4], [0.7, 0.4]]) line(b, x, y - h, Math.max(1, Math.min(62, x + dx * (2 + u * 7))), y - h + dy * (1 + u * 5), 'G'); } }
      const x = 32 + Math.round(curve * 0.5); const y = 46 + frame(t, 80) * -1;
      rect(b, x - 9, y - 6, 19, 6, 'R'); rect(b, x - 7, y - 9, 15, 3, 'R'); rect(b, x - 9, y - 4, 4, 2, 'Y'); rect(b, x + 6, y - 4, 4, 2, 'Y'); rect(b, x - 4, y - 3, 9, 2, 'W'); rect(b, x - 9, y, 4, 2, 'E'); rect(b, x + 6, y, 4, 2, 'E'); rect(b, x - 9, y - 11, 19, 1, 'E'); rect(b, x - 8, y - 10, 1, 4, 'E'); rect(b, x + 8, y - 10, 1, 4, 'E');
      oval(b, x, y - 11, 5, 3, 'O'); for (const s of [-1, 1]) { line(b, x + s * 5, y - 11, x + s * 7, y - 14, 'O'); disc(b, x + s * 8, y - 15, 1, 'O'); }
      text(b, `${180 + (Math.floor(t / 200) * 7) % 40}`, 49, 3, 'W');
    });
  } },
  { id: 'fighting', label: 'Round one, fight!', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const HITS = [1500, 2300, 3000, 3900, 4700];
      const MINE = [0, 1, 0, 0, 0]; // who is hit
      const taken = (who) => HITS.filter((at, i) => MINE[i] === who && t > at).length;
      const hurt = HITS.findIndex((at) => t > at && t < at + 260);
      const ko = t > 4700;
      const hpL = 24 - taken(1) * 8; const hpR = Math.max(0, 24 - taken(0) * 6);
      for (const [x, hp, flip] of [[3, hpL, 1], [36, hpR, 0]]) { rect(b, x, 2, 26, 5, 'W'); rect(b, x + 1, 3, 24, 3, 'M'); rect(b, x + 1 + (flip ? 24 - hp : 0), 3, hp, 3, hp > 8 ? 'Y' : 'R'); } rect(b, 30, 2, 5, 5, 'R'); 
      rect(b, 0, 45, 64, 3, 'C'); for (const x of [2, 58]) { rect(b, x, 22, 3, 23, 'M'); rect(b, x - 1, 20, 5, 2, 'Y'); } line(b, 5, 24, 57, 24, 'M');
      const lunge = HITS.findIndex((at) => t > at - 130 && t < at + 160);
      const byLeft = lunge >= 0 && MINE[lunge] === 0; const byRight = lunge >= 0 && MINE[lunge] === 1;
      const lx = 21 + (byLeft ? 5 : 0) - (hurt >= 0 && MINE[hurt] === 1 ? 4 : 0); const rx = 43 - (byRight ? 5 : 0) + (hurt >= 0 && MINE[hurt] === 0 ? 3 : 0);
      const upper = lunge === 4;
      mini(b, lx, 44 - (upper ? 5 : t % 500 < 250 ? 1 : 0), { eyes: ko ? 'happy' : hurt >= 0 && MINE[hurt] === 1 ? 'closed' : 'angry', mouth: ko ? 'open' : 'flat', r: byLeft ? (upper ? -6 : -1) : 0, l: ko ? -5 : 1, rx: byLeft ? -3 : 1, open: false, step: frame(t, 200) }); rect(b, lx - 5, 44 - 7, 11, 1, 'W');
      if (!ko) { mini(b, rx, 44 - (t % 460 < 230 ? 1 : 0), { color: 'B', eyes: hurt >= 0 && MINE[hurt] === 0 ? 'dead' : 'angry', mouth: hurt >= 0 && MINE[hurt] === 0 ? 'open' : 'flat', l: byRight ? -1 : 0, lx: byRight ? -3 : 1, r: 1, open: false, step: frame(t + 90, 200) }); rect(b, rx - 5, 37, 11, 1, 'R'); }
      else { const u = ramp(t, 4700, 5300); const y = 43 + arc(u, 14); const own = new Uint32Array(b.length); mini(own, 46 + u * 4, 40, { color: 'B', eyes: 'dead', mouth: 'open', l: -1, r: -1, lx: 1, rx: 1, step: frame(t, 180) }); own.forEach((pixel, at) => { const row = 32 + y - Math.floor(at / W) + 1; if (pixel && row >= 0 && row < 45) b[row * W + (at % W)] = pixel; }); if (u === 1) for (let i = 0; i < 3; i++) set(b, 50 + Math.cos(t / 160 + i * 2.1) * 6, 33 + Math.sin(t / 160 + i * 2.1) * 2, 'Y'); }
      if (hurt >= 0) { const x = MINE[hurt] === 0 ? 36 : 28; for (let i = 0; i < 8; i++) line(b, x + Math.cos(i * 0.785) * 2, 35 + Math.sin(i * 0.785) * 2, x + Math.cos(i * 0.785) * 5, 35 + Math.sin(i * 0.785) * 5, i % 2 ? 'Y' : 'W'); }
      if (t > 300 && t < 1200) big(b, 'FIGHT', 13, 13, frame(t, 120) ? 'Y' : 'O');
      if (ko && t > 5000) big(b, 'K.O.', 18, 12, frame(t, 200) ? 'R' : 'Y');
    });
  } },
  { id: 'arrows', label: 'Dancing by the arrows', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const beat = 520;
      const n = Math.floor(t / beat);
      const NOTES = [0, 3, 1, 2, 0, 2, 3, 1, 3, 0, 2, 1, 0, 3];
      const C = ['P', 'B', 'G', 'R'];
      const now = NOTES[n % NOTES.length];
      const fresh = t % beat < 260;
      const UP = ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '..XXX..', '..XXX..', '..XXX..'];
      const arrow = (x, y, dir, c) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const hit = [UP[i][j], UP[6 - j][i], UP[j][i], UP[6 - i][j]][dir]; if (hit === 'X' && y + j >= 1 && y + j < 47) set(b, x + i, y + j, c); } };
      panel(b, 0, 0, 34, 48, '#0d1020');
      for (let i = 0; i < 4; i++) arrow(2 + i * 8, 2, i, fresh && i === now ? 'W' : 'D');
      for (let k = 0; k < 6; k++) { const y = 2 + (k + 1) * 12 - ((t % beat) / beat) * 12; const dir = NOTES[(n + k + 1) % NOTES.length]; if (y < 46) arrow(2 + dir * 8, Math.round(y), dir, C[dir]); }
      const x = 49 + (fresh ? [-4, 0, 0, 4][now] : 0);
      mini(b, x, 42 - (fresh && now === 2 ? 5 : 0), { eyes: 'happy', mouth: 'open', step: n % 2, l: fresh && (now === 0 || now === 2) ? -5 : 0, r: fresh && (now === 3 || now === 2) ? -5 : 0 });
      for (let i = 0; i < 4; i++) rect(b, 36 + i * 7, 43, 6, 4, fresh && i === now ? 'W' : C[i]);
      if (fresh) text(b, n % 4 === 3 ? 'WOW!' : 'YES!', 42, 14 - Math.floor((t % beat) / 90), 'Y');
    });
  } },
  { id: 'clawmachine', label: 'The claw decides', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      panel(b, 8, 0, 48, 48, 'R'); rect(b, 11, 6, 42, 27, '#12304a'); rect(b, 8, 34, 48, 14, 'M'); text(b, 'CRABS', 23, 0, 'Y');
      const over = ramp(t, 700, 2100);
      const down = ramp(t, 2300, 3100); const up = ramp(t, 3500, 4400);
      const home = ramp(t, 4600, 5700);
      const x = 18 + over * 17 - home * 17;
      const y = 10 + down * 11 - up * 11;
      const drop = ramp(t, 5800, 6100);
      const COLORS = ['B', 'G', 'Y', 'V', 'P', 'B', 'G'];
      for (let i = 0; i < 4; i++) tiny(b, 27 + i * 7, 32, COLORS[i], { down: true });
      for (let i = 0; i < 3; i++) if (i !== 1 || !down || t < 3300) tiny(b, i === 1 ? 35 : 30 + i * 9, 28, i === 1 ? 'O' : COLORS[i + 3], { down: true });
      rect(b, 11, 8, 42, 1, 'N'); rect(b, x, 9, 1, y - 9, 'N'); rect(b, x - 2, y, 5, 2, 'N');
      const shut = t > 3200 && t < 5800;
      for (const s of [-1, 1]) { line(b, x + s * 2, y + 1, x + s * (shut ? 4 : 5), y + 4, 'W'); line(b, x + s * (shut ? 4 : 5), y + 4, x + s * (shut ? 2 : 4), y + 7, 'W'); }
      if (t >= 3300 && drop < 1) tiny(b, x, y + 10 + drop * 14, 'O', { down: false, step: frame(t, 150) });
      rect(b, 11, 25, 12, 8, '#0b1f30'); rect(b, 23, 25, 1, 8, 'N');
      rect(b, 13, 38, 12, 9, 'E'); if (drop === 1) tiny(b, 19, 46, 'O', { step: frame(t, 150) });
      rect(b, 34, 37, 14, 2, 'N'); rect(b, 38 + (t > 700 && t < 2100 ? 1 : t > 4600 && t < 5700 ? -1 : 0), 34, 1, 3, 'W'); rect(b, 37 + (t > 700 && t < 2100 ? 1 : 0), 33, 3, 2, 'Y'); rect(b, 44, 36, 3, 1, t > 2200 && t < 2500 ? 'W' : 'G');
      for (let i = 0; i < 8; i++) set(b, 9, 3 + i * 5, frame(t + i * 90, 200) ? 'Y' : 'W'), set(b, 54, 3 + i * 5, frame(t + i * 90 + 90, 200) ? 'Y' : 'W');
      line(b, 13, 8, 17, 12, '#5d86a8'); 
      if (drop === 1) for (const [dx, dy] of [[12, 35], [27, 37], [19, 34]]) spark(b, dx, dy, 'Y');
    });
  } },
  { id: 'portals', label: 'Falling forever', ms: 6500, run(p, t) {
    p.clip = true;
    scene(p, t, 6500, (b) => {
      const leap = ramp(t, 300, 900);
      const speed = Math.min(1, t / 2600);
      const falling = t > 900;
      const v = 0.035 + speed * 0.05;
      const way = falling ? ((t - 900) * v) % 44 : 0;
      const x = 32;
      const own = new Uint32Array(b.length);
      if (!falling) mini(own, x, 20 + leap * 24 + arc(leap, 6), { eyes: 'open', mouth: 'smile', l: -3, r: -3 });
      else for (const y of [way + 6, way + 6 + 44, way + 6 - 44]) { const part2 = new Uint32Array(b.length); if (y > -2 && y < 60) mini(part2, x, y, { eyes: speed > 0.8 ? 'happy' : 'wide', mouth: 'open', l: -4, r: -4, step: frame(t, 80) }); part2.forEach((pixel, i) => { const row = Math.floor(i / W); if (pixel && row >= 4 && row <= 44) own[i] = pixel; }); }
      oval(b, x, 44, 15, 3, 'B'); oval(b, x, 44, 13, 1.9, '#0b1f30');
      oval(b, x, 4, 15, 3, '#ff9a1f'); oval(b, x, 4, 13, 1.9, '#3a1f0c');
      own.forEach((pixel, i) => { if (pixel) b[i] = pixel; });
      for (let i = -15; i <= 15; i++) { const h = 3 * Math.sqrt(1 - (i / 15.5) ** 2); set(b, x + i, 44 + h, 'B'); set(b, x + i, 45 + h, 'A'); set(b, x + i, 4 - h, '#ff9a1f'); set(b, x + i, 3 - h + 0.4, 'Y'); }
      if (falling) dots(b, 10, ['W', 'A', 'Y'], (i) => [18 + ((i * 11) % 29), 8 + ((i * 9 + 100 - (t * v * 0.8) % 100) % 32)]);
    });
  } },
  { id: 'rpg', label: 'A wild bug appears', ms: 7800, run(p, t) {
    scene(p, t, 7800, (b) => {
      const flash = t < 900 && frame(t, 110);
      panel(b, 1, 1, 62, 46, flash ? 'E' : '#f4f1e2'); if (flash) return;
      oval(b, 46, 22, 14, 3, '#c9d8a0'); oval(b, 15, 32, 14, 3, '#c9d8a0');
      const hit = t > 4300 && t < 4900;
      const dead = ramp(t, 5600, 6200);
      const n = Math.round(24 * (1 - ramp(t, 4600, 5400)));
      if (dead < 1 && !(hit && frame(t, 80))) { const x = 46 + (t < 1300 ? (1 - ramp(t, 500, 1300)) * 6 : 0); const y = 12 + frame(t, 400) + dead * 8; const h = Math.max(1, Math.round(9 * (1 - dead))); for (let k = -1; k <= 1; k++) for (const s of [-1, 1]) line(b, x + s * 5, y + k * 3, x + s * 10, y + k * 4 + 1, '#1f5c31'); oval(b, x, y, 7, h * 0.75, 'G'); for (const [dx, dy] of [[-3, -2], [3, 0], [-1, 3]]) rect(b, x + dx, y + dy, 2, 2, 'F'); for (const e of [-4, 2]) { rect(b, x + e, y - 7, 3, 3, 'W'); set(b, x + e + 1, y - 6, 'E'); } }
      rect(b, 4, 5, 26, 8, 'W'); box(b, 4, 5, 26, 8, 'D'); rect(b, 5, 9, 24, 2, 'N'); rect(b, 5, 9, n, 2, n > 8 ? 'G' : 'R'); for (let i = 0; i < 4; i++) rect(b, 6 + i * 3, 7, 2, 1, 'D');
      const dash = t > 3900 && t < 4400 ? Math.sin(((t - 3900) / 500) * Math.PI) * 12 : 0;
      mini(b, 14 + dash, 32 - dash / 3, { eyes: dead ? 'happy' : 'angry', mouth: dead ? 'open' : 'flat', r: dash ? -2 : 0, l: dead ? -4 : 0 });
      if (hit) spark(b, 40, 14, 'R');
      rect(b, 2, 35, 60, 12, 'W'); box(b, 2, 35, 60, 12, 'D'); box(b, 3, 36, 58, 10, 'N');
      const lines = t < 1900 ? 'A WILD BUG!' : t < 3700 ? null : t < 5600 ? 'FERRIS HITS' : 'BUG FIXED!';
      if (lines) text(b, lines.slice(0, Math.floor((t % 10000 - (t < 1900 ? 900 : t < 5600 ? 3700 : 5600)) / 45)), 7, 39, 'E');
      else { text(b, 'FIX', 14, 39, 'E'); text(b, 'RUN', 40, 39, 'E'); const pick = t > 2500 && t < 3000 ? 1 : 0; shape(b, 'R', pick ? 35 : 9, 38, pick ? 35 : 9, 42, pick ? 37 : 11, 40); }
    });
  } },
];
