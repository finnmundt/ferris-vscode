// Treasure, distant shores and very large animals.

import { GROUND, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, arc, part, front, back, happy, claws, disc, dots, spark, ball } from '../kit.js';
import { mini, tiny, wear } from '../crew.js';
import { scene, shape, oval, ring, panel, moon, stars, sea, skyline, flames } from '../scenery.js';

const FEDORA = ['..CCCCC..', '..CCCCC..', '..EEEEE..', 'CCCCCCCCC'];
const IDOL = ['.YYYYY.', 'YYYYYYY', 'YEYYYEY', 'YYYYYYY', 'YYEEEYY', '.YYYYY.', '..YYY..', '.YYYYY.', 'YYYYYYY'];
const STETSON = ['..CCCCC..', '..CCCCC..', 'CCCCCCCCC'];
const PLANES = ['....R....', 'RRRRRRRRR', 'N.TTT..RR', 'RRRRRRR..'];
const TANK = ['...FFFF.....', 'FFFFFFF.....', '..FFFFFF....', 'FFFFFFFFFF..', 'DNDNDNDNDN..'];
const TREE = (b, x, y, lean = 5) => { for (let i = 0; i < 18; i++) rect(b, x + Math.round((i / 18) ** 2 * lean), y - i, 2, 1, i % 3 ? 'C' : '#54310f'); const [px, py] = [x + lean, y - 18]; for (const [dx, dy] of [[-9, 3], [-7, -3], [0, -5], [8, -3], [10, 3]]) { line(b, px, py, px + dx, py + dy, 'G'); line(b, px, py + 1, px + dx * 0.8, py + dy + 1, 'F'); } disc(b, px, py + 2, 1, 'C'); };

