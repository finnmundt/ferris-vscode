// Friends from other languages and tools, and visitors from the history of computing.

import { W, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, arc, part, front, back, happy, claws, disc, dots, spark } from '../kit.js';
import { CRATE, HEART } from '../props.js';
import { mini, tiny, wear } from '../crew.js';
import { scene, shape, oval, panel, cloud, sea } from '../scenery.js';

const FUR = '#7fd3ea';
/** A burrowing animal with big round eyes; `y` is where he stands. */
function gopher(b, x, y, { look = 0, up = 0, mouth = false } = {}) {
  const edge = '#2f7f99';
  for (const s of [-1, 1]) disc(b, x + s * 6, y - 20, 3, edge);
  oval(b, x, y - 12, 9, 12, edge); rect(b, x - 8, y - 12, 17, 11, edge);
  for (const s of [-1, 1]) { disc(b, x + s * 6, y - 20, 2, FUR); set(b, x + s * 6, y - 20, edge); }
  oval(b, x, y - 12, 8, 11, FUR); rect(b, x - 7, y - 12, 15, 10, FUR);
  for (const s of [-1, 1]) { disc(b, x + s * 4, y - 16, 3, 'W'); rect(b, x + s * 4 + look, y - 16, 2, 2, 'E'); rect(b, x + s * 9 - (s < 0 ? 1 : 0), y - 9 - up, 2, 3, '#e8c9a0'); if (up > 3) rect(b, x + s * 8, y - 7 - up, 1, up, FUR); rect(b, x + s * 4 - 1, y - 1, 4, 2, '#e8c9a0'); }
  rect(b, x - 1, y - 12, 3, 2, 'E'); rect(b, x - 2, y - 10, 5, 2, '#e8c9a0'); rect(b, x - 1, y - 8, 3, mouth ? 3 : 2, 'W'); set(b, x, y - 8, 'N');
}
const BACK = '#36425f';
/** A round bird in tails. */
function penguin(b, x, y, { flap = 0, lying = false, blink = false } = {}) {
  if (lying) {
    // on his belly, head first
    rect(b, x - 16, y - 7, 5, 2, 'Y'); rect(b, x - 17, y - 4, 5, 2, 'Y');
    oval(b, x, y - 5, 13, 5.4, '#8b95a1'); oval(b, x, y - 5, 12, 5, BACK); oval(b, x + 1, y - 2, 11, 2, 'W');
    disc(b, x + 13, y - 8, 5, '#8b95a1'); disc(b, x + 13, y - 8, 4, BACK); rect(b, x + 13, y - 11, 3, 3, 'W'); set(b, x + 15, y - 10, 'E'); rect(b, x + 17, y - 8, 4, 2, 'Y');
    shape(b, '#8b95a1', x + 3, y - 6, x - 9, y - 8 - flap, x - 7, y - 5 - flap);
    return;
  }
  oval(b, x, y - 8, 7, 8, '#8b95a1'); oval(b, x, y - 8, 6, 8, BACK); oval(b, x, y - 6, 4, 5, 'W'); disc(b, x, y - 17, 5, '#8b95a1'); disc(b, x, y - 17, 4, BACK);
  for (const s of [-1, 1]) { rect(b, x + s * 2 - (s < 0 ? 1 : 0), y - 19, 2, 3, 'W'); if (!blink) set(b, x + s * 2, y - 18, 'E'); rect(b, x + s * 4 - 2, y - 1, 5, 2, 'Y'); line(b, x + s * 7, y - 11, x + s * (9 + flap), y - 6 - flap * 3, '#8b95a1'); line(b, x + s * 6, y - 11, x + s * (8 + flap), y - 6 - flap * 3, BACK); }
  rect(b, x - 2, y - 16, 5, 2, 'Y'); set(b, x, y - 14, '#d19c12');
}

