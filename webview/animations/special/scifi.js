// Other worlds, other times.

import { GROUND, W, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, part, front, back, claws, disc, dots, spark } from '../kit.js';
import { mini, tiny, wear } from '../crew.js';
import { scene, shape, oval, ring, panel, moon, stars, cloud, bolt, skyline, flames, smoke } from '../scenery.js';

const CAR = ['.....NNNNNN......', '....NAAANAAN.....', '.NNNNNNNNNNNNNNN.', 'NNNNNNNNNNNNNNNNY', 'RNNEENNNNNNNEENNN', '..EDDE.....EDDE..', '...EE.......EE...'];
const BONE = ['WW......WW', 'WWWWWWWWWW', '.WWWWWWWW.', 'WW......WW'];
const STATION = ['..N....N..', 'NNNNNNNNNN', 'NBBNNNNBBN', '..N....N..'];
const SHADES = ['EEE.EEE', 'EEEEEEE', '.E...E.'];

/** A glowing blade from a claw at (x, y) to its tip. */
const blade = (b, x, y, tx, ty, color) => {
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) line(b, x + dx, y + dy, tx + dx, ty + dy, color);
  line(b, x, y, tx, ty, 'W');
};

export default [
  { id: 'glowswords', label: 'Duel with glowing swords', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const lit = ramp(t, 700, 1200);
      const step = Math.floor(t / 450) % 4;
      const clash = t > 2000 && t < 6000 && step % 2 === 1;
      const near = t > 2000 && t < 6000 ? 1 : 0;
      const left = 13 + near * (step === 0 ? 1 : 3);
      const right = 50 - near * (step === 2 ? 1 : 3);
      mini(b, left, 47, { eyes: 'angry', mouth: 'flat', r: -1, step: frame(t, 220) });
      mini(b, right, 47, { color: '#5d6980', eyes: 'red', mouth: 'flat', l: -1, step: frame(t, 220) });
      wear(b, right, 47, ['...NNN...', '..NDDDN..', '.NDDDDDN.', '.NDDDDDN.', 'NN.....NN']);
      const [hx, hy, kx, ky] = [left + 8, 39, right - 8, 39];
      const high = step === 1;
      const [ax, ay, bx, by] = near ? (clash ? (high ? [36, 16, 26, 16] : [37, 34, 25, 27]) : [hx + 7, 20, kx - 7, 20]) : [hx + 2, 18, kx - 2, 18];
      if (lit) {
        blade(b, hx, hy, hx + (ax - hx) * lit, hy + (ay - hy) * lit, 'B');
        blade(b, kx, ky, kx + (bx - kx) * lit, ky + (by - ky) * lit, 'R');
      }
      if (clash) { const y = high ? 21 : 34; for (let i = 0; i < 8; i++) line(b, 31.5 + Math.cos(i * 0.785) * 3, y + Math.sin(i * 0.785) * 3, 31.5 + Math.cos(i * 0.785) * (5 + frame(t, 70) * 2), y + Math.sin(i * 0.785) * (5 + frame(t, 70) * 2), 'Y'); }
    });
  } },
  { id: 'moonbike', label: 'A bicycle across the moon', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const u = ramp(t, 300, 6700);
      stars(b, t, 10, 0, 0, 64, 40);
      moon(b, 32, 23, 20, '#fff3c4', '#eadfb0');
      for (const [x, h] of [[5, 14], [10, 18], [15, 10], [48, 11], [53, 17], [58, 12]]) shape(b, 'F', x - 5, 48, x, 48 - h, x + 5, 48);
      const x = 15 + u * 34;
      const y = 32 - Math.sin(u * Math.PI) * 12;
      for (const w of [-8, 7]) { ring(b, x + w, y + 6, 4, 4, 'N'); const a = t / 150; line(b, x + w - Math.cos(a) * 3, y + 6 - Math.sin(a) * 3, x + w + Math.cos(a) * 3, y + 6 + Math.sin(a) * 3, 'N'); }
      line(b, x - 8, y + 6, x - 3, y + 1, 'R'); line(b, x - 3, y + 1, x + 5, y + 1, 'R'); line(b, x - 3, y + 1, x, y + 6, 'R'); line(b, x, y + 6, x + 5, y + 1, 'R'); line(b, x - 8, y + 6, x, y + 6, 'R'); line(b, x + 7, y + 6, x + 5, y - 3, 'R'); // the frame
      rect(b, x - 6, y, 6, 1, 'E');
      mini(b, x - 3, y + 1, { eyes: 'open', mouth: 'open', l: -4, r: 2, lx: 1, rx: 3, look: 1, step: null });
      // a passenger in the crate in front
      tiny(b, x + 9, y - 1, 'B', { down: true }); rect(b, x + 5, y - 3, 9, 5, 'C'); rect(b, x + 5, y - 3, 9, 1, 'T'); rect(b, x + 5, y - 1, 9, 1, '#54310f');
    });
  } },
  { id: 'bullets', label: 'Dodging in slow motion', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const lean = ramp(t, 1300, 2300) - ramp(t, 5200, 5900);
      for (let i = 0; i < 16; i++) { const y = (t / 90 + i * 11) % 44; rect(b, (i * 4 + 1), y, 1, 3, 'F'); }
      line(b, 4, 47, 59, 47, 'F');
      // legs stay, the rest of him leans back further and further
      const x = 40 - lean * 14;
      const y = 36 + lean * 5;
            for (const foot of [37, 42]) { rect(b, foot, 45, 2, 3, 'S'); rect(b, foot, 47, 3, 1, 'E'); }
      shape(b, '#5d6980', 33, 45, x - 5, y - 2, x + 5, y - 2, 47, 45); line(b, 40, 45, x, y - 1, '#333c48'); for (const k of [33, 47]) line(b, k, 45, k + (k < 40 ? -2 : 2) + frame(t, 300), 46, '#5d6980'); // a long coat
      mini(b, x, y + 1, { eyes: 'none', mouth: 'flat', l: -1 + Math.round(lean * 3 + wave(t, 700, 2)), r: -3 + wave(t, 900, 2), step: null });
      art(b, SHADES, x - 3, y - 6);
      for (let i = 0; i < 4; i++) {
        const u = ramp(t, 1500 + i * 420, 4600 + i * 420);
        if (!u || u === 1) continue;
        const bx = 61 - u * 58;
        const by = [22, 27, 18, 25][i];
        rect(b, bx, by, 4, 2, 'Y'); set(b, bx - 1, by, 'T'); set(b, bx - 1, by + 1, 'T');
        for (let k = 0; k < 13; k++) { const rx = bx + 5 + k; if (rx < 63) { const wide = k * 0.16; if (k % 2 === 0) { set(b, rx, by - wide, k < 6 ? 'W' : 'N'); set(b, rx, by + 1 + wide, k < 6 ? 'W' : 'N'); } } }
      }
    });
  } },
  { id: 'coderain', label: 'Seeing the code', ms: 6500, run(p, t) {
    const seen = t > 2400;
    back(p, (b) => {
      rect(b, 0, 0, 64, 48, '#061208');
      for (let i = 0; i < 16; i++) {
        const head = ((t / (70 + (i * 13) % 50)) + i * 19) % 66;
        for (let k = 0; k < 9; k++) {
          const y = Math.floor(head) - k * 5;
          if (y < 0 || y > 42) continue;
          text(b, 'R01F7K3XV5A'[(i * 5 + k * 3 + Math.floor(t / 400 + i)) % 11], i * 4, y, seen ? (k === 0 ? 'G' : k < 4 ? 'F' : '#13502b') : k === 0 ? '#c9ffd6' : k < 4 ? 'G' : 'F');
        }
      }
    });
    if (seen) p.tint = { O: '#22a052', S: '#146b34', L: '#9dffb8', K: '#9dffb8' };
    claws(p, t > 4200 ? -6 : 1);
    p.eyes = 'none'; p.mouth = t > 4200 ? 'smile' : 'flat';
    front(p, (b, f) => {
      const y = f.top + 4 - Math.round((1 - ramp(t, 500, 1000)) * 9);
      art(b, ['WWWWWWWWWWWWWW', 'WEEEEEWWEEEEEW', 'WEWEEE..EWEEEW', '.WEEEW..WEEEW.', '..WWW....WWW..'], f.cx - 7, y - 1);
      if (seen) dots(b, 26, ['G', '#9dffb8'], (i) => [f.cx - 10 + ((i * 7) % 20), f.top + 3 + ((t / 90 + i * 5) % 8)]);
    });
    if (t < 900) { p.eyes = 'open'; }
  } },
  { id: 'pills', label: 'Red or blue?', ms: 5500, run(p, t) {
    const chosen = t > 3400;
    p.lookX = chosen ? 0 : [-1, 1, -1, 1][Math.min(3, Math.floor(t / 850))];
    p.lookY = chosen ? 0 : -1;
    p.mouth = chosen ? (t < 4300 ? 'open' : 'grin') : 'flat';
    if (t > 4300) { p.eyes = 'wide'; p.tint = frame(t, 200) ? { O: 'G', S: 'F', L: '#9dffb8' } : null; }
    p.clawL.y = -4 + (p.lookX < 0 ? -2 : 0); p.clawR.y = chosen ? 1 : -4 + (p.lookX > 0 ? -2 : 0);
    const pill = (b, x, y, color, shine) => { rect(b, x, y + 1, 10, 3, color); rect(b, x + 1, y, 8, 5, color); rect(b, x + 5, y, 1, 5, 'W'); rect(b, x + 2, y + 1, 2, 1, shine); };
    front(p, (b, f) => {
      if (!chosen) pill(b, f.cx - 22, f.top + p.clawL.y - 5, 'B', 'A');
      const u = ramp(t, 3400, 3900);
      if (!chosen) pill(b, f.cx + 12, f.top + p.clawR.y - 5, 'R', 'P');
      else if (u < 1) pill(b, f.cx + 12 - u * 16, f.top - 11 - Math.sin(u * 3) * 5 + u * 16, 'R', 'P');
      if (chosen) pill(b, f.cx - 22, f.top - 9 + Math.min(20, ((t - 3400) / 50) ** 1.5), 'B', 'A');
    });
  } },
  { id: 'monolith', label: 'The black slab', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const dawn = ramp(t, 600, 4200);
      panel(b, 2, 3, 60, 45, '#3a2438'); rect(b, 2, 30, 60, 8, '#8a3f3a'); rect(b, 2, 34, 60, 6, '#d8743a');
      const y = 34 - dawn * 27;
      disc(b, 32, Math.round(y), 6, '#fff1b0');
      if (dawn === 1) for (let i = 0; i < 12; i++) line(b, 32 + Math.cos(i * 0.52) * 8, 7 + Math.sin(i * 0.52) * 4, 32 + Math.cos(i * 0.52) * 13, 7 + Math.sin(i * 0.52) * 5, 'Y');
      rect(b, 2, 40, 60, 8, '#6e3f20'); for (let i = 0; i < 9; i++) rect(b, 4 + i * 7, 41 + (i % 3) * 3, 3, 1, '#9c5f34');
      rect(b, 26, 10, 12, 34, 'E'); rect(b, 38, 11, 2, 33, '#26212e'); rect(b, 26, 10, 12, 1, 'D');
      const awe = t > 3000;
      for (const [x, i] of [[10, 0], [19, 1], [45, 2], [54, 3]]) tiny(b, x, 46 - (awe && frame(t + i * 130, 260) ? 1 : 0), i % 2 ? 'O' : '#ff8a47', { down: !awe && frame(t + i * 300, 700) === 0, step: frame(t + i * 90, 300) });
    });
  } },
  { id: 'bonecut', label: 'From bone to spaceship', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      if (t < 3400) {
        panel(b, 1, 1, 62, 47, 'A'); rect(b, 1, 38, 62, 10, 'T');
        const u = ramp(t, 900, 3400);
        mini(b, 14, 46, { color: 'C', eyes: 'open', mouth: u ? 'open' : 'flat', l: u ? -5 : 0, r: u ? -6 : frame(t, 200) * 3 - 4 });
        const [x, y] = u ? [24 + u * 12, 32 - u * 22] : [27, 32 + frame(t, 200) * 3];
        const a = u * 14;
        for (let k = -5; k <= 5; k++) for (const s of [0, 1]) set(b, x + Math.cos(a) * k - Math.sin(a) * s, y + Math.sin(a) * k + Math.cos(a) * s, 'W');
        for (const k of [-6, 6]) for (const s of [-1.6, 2.6]) disc(b, Math.round(x + Math.cos(a) * k - Math.sin(a) * s), Math.round(y + Math.sin(a) * k + Math.cos(a) * s), 1, 'W');
        return;
      }
      const u = ramp(t, 3400, 6500);
      panel(b, 1, 1, 62, 47, '#0b0d1c'); stars(b, t, 22, 2, 2, 60, 44);
      disc(b, 62 - 12, 48 - 12, 11, '#2f7fd0'); oval(b, 47, 32, 5, 3, 'G'); oval(b, 54, 40, 4, 2, 'G'); rect(b, 47, 25, 7, 1, 'W'); rect(b, 46, 26, 9, 1, 'W');
      const x = 26 + u * 4;
      rect(b, x - 14, 14, 26, 4, 'W'); rect(b, x - 14, 17, 26, 1, 'N'); disc(b, x + 13, 16, 3, 'W'); rect(b, x + 14, 15, 2, 2, 'E'); rect(b, x - 17, 13, 4, 6, 'N');
      ring(b, x - 3, 16, 3, 8, 'N'); ring(b, x - 4, 16, 3, 8, 'W');
      if (frame(t, 300)) set(b, x + 4, 13, 'R');
      rect(b, x - 19, 15, 2, 2, frame(t, 100) ? 'B' : 'A');
    });
  } },
  { id: 'tripods', label: 'Three-legged invaders', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const walk = Math.min(t, 3000) / 3000;
      const x = 48 - walk * 2;
      const y = 10 + wave(t, 900, 1);
      const fire = t > 3300 && t < 5600 && t % 900 < 600;
      const sway = wave(t, 900, 3) * (walk < 1 ? 1 : 0);
      for (const [root, foot] of [[-6, -12 + sway], [0, 1 - sway], [6, 10 + sway]]) { const knee = x + (root + foot) / 1.6; for (const k of [0, 1]) { line(b, x + root + k, y + 5, knee + k, y + 18, k ? 'N' : '#aab3bd'); line(b, knee + k, y + 18, x + foot + k, 47, k ? 'N' : '#aab3bd'); } rect(b, knee - 1, y + 17, 4, 3, 'D'); }
      oval(b, x, y, 11, 6, '#6b7686'); oval(b, x - 1, y - 2, 8, 3, '#8b95a1'); shape(b, '#4a5563', x - 13, y + 2, x + 11, y + 2, x + 7, y + 6, x - 9, y + 6);
      const eye = [x - 7, y + 3]; disc(b, Math.round(eye[0]), eye[1], 3, 'E'); disc(b, Math.round(eye[0]), eye[1], 2, fire ? 'R' : 'Y');
      const target = 7 + ramp(t, 3300, 5600) * 4;
      if (fire) { line(b, eye[0], eye[1], target, 42, 'R'); line(b, eye[0], eye[1] + 1, target, 43, 'Y'); }
      const hit = t > 3400;
      rect(b, 2, 34, 9, 14, 'T'); shape(b, 'M', 0, 34, 12, 34, 6, 28); rect(b, 4, 40, 3, 8, 'C'); rect(b, 8, 37, 2, 2, 'A');
      if (hit) { flames(b, t, 0, 47, 13, 17); smoke(b, t, 7, 27, { rise: 14, n: 7 }); }
      mini(b, 22 + (hit ? wave(t, 420, 1) : 0), 47, { eyes: 'wide', mouth: t > 1200 ? 'open' : 'flat', step: hit ? frame(t, 90) : 0, l: t > 1200 ? -4 : 0, r: t > 1200 ? -4 : 0, lx: 3, rx: 3 });
    });
  } },
  { id: 'timecar', label: 'A car through time', ms: 6500, run(p, t) {
    p.clip = true;
    scene(p, t, 6500, (b) => {
      const go = ramp(t, 1500, 2900) ** 2;
      const gone = t > 2900 && t < 4700;
      // the clock tower
      rect(b, 44, 17, 17, 31, 'T'); shape(b, 'M', 42, 17, 62, 17, 52, 9); rect(b, 42, 17, 21, 1, 'C'); for (const x of [46, 51, 56]) rect(b, x, 36, 3, 12, 'C');
      disc(b, 52, 26, 6, 'W'); ring(b, 52, 26, 6, 6, 'D'); line(b, 52, 26, 50, 23, 'E'); line(b, 52, 26, 52, 21, 'E');
      cloud(b, 40, 0, 'D'); cloud(b, 49, 1, 'N');
      if (t > 2400 && t < 3100) { bolt(b, 48, 5, 52, 16, t, 'W'); bolt(b, 56, 6, 52, 16, t + 40, 'A'); }
      const y = 40;
      if (t < 2900) {
        const x = 2 + go * 34 + (t > 900 && t < 1500 ? wave(t, 80, 1) : 0);
        art(b, CAR, x, y); rect(b, x + 6, y - 2, 5, 3, 'O'); set(b, x + 7, y - 1, 'E'); set(b, x + 9, y - 1, 'E');
        if (go > 0.3) { for (let i = 0; i < 4; i++) ring(b, x + 9, y + 2, 11 + i * 2, 6 + i, i % 2 ? 'A' : 'W', frame(t + i * 80, 160) * 0.4 + 0.8, frame(t + i * 80, 160) * 0.4 + 1.05); dots(b, 8, ['A', 'W'], (i) => [x + 18 + (i % 3), y - 4 + ((i * 5 + t / 50) % 12)]); }
        if (t > 900 && t < 1500) smoke(b, t, x + 2, 46, { drift: -2, rise: 5, size: 1 });
      } else if (t < 3150) { for (const r of [12, 8, 4]) disc(b, 44, 42, r, r === 8 ? 'A' : 'W'); }
      if (go > 0.1) { const wide = Math.round(go * 34 * (1 - ramp(t, 3600, 5200))); if (wide > 1) flames(b, t, 4, 47, wide, 6); }
      if (!gone && t >= 4700) {
        const x = 12;
        if (t < 4900) for (const r of [12, 8, 4]) disc(b, 20, 42, r, r === 8 ? 'A' : 'W');
        else { art(b, CAR, x, y); rect(b, x + 6, y - 2, 5, 3, 'O'); set(b, x + 7, y - 1, 'E'); set(b, x + 9, y - 1, 'E'); dots(b, 10, ['A', 'W'], (i) => [x + 1 + ((i * 5) % 16), y - 1 + ((i * 3) % 6)]); smoke(b, t, x + 6, y - 3, { color: 'W', rise: 12 }); }
      }
      dots(b, gone ? 5 : 0, ['Y', 'R'], (i) => [8 + i * 7, 41 - ((t / 60 + i * 3) % 8)]);
    });
  } },
  { id: 'moltenclaw', label: 'One last claw up', ms: 6000, run(p, t) {
    p.clip = true;
    scene(p, t, 6000, (b) => {
      const sink = ramp(t, 1000, 2900) * 20;
      const last = ramp(t, 4700, 5700) * 24;
      rect(b, 0, 40, 64, 8, '#f7a01c');
      mini(b, 24, 39 + sink, { color: 'N', eyes: 'red', mouth: 'flat', l: 1, lx: 3, claws: 'l' });
      // the claw goes under last: three fingers closed, the fourth points up
      const y = 19 + ramp(t, 600, 4700) * 11 + last;
      line(b, 29, 36 + sink, 41, y + 17 + sink / 2, 'N'); line(b, 29, 37 + sink, 41, y + 18 + sink / 2, 'D');
      rect(b, 39, y + 9, 6, 30, 'N'); rect(b, 40, y + 9, 1, 30, 'W'); rect(b, 38, y + 11, 8, 2, 'D');
      panel(b, 35, y, 14, 10, 'N'); rect(b, 35, y + 1, 1, 8, 'W'); for (const i of [2, 4, 6]) rect(b, 42, y + i, 7, 1, 'D'); rect(b, 41, y + 1, 1, 8, 'D');
      rect(b, 36, y - 8, 5, 9, 'N'); rect(b, 37, y - 9, 3, 1, 'N'); rect(b, 36, y - 7, 1, 8, 'W');
      for (let x = 0; x < 64; x++) { const top = 40 + wave(t + x * 110, 1600, 1.3); rect(b, x, top, 1, 48 - top, (x + Math.floor(t / 300)) % 9 < 3 ? 'Y' : '#f7a01c'); set(b, x, top, 'Y'); if ((x * 5 + Math.floor(t / 500)) % 13 < 4) rect(b, x, top + 4, 1, 2, 'R'); }
      dots(b, 10, ['Y', 'O'], (i) => [(i * 17 + 4) % 62, 39 - ((t / 45 + i * 9) % 26)]);
    });
  } },
  { id: 'hyperspace', label: 'Faster than light', ms: 5500, run(p, t) {
    const jump = ramp(t, 1500, 2300);
    const fast = t > 1500 && t < 4600;
    back(p, (b) => {
      panel(b, 1, 1, 62, 47, '#070a18');
      for (let i = 0; i < 44; i++) {
        const a = i * 2.399;
        const u = part(t * (fast ? 1.6 : 0.25) + i * 137, 1700);
        const far = 3 + u * u * 36;
        const long = fast ? 3 + jump * 12 * u : 0;
        for (let k = 0; k <= long; k += 0.5) { const [x, y] = [32 + Math.cos(a) * (far + k), 18 + Math.sin(a) * (far + k)]; const edge = 16 - (y - 2) * 0.29; if (x > edge && x < 63 - edge && y > 1.5 && y < 44) set(b, x, y, k > long * 0.6 ? 'W' : i % 3 ? '#8fb4ff' : 'A'); }
      }
      if (t > 4600 && t < 4760) panel(b, 1, 1, 62, 47, 'W');
    });
    p.dy = 0;
    claws(p, 5 - (fast ? frame(t, 90) : 0), false);
    p.eyes = fast ? 'wide' : 'open'; p.mouth = fast ? 'grin' : 'smile'; p.lookY = -1;
    if (fast) p.dx = wave(t, 90, 1);
    front(p, (b) => {
      // the cockpit around him
      line(b, 1, 47, 14, 2, 'D'); line(b, 2, 47, 15, 2, 'N'); line(b, 62, 47, 49, 2, 'D'); line(b, 61, 47, 48, 2, 'N');
      rect(b, 2, 44, 60, 4, 'D'); for (let i = 0; i < 14; i++) rect(b, 4 + i * 4, 45, 2, 1, ['R', 'Y', 'G', 'B'][(i * 3 + Math.floor(t / 250)) % 4]);
      const lever = fast ? 34 : 40; rect(b, 52, 43, 8, 3, 'N'); rect(b, 55, lever, 2, 45 - lever, 'W'); disc(b, 56, lever, 2, 'R'); set(b, 55, lever - 1, 'P');
    });
  } },
  { id: 'beamup', label: 'Beaming up', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      const away = ramp(t, 1500, 2700);
      const back = ramp(t, 3700, 4900);
      const there = 1 - away + back;
      panel(b, 3, 2, 58, 6, 'N'); panel(b, 3, 42, 58, 6, 'N'); rect(b, 1, 8, 2, 34, 'D'); rect(b, 61, 8, 2, 34, 'D');
      [12, 32, 52].forEach((x, i) => {
        const beam = there < 1;
        oval(b, x, 43, 9, 1, beam ? 'W' : 'A'); rect(b, x - 7, 7, 15, 2, beam ? 'W' : 'Y');
        const own = new Uint32Array(b.length);
        mini(own, x, 41, { color: ['O', 'B', 'G'][i], eyes: there < 1 ? 'closed' : 'open', l: 1, r: 1, lx: 2, rx: 2 });
        rect(own, x - 4, 38, 9, 2, ['Y', 'R', 'B'][i]);
        own.forEach((pixel, at) => { if (pixel && (at * 7 + Math.floor(at / W) * 5) % 11 < there * 11) b[at] = pixel; });
        if (beam) dots(b, 34, ['W', 'A', 'Y'], (k) => [x - 8 + ((k * 7) % 17), 10 + ((k * 11 + t / 25) % 32)]);
      });
    });
  } },
  { id: 'sandworm', label: 'What lives under the dunes', ms: 7000, run(p, t) {
    p.clip = true;
    scene(p, t, 7000, (b) => {
      const up = ramp(t, 2600, 4000);
      panel(b, 1, 2, 62, 46, '#f0b46a'); disc(b, 52, 11, 5, '#fff1b0');
      shape(b, '#d18a3f', 1, 40, 16, 30, 30, 38, 46, 28, 62, 38, 62, 48, 1, 48);
      const shiver = t > 1500 && up < 1 ? wave(t, 90, 1) : 0;
      if (up) {
        // rings all the way down, leaning over towards the crab, and a mouth that opens and closes
        const y = 54 - up * 37;
        const lean = (k) => 21 + ((48 - k) / 30) ** 2 * 7 + Math.sin(t / 420 + k / 9) * 1.4;
        for (let k = 50; k > y + 3; k -= 4) { const r = 10 + (48 - k) * 0.09; oval(b, lean(k), k, r + 1, 4, '#64401f'); oval(b, lean(k), k - 1, r, 3.6, '#8a5a34'); oval(b, lean(k) - 3, k - 2, r * 0.45, 1.6, '#a97a50'); }
        const x = lean(y) + 1; const wide = up === 1 ? 0.75 + Math.abs(Math.sin(t / 380)) * 0.25 : 1;
        oval(b, x, y, 15, 11.5, '#64401f'); oval(b, x, y, 14, 10.5, '#a97a50'); oval(b, x, y, 12, 8.5 * wide, 'M'); oval(b, x, y, 7, 5 * wide, 'E');
        for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; line(b, x + Math.cos(a) * 12, y + Math.sin(a) * 8.5 * wide, x + Math.cos(a) * 8.5, y + Math.sin(a) * 6 * wide, 'W'); }
      }
      shape(b, '#e2a052', 1, 45, 20, 41 + shiver, 40, 44, 62, 39, 62, 48, 1, 48);
      if (t > 1500) dots(b, 24, ['#f7d9a0', '#d18a3f'], (i) => [12 + ((i * 7) % 34), 43 - ((t / 35 + i * 5) % (up ? 16 : 7))]);
      const run = ramp(t, 2700, 4300);
      tiny(b, 28 + run * 27, 44 - (run && run < 1 ? frame(t, 120) : 0), 'O', { step: frame(t, t > 2600 ? 80 : 300), down: !run });
      if (t < 2600) for (let i = 0; i < 3; i++) rect(b, 8 + i * 6, 44, 2, 1, '#b8742c');
    });
  } },
  { id: 'blackhole', label: 'At the edge of a black hole', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      panel(b, 1, 1, 62, 47, '#070914'); stars(b, t, 20, 2, 2, 60, 44);
      const glow = (r, w, h, from, to) => { for (let i = 0; i < 150; i++) { const a = (from + (to - from) * (i / 150)) * Math.PI * 2; const hot = (i * 7 + Math.floor(t / 60)) % 11; set(b, 34 + Math.cos(a) * (r + w), 23 + Math.sin(a) * (r + h) * 1, hot < 3 ? 'W' : hot < 8 ? 'Y' : 'O'); } };
      for (let i = 0; i < 4; i++) glow(12, i, i, 0, 1);
      disc(b, 34, 23, 11, 'E');
      for (let i = -27; i <= 27; i++) { const thick = Math.abs(i) < 14 ? 1 : Math.abs(i) < 21 ? 1 : 0; for (let k = -thick; k <= thick; k++) { const hot = (i * 5 + k * 3 + Math.floor(t / 60) * 2 + 900) % 11; set(b, 34 + i, 24 + k, hot < 4 ? 'W' : hot < 8 ? 'Y' : 'O'); } }
      // he circles on his little ship
      const a = (t / 7500) * Math.PI * 2 - 2.6;
      const [x, y] = [32 + Math.cos(a) * 23, 24 + Math.sin(a) * 16];
      if (Math.sin(a) > -0.25 || Math.abs(x - 34) > 15) { rect(b, x - 5, y + 1, 11, 2, 'N'); rect(b, x - 3, y + 3, 7, 1, 'D'); rect(b, x - 7, y + 1, 2, 2, frame(t, 90) ? 'B' : 'A'); tiny(b, x, y, 'O', { down: false }); ring(b, x, y - 2, 5.5, 5, '#8fe9ff88', 0.5, 1); }
    });
  } },
  { id: 'mothership', label: 'A shadow over the city', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const down = ramp(t, 200, 2600);
      const beam = t > 3300 && t < 5200;
      const bang = ramp(t, 3900, 4500);
      const y = 1 + down * 8;
      skyline(b, t, 2, GROUND, [[7, 13], [6, 20], [8, 11], [7, bang > 0.3 ? 5 : 25], [6, 15], [8, 21], [6, 10], [5, 17]], 'I');
      oval(b, 32, y, 30, 5, 'N'); oval(b, 32, y - 2, 20, 4, 'D'); rect(b, 4, y, 57, 2, 'D');
      for (let i = 0; i < 13; i++) set(b, 5 + i * 4.5, y + 1, (i + Math.floor(t / 150)) % 4 ? 'G' : 'W');
      oval(b, 32, y + 4, 6, 2, beam || (t > 2800 && frame(t, 120)) ? 'A' : 'I');
      if (beam) { rect(b, 30, y + 5, 5, 34 - y, 'A'); rect(b, 31, y + 5, 3, 34 - y, 'W'); }
      if (bang) { const r = Math.round(bang * 11 * (1 - ramp(t, 5000, 6200))); for (const [c, s] of [['R', 1], ['O', 0.75], ['Y', 0.5], ['W', 0.25]]) if (r) disc(b, 32, 38, Math.round(r * s), c); smoke(b, t, 32, 34, { rise: 16, n: 5 }); }
      const scared = t > 2000;
      tiny(b, 10, 47, 'O', { step: frame(t, 100), down: !scared }); tiny(b, 53, 47, 'B', { step: frame(t + 60, 100), down: !scared });
    });
  } },
  { id: 'twosuns', label: 'Two suns go down', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const set2 = ramp(t, 0, 7000);
      panel(b, 1, 2, 62, 46, '#5b4a8a'); rect(b, 1, 14, 62, 9, '#a8577e'); rect(b, 1, 23, 62, 8, '#e08152'); rect(b, 1, 31, 62, 8, '#f7b45c');
      disc(b, 38, Math.round(18 + set2 * 12), 6, '#fff3c4'); disc(b, 51, Math.round(24 + set2 * 11), 4, '#d3362b');
      shape(b, '#8a5a34', 1, 38, 18, 34, 34, 38, 62, 36, 62, 48, 1, 48); shape(b, '#6b4226', 1, 48, 1, 41, 26, 39, 62, 44, 62, 48);
      oval(b, 53, 39, 7, 5, '#c9a77a'); rect(b, 45, 39, 17, 6, '#8a5a34'); rect(b, 52, 36, 3, 4, '#3b2410');
      const c = '#2a1420';
      mini(b, 19, 40, { color: c, eyes: 'none', mouth: 'none', l: -1 + frame(t, 2600), r: -1 });
      dots(b, 7, ['#f7d9a0'], (i) => [2 + ((t / 40 + i * 9) % 60), 41 + (i % 5)]);
    });
  } },
  { id: 'mech', label: 'Inside a giant robot', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const on = t > 900;
      const stomp = on ? frame(t, 550) : 0;
      const punch = t > 3600 && t < 5200 ? frame(t, 260) : 0;
      const y = 2 + stomp;
      for (const side of [-1, 1]) { const lift = (stomp ? side < 0 : side > 0) && on ? 2 : 0; rect(b, 32 + side * 8 - 3, y + 28, 6, 14 - lift - stomp, 'N'); rect(b, 32 + side * 8 - 3, y + 34, 6, 1, 'D'); rect(b, 32 + side * 9 - 5, 44 - lift, 10, 4, 'D'); }
      panel(b, 18, y + 4, 28, 26, 'B'); rect(b, 18, y + 25, 28, 3, '#2a74bd'); rect(b, 22, y, 20, 5, 'N'); for (const x of [23, 38]) rect(b, x, y + 1, 3, 2, on ? 'Y' : 'D');
      panel(b, 21, y + 8, 22, 14, 'E'); rect(b, 22, y + 9, 20, 12, on ? '#1d4a63' : '#1a2430');
      mini(b, 32, y + 21, { eyes: on ? 'angry' : 'open', mouth: on ? 'open' : 'smile', l: punch ? 0 : 1, r: punch ? -2 : 1, lx: 4, rx: 4, step: null });
      line(b, 23, y + 14, 27, y + 9, 'A');
      for (const side of [-1, 1]) {
        const up = side > 0 ? punch * -6 : wave(t, 1100, 1);
        disc(b, 32 + side * 17, y + 9, 4, 'N'); rect(b, 32 + side * 19 - 2, y + 11, 5, 10 + up, '#2a74bd');
        const h = y + 21 + up; panel(b, 32 + side * 20 - 5, h, 11, 9, 'R'); rect(b, 32 + side * 20 - 1, h + 5, 3, 4, 'M');
      }
      if (stomp) dots(b, 8, ['N', 'T'], (i) => [14 + i * 5, 46 - (i % 3)]);
      if (punch) for (const [dx, dy] of [[-4, -3], [4, -4], [8, 0]]) spark(b, 51 + dx, y + 10 + dy, 'Y');
      if (!on) text(b, 'ON', 29, y + 24, frame(t, 200) ? 'G' : 'W');
    });
  } },
  { id: 'lightcycles', label: 'Race on the grid', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      panel(b, 1, 1, 62, 47, '#060a1e');
      for (let i = 5; i < 62; i += 6) { rect(b, i, 2, 1, 45, '#14285a'); if (i < 47) rect(b, 2, i, 60, 1, '#14285a'); }
      const ROUTES = [['A', [[8, 40], [8, 12], [30, 12], [30, 26], [54, 26], [54, 8], [38, 8]]], ['O', [[56, 43], [18, 43], [18, 34], [46, 34], [46, 28]]]];
      const crash = t > 4700;
      const riders = [];
      ROUTES.forEach(([color, stops], n) => {
        let left = (Math.min(t, n ? 4700 : 5700) / 1000) * (n ? 17.3 : 20.5);
        for (let i = 0; i + 1 < stops.length && left > 0; i++) {
          const [[x0, y0], [x1, y1]] = [stops[i], stops[i + 1]];
          const long = Math.abs(x1 - x0) + Math.abs(y1 - y0);
          const u = Math.min(1, left / long);
          const [x, y] = [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u];
          const trail = crash && n ? (t > 5300 ? null : frame(t, 90) ? '#7a3410' : '#b8562a') : color; // the loser's light goes out
          if (trail) { line(b, x0, y0, x, y, trail); if (y0 === y1) line(b, x0, y0 + 1, x, y + 1, trail); else line(b, x0 + 1, y0, x + 1, y, trail); }
          left -= long;
          if (left <= 0) { if (!(crash && n)) riders.push([x, y, color]); else if (t < 5500) { const far = Math.min(13, (t - 4700) / 45); disc(b, x, y - 1, Math.max(0, 5 - Math.floor((t - 4700) / 110)), 'W'); for (let k = 0; k < 16; k++) { const a = k * 0.39; line(b, x + Math.cos(a) * far * 0.6, y + Math.sin(a) * far * 0.6, x + Math.cos(a) * far, y + Math.sin(a) * far, k % 2 ? 'O' : 'Y'); } } }
        }
      });
      for (const [x, y, color] of riders) { tiny(b, Math.max(7, Math.min(55, x)), Math.max(9, Math.min(45, y + 3)), color, { step: frame(t, 60) }); }
    });
  } },
];
