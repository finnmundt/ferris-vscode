// Famous paintings, places and moments of science and history.

import { W, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, arc, part, front, back, happy, claws, disc, dots, spark, box } from '../kit.js';
import { mini, tiny } from '../crew.js';
import { scene, shape, oval, ring, panel, moon, stars, cloud, sea, smoke } from '../scenery.js';

/** A golden frame around everything that is painted. */
const framed = (b) => { for (const [k, c] of [[0, '#8a6a10'], [1, '#f2c94c'], [2, '#b98a1a']]) box(b, k, k, 64 - k * 2, 48 - k * 2, c); };

export default [
  { id: 'scream', label: 'A painting full of panic', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      for (let y = 3; y < 45; y++) for (let x = 3; x < 61; x++) {
        const bend = Math.sin(x / 9 + t / 900) * 2.4 + Math.sin(x / 4 - t / 1300) * 0.8;
        const k = Math.floor((y + bend) / 2.6);
        let c = ['#ff7a2a', '#ffb347', '#d9421e', '#ffd36a', '#e8642a'][((k % 5) + 5) % 5];
        if (y > 20 + Math.sin(x / 7) * 3) { const m = Math.floor((x + y * 0.6 + Math.sin(y / 3 + t / 700) * 2) / 3); c = ['#1f3f6b', '#2f6a8a', '#173152', '#3f8a94'][((m % 4) + 4) % 4]; }
        if (y > 28 + (60 - x) * 0.0 + (x < 40 ? (40 - x) * 0.0 : 0) && y > 47 - (61 - x) * 0.62) c = Math.floor((x + y * 1.6) / 4) % 2 ? '#8a4b1d' : '#a8612a';
        set(b, x, y, c);
      }
      for (const d of [0, 1, 6, 7]) line(b, 60, 8 + d, 3, 37 + d, d % 2 ? '#54310f' : '#c9803a'); // the railing
      for (const [x, y] of [[9, 25], [14, 23]]) { rect(b, x, y, 3, 9, '#1a1420'); disc(b, x + 1, y - 1, 1, '#1a1420'); }
      const shake = t > 1500 && t < 5200 ? wave(t, 90, 1) : 0;
      const x = 37 + shake; const y = 33;
      // hands on the cheeks
      shape(b, '#241a2e', x - 7, 45, x + 7, 45, x + 5, 37, x - 5, 37);
      oval(b, x, y - 6, 8, 9, 'O'); oval(b, x, y - 2, 5, 6, 'O');
      for (const s of [-1, 1]) { disc(b, x + s * 3, y - 8, 2, 'W'); set(b, x + s * 3, y - 8, 'E'); line(b, x + s * 6, 44, x + s * 9, y + 2, 'S'); line(b, x + s * 7, 44, x + s * 10, y + 2, 'S'); shape(b, 'O', x + s * 9, y + 3, x + s * 11, y - 5, x + s * 9, y - 7, x + s * 7, y - 1); line(b, x + s * 9, y - 7, x + s * 9, y - 3, 'K'); }
      oval(b, x, y, 2, t > 1500 && t < 5200 ? 4 : 3, 'E');
      framed(b);
    });
  } },
  { id: 'greatwave', label: 'The great wave', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      rect(b, 3, 3, 58, 42, '#e9dcb4'); rect(b, 3, 26, 58, 12, '#d9c793');
      shape(b, '#2f4f7f', 25, 37, 37, 24, 40, 24, 52, 37); shape(b, 'W', 34, 28, 37, 24, 40, 24, 43, 28, 40, 27, 38, 29, 36, 27);
      const grow = wave(t, 3000, 1);
      const deep = '#1f3f7a'; const mid = '#3f6fae';
      // the wave stands up on the left and bends over
      shape(b, deep, 3, 45, 3, 14, 8, 8 - grow, 16, 5 - grow, 25, 7 - grow, 31, 13 - grow, 28, 12 - grow, 21, 13, 17, 18, 17, 26, 22, 34, 32, 39, 32, 45);
      for (const k of [0, 1, 2, 3]) { line(b, 5 + k * 3, 42, 5 + k * 2, 18 - k * 2, mid); line(b, 5 + k * 2, 18 - k * 2, 13 + k * 3, 9 - grow + k, mid); }
      const FOAM = [[7, 8], [11, 6], [15, 4], [19, 4], [23, 5], [27, 8], [30, 11], [32, 14], [28, 14], [24, 13], [21, 14]];
      FOAM.forEach(([x, y], i) => { const j = frame(t + i * 130, 400); rect(b, x - 1, y - 1 - grow + (y > 10 ? 1 : 0), 3, 2, 'W'); set(b, x + 2, y + 1 - grow, 'W'); set(b, x + 1 + j, y + 3 - grow, 'W'); });
      dots(b, 9, ['W'], (i) => [26 + ((i * 7) % 15), 12 + ((t / 90 + i * 5) % 16)]);
      const y = 36 + wave(t, 1500, 2);
      shape(b, '#c9803a', 32, y - 2, 36, y + 2, 54, y + 2, 60, y - 5, 54, y - 1, 36, y - 1);
      for (const [i, x] of [40, 48, 55].entries()) if (i !== 1) tiny(b, x, y - 1, i ? 'B' : 'G', { down: true }); mini(b, 48, y, { eyes: 'wide', mouth: 'open', l: -3, r: -3, lx: 2, rx: 2, step: null });
      for (let x = 3; x < 61; x++) { const h = 40 + Math.sin(x / 5 + t / 400) * 1.6; rect(b, x, h, 1, 45 - h, deep); rect(b, x, h, 1, 1, 'W'); if ((x + Math.floor(t / 200)) % 6 < 3) set(b, x, h + 3, mid); }
      framed(b);
    });
  } },
  { id: 'starrynight', label: 'The sky begins to swirl', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const SWIRLS = [[25, 15, 8, 1], [38, 19, 6, -1]];
      const LIGHTS = [[10, 9, 3], [17, 23, 2], [34, 8, 2], [45, 10, 2], [48, 24, 2]];
      const blue = ['#1c2f6b', '#2a4a9a', '#3f6fc0', '#18265a', '#6f9fe0'];
      for (let y = 3; y < 45; y++) for (let x = 3; x < 61; x++) {
        let k = (y + Math.sin(x / 8 - t / 600) * 2.5 + 2) / 2.3;
        for (const [cx, cy, r, side] of SWIRLS) { const d = Math.hypot(x - cx, (y - cy) * 1.25); if (d < r + 1) k = d * 0.75 + side * Math.atan2(y - cy, x - cx) * 0.8 + t / 330; }
        set(b, x, y, blue[((Math.floor(k) % 5) + 5) % 5]);
      }
      for (const [i, [x, y, r]] of LIGHTS.entries()) { const big = r + frame(t + i * 230, 500); ring(b, x, y, big + 2, big + 2, '#f2d36a'); disc(b, x, y, big, '#ffe98a'); disc(b, x, y, 1, 'W'); }
      disc(b, 54, 10, 5, '#f7b733'); disc(b, 52, 9, 4, '#3f6fc0'); ring(b, 53, 10, 7, 7, '#f2d36a');
      shape(b, '#24406b', 3, 45, 3, 36, 20, 33, 38, 37, 61, 31, 61, 45); 
      for (const [x, y, w] of [[25, 38, 6], [33, 40, 7], [42, 38, 6], [50, 40, 6]]) { rect(b, x, y, w, 45 - y, '#5f719c'); shape(b, '#8a4a4a', x - 1, y, x + w, y, x + w / 2 - 0.5, y - 3); rect(b, x + 2, y + 2, 2, 2, frame(t + x * 70, 900) ? 'Y' : '#ffb347'); } shape(b, '#5f719c', 38, 38, 41, 38, 39.5, 25);
      const sway = wave(t, 1800, 1);
      shape(b, '#12251a', 5, 45, 17, 45, 15, 30, 12 + sway, 13, 9 + sway, 24, 6, 34); shape(b, '#1f4a2a', 9, 45, 13, 45, 12, 30, 11 + sway, 20);
      tiny(b, 36, 37, 'O', { down: false });
      framed(b);
    });
  } },
  { id: 'creation', label: 'Two claws almost touch', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      rect(b, 0, 0, 64, 48, '#cfd9d2'); for (let i = 0; i < 6; i++) line(b, 0, 4 + i * 8, 63, 1 + i * 8, '#c0ccc6'); line(b, 20, 0, 24, 14, '#a9b7b0'); line(b, 24, 14, 22, 20, '#a9b7b0'); line(b, 47, 48, 44, 38, '#a9b7b0');
      shape(b, '#5f8a4a', 0, 48, 0, 31, 9, 34, 21, 40, 30, 48); shape(b, '#3f6f9a', 0, 48, 0, 40, 12, 43, 20, 48);
      const near = ramp(t, 900, 3000);
      const touch = t > 3300;
      // a red cloak full of small helpers
      oval(b, 49, 18, 14, 13, '#b5485a'); oval(b, 49, 18, 12, 11, '#8f1f34');
      for (const [x, y, c] of [[44, 13, 'P'], [55, 13, 'Y'], [59, 23, 'G']]) tiny(b, x, y + frame(t + x * 50, 500), c, { down: true });
      mini(b, 49, 27, { color: '#c98a5a', eyes: 'open', mouth: 'flat', rx: 1, r: -2, claws: 'r', look: -1, step: 0 }); for (let i = 0; i < 9; i++) if (Math.abs(i - 4) > 1) rect(b, 45 + i, 24, 1, 5 - Math.abs(Math.abs(i - 4) - 2), 'W'); rect(b, 47, 26, 5, 4, 'W'); rect(b, 48, 30, 3, 1, 'W'); shape(b, 'W', 44, 20, 49, 17, 54, 20); set(b, 43, 21, 'W'); set(b, 55, 21, 'W');
      mini(b, 12, 35, { eyes: touch ? 'wide' : 'half', mouth: touch ? 'open' : 'flat', claws: false, step: 0, look: 1 });
      // both arms
      const lx = 27 + near * 2; const rx = 37 - near * 3; const y = 24;
      line(b, 17, 31, lx - 4, y + 2, 'S'); line(b, 17, 32, lx - 4, y + 3, 'S'); art(b, ['.OOO.', 'OOKO.', 'OOOOO', '.OO..'], lx - 5, y + (touch ? 0 : 1));
      line(b, 45, 23, rx + 4, y + 1, '#a0683f'); line(b, 45, 24, rx + 4, y + 2, '#a0683f'); art(b, ['.XXX.', '.XYXX', 'XXXXX', '..XX.'], rx, y - 1, { swap: { X: '#c98a5a', Y: '#6b3f22' } });
      if (touch) { const u = (t / 90) % 4; const mid = (lx + rx) / 2; spark(b, mid, y + 1, 'Y'); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; line(b, mid + Math.cos(a) * (4 + u), y + 1 + Math.sin(a) * (4 + u), mid + Math.cos(a) * (6 + u), y + 1 + Math.sin(a) * (6 + u), i % 2 ? 'Y' : 'W'); } }
    });
  } },
  { id: 'popart', label: 'Four times the same crab', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const LOOKS = [['#ff5fa2', '#ffe14d', '#1f3fd1'], ['#27c4c9', '#ff5a36', '#fff1b0'], ['#ffd23f', '#7a3fe0', '#ff8fb1'], ['#7be04a', '#e0218a', '#152a6b']];
      const turn = Math.floor(t / 900);
      for (let i = 0; i < 4; i++) {
        const shown = t > 250 + i * 350; if (!shown) continue;
        const [x0, y0] = [1 + (i % 2) * 31, (i > 1 ? 24 : 0)];
        const [ground, body, line2] = LOOKS[(i + turn) % 4];
        rect(b, x0, y0, 30, 23, ground);
        const own = new Uint32Array(b.length); mini(own, 15, 11, { eyes: 'open', mouth: 'smile', l: -1, r: -1, lx: 2, rx: 2 });
        // twice as big as usual, in two colours, the second one printed a little beside the first
        for (const second of [true, false]) for (let y = 0; y < 23; y++) for (let x = 0; x < 30; x++) {
          const pixel = own[Math.floor((y + 1) / 2) * W + 8 + Math.floor((x - (second ? 1 : 0)) / 2)]; if (!pixel || (second && !x)) continue;
          const [red, green] = [pixel & 255, (pixel >> 8) & 255];
          set(b, x0 + x, y0 + Math.min(22, y + (second ? 1 : 0)), second ? line2 : red < 60 ? line2 : green > 200 ? 'W' : body);
        }
      }
    });
  } },
  { id: 'moonlanding', label: 'One small step for a crab', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const land = ramp(t, 0, 2000);
      const y = Math.round(-14 + land * 14);
      stars(b, t, 16, 0, 0, 64, 28); disc(b, 53, 9, 6, 'B'); disc(b, 51, 7, 2, 'G'); rect(b, 54, 10, 4, 2, 'G'); set(b, 55, 6, 'W'); rect(b, 50, 12, 3, 1, 'W');
      shape(b, '#9aa3ad', 0, 48, 0, 39, 14, 41, 30, 40, 46, 42, 63, 40, 63, 48); for (const [x, y2, w] of [[8, 44, 7], [33, 45, 9], [52, 43, 6]]) { oval(b, x, y2, w / 2, 1, '#6b747e'); }
      const x = 15;
      rect(b, x - 6, y + 13, 13, 9, 'N'); shape(b, '#c9d2da', x - 6, y + 13, x + 6, y + 13, x + 3, y + 8, x - 3, y + 8); rect(b, x - 2, y + 15, 4, 4, 'E'); rect(b, x + 3, y + 10, 2, 2, 'E'); rect(b, x - 8, y + 22, 17, 7, '#e0b022'); rect(b, x - 8, y + 24, 17, 1, '#a87f12'); for (const s of [-1, 1]) { line(b, x + s * 8, y + 27, x + s * 12, y + 40, 'N'); line(b, x + s * 5, y + 29, x + s * 12, y + 34, 'N'); rect(b, x + s * 12 - 2, y + 40, 5, 1, 'W'); } line(b, x, y + 5, x, y + 8, 'N'); disc(b, x, y + 4, 1, 'W');
      if (land < 1) for (let i = 0; i < 5; i++) line(b, x - 2 + i, y + 30, x - 2 + i, Math.min(40, y + 32 + ((t / 40 + i * 3) % 6)), i % 2 ? 'Y' : 'O');
      if (t > 1700 && t < 2700) dots(b, 10, ['N', 'W'], (i) => [Math.max(0, x + (i - 5) * (2 + (t - 1700) / 300)), 40 - ((i * 3) % 4)]);
      if (t > 2400) {
        const hop = [[2500, 27], [3400, 35], [4300, 43]].reduce((at, [start, to]) => (t > start ? { from: at.to, to, u: ramp(t, start, start + 750) } : at), { from: 21, to: 21, u: 1 });
        const cx = hop.from + (hop.to - hop.from) * hop.u; const cy = 43 + arc(hop.u === 1 ? 0 : hop.u, 9);
        const flagged = t > 5300;
        for (const fx of [25, 27, 33, 35]) if (cx > fx + 1) set(b, fx, 44, '#4a525b');
        mini(b, cx, cy, { eyes: flagged ? 'happy' : 'open', mouth: 'smile', l: flagged ? -2 : -1, r: flagged ? 1 : -1, lx: 2, rx: 1 });
        ring(b, cx, cy - 5, 7.4, 6, 'W'); set(b, cx + 4, cy - 9, 'W'); rect(b, cx - 8, cy - 6, 1, 4, 'N');
        if (flagged) { rect(b, 55, 24, 1, 18, 'W'); rect(b, 56, 24, 7, 6, 'O'); rect(b, 58, 26, 3, 2, 'W'); set(b, 57, 25, 'W'); set(b, 61, 25, 'W'); }
      }
    });
  } },
  { id: 'stoneheads', label: 'Stone heads that look away', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      shape(b, 'F', 0, 48, 0, 41, 20, 39, 44, 40, 63, 38, 63, 48); cloud(b, 5 + Math.floor(t / 900), 2); cloud(b, 40 + Math.floor(t / 1200), 6);
      const peek = (t % 2400) > 1200;
      const HEADS = [[8, 0, 0], [23, 3, 1], [55, 1, 2]];
      for (const [x, dy, i] of HEADS) {
        const g = ['#8a8f94', '#7b8086', '#94999e'][i]; const d = '#5a5f66';
        const y = 14 + dy;
        rect(b, x - 5, y, 11, 27 - dy, g); rect(b, x - 4, y - 1, 9, 1, g); rect(b, x - 6, y + 6, 13, 2, d); // the heavy brow
        for (const s of [-1, 1]) { rect(b, x + s * 3 - 1, y + 8, 3, 3, peek ? 'E' : d); if (peek) set(b, x + s * 3 + Math.sign(39 - x), y + 9, 'W'); rect(b, x + s * 7, y + 8, 1, 8, d); }
        rect(b, x - 1, y + 7, 3, 9, '#a9aeb3'); rect(b, x - 2, y + 14, 5, 2, '#a9aeb3'); rect(b, x - 3, y + 19, 7, 1, d); rect(b, x - 4, y + 23, 9, 1, d); rect(b, x + 4, y, 2, 26 - dy, d);
      }
      const x = 39; const look = Math.floor(t / 1200) % 4 === 0 ? -1 : 1;
      mini(b, x, 47, { eyes: t % 2400 > 1200 && t > 4800 ? 'wide' : 'open', mouth: t > 4800 && peek ? 'open' : 'smile', look: peek ? 0 : look, l: t > 4800 && peek ? -3 : 0, r: t > 4800 && peek ? -3 : 0 });
      if (peek && t > 4800) text(b, '!', 38, 28, 'Y'); else if (peek) text(b, '?', 38, 28, 'W');
    });
  } },
  { id: 'apple', label: 'An apple and an idea', ms: 6500, run(p, t) {
    p.dx = -6;
    const hit = t > 2100;
    p.dy = hit && t < 2250 ? 2 : 0;
    p.eyes = !hit ? 'half' : t < 3300 ? 'dizzy' : 'happy'; p.mouth = !hit ? 'smile' : t < 3300 ? 'open' : 'grin'; p.lookY = hit ? 0 : 1;
    if (t > 3600) claws(p, -5);
    back(p, (b) => {
      rect(b, 50, 18, 7, 30, 'C'); rect(b, 50, 18, 2, 30, '#93602f'); shape(b, 'C', 48, 48, 59, 48, 56, 42, 51, 42); line(b, 51, 22, 40, 15, 'C'); line(b, 51, 23, 40, 16, 'C');
      for (const [x, y, r] of [[38, 9, 7], [50, 8, 8], [57, 13, 6], [30, 11, 5], [46, 15, 6]]) disc(b, x, y, r, 'F'); for (const [x, y, r] of [[37, 7, 4], [49, 6, 5], [58, 11, 3]]) disc(b, x, y, r, 'G');
      for (const [x, y] of [[44, 12], [55, 16], [51, 4]]) { rect(b, x, y, 3, 3, 'R'); set(b, x + 1, y - 1, 'C'); }
    });
    front(p, (b, f) => {
      const apple = (x, y) => { rect(b, x - 2, y - 2, 5, 4, 'R'); rect(b, x - 1, y + 2, 3, 1, 'R'); set(b, x - 1, y - 1, 'P'); set(b, x, y - 3, 'C'); set(b, x + 1, y - 4, 'G'); };
      const drop = ramp(t, 1650, 2100);
      if (!hit) apple(f.cx, 15 + drop * drop * (f.top - 18));
      else { const u = ramp(t, 2100, 2900); apple(f.cx - u * 21, u < 1 ? f.top - 4 + u * u * (47 - f.top) + arc(u, 9) : 45); }
      if (t > 3600) { const [x, y] = [f.cx, f.top - 11]; disc(b, x, y, 4, frame(t, 260) ? 'Y' : '#fff1a0'); rect(b, x - 1, y + 4, 3, 2, 'N'); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; if (Math.sin(a) < 0.5) line(b, x + Math.cos(a) * 6, y + Math.sin(a) * 6, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 'Y'); } }
    });
  } },
  { id: 'catbox', label: 'Both at once until somebody looks', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const open = ramp(t, 3400, 3700);
      const out = ramp(t, 4300, 4800);
      const cat = (x, y, c, eyes) => { oval(b, x, y, 6, 5, c); for (const s of [-1, 1]) shape(b, c, x + s * 5, y - 3, x + s * 5, y - 9, x + s * 1, y - 4); for (const s of [-1, 1]) { if (eyes === 'x') { set(b, x + s * 3 - 1, y - 2, 'E'); set(b, x + s * 3 + 1, y - 2, 'E'); set(b, x + s * 3, y - 1, 'E'); set(b, x + s * 3 - 1, y, 'E'); set(b, x + s * 3 + 1, y, 'E'); } else { rect(b, x + s * 3 - 1, y - 2, 2, 3, 'G'); set(b, x + s * 3, y - 1, 'E'); } line(b, x + s * 7, y + 1, x + s * 10, y + (eyes === 'x' ? 2 : 0), 'W'); } set(b, x, y + 1, 'P'); };
      const x = 42;
      if (t < 3400) { // two thoughts above the box, both true
        const k = frame(t, 420);
        for (const [cx, c, eyes, on] of [[20, '#e8953a', 'o', k], [51, '#aab3bd', 'x', !k]]) { oval(b, cx, 11, 11, 9, on ? 'W' : '#4a525b'); cat(cx, 13, c, eyes); } for (const [cx, cy] of [[32, 20], [36, 24], [44, 20], [43, 24]]) disc(b, cx, cy, 1, 'W');
        text(b, 'OR', 32, 9, 'Y');
      }
      if (open) cat(x, 30 - open * 8 + (out ? arc(out, 3) : 0), '#e8953a', 'o');
      const shake = t < 3400 && t % 900 > 600 ? wave(t, 80, 1) : 0;
      rect(b, x - 13 + shake, 29, 27, 19, 'T'); rect(b, x - 13 + shake, 29, 27, 2, '#a98955'); rect(b, x - 1 + shake, 31, 3, 17, '#c4a778'); text(b, '?', x + 5 + shake, 37, 'C'); text(b, '?', x - 9 + shake, 37, 'C');
      if (open < 1) rect(b, x - 14 + shake, 27 - open * 6, 29, 3, '#a98955'); else for (const s of [-1, 1]) shape(b, '#a98955', x + s * 13, 29, x + s * 19, 24, x + s * 20, 26, x + s * 13, 32);
      mini(b, 14, 47, { eyes: t < 3400 ? 'open' : out ? 'happy' : 'wide', mouth: t < 3400 ? 'flat' : 'open', look: 1, r: t > 2900 && t < 3700 ? -5 : out ? -3 : 0, l: out ? -3 : 0 });
      if (out) for (let i = 0; i < 2; i++) { const u = part(t + i * 700, 1400); art(b, ['R.R', 'RRR', '.R.'], 24 + i * 5, 26 - u * 18); }
    });
  } },
  { id: 'evolution', label: 'Sooner or later everything is a crab', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const n = Math.floor(t / 1050);
      sea(b, t, 39, 0, 17, '#2a74bd'); shape(b, '#e2cd96', 14, 48, 20, 43, 63, 43, 63, 48); rect(b, 0, 46, 18, 2, '#2a74bd');
      const step = frame(t, 260);
      const show = (i) => n >= i;
      // a fish
      if (show(0)) { const y = 41 - step; oval(b, 8, y + 3, 5, 3, '#c9dcea'); shape(b, '#c9dcea', 1, y, 5, y + 3, 1, y + 6); set(b, 10, y + 2, 'E'); line(b, 7, y - 1, 9, y, '#7fa8c9'); }
      // it gets legs
      if (show(1)) { art(b, ['...........XXX.', '..........XXEX.', '...XXXXXX.XXXXX', '..XXXXXXXXXXX..', 'XXXYYYYYYYXX...', 'X..XX.....XX...', step ? '..XX.....XX....' : '...XX.....XX...'], 14, 37, { swap: { X: '#5fae7a', Y: '#a5dca0' } }); }
      // it gets a shell and claws
      if (show(2)) { art(b, ['.............XX.X', 'X............XXXX', 'XX...X.X.XXX..XX.', '.XX.XYXYXXXE..Y..', 'XXXXXYXYXXXXYY...', '.XX.XYXYXXXX..XX.', 'X....X.X.XX..XXXX'], 30, 34, { swap: { X: '#e8743f', Y: '#b84f28' } }); for (const k of [35, 38, 41]) line(b, k, 41, k + (step ? 1 : -1), 43, '#b84f28'); }
      if (show(3)) mini(b, 56, 43, { eyes: n > 4 ? 'happy' : 'open', mouth: n > 4 ? 'open' : 'smile', step, l: n > 4 ? -4 : 0, r: n > 4 ? -4 : 0, lx: 2, rx: 2 });
      for (let i = 1; i < 4; i++) if (n >= i) { const x = [0, 11, 27, 41][i]; line(b, x, 26, x + 5, 26, 'Y'); set(b, x + 4, 25, 'Y'); set(b, x + 4, 27, 'Y'); }
      if (n > 4) { const y = 30 - (1 - ramp(t, 5250, 5700)) * 14; shape(b, 'Y', 51, y, 53, y + 3, 56, y - 1, 59, y + 3, 61, y, 60, y + 6, 52, y + 6); rect(b, 52, y + 5, 9, 1, '#d19c12'); set(b, 56, y + 3, 'R'); if (y === 30) for (let i = 0; i < 5; i++) { const a = -Math.PI * (0.15 + i * 0.175); line(b, 56 + Math.cos(a) * 7, 31 + Math.sin(a) * 7, 56 + Math.cos(a) * 9, 31 + Math.sin(a) * 9, 'Y'); } }
    });
  } },
  { id: 'meteor', label: 'Something falls out of the sky', ms: 7000, run(p, t) {
    p.clip = true;
    scene(p, t, 7000, (b) => {
      const hit = t > 3600; const flash = t > 3600 && t < 3850;
      const u = ramp(t, 500, 3600);
      if (flash) { rect(b, 0, 0, 64, 48, 'W'); return; }
      const [mx, my] = [66 - u * 14, -8 + u * 46];
      stars(b, t, 9, 0, 0, 64, 20);
      shape(b, '#5a4a3a', 0, 48, 0, 42, 20, 41, 44, 42, 63, 40, 63, 48); shape(b, '#6b3a2a', 0, 42, 9, 24, 13, 24, 23, 42); shape(b, 'O', 9, 24, 13, 24, 12, 27, 10, 26); smoke(b, t, 11, 22, { color: '#6b685e', rise: 10, size: 2 });
      if (!hit) {
        for (let i = 0; i < 9; i++) disc(b, Math.round(mx + i * 1.6), Math.round(my - i * 3), Math.max(0, 4 - Math.floor(i / 2.5)), i < 3 ? 'Y' : i < 6 ? 'O' : 'R'); disc(b, Math.round(mx), Math.round(my), 4, '#5a4a4a'); set(b, mx - 1, my - 1, '#8a7a7a'); set(b, mx + 2, my + 1, '#3a2a2a');
        // two of them look up
        const g = '#5fae7a'; const near = u > 0.55;
        shape(b, g, 20, 42, 24, 34, 33, 34, 36, 42); rect(b, 23, 40, 3, 5, g); rect(b, 31, 40, 3, 5, g); line(b, 21, 38, 14, 43, g); line(b, 21, 39, 14, 44, g); for (const k of [0, 1, 2]) line(b, 32 + k, 36, 37 + k, 19, g); rect(b, 37, 17, 7, 4, g); set(b, 40, 18, near ? 'W' : 'E'); if (near) text(b, '!', 34, 10, 'Y');
        mini(b, 9, 47, { eyes: near ? 'wide' : 'open', mouth: near ? 'open' : 'smile', look: 1, l: near ? -2 : 0, r: near ? -2 : 0, lx: 2 });
      } else {
        const d = ramp(t, 3850, 5000);
        oval(b, 52, 42, 10, 3, '#2a1f18'); for (let i = 0; i < 8; i++) { const v = part(t + i * 260, 2100); disc(b, 50 + Math.round(((i * 7) % 15 - 7) * (1 + v * 0.4)), 40 - Math.round(v * 30), 2 + (i % 2), ['#6b685e', '#4a4842', '#8a6a5a'][i % 3]); }
        dots(b, 14, ['#8a857a', '#6b685e'], (i) => [(i * 17) % 64, (t / 60 + i * 9) % 40]);
        const up = ramp(t, 5000, 5500);
        oval(b, 25, 44, 9, 2, '#2a1f18'); if (up) { const own = new Uint32Array(b.length); mini(own, 25, 54 - up * 9, { eyes: t < 6000 ? 'wide' : 'open', mouth: 'flat', look: t < 6000 ? 0 : 1, l: 1, r: 1, lx: 2, rx: 2, step: null }); own.forEach((pixel, i) => { if (pixel && i < 45 * W) b[i] = pixel; }); }
        rect(b, 16, 45, 19, 1, '#5a4a3a'); if (d < 1) for (let i = 0; i < 9; i++) set(b, Math.min(63, 52 + Math.cos(-Math.PI * (i / 8)) * d * 34), 40 + Math.sin(-Math.PI * (i / 8)) * d * 30, 'Y');
      }
    });
  } },
  { id: 'lakemonster', label: 'The best photo of the lake monster', ms: 7500, run(p, t) {
    p.clip = true;
    scene(p, t, 7500, (b) => {
      const up = ramp(t, 700, 1800) - ramp(t, 4300, 5000);
      const snap = t > 4100 && t < 4220;
      moon(b, 55, 8, 5, 'W', 'N'); shape(b, 'F', 0, 33, 14, 22, 28, 33); shape(b, '#17452a', 20, 33, 42, 18, 63, 30, 63, 33);
      rect(b, 0, 33, 64, 15, '#24506b'); for (let i = 0; i < 9; i++) rect(b, ((i * 13 + t / 120) % 60), 35 + ((i * 5) % 12), 4, 1, '#3f7a94'); dots(b, 5, ['W'], (i) => [51 + ((i * 3) % 9), 34 + i * 2]);
      if (up > 0) { const g = '#3f9d63'; const d = Math.round((1 - up) * 24); const own = new Uint32Array(b.length); const nod = wave(t, 1500, 1);
        for (const [x, r] of [[46, 6], [57, 4]]) oval(own, x, 38 + d, r, r + 1, g); for (let k = 0; k < 5; k++) line(own, 33 + k, 40 + d, 30 + k, 20 + d, g); for (let k = 0; k < 4; k++) line(own, 30 + k, 20 + d, 27 + k, 16 + d + nod, g); oval(own, 25, 15 + d + nod, 6, 3, g); rect(own, 24, 13 + d + nod, 2, 2, 'W'); set(own, 24, 14 + d + nod, 'E'); line(own, 20, 17 + d + nod, 24, 17 + d + nod, '#1f5c31'); for (const k of [28, 30]) rect(own, k, 11 + d + nod, 1, 3, '#1f5c31');
        own.forEach((pixel, i) => { if (pixel && i < 40 * W) b[i] = pixel; }); for (const [x, w] of [[31, 11], [40, 13], [53, 9]]) rect(b, x, 39 + frame(t, 400), w, 1, 'W'); }
      const show = t > 5200;
      rect(b, 0, 45, 22, 3, 'C'); rect(b, 3, 45, 2, 3, '#54310f'); rect(b, 16, 45, 2, 3, '#54310f');
      mini(b, 11, 45, { eyes: show ? 'happy' : up > 0.3 && t < 4000 ? 'wide' : 'open', mouth: show || up > 0.3 ? 'open' : 'smile', look: 1, r: show ? -5 : t > 2300 ? -1 : 0, rx: t > 2300 && !show ? -2 : 0, l: show ? -3 : 0 });
      if (t > 2300 && !show) { rect(b, 15, 35, 7, 5, 'E'); rect(b, 17, 34, 3, 1, 'E'); disc(b, 21, 37, 1, 'A'); }
      if (snap) { disc(b, 21, 35, 9, 'W'); }
      if (show) { panel(b, 24, 4, 28, 25, 'W'); rect(b, 26, 6, 24, 18, '#7a94a3'); for (const [x, y, r] of [[36, 17, 4], [40, 12, 3], [43, 18, 3], [31, 19, 3]]) disc(b, x, y, r, '#5f7a80'); text(b, '?', 36, 12, 'W'); }
    });
  } },
  { id: 'leaningtower', label: 'The photo everybody takes', ms: 6500, run(p, t) {
    p.dx = -10; p.clawL.x = 1; p.lookX = 1; p.lookY = -1;
    const push = t > 900 && t < 4600;
    p.clawR.y = push ? -8 : 0; p.eyes = push ? (t > 2600 ? 'happy' : 'open') : t > 4900 ? 'wide' : 'open'; p.mouth = push && t > 2600 ? 'grin' : t > 4900 ? 'open' : 'smile';
    back(p, (b) => {
      const lean = t < 4600 ? 1 : 1 + ramp(t, 4700, 5100) * 0.5;
      rect(b, 40, 45, 23, 3, 'G');
      for (let y = 0; y < 42; y++) { // eight floors that lean to the left, towards him
        const x = 53 - lean * y * 0.2; const wide = y > 36 ? 4 : 6; const floor = y % 6;
        rect(b, x - wide, 45 - y, wide * 2 + 1, 1, floor === 5 ? '#cfc6b0' : '#f1ead8');
        if (floor > 0 && floor < 4) for (let k = -wide + 2; k < wide; k += 3) set(b, x + k, 45 - y, '#8a7f66');
        set(b, x + wide, 45 - y, '#cfc6b0');
      }
    });
    front(p, (b) => {
      if (t > 3300 && t < 3420) panel(b, 0, 0, 64, 48, 'W');
      if (t > 4800 && frame(t, 160)) text(b, '!', 27, 12, 'R');
    });
  } },
  { id: 'prism', label: 'A crab taken apart by light', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      // a lamp on the right, a block of glass in the middle, and all colours on the wall on the left
      const on = ramp(t, 600, 1200); const out = ramp(t, 1500, 2400);
      const C = ['#ff4d4d', '#ff9f43', 'Y', 'G', 'B', 'V'];
      rect(b, 0, 44, 64, 4, 'C'); rect(b, 0, 44, 64, 1, '#a8612a'); rect(b, 1, 4, 4, 40, '#e9e4d4');
      if (out) C.forEach((c, i) => { const [x0, y0, x1, y1] = [26, 25 + i * 1.3, 5, 11 + i * 5]; const x = x0 + (x1 - x0) * out; const y = y0 + (y1 - y0) * out; for (let k = 0; k < 5; k++) line(b, x0, y0 + k * 0.26, x, y0 + (y - y0) + k * out, c); if (out === 1) rect(b, 1, y1, 4, 5, c); });
      if (on) for (const k of [0, 1, 2]) line(b, 53, 25 + k, 53 - 13 * on, 26 + k + on, k === 1 ? 'W' : '#fff7c9');
      shape(b, '#39607a', 33, 11, 47, 43, 19, 43); line(b, 33, 11, 19, 43, 'W'); line(b, 33, 11, 47, 43, 'A'); line(b, 34, 11, 48, 43, 'A'); line(b, 19, 43, 47, 43, 'A'); line(b, 31, 18, 25, 31, '#c9f0ff');
      const lit = on === 1; if (lit) for (const k of [0, 1, 2]) line(b, 40, 27 + k, 27, 26 + k * 1.6, k === 1 ? 'W' : '#c9f0ff');
      mini(b, 33, 42, { color: out === 1 ? C[Math.floor(t / 200) % 6] : 'O', eyes: out === 1 ? 'happy' : lit ? 'wide' : 'open', mouth: out === 1 ? 'open' : 'smile', claws: false, step: 0 });
      // the lamp
      rect(b, 57, 32, 2, 12, 'N'); rect(b, 53, 42, 10, 2, 'D'); rect(b, 54, 21, 9, 11, 'D'); rect(b, 53, 23, 1, 7, lit ? 'Y' : 'N'); rect(b, 56, 23, 5, 1, 'N');
    });
  } },
];