export default [
  { id: 'boulder', label: 'Running from a rolling boulder', ms: 6000,
    path: (u) => ({ x: u, y: 0 }), run(p, t) {
      p.gone = true;
      front(p, (b) => {
        const a = t / 240;
        const [x, y, r] = [18, 31 - (t % 700 < 90 ? 1 : 0), 16];
        // a rough lump of rock with cracks that turn with it
        for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) {
          const far = Math.hypot(i, j); const turn = Math.atan2(j, i) - a; const rim = r - 0.6 + Math.sin(turn * 5) * 0.8 + Math.sin(turn * 9 + 1) * 0.6;
          if (far <= rim) set(b, x + i, y + j, far > rim - 1.6 ? '#5c4227' : i + j < -9 ? '#b99a72' : '#8f6f48');
        }
        for (const [a0, r0, a1, r1] of [[0, 14, 0.5, 8], [0.5, 8, 0.1, 3], [0.5, 8, 1.2, 9], [2.2, 14, 2.6, 7], [2.6, 7, 3.4, 5], [4, 14, 4.3, 9], [4.3, 9, 3.8, 5], [4.3, 9, 5.1, 7], [5.6, 14, 5.4, 11]]) line(b, x + Math.cos(a + a0) * r0, y + Math.sin(a + a0) * r0, x + Math.cos(a + a1) * r1, y + Math.sin(a + a1) * r1, '#4a331c');
        dots(b, 14, ['T', 'N'], (i) => [1 + i * 2.7, 47 - ((t / 40 + i * 5) % 6)]);
        const cx = 50 + wave(t, 900, 2);
        const hop = frame(t, 160);
        mini(b, cx, 47 - hop, { eyes: 'wide', mouth: 'open', step: frame(t, 80), l: frame(t, 160) ? -4 : 1, r: frame(t, 160) ? 1 : -4, look: t % 1500 > 1100 ? -1 : 1 });
        // twice his hat nearly gets away
        const lost = Math.max(0, Math.sin(ramp(t % 2900, 1500, 2300) * Math.PI));
        wear(b, cx - lost * 5, 48 - hop - lost * 9, FEDORA);
        dots(b, 3, ['A'], (i) => [cx - 9 - ((t / 40 + i * 4) % 8), 38 + i * 2]);
      });
    } },
  { id: 'idol', label: 'Swapping the golden idol', ms: 7000, run(p, t) {
    const swap = ramp(t, 2300, 2600);
    const alarm = t > 4000;
    p.dx = -11; p.clawL.x = 1; p.lookX = 1;
    p.eyes = alarm ? 'wide' : t < 2300 ? 'half' : 'happy';
    p.mouth = alarm ? 'open' : t < 2300 ? 'flat' : 'grin';
    if (alarm) { p.dx += wave(t, 110, 1); p.lookX = frame(t, 400) ? 1 : -1; }
    p.clawR.y = t < 2300 ? -3 + wave(t, 1200, 1) : alarm ? -2 : -5;
    front(p, (b, f) => {
      art(b, ['.....CCCCC.CCCCC.....', '....CCCCCCCCCCCCC....', '....CCCCCCCCCCCCC....', '....EEEEEEEEEEEEE....', 'CCCCCCCCCCCCCCCCCCCCC', '.CCCCCCCCCCCCCCCCCCC.'], f.cx - 11, f.top - 4);
      const sink = Math.round(ramp(t, 3200, 4000) * 4);
      rect(b, 48, 33 + sink, 12, 15 - sink, 'N'); rect(b, 46, 31 + sink, 16, 3, '#aab3bd'); rect(b, 50, 36 + sink, 8, 1, 'D');
      if (t > 400 && !swap) for (let i = 0; i < 9; i++) line(b, 54 + Math.cos(i * 0.7 + 0.2) * 6, 26 + Math.sin(i * 0.7 + 0.2) * 6, 54 + Math.cos(i * 0.7 + 0.2) * 9, 26 + Math.sin(i * 0.7 + 0.2) * 9, '#ffd23f66');
      const bag = (x, y) => { oval(b, x, y, 4, 3.5, 'T'); rect(b, x - 1, y - 5, 3, 2, 'C'); };
      if (!swap) { art(b, IDOL, 51, 22); bag(f.cx + 17, f.top - 3 + p.clawR.y); }
      else { art(b, IDOL, f.cx + 13, f.top - 9 + p.clawR.y); bag(54, 27 + sink); }
      if (alarm) dots(b, 14, ['N', 'T', 'D'], (i) => [(i * i * 7 + 3) % 64, (t / 22 + i * 11 + i * i) % 47]);
      if (alarm) for (const [x, w] of [[3, 3], [26, 4], [38, 3], [58, 4]]) { const y = (t / 14 + x * 5) % 43; rect(b, x, y, w, w, 'N'); rect(b, x, y + w - 1, w, 1, 'D'); }
    });
  } },
  { id: 'redline', label: 'A red line across the map', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      panel(b, 1, 4, 62, 42, '#ead9ae'); rect(b, 1, 4, 62, 1, '#c9b27c'); rect(b, 1, 45, 62, 1, '#c9b27c');
      const land = '#c39a5b';
      shape(b, land, 5, 10, 17, 8, 20, 14, 14, 20, 12, 27, 8, 22); shape(b, land, 13, 27, 19, 29, 17, 42, 13, 36);
      shape(b, land, 28, 9, 40, 8, 38, 16, 30, 18); shape(b, land, 29, 20, 40, 20, 42, 28, 36, 39, 31, 30);
      shape(b, land, 41, 9, 59, 9, 58, 19, 50, 27, 45, 20); oval(b, 55, 36, 5, 3, land);
      for (let i = 0; i < 9; i++) set(b, 5 + ((i * 19) % 54), 8 + ((i * 11) % 34), '#ad8748');
      const stops = [[11, 15], [33, 13], [35, 27], [54, 14], [55, 36]];
      let left = ramp(t, 500, 5700) * 4;
      let plane = [...stops[0], 1, 0];
      for (let i = 0; i < 4 && left > 0; i++) {
        const u = Math.min(1, left);
        const [[x0, y0], [x1, y1]] = [stops[i], stops[i + 1]];
        const bow = (k) => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 4];
        for (let k = 0; k <= u; k += 0.03) { const [x, y] = bow(k); if (Math.floor(k * 33) % 3) { set(b, x, y, 'R'); set(b, x, y + 1, 'R'); } }
        plane = [...bow(u), x1 >= x0 ? 1 : -1];
        left -= u;
      }
      stops.forEach(([x, y], i) => { if (ramp(t, 500, 5700) * 4 >= i - 0.02) disc(b, x, y, 1, 'R'); });
      const [x, y, side] = plane;
      const [px, py] = [Math.round(Math.max(9, Math.min(54, x))) - 7, Math.max(6, Math.round(y) - 11)];
      art(b, ['.....OOO......', 'II..OEOEO...N.', 'III.OOOOO...N.', 'IIIIIIIIIIIIIN', '.IIIIIIIIIIIIN', '...IIIIIIII.N.', '....WWWWW...N.', '.....E..E.....'], px, py, { flip: side < 0 });
      const blade = px + (side < 0 ? 1 : 12); rect(b, blade, py + 1, 1, 6, frame(t, 60) ? 'N' : '#ead9ae');
      if (t > 5700) { const s = 4; line(b, 55 - s, 36 - s, 55 + s, 36 + s, 'R'); line(b, 55 + s, 36 - s, 55 - s, 36 + s, 'R'); }
    });
  } },
  { id: 'sinkingboat', label: 'Arriving in style', ms: 7000, run(p, t) {
    p.clip = true;
    scene(p, t, 7000, (b) => {
      const u = ramp(t, 0, 4300);
      const x = 13 + u * 21;
      const sink = u * 26;
      const y = 40 + sink;
      const off = ramp(t, 4400, 4900);
      rect(b, x, y - 28, 2, 34, 'C'); // mast
      shape(b, 'T', x - 1, y - 25, x - 1, y - 7, x - 11, y - 7); line(b, x - 1, y - 25, x - 11, y - 7, 'N');
      rect(b, x + 2, y - 27, 6, 4, 'E'); rect(b, x + 4, y - 26, 2, 1, 'W');
      shape(b, 'C', x - 12, y, x + 13, y, x + 9, y + 9, x - 8, y + 9);
      const onMast = !off;
      const [cx, cy] = onMast ? [x + 1, y - 29] : [x + 1 + off * 16, y - 29 + arc(off, 8) + off * 2];
      const gone = ramp(t, 5100, 6700);
      mini(b, cx + gone * 3, off === 1 ? 38 : cy, { eyes: 'open', mouth: 'smile', l: 2, r: onMast ? -3 : 1, step: onMast ? 0 : frame(t, 200), lx: 2 });
      wear(b, cx + gone * 3, off === 1 ? 38 : cy, ['...EEE...', '.EEEEEEE.', 'EEYEEEYEE'].slice(0, 3)); rect(b, cx + gone * 3 - 4, (off === 1 ? 38 : cy) - 6, 9, 1, 'R');
      sea(b, t, 41);
      rect(b, 43, 39, 21, 3, '#93602f'); for (let i = 43; i < 64; i += 4) set(b, i, 39, 'C'); for (const px of [45, 53, 61]) rect(b, px, 42, 2, 6, 'C');
      if (sink > 8) dots(b, 6, ['W', 'A'], (i) => [x - 6 + i * 3, 41 - ((t / 70 + i * 4) % 5)]);
    });
  } },
  { id: 'island', label: 'Stranded with a ball', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      disc(b, 54, 8, 5, 'Y');
      const wavy = t > 4800;
      if (wavy) { // a sail on the horizon, and it is coming closer
        const s = 0.35 + ramp(t, 4800, 6600) * 0.65; const sx = 54;
        shape(b, 'W', sx, 39 - 17 * s, sx, 39 - 4 * s, sx - 6 * s, 39 - 4 * s); shape(b, 'R', sx + 1, 39 - 14 * s, sx + 1, 39 - 4 * s, sx + 6 * s, 39 - 4 * s);
        line(b, sx, 39 - 18 * s, sx, 40, 'C'); shape(b, 'C', sx - 7 * s, 40 - 3 * s, sx + 7 * s, 40 - 3 * s, sx + 5 * s, 42, sx - 5 * s, 42);
      }
      sea(b, t, 40);
      oval(b, 31, 44, 23, 4.4, '#f0d9a0'); oval(b, 31, 46, 26, 1.7, '#e0c07c');
      TREE(b, 15, 42, 4);
      const talk = t > 1500 && t < 4500;
      mini(b, 32, 43, { eyes: wavy ? 'wide' : 'open', mouth: talk && frame(t, 300) ? 'open' : 'smile', l: wavy ? -5 - frame(t, 200) * 2 : 1, r: wavy ? -3 - frame(t + 200, 200) * 3 : 1, look: talk ? 1 : 0 });
      for (let i = 0; i < 9; i++) rect(b, 28 + i, 40, 1, 2 + (i % 2), 'C'); // his beard
      const [x, y] = [46, 39];
      disc(b, x, y, 4, 'W'); ring(b, x, y, 4, 4, 'N'); shape(b, 'R', x - 2, y - 2, x + 2, y - 2, x + 1, y + 2, x - 1, y + 2); for (const i of [-2, 0, 2]) rect(b, x + i, y - 4, 1, 2, 'R'); set(b, x - 1, y - 1, 'W'); set(b, x + 1, y - 1, 'W');
      if (talk && t > 2800) for (let i = 0; i < 3; i++) set(b, x - 3 + i * 3, y - 7, 'W');
    });
  } },
  { id: 'dinosaur', label: 'Ripples in the glass', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const near = t > 3600;
      if (!near) {
        const thud = t % 1100;
        const jolt = thud < 140 ? 1 : 0;
        rect(b, 6, 40 + jolt, 52, 3, 'C'); rect(b, 10, 43, 3, 5, '#54310f'); rect(b, 51, 43, 3, 5, '#54310f');
        shape(b, '#d6eef8', 14, 10 + jolt, 38, 10 + jolt, 35, 39 + jolt, 17, 39 + jolt); shape(b, 'B', 15, 19 + jolt, 37, 19 + jolt, 35, 38 + jolt, 17, 38 + jolt);
        oval(b, 26, 19 + jolt, 11, 3, '#7cc4ff'); oval(b, 26, 10 + jolt, 12, 2.5, 'W'); oval(b, 26, 10 + jolt, 10, 1.5, '#b9dcec');
        for (let i = 0; i < 3; i++) { const r = (thud / 100) - i * 3; if (r > 0 && r < 10) ring(b, 26, 19 + jolt, r, r * 0.28, 'W'); }
        mini(b, 50, 40 + jolt, { eyes: t > 1100 ? 'wide' : 'open', mouth: 'flat', look: -1, lx: 3, rx: 3, l: 1, r: 1 });
        return;
      }
      const roar = t > 4300 && t < 6700;
      const y = 14 + (1 - ramp(t, 3600, 4200)) * 12 + (roar ? wave(t, 90, 1) : 0);
      shape(b, 'F', 0, 48, 0, y + 6, 14, y - 6, 24, y + 14, 20, 48); // neck and body
      shape(b, 'F', 6, y - 6, 16, y - 11, 34, y - 9, 47, y - 4, 48, y + 3, 24, y + 5, 10, y + 6);
      const jaw = roar ? 9 : 1;
      shape(b, 'M', 20, y + 4, 46, y + 3, 40, y + 4 + jaw, 22, y + 6 + jaw); shape(b, 'F', 12, y + 4, 22, y + 5 + jaw, 42, y + 4 + jaw, 40, y + 8 + jaw, 20, y + 11 + jaw, 10, y + 8);
      for (let i = 0; i < 6; i++) { shape(b, 'W', 26 + i * 4, y + 4, 28 + i * 4, y + 4, 27 + i * 4, y + 6); if (roar) set(b, 25 + i * 3, y + 3 + jaw, 'W'); }
      rect(b, 20, y - 6, 4, 3, 'Y'); rect(b, 22, y - 6, 1, 3, 'E'); rect(b, 19, y - 8, 7, 1, '#145c32'); set(b, 45, y - 2, 'E');
      for (let i = 0; i < 6; i++) disc(b, 4 + i * 3, Math.min(47, y + 14 + i * 3), 1, '#145c32');
      const run = ramp(t, 4500, 6700);
      mini(b, 50 + run * 4, 47, { eyes: 'wide', mouth: 'open', l: -5, r: -5, step: frame(t, 80) });
      if (roar) for (let i = 0; i < 4; i++) { const far = (t / 40 + i * 5) % 16; line(b, 47 + far, y + 6 + far / 2 - 2, 47 + far, y + 6 + far / 2 + 2, 'N'); }
    });
  } },
  { id: 'balloonhouse', label: 'A house on balloons', ms: 7500,
    path: (u) => ({ x: 0.2 + u * 0.6, y: Math.sin(Math.min(1, Math.max(0, (u - 0.12) / 0.83)) * Math.PI) * 0.95 }), run(p, t) {
      scene(p, t, 7500, (b) => {
        const colors = ['R', 'Y', 'B', 'G', 'V', 'P', 'O', 'A'];
        const sway = wave(t, 1700, 1);
        const at = [];
        for (let row = 0; row < 5; row++) { const n = [4, 6, 7, 6, 4][row]; for (let i = 0; i < n; i++) at.push([32 + sway + (i - (n - 1) / 2) * 5 + (row % 2), 4 + row * 4]); }
        for (const [x, y] of at) line(b, x, y, 32, 29, '#8b95a188');
        at.forEach(([x, y], i) => { const [bx, by] = [Math.round(x), y + wave(t + i * 170, 1300, 0.6)]; disc(b, bx, by, 2, colors[(i * 5) % 8]); set(b, bx - 1, by - 1, 'W'); });
        rect(b, 23, 34, 18, 13, 'T'); shape(b, 'M', 20, 34, 43, 34, 37, 27, 26, 27); rect(b, 37, 25, 3, 5, 'C');
        rect(b, 25, 37, 9, 7, 'A'); mini(b, 29, 45, { eyes: 'happy', step: null, claws: false }); rect(b, 24, 43, 11, 1, 'W'); rect(b, 36, 38, 4, 9, 'C'); set(b, 39, 42, 'Y'); rect(b, 23, 46, 18, 1, 'C');
      });
    } },
  { id: 'submarine', label: 'The submarine and the giant squid', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      panel(b, 1, 1, 62, 47, '#123f66'); rect(b, 1, 38, 62, 10, '#0d2f4e');
      const caught = t > 2600 && t < 5000;
      const x = 20 + ramp(t, 0, 2600) * 3 + (caught ? wave(t, 160, 1) : 0) - ramp(t, 5200, 6800) * 3;
      const y = 24 + (caught ? wave(t, 230, 1) : wave(t, 1500, 1));
      const reach = ramp(t, 1600, 2600) - ramp(t, 5000, 5700);
      const sx = 53 + ramp(t, 5100, 6400) * 2;
      oval(b, sx, 20, 7, 11, '#c7506b'); shape(b, '#c7506b', sx - 8, 12, sx + 8, 12, sx, 2); disc(b, sx - 3, 27, 3, 'W'); disc(b, sx - 4, 27, 1, 'E');
      for (let i = 0; i < 5; i++) { const out = 5 + reach * (i < 3 ? 20 : 7); for (let k = 0; k < out; k++) { const px = sx - 3 - k; const py = 31 + ([17, 26, 35, 41, 45][i] - 31) * Math.min(1, k / 9) + Math.sin(k / 3 - t / 160 + i) * 1.2; rect(b, px, py, 1, 2, k % 4 === 0 ? 'P' : '#c7506b'); } }
      const zap = t > 4700 && t < 5100;
      oval(b, x, y, 14, 7, zap && frame(t, 60) ? 'W' : 'Y'); rect(b, x - 4, y - 11, 8, 5, 'Y'); line(b, x, y - 11, x, y - 15, 'Y'); rect(b, x, y - 15, 3, 1, 'Y');
      rect(b, x - 17, y - 3, 3, 7, '#d19c12'); if (frame(t, 90)) rect(b, x - 18, y - 4, 1, 9, 'N'); else rect(b, x - 18, y - 1, 1, 3, 'N');
      disc(b, Math.round(x + 5), Math.round(y), 5, '#d19c12'); disc(b, Math.round(x + 5), Math.round(y), 4, 'A'); rect(b, x + 2, y - 1, 7, 4, 'O'); rect(b, x + 3, y - 1, 2, 2, caught ? 'W' : 'E'); rect(b, x + 6, y - 1, 2, 2, caught ? 'W' : 'E'); if (caught) { set(b, x + 4, y, 'E'); set(b, x + 6, y, 'E'); }
      disc(b, Math.round(x - 7), Math.round(y), 2, 'A');
      if (zap) for (let i = 0; i < 10; i++) line(b, x + Math.cos(i) * 15, y + Math.sin(i) * 8, x + Math.cos(i) * 19, y + Math.sin(i) * 11, 'W');
      dots(b, 9, ['A'], (i) => [Math.max(1, x - 18 + wave(t + i * 200, 600, 1) - i % 4), y - ((t / 50 + i * 4) % 18)]);
    });
  } },
  { id: 'moonface', label: 'A rocket for the moon', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const u = ramp(t, 900, 3000);
      const hit = u === 1;
      const g = ['#efe9d8', '#b9b19a', '#5a5548', '#2a2720'];
      panel(b, 1, 0, 62, 48, g[3]);
      for (let i = 0; i < 16; i++) set(b, 3 + ((i * 23) % 58), 2 + ((i * 13) % 43), g[1]);
      for (const [cx, cy] of [[1, 44], [8, 46], [52, 46], [61, 43]]) disc(b, Math.min(56, Math.max(7, cx)), cy - 2, 5, g[2]);
      disc(b, 32, 25, 19, g[1]); disc(b, 32, 25, 18, g[0]);
      for (const [x, y, r] of [[20, 15, 2], [44, 13, 1], [46, 34, 2], [25, 40, 1]]) disc(b, x, y, r, g[1]);
      const wince = hit ? 1 : 0;
      // the face: brows, one good eye, nose, mouth
      rect(b, 21, 18 - wince, 7, 1, g[2]); rect(b, 23, 20, 4, 4, 'E'); set(b, 24, 21, 'W'); line(b, 20, 26, 26, 27, g[1]);
      if (!hit) { rect(b, 37, 18, 7, 1, g[2]); rect(b, 38, 20, 4, 4, 'E'); set(b, 39, 21, 'W'); } else { line(b, 36, 18, 43, 21, g[2]); line(b, 36, 26, 43, 25, g[2]); rect(b, 38, 27, 2, 5 + frame(t, 400), g[1]); }
      rect(b, 31, 24, 3, 6, g[1]); rect(b, 30, 29, 5, 1, g[2]);
      if (hit) { oval(b, 31, 36, 4, 2.5, 'E'); } else { rect(b, 26, 35, 11, 1, 'E'); set(b, 25, 34, 'E'); set(b, 37, 34, 'E'); }
      if (t > 800) {
        const [x, y] = [49 - u * 9, 34 - u * 11];
        // a fat shell with a pointed nose, a porthole and fins
        const at = (k, i) => [x + k * 0.66 - i * 0.75, y + k * 0.75 + i * 0.66];
        for (let k = 0; k <= 15; k += 0.5) { const w = k < 6 ? k * 0.65 : k > 12 ? 5.4 : 3.9; for (let i = -w; i <= w; i += 0.5) if (k <= 12 || Math.abs(i) > 2.6) set(b, ...at(k, i), Math.abs(i) > w - 0.8 || k > 12 ? 'D' : i < 0 ? 'W' : 'N'); }
        disc(b, ...at(7.5, 0).map(Math.round), 2, 'E'); rect(b, ...at(7.5, 0).map((v) => Math.round(v) - 1), 3, 3, 'O'); set(b, Math.round(at(7.5, 0)[0]) - 1, Math.round(at(7.5, 0)[1]) - 1, 'E'); set(b, Math.round(at(7.5, 0)[0]) + 1, Math.round(at(7.5, 0)[1]) - 1, 'E');
        if (t > 4100) { const out = ramp(t, 4100, 4500); tiny(b, 54, 34 - out * 4 + (out === 1 ? -frame(t, 220) : 0), 'O', { down: out < 1 || frame(t, 220) === 1 }); }
        if (!hit) dots(b, 7, [g[0], g[1]], (i) => [Math.min(61, x + 10 + ((t / 40 + i * 3) % 6)), Math.min(46, y + 12 + ((t / 40 + i * 5) % 6))]);
      }
      if (t % 1300 < 60) rect(b, 14, 1, 1, 46, g[1]); if (t % 1700 < 60) rect(b, 49, 1, 1, 46, g[1]); // scratches on the film
    });
  } },
  { id: 'showdown', label: 'Showdown at noon', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const eyes = t > 1900 && t < 3700;
      if (eyes) {
        panel(b, 1, 9, 62, 30, 'O'); rect(b, 1, 9, 62, 8, 'C'); rect(b, 1, 16, 62, 2, '#54310f'); rect(b, 1, 9, 62, 1, 'E'); rect(b, 1, 38, 62, 1, 'E');
        const twitch = t % 900 > 760 ? 1 : 0;
        const left = t < 2800 ? 0 : 1;
        for (const x of [12, 40]) { rect(b, x, 22 + twitch, 13, 8 - twitch * 2, 'W'); rect(b, x + 4 + left * 2, 22 + twitch, 5, 8 - twitch * 2, 'E'); rect(b, x + 5 + left * 2, 23 + twitch, 2, 2, 'W'); rect(b, x - 1, 20 + twitch, 15, 2, 'S'); rect(b, x - 1, 30 - twitch, 15, 1, 'S'); }
        rect(b, 48, 31 + ((t / 90) % 6), 1, 3, 'A');
        return;
      }
      disc(b, 32, 11, 6, 'Y');
      for (const [x, w, h] of [[0, 11, 22], [53, 11, 24]]) { rect(b, x, 46 - h, w, h, '#93602f'); rect(b, x, 46 - h, w, 3, 'C'); rect(b, x + 3, 36, 5, 10, '#54310f'); rect(b, x + 3, 28, 5, 4, 'Y'); }
      rect(b, 0, 46, 64, 2, '#d9b36a');
      const draw = t > 4400;
      const shot = t > 4400 && t < 4650;
      const beaten = t > 4650;
      mini(b, 14, 46, { eyes: beaten ? 'happy' : 'angry', mouth: 'flat', r: draw ? -1 : 3, l: 3 }); wear(b, 14, 46, STETSON);
      mini(b, 49, 46, { color: 'V', eyes: beaten ? 'wide' : 'angry', mouth: beaten ? 'open' : 'flat', l: beaten ? -5 : draw ? -1 : 3, r: beaten ? -5 : 3 }); wear(b, 49, 46 - (beaten ? Math.round(ramp(t, 4650, 5100) * 13) : 0), STETSON, { swap: { C: 'D' } });
      if (draw) { rect(b, 23, 37, 5, 2, 'N'); rect(b, 23, 39, 2, 2, 'D'); if (shot) spark(b, 31, 37, 'Y'); else { const open = ramp(t, 4650, 4850); rect(b, 27, 24, 1, 13, 'N'); rect(b, 28, 24, 17 * open, 8, 'W'); rect(b, 28, 31, 17 * open, 1, 'T'); if (open === 1) text(b, 'BANG', 29, 26, 'R'); } }
      if (t < 1900) { const x = 62 - (t / 1900) * 62; const y = 43 - Math.abs(Math.sin(t / 260)) * 5; for (let i = 0; i < 9; i++) { const a = i * 0.7 - t / 160; line(b, Math.max(2, Math.min(61, x + Math.cos(a) * 3)), y + Math.sin(a) * 3, Math.max(2, Math.min(61, x - Math.cos(a + 1) * 3)), y - Math.sin(a + 1) * 3, i % 2 ? 'T' : 'C'); } }
    });
  } },
  { id: 'skyscraper', label: 'On top of the tower', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      rect(b, 23, 34, 18, 14, 'N'); rect(b, 25, 28, 14, 6, 'N'); rect(b, 28, 24, 8, 5, '#aab3bd'); rect(b, 31, 14, 2, 11, '#aab3bd');
      for (let y = 30; y < 48; y += 3) for (let x = y < 34 ? 27 : 25; x < (y < 34 ? 38 : 40); x += 3) set(b, x, y, (x * 3 + y + Math.floor(t / 1200)) % 4 ? 'Y' : 'D');
      skyline(b, t, 0, GROUND, [[7, 9], [6, 14], [6, 7]], 'I'); skyline(b, t, 43, GROUND, [[7, 12], [6, 6], [6, 10]], 'I');
      const beat = frame(t, 300);
      const swat = t % 1900 > 1100;
      const x = 32;
      // the giant holds on with his legs
      for (const side of [-1, 1]) for (const i of [0, 1, 2]) line(b, x + side * (4 + i * 2), 24, x + side * (5 + i), 28 + i * 2, 'S');
      oval(b, x, 20, 12, 6.5, 'O'); oval(b, x, 24, 9, 3, 'S'); rect(b, x - 7, 16, 4, 1, 'L');
      for (const side of [-5, 3]) { rect(b, x + side, 17, 3, 4, 'E'); set(b, x + side, 18, 'W'); } rect(b, x - 4, 15, 3, 1, 'E'); rect(b, x + 2, 15, 3, 1, 'E');
      rect(b, x - 3, 22, 7, 3, 'E'); rect(b, x - 2, 22, 5, 1, 'W');
      for (const side of [-1, 1]) { const up = swat ? (side > 0 ? -7 : 2) : beat === (side > 0 ? 1 : 0) ? -5 : 2; const [cx, cy] = [x + side * 16, 15 + up]; line(b, x + side * 10, 19, cx, cy + 3, 'O'); line(b, x + side * 10, 20, cx, cy + 4, 'S'); disc(b, cx, cy, 4, 'O'); rect(b, cx - 1, cy - 4, 2, 4, 'S'); }
      for (let i = 0; i < 2; i++) { const u = part(t + i * 2300, 4600); const left = i === 1; const px = left ? 54 - u * 53 : 1 + u * 53; const py = [5, 34][i] + wave(t + i * 700, 1500, 3); art(b, PLANES, px, py, { flip: !left ? false : true }); if (frame(t + i * 90, 120) && Math.abs(px - 32) > 15) { const dir = left ? -1 : 1; for (let k = 0; k < 4; k++) { const sx = px + (left ? -2 : 10) + dir * k * 3; if (sx > 1 && sx < 62) set(b, sx, py + 2, 'Y'); } } }
    });
  } },
  { id: 'kaiju', label: 'A giant in the city', ms: 7000, run(p, t) {
    const step = Math.floor(t / 700) % 2;
    const beam = t > 3300 && t < 5000;
    p.eyes = beam ? 'wide' : 'angry';
    p.mouth = beam ? 'open' : 'grin';
    p.legs = step ? 'walk0' : 'walk1';
    p.dy = -3 + (t % 700 < 120 ? 1 : 0);
    p.dx = -5;
    p.lookX = 1;
    p.clawL.y = step ? -5 : -1; p.clawR.y = beam ? 2 : step ? -1 : -5;
    back(p, (b, f) => { for (let i = 0; i < 5; i++) { const x = f.cx - 9 + i * 4; const h = [3, 5, 6, 5, 3][i]; shape(b, beam || t % 900 < 200 ? 'A' : 'V', x - 1, f.top + 3, x + 3, f.top + 3, x + 1, f.top - h); } });
    front(p, (b, f) => {
      const burnt = t > 3900;
      skyline(b, t, 48, GROUND, [[7, burnt ? 9 : 24], [7, burnt ? 6 : 17]], 'N');
      skyline(b, t, 0, GROUND, [[6, 8], [5, 5]], 'D'); skyline(b, t, 12, GROUND, [[5, 4], [6, 6], [5, 3], [5, 5]], 'I');
      if (beam) { line(b, f.cx + 1, f.top + 9, 51, 29, 'W'); for (const k of [-1, 1, 2]) line(b, f.cx + 1, f.top + 9 + k, 51, 29 + k, k === 2 ? 'B' : 'A'); disc(b, 52, 29, 3 + frame(t, 80), 'Y'); disc(b, 52, 29, 2, 'W'); }
      if (burnt) flames(b, t, 48, 40, 14, 9);
      art(b, TANK, 36, 43, { flip: true }); if (t % 800 < 160) spark(b, 35, 43, 'Y');
      if (t % 700 < 200) dots(b, 10, ['T', 'N'], (i) => [f.cx - 14 + i * 3, 45 - (i % 4)]);
    });
  } },
  { id: 'lifeboat', label: 'Sharing a boat with a tiger', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const y = 39 + wave(t, 1500, 1);
      const roar = t > 1900 && t < 3300;
      const calm = t > 4300;
      stars(b, t, calm ? 14 : 0, 0, 0, 64, 20);
      if (!calm) disc(b, 9, 9, 5, 'Y'); else moon(b, 9, 9, 5, 'W', 'N');
      // the tiger
      const o = '#f08a1d'; const x = 44;
      oval(b, x, y - 5, 10, 5, o); for (let i = -7; i < 6; i += 3) rect(b, x + i, y - 10, 1, 5, 'E'); rect(b, x - 6, y - 3, 12, 3, 'W');
      line(b, x + 9, y - 6, x + 14, y - 12 + wave(t, 700, 2), o); line(b, x + 10, y - 6, x + 15, y - 12 + wave(t, 700, 2), 'E');
      const hy = y - 13 + (calm ? 6 : 0);
      disc(b, x - 9, hy, 5, o); for (const e of [-13, -6]) { rect(b, x + e, hy - 7, 3, 3, o); set(b, x + e + 1, hy - 6, 'P'); }
      rect(b, x - 9, hy - 5, 1, 3, 'E'); rect(b, x - 11, hy - 4, 1, 2, 'E'); rect(b, x - 7, hy - 4, 1, 2, 'E'); rect(b, x - 15, hy, 2, 1, 'E'); rect(b, x - 5, hy, 2, 1, 'E');
      if (calm) { rect(b, x - 12, hy - 1, 2, 1, 'E'); rect(b, x - 7, hy - 1, 2, 1, 'E'); } else { rect(b, x - 12, hy - 1, 2, 2, 'G'); rect(b, x - 7, hy - 1, 2, 2, 'G'); }
      oval(b, x - 9, hy + 3, 3, 2, 'W'); rect(b, x - 10, hy + 1, 3, 1, 'E'); if (roar) { rect(b, x - 11, hy + 3, 5, 3, 'M'); set(b, x - 11, hy + 3, 'W'); set(b, x - 7, hy + 3, 'W'); }
      mini(b, 14 + (roar ? wave(t, 120, 1) : 0), y + 1, { eyes: roar ? 'wide' : calm ? 'closed' : 'open', mouth: roar ? 'open' : 'smile', l: roar ? -4 : 1, r: roar ? -3 : 1, look: 1 });
      if (calm) for (let i = 0; i < 2; i++) art(b, ['WWWW', '..W.', '.W..', 'WWWW'], [18, 40][i] + ((t / 300) % 4), 26 - ((t / 160 + i * 5) % 10));
      shape(b, 'W', 2, y, 61, y, 56, y + 8, 7, y + 8); rect(b, 3, y, 58, 1, 'O'); rect(b, 5, y + 3, 53, 1, 'N');
      sea(b, t, 44);
    });
  } },
];