export default [
  { id: 'gopher', label: 'Someone digs up through the floor', ms: 7000, run(p, t) {
    p.dx = -11;
    p.clip = true;
    const up = ramp(t, 1500, 2300) - ramp(t, 5700, 6400);
    const seen = t > 1700;
    p.lookX = 1; p.eyes = seen && t < 2700 ? 'wide' : 'open'; p.mouth = seen && t < 2700 ? 'open' : 'smile';
    if (t > 600 && t < 1500) { p.lookY = 1; p.dy = frame(t, 90) ? -1 : 0; }
    if (t > 3000 && t < 5600) { happy(p); p.clawR.y = -7 + wave(t, 360, 2); }
    front(p, (b, f) => {
      const x = 52;
      if (up > 0) gopher(b, x, 48 + Math.round((1 - up) * 24), { look: t > 3800 && t < 4600 ? 1 : -1, up: t > 3000 && t < 5600 ? 5 + wave(t, 360, 2) : 0, mouth: t > 3000 });
      if (t > 500) { const h = Math.min(4, (t - 500) / 250); shape(b, 'C', x - 11, 48, x - 6, 48 - h, x + 6, 48 - h, x + 11, 48); for (let i = 0; i < 8; i++) set(b, x - 8 + i * 2, 47 - (i % 3), '#54310f'); }
      if ((t > 500 && t < 2300) || (t > 5700 && t < 6400)) dots(b, 12, ['C', '#54310f', 'T'], (i) => { const u = part(t + i * 90, 700); return [x + (i - 6) * (0.5 + u), 45 - Math.sin(u * Math.PI) * (5 + (i % 4) * 2)]; });
    });
  } },
  { id: 'penguin', label: 'The fastest sledge on the ice', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const ride = ramp(t, 1500, 1900) - ramp(t, 6000, 6300);
      const way = (Math.max(0, Math.min(t, 6200) - 1700) / 1000) * 26;
      dots(b, 14, ['W', 'A'], (i) => [(i * 19 - way * 1.4 + 640) % 64, (t / 110 + i * 11) % 36]);
      // hills and flags of ice pass by
      for (const at of [0, 46, 92]) { const x = ((at - way * 0.5 + 460) % 138) - 24; shape(b, '#d9f3fb', x - 13, 43, x - 6, 28, x - 1, 33, x + 4, 23, x + 14, 43); shape(b, '#9adbef', x + 4, 23, x + 14, 43, x + 5, 43); }
      rect(b, 0, 43, 64, 5, 'A'); rect(b, 0, 43, 64, 1, 'W'); for (let i = 0; i < 6; i++) { const x = ((i * 13 - way * 2 + 780) % 78) - 7; line(b, x, 45 + (i % 2), x + 6, 45 + (i % 2), 'W'); }
      const hop = t > 1900 && t < 6000 ? arc(part(t - 1900, 1400) * 2, 5) : 0;
      if (ride) {
        const y = 45 + hop;
        penguin(b, 29, y, { lying: true, flap: frame(t, 160) * 2 });
        const u = ride; mini(b, 29 + (1 - u) * 18, 45 - u * 10 + hop + arc(u, 8), { eyes: 'happy', mouth: 'open', l: -4 + frame(t, 200) * 2, r: -2 - frame(t, 200) * 2 });
        if (ride === 1 && !hop) for (let i = 0; i < 7; i++) set(b, 11 - ((t / 40 + i * 4) % 11), 42 - ((i * 3 + Math.floor(t / 90)) % 6), 'W');
      } else {
        const end = t > 4000;
        penguin(b, 19, 44, { flap: end || t > 800 ? frame(t, 240) : 0, blink: t % 1500 < 120 });
        mini(b, 45, 44, { eyes: end ? 'happy' : 'open', mouth: end ? 'open' : 'smile', l: end ? -4 + frame(t, 200) * 2 : 0, r: end ? -2 - frame(t, 200) * 2 : 0, look: end ? 0 : -1 });
      }
    });
  } },
  { id: 'whale', label: 'A whale with a load of crates', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const y = 38 + wave(t, 2100, 1);
      const x = 30;
      const blow = t % 2600 > 1500;
      const c = '#5f7f9c';
      shape(b, c, x - 25, y + 8, x - 26, y, x - 21, y - 6, x + 8, y - 5, x + 18, y - 1, x + 24, y - 8, x + 21, y + 8); oval(b, x - 10, y + 1, 17, 7, c); oval(b, x - 11, y + 6, 14, 2, '#c9d8e4');
      const flick = wave(t, 900, 2); shape(b, c, x + 21, y - 6, x + 19, y - 13 + flick, x + 26, y - 9, x + 32, y - 13 - flick, x + 27, y - 4);
      rect(b, x - 21, y, 3, 3, 'W'); if (t % 1900 < 120) rect(b, x - 21, y, 3, 2, c); else rect(b, x - 21, y + 1, 2, 2, 'E'); line(b, x - 25, y + 5, x - 17, y + 6, '#3b566d');
      for (const [cx, cy] of [[-9, 0], [0, 0], [9, 0], [-4, 1], [5, 1]]) art(b, CRATE, x + cx, y - 11 - cy * 6);
      mini(b, x + 5, y - 17, { eyes: 'happy', mouth: 'open', l: -3 + frame(t, 300) * 2, r: -1 - frame(t, 300) * 2 });
      if (blow) { const u = Math.min(1, ((t % 2600) - 1500) / 300); for (let k = 0; k < 12 * u; k++) { set(b, x - 17, y - 5 - k, 'B'); set(b, x - 16, y - 5 - k, 'A'); } if (u === 1) for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const v = part(t + k * 100, 600); rect(b, x - 16.5 + s * (1 + v * 6), y - 18 - Math.sin(v * 2.5) * 4 + v * 9, 1, 2, k % 2 ? 'B' : 'A'); } }
      sea(b, t, 43, 0, 64, '#2a74bd');
      dots(b, 5, ['W'], (i) => [((i * 17 + t / 60) % 60) + 1, 9 + (i % 3) * 3]);
    });
  } },
  { id: 'elephant', label: 'A shower from the elephant', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const spray = t > 2100 && t < 5300;
      const c = '#6f86c9'; const d = '#4f64a3';
      const x = 45;
      const flap = wave(t, 900, 1);
      rect(b, x - 11, 32, 6, 16, c); rect(b, x + 7, 32, 6, 16, c); rect(b, x - 2, 38, 5, 10, d); for (const px of [x - 11, x + 7]) rect(b, px, 46, 6, 2, 'W'); oval(b, x + 2, 27, 14, 10, c); line(b, x + 15, 24, x + 17, 32, d);
      oval(b, x - 10, 21, 9, 8, c); oval(b, x - 4 + flap, 21, 5, 7, d); oval(b, x - 4 + flap, 21, 3, 5, '#8fa3dc');
      rect(b, x - 15, 19, 2, 3, t % 2100 < 120 ? c : 'E'); set(b, x - 15, 19, 'W'); shape(b, 'W', x - 14, 27, x - 11, 28, x - 17, 31);
      const pts = spray || (t > 1700 && t < 5500) ? [[x - 18, 22], [x - 22, 19], [x - 25, 14], [x - 25, 9]] : [[x - 18, 22], [x - 20, 26], [x - 20, 33 + frame(t, 400)]];
      let [px, py] = [x - 15, 23]; for (const [nx, ny] of pts) { for (const k of [-1, 0, 1, 2]) { line(b, px + k, py, nx + k, ny, k === 2 ? d : c); line(b, px, py + k, nx, ny + k, c); } [px, py] = [nx, ny]; }
      // he drinks from a database: three discs on top of each other, and the level goes down
      const level = ramp(t, 500, 2000);
      oval(b, 25, 46, 5, 1.6, '#c9d2da'); rect(b, 20, 36, 11, 10, 'W'); for (const k of [39, 43]) { rect(b, 20, k, 11, 1, 'N'); set(b, 28, k - 2, 'G'); } set(b, 28, 45, 'G'); oval(b, 25, 36, 5, 1.6, 'N'); if (level < 1) oval(b, 25, 36, 4, 1, 'B');
      if (spray) { for (let i = 0; i < 34; i++) { const u = part(t + i * 47, 900); const s = ((i * 7) % 9) - 4; set(b, px - u * 14 + s * u * 1.3, py - Math.sin(u * 2.3) * 7 + u * u * 34, i % 3 ? 'B' : 'A'); } }
      mini(b, 10, 47, { eyes: spray ? 'happy' : t < 2100 ? 'open' : 'happy', mouth: spray ? 'open' : 'smile', l: spray ? -3 + frame(t, 220) * 2 : 0, r: spray ? -1 - frame(t, 220) * 2 : 0, look: 1 });
      if (spray) { wear(b, 10, 47, ['.WWW.WW.', 'WWWWWWWW']); for (let i = 0; i < 5; i++) set(b, 2 + i * 4, 47, 'B'); }
    });
  } },
  { id: 'python', label: 'Hugged by a snake', ms: 7000, run(p, t) {
    const wrap = ramp(t, 700, 3300) - ramp(t, 5300, 6700);
    p.eyes = wrap > 0.9 ? (t > 4200 ? 'happy' : 'wide') : 'open'; p.mouth = wrap > 0.9 ? 'grin' : 'flat'; p.lookX = wrap < 0.4 ? -1 : 0; p.blush = t > 4200 && wrap > 0.9;
    const tight = wrap > 0.9 ? 1 : 0;
    p.clawL.y = tight ? 5 : 0; p.clawR.y = tight ? 5 : 0; p.dx = tight ? wave(t, 700, 1) : 0;
    const coil = (b, f, side) => {
      // the body winds around him in three turns; only the near or the far half is drawn
      const total = 2; const n = 170;
      for (let i = 0; i < n * wrap; i++) {
        const u = i / n; const a = Math.PI * (1 + u * 2 * total);
        const near = Math.sin(a) < 0; if (near !== (side === 'front')) continue;
        const x = f.cx + Math.cos(a) * 17; const y = 43 - u * 11 - Math.sin(a) * 2;
        rect(b, x - 1, y, 3, 3, 'B'); rect(b, x - 1, y + 3, 3, 1, '#1d5a96'); if (i % 12 < 4) rect(b, x, y, 1, 2, 'Y');
      }
    };
    back(p, (b, f) => coil(b, f, 'back'));
    front(p, (b, f) => {
      coil(b, f, 'front');
      if (!wrap) return;
      const a = Math.PI * (1 + wrap * 4);
      const x = wrap >= 0.98 ? f.cx - 13 : f.cx + Math.cos(a) * 17; const y = wrap >= 0.98 ? f.top - 4 + wave(t, 900, 1) : 44 - wrap * 11 - Math.sin(a) * 2;
      if (wrap >= 0.98) for (const [k, c] of [[0, 'B'], [1, 'Y'], [2, 'B'], [3, '#1d5a96']]) { line(b, f.cx - 18 + k, 35, f.cx - 19 + k, f.top + 4, c); line(b, f.cx - 19 + k, f.top + 4, x + k - 1, y + 2, c); }
      if (Math.sin(a) < 0.3 || wrap >= 0.98) { oval(b, x, y, 6, 4, '#1d5a96'); oval(b, x, y, 5, 3, 'B'); oval(b, x, y + 2, 3, 1, 'Y'); set(b, x - 1, y - 1, 'E'); set(b, x + 2, y - 1, 'E'); set(b, x - 1, y - 2, 'W'); set(b, x + 2, y - 2, 'W'); if (t % 900 < 350) { rect(b, x + 5, y + 1, 3, 1, 'R'); set(b, x + 8, y, 'R'); set(b, x + 8, y + 2, 'R'); } }
      if (t > 4200 && wrap > 0.9) for (let i = 0; i < 2; i++) { const u = part(t + i * 700, 1400); art(b, HEART, f.cx + i * 9 + wave(t + i * 300, 800, 1), f.top - 8 - u * 14); }
      if (t > 3300 && t < 4200) { panel(b, f.cx + 3, 6, 21, 11, 'W'); rect(b, f.cx + 5, 17, 3, 2, 'W'); for (let i = 0; i < 3; i++) art(b, ['X..', '.X.', '..X', '.X.', 'X..'], f.cx + 6 + i * 5, 9, { swap: { X: '#1d5a96' } }); } // its prompt
    });
  } },
  { id: 'turtle', label: 'A turtle that draws', ms: 7800, run(p, t) {
    p.dx = -12; p.clawL.x = 1; p.lookX = 1; p.lookY = t < 5600 ? 1 : 0;
    if (t > 6300) { happy(p); claws(p, -7); p.clawR.x = 3; } else p.clawR.y = t < 900 ? -4 : 0;
    front(p, (b, f) => {
      // forward, turn, forward: a star with five points, then his way back
      const [cx, cy, r] = [49, 28, 13.5];
      const corner = (i) => { const a = -Math.PI / 2 + i * ((Math.PI * 4) / 5); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
      const way = ramp(t, 900, 6100) * 5;
      let [x, y] = corner(0); let side = 1;
      for (let i = 0; i < 5 && way > i; i++) { const u = Math.min(1, way - i); const [[x0, y0], [x1, y1]] = [corner(i), corner(i + 1)]; [x, y] = [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u]; side = x1 >= x0 ? 1 : -1; for (const k of [0, 1]) line(b, x0, y0 + k, x, y + k, ['R', 'Y', 'G', 'B', 'V'][i]); }
      const walk = frame(t, 160);
      if (t > 300) { x = Math.max(41, Math.min(56, x)); oval(b, x, y - 1, 4, 3, 'F'); rect(b, x - 2, y - 3, 4, 2, 'G'); set(b, x - 1, y, 'G'); set(b, x + 2, y, 'G'); rect(b, x + side * 5, y - 2, 2, 2, '#8ff0ac'); set(b, x + side * 5, y - 2, 'E'); for (const s of [-1, 1]) { set(b, x + s * 3 + walk, y + 2, '#8ff0ac'); set(b, x + s * 3 + walk, y - 4, '#8ff0ac'); } }
      if (t < 900) text(b, 'GO', 48, 34, 'W');
      if (t > 6100) for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + t / 600; set(b, cx + Math.cos(a) * 14, cy + 1 + Math.sin(a) * 15, 'W'); }
    });
  } },
  { id: 'cactusrun', label: 'No connection, so run', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const c = '#7b8794'; const dead = t > 5900; const time = Math.min(t, 5900);
      const g = 'N';
      for (let x = 0; x < 64; x++) { set(b, x, 44, g); const k = Math.floor(x + time / 18); if (k % 13 < 3) set(b, x, 46, g); if (k % 23 === 5) set(b, x, 47, g); }
      for (let i = 0; i < 2; i++) { const x = 60 - ((time / 90 + i * 34) % 74); if (x > 0 && x < 51) cloud(b, x, 5 + i * 7, '#c9d2da'); }
      const TIMES = [1500, 3000, 4500, 5900]; // when a cactus reaches him
      for (const [i, at] of TIMES.entries()) { const x = 18 + (at - time) / 18 + (i === 3 ? 9 : 0); if (x < 3 || x > 56) continue; const h = [9, 12, 9, 13][i]; rect(b, x, 44 - h, 3, h, 'F'); rect(b, x - 3, 44 - h + 3, 2, 4, 'F'); rect(b, x - 2, 44 - h + 6, 2, 1, 'F'); rect(b, x + 4, 44 - h + 2, 2, 4, 'F'); rect(b, x + 3, 44 - h + 5, 2, 1, 'F'); }
      const jump = TIMES.slice(0, 3).find((at) => time > at - 330 && time < at + 430);
      const y = 44 + (jump ? arc((time - jump + 330) / 760, 19) : 0);
      const x = 18; const leg = jump || dead ? 0 : frame(t, 90);
      // a small dinosaur with a smaller crab on his back
      const d = 'G';
      rect(b, x + 1, y - 17, 10, 6, d); rect(b, x + 1, y - 11, 6, 2, d); rect(b, x + 7, y - 11, 4, 1, 'F'); rect(b, x + 3, y - 16, 2, 2, dead ? 'W' : 'E'); if (dead) set(b, x + 3, y - 15, 'E');
      shape(b, d, x + 1, y - 11, x + 5, y - 11, x + 4, y - 4, x - 7, y - 4, x - 9, y - 8); shape(b, d, x - 7, y - 4, x - 14, y - 11, x - 10, y - 9, x - 5, y - 8); rect(b, x + 5, y - 8, 3, 1, 'F');
      rect(b, x - 5, y - 4, 2, 4 - leg * 2, 'F'); rect(b, x + 1, y - 4, 2, 2 + leg * 2, 'F'); rect(b, x + 1, y - (leg ? 1 : 3), 3, 1, 'F');
      tiny(b, x - 5, y - 9 - (jump ? 2 : frame(t, 180)), 'O', { down: !jump });
      text(b, `${Math.floor(time / 100)}`.padStart(5, '0'), 43, 1, c);
      if (dead && frame(t, 260)) { rect(b, 28, 20, 9, 7, 'N'); line(b, 34, 22, 31, 22, 'W'); line(b, 30, 23, 30, 25, 'W'); line(b, 30, 25, 34, 25, 'W'); set(b, 33, 21, 'W'); set(b, 33, 23, 'W'); }
    });
  } },
  { id: 'groupphoto', label: 'A picture with the neighbours', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const flash = t > 4200 && t < 4380;
      const ready = t > 2600;
      const arrive = (from) => ramp(t, from, from + 500);
      const drop = (from) => Math.round(arc(arrive(from), 3));
      const say = ready ? 1 : 0;
      if (arrive(300)) { const y = 46 + drop(300); gopher(b, 14, y, { look: ready ? 0 : 1, mouth: ready }); }
      if (arrive(700)) { const c = '#6f86c9'; const y = drop(700); rect(b, 40, 27 + y, 17, 21 - y, c); for (const s of [-1, 1]) oval(b, 48 + s * 8, 19 + y, 3.6, 6, '#4f64a3'); oval(b, 48, 19 + y, 8, 8, c); for (const s of [-1, 1]) { rect(b, 48 + s * 4 - 1, 16 + y, 2, 3, 'E'); set(b, 48 + s * 4 - 1, 16 + y, 'W'); } rect(b, 46, 20 + y, 5, 14, '#8fa3dc'); rect(b, 47, 24 + y, 3, 1, c); rect(b, 47, 28 + y, 3, 1, c); rect(b, 47, 41, 3, 7, '#4f64a3'); for (const x of [41, 51]) rect(b, x, 46, 5, 2, 'W'); }
      if (arrive(1100)) { const y = 47 + drop(1100); penguin(b, 31, y - 8, { flap: 0, blink: t % 1900 < 120 }); rect(b, 25, 39 + drop(1100), 13, 9 - drop(1100), 'D'); rect(b, 25, 39 + drop(1100), 13, 1, 'N'); }
      if (arrive(1500)) { const wag = wave(t, 800, 1); oval(b, 54, 45, 6, 2, '#d19c12'); oval(b, 54, 44, 5, 1.5, 'Y'); for (let i = 0; i < 9; i++) disc(b, 54 + Math.round(Math.sin(i / 2) * 2), 43 - i, 1, i % 4 ? 'Y' : '#1d5a96'); oval(b, 55 + wag, 33, 4, 2.4, 'Y'); set(b, 53 + wag, 32, 'E'); set(b, 56 + wag, 32, 'E'); if (t % 1100 < 300) rect(b, 55 + wag, 36, 1, 2, 'R'); }
      if (arrive(1900)) mini(b, 38, 47 + drop(1900), { eyes: ready ? 'happy' : 'open', mouth: ready ? 'open' : 'smile', l: ready ? -4 : 0, r: ready ? -4 : 0, rx: 3, lx: 3 });
      if (ready && t < 4200) text(b, `${3 - Math.floor((t - 2600) / 540)}`, 30, 3, 'Y');
      if (flash) panel(b, 0, 0, 64, 48, 'W');
      if (t > 4380) { for (const [x, y, w, h] of [[0, 0, 64, 3], [0, 45, 64, 3], [0, 0, 3, 48], [61, 0, 3, 48]]) rect(b, x, y, w, h, 'W'); }
    });
  } },
  { id: 'catkeyboard', label: 'The cat helps with the code', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const walk = ramp(t, 900, 3900);
      const sit = t > 3900;
      rect(b, 0, 44, 64, 4, 'C'); rect(b, 0, 44, 64, 1, '#93602f');
      panel(b, 14, 3, 36, 24, 'D'); rect(b, 16, 5, 32, 19, 'E'); rect(b, 29, 27, 6, 4, 'D'); rect(b, 24, 31, 16, 2, 'D');
      rect(b, 9, 40, 47, 4, 'N'); for (let i = 0; i < 15; i++) { rect(b, 10 + i * 3, 41, 2, 1, 'W'); rect(b, 11 + i * 3, 43, 2, 1, 'W'); }
      const ROWS = [['V', 5, 'W', 9], ['B', 8, 'G', 6], ['B', 11, 'Y', 4], ['P', 7, 'W', 8]];
      ROWS.forEach(([c1, w1, c2, w2], i) => { rect(b, 18 + (i % 2) * 2, 7 + i * 2, w1, 1, c1); rect(b, 19 + w1 + (i % 2) * 2, 7 + i * 2, w2, 1, c2); });
      if (walk) { const n = Math.floor(walk * 30) + (sit ? Math.floor((t - 3900) / 90) : 0); const first = Math.max(0, Math.floor((n - 1) / 7)) * 7; for (let i = first; i < n; i++) text(b, 'JKHGFX'[(i * 5 + first) % 6], 18 + (i % 7) * 4, 17, frame(first, 7) ? 'R' : 'O'); if (n > 7) for (let i = 0; i < Math.min(5, first / 7); i++) rect(b, 18, 15 - i * 2, 27, 1, i % 2 ? 'O' : 'R'); }
      const x = 8 + walk * 25;
      const c = '#e8953a'; const s = '#b56a1d'; const leg = sit ? 0 : frame(t, 170);
      const y = sit ? 36 : 34;
      if (walk) {
        oval(b, x, y, 9, 4, c); for (const k of [-5, -2, 1, 4]) rect(b, x + k, y - 4, 1, 4, s); if (!sit) { rect(b, x - 6 + leg, y + 3, 2, 4, c); rect(b, x - 3 - leg, y + 3, 2, 4, s); rect(b, x + 3 + leg, y + 3, 2, 4, c); rect(b, x + 6 - leg, y + 3, 2, 4, s); } else rect(b, x - 7, y + 2, 15, 3, c);
        line(b, x - 8, y - 2, x - 12, y - 8 + wave(t, 800, 2), c); line(b, x - 9, y - 2, x - 13, y - 8 + wave(t, 800, 2), s);
        disc(b, Math.round(x + 10), y - 4, 4, c); for (const e of [7, 12]) shape(b, c, x + e - 1, y - 7, x + e + 1, y - 7, x + e, y - 11); if (sit) { rect(b, x + 8, y - 4, 2, 1, 'E'); rect(b, x + 12, y - 4, 2, 1, 'E'); } else { rect(b, x + 8, y - 5, 1, 2, 'E'); rect(b, x + 12, y - 5, 1, 2, 'E'); } set(b, x + 10, y - 3, 'P');
      }
      const upset = walk > 0.15;
      mini(b, sit ? 55 : 54, 43 - (upset && !sit ? frame(t, 150) : 0), { eyes: sit ? 'closed' : upset ? 'wide' : 'open', mouth: upset ? 'open' : 'smile', l: upset ? (sit ? 2 : -4) : 1, r: upset ? (sit ? 2 : -4) : 1, lx: 3, rx: 3, look: -1, step: null });
    });
  } },
  { id: 'firstbug', label: 'The very first bug', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const tan = '#d8c39a';
      // a cabinet full of relays, and a moth in it
      panel(b, 1, 2, 30, 46, '#5f6b57'); rect(b, 3, 4, 26, 42, '#3d4638'); for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { const on = (i * 3 + j * 5 + Math.floor(t / 260)) % 4 === 0 && t < 1600; rect(b, 5 + i * 6, 7 + j * 8, 4, 5, '#8a9580'); rect(b, 6 + i * 6, 8 + j * 8, 2, 2, on ? 'Y' : t > 1600 && t < 4000 && frame(t, 200) ? 'R' : 'E'); }
      const caught = ramp(t, 3300, 4000); const taped = t > 4900;
      const moth = (x, y, flap) => { shape(b, '#c9b89a', x, y - 1, x - 5, y - 4 + flap * 2, x - 4, y + 2); shape(b, '#c9b89a', x, y - 1, x + 5, y - 4 + flap * 2, x + 4, y + 2); set(b, x - 3, y - 1, 'C'); set(b, x + 3, y - 1, 'C'); rect(b, x, y - 2, 1, 5, 'C'); set(b, x - 1, y - 3, 'C'); set(b, x + 1, y - 3, 'C'); };
      const free = t < 1600;
      const [mx, my] = free ? [40 - ramp(t, 200, 1500) * 23 + wave(t, 500, 2), 14 + wave(t, 330, 3) + ramp(t, 200, 1500) * 10] : caught ? [17 + caught * 25, 24 + arc(caught, 5) - caught * 7] : [17, 24];
      if (!taped) moth(mx, my, free || caught ? frame(t, 90) : frame(t, 60) && t < 2200 ? 1 : 0);
      if (t > 1600 && t < 2100) spark(b, 17, 24, 'Y');
      const x = 46;
      const book = ramp(t, 4100, 4600);
      if (book) { panel(b, 34, 3, 29, 28, tan); rect(b, 36, 5, 25, 24, '#f6efdc'); for (let i = 0; i < 4; i++) rect(b, 38, 7 + i * 3, [18, 21, 13, 19][i], 1, '#a89a78'); if (taped) { moth(45, 23, 0); rect(b, 38, 21, 14, 3, '#fff7c988'); rect(b, 39, 22, 3, 1, 'Y'); rect(b, 49, 22, 3, 1, 'Y'); text(b, 'BUG', 51, 24, 'R'); } }
      mini(b, x, 47, { eyes: t > 1600 && t < 3300 ? 'wide' : taped ? 'happy' : 'open', mouth: t > 1600 && t < 3300 ? 'open' : taped ? 'open' : 'smile', l: t > 2600 && t < 4100 ? -5 : book ? -4 : 0, r: book ? -4 : 0, look: t < 4100 ? -1 : 0, step: 0 });
      if (t > 2600 && t < 3500) { line(b, x - 9, 34, 21, 26, 'N'); line(b, x - 9, 35, 21, 27, 'N'); }
    });
  } },
];
