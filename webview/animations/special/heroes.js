// Capes, masks and unusual powers.

import { GROUND, W, set, rect, line } from '../../sprite.js';
import { frame, wave, ramp, front, back, happy, claws, disc, dots, steps, squash } from '../kit.js';
import { mini, tiny, cape } from '../crew.js';
import { scene, shape, oval, panel, cloud, bolt, skyline } from '../scenery.js';

const DARK = '#1c2233';

export default [
  { id: 'phonebox', label: 'Changing in the phone box', ms: 7000,
    path: (u) => ({ x: u < 0.62 ? 0.4 : 0.4 + 0.5 * Math.sin(((u - 0.62) / 0.38) * Math.PI), y: u < 0.6 ? 0 : Math.sin(((u - 0.6) / 0.4) * Math.PI) }),
    run(p, t) {
      const inside = t > 900 && t < 3400;
      const hero = t >= 3400;
      if (!hero) {
        p.dx = -Math.round((1 - ramp(t, 0, 900)) * 4);
        if (inside) p.gone = true; else { steps(p, t, 120); p.lookX = 1; }
        front(p, (b, f) => { // glasses and tie
          if (!inside) { for (const x of [-8, 2]) { rect(b, f.cx + x, f.top + 2, 6, 1, 'D'); rect(b, f.cx + x, f.top + 7, 6, 1, 'D'); rect(b, f.cx + x, f.top + 2, 1, 6, 'D'); rect(b, f.cx + x + 5, f.top + 2, 1, 6, 'D'); } rect(b, f.cx - 1, f.top + 11, 2, 4, 'B'); return; }
          const x = 32 + (t > 1300 && t < 3100 ? wave(t, 100, 1) : 0);
          rect(b, x - 11, 8, 22, 40, 'R'); rect(b, x - 12, 6, 24, 3, 'M'); rect(b, x - 12, 46, 24, 2, 'M'); rect(b, x - 7, 9, 14, 2, 'W');
          for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) rect(b, x - 8 + i * 6, 13 + j * 8, 4, 6, (i + j + Math.floor(t / 90)) % 3 && t > 1300 ? '#ffb347' : '#ffe9b0');
          if (t > 1300 && t < 3100) { const [ox, oy] = [Math.cos(t / 80) * 5, Math.sin(t / 130) * 7]; rect(b, x + ox - 2, 28 + oy, 4, 3, 'O'); rect(b, x - ox - 2, 28 - oy, 4, 2, 'S'); dots(b, 8, ['Y', 'W'], (i) => [x + Math.cos(i * 0.8) * 14, 26 + Math.sin(i * 0.8 + t / 200) * 16]); }
        });
        return;
      }
      happy(p); p.legs = 'tuck'; p.clawR.y = -9; p.clawL.y = 3; p.clawL.open = false; p.clawR.open = false;
      back(p, (b, f) => { for (let i = 0; i < 20; i++) rect(b, f.cx - 8 - i, f.top + 2 + i * 0.15 + Math.sin(i / 3.5 - t / 90) * (i / 9), 1, 10 - i * 0.2, i % 6 === 5 ? 'M' : 'R'); });
      front(p, (b, f) => { // a mask with two holes for the eyes, and the knot of the cape
        for (let j = 2; j < 8; j++) for (let i = -11; i < 11; i++) { const eye = j > 2 && j < 7 && ((i > -8 && i < -2) || (i > 1 && i < 7)); if (!eye && Math.abs(i + 0.5) < (j > 5 ? 9.6 : j < 3 ? 9 : 11)) set(b, f.cx + i, f.top + j, '#1c3f7a'); }
        rect(b, f.cx - 9, f.top + 13, 18, 1, 'R'); rect(b, f.cx - 1, f.top + 12, 2, 3, 'Y');
      });
    } },
  { id: 'searchlight', label: 'A signal in the night sky', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const on = t > 900 && !(t > 1000 && t < 1120) && t < 6000;
      cloud(b, 5, 6, 'D'); cloud(b, 14, 14, 'D'); cloud(b, 47, 18, 'D');
      if (on) {
        for (let y = 20; y < 42; y++) { const u = (42 - y) / 24; for (let x = 12 + u * 9; x < 14 + u * 28; x++) if ((Math.round(x) + y) % 2) set(b, x, y, '#ffe58a77'); }
        oval(b, 33, 12, 14, 11.5, '#ffe58a');
        // the sign of the crab
        oval(b, 33, 12, 6, 3, DARK); for (const s of [-1, 1]) { line(b, 33 + s * 5, 11, 33 + s * 10, 8, DARK); disc(b, 33 + s * 10, 7, 2, DARK); set(b, 33 + s * 10, 5, '#ffe58a'); set(b, 33 + s * 10, 6, '#ffe58a'); for (const i of [2, 4]) line(b, 33 + s * i, 14, 33 + s * (i + 2), 17, DARK); set(b, 33 + s * 2, 8, DARK); set(b, 33 + s * 2, 9, DARK); }
      }
      skyline(b, t, 0, GROUND, [[9, 6], [7, 9], [8, 6], [7, 16], [8, 21], [9, 12], [6, 18]], 'I');
      rect(b, 9, 40, 9, 3, 'N'); shape(b, 'D', 9, 42, 17, 42, 15, 46, 11, 46);
      const there = ramp(t, 2600, 3100);
      if (there) { const y = 26 + (1 - there) * 4; const x = 39; shape(b, '#4a5a85', x - 6, y - 6, x + 6, y - 6, x + 9 + wave(t, 600, 1), y + 1, x - 9 + wave(t, 600, 1), y + 1); mini(b, x, y, { color: '#66738a', eyes: 'glow', mouth: 'flat', claws: false }); for (const s of [-3, 3]) shape(b, '#66738a', x + s - 1, y - 7, x + s + 1, y - 7, x + s, y - 10); }
    });
  } },
  { id: 'greenrage', label: 'You would not like him angry', ms: 6500, run(p, t) {
    const turning = t > 1300 && t < 3000;
    const big = Math.min(ramp(t, 1500, 3000), ramp(t, 6000, 5400));
    const s = Math.floor(big * 6) / 6;
    p.mouth = t > 900 ? 'wavy' : 'flat';
    p.eyes = t > 700 ? 'angry' : 'open';
    if (turning) p.dx = wave(t, 80, 1);
    if (turning ? frame(t, 140) : s > 0.5 || (s && frame(t, 140))) p.tint = { O: '#4bbf4f', S: '#2f8f3a', L: '#8be08b', K: '#14501f' };
    if (s) p.squash = { wide: 1 + s * 0.4, tall: 1 + s * 0.65 };
    const smash = t > 3600 && t < 5300;
    if (smash) { claws(p, frame(t, 320) ? 5 : -5, false); p.mouth = 'open'; }
    front(p, (b, f) => {
      const w = 12 * (1 + s * 0.4);
      const y = 48 - 12 * (1 + s * 0.65);
      for (let i = -w + 3; i < w - 3; i++) rect(b, f.cx + i, 43 - s, 1, 3 + ((Math.round(i) + 40) % 3 && s ? 1 : 0), 'R'); // the trousers always hold
      if (turning) dots(b, 10, ['W', 'A'], (i) => [f.cx + Math.cos(i * 0.63) * (14 + ((t / 40) % 9)), Math.min(47, y + Math.sin(i * 0.63) * (8 + ((t / 40) % 9)))]);
      if (smash && frame(t, 320)) { for (const x of [f.cx - 21, f.cx + 20]) for (const d of [-2, 0, 2]) line(b, x + d * 2, 46, x + d * 3, 42 - Math.abs(d), 'Y'); line(b, f.cx - 26, 48, f.cx - 16, 49, 'N'); line(b, f.cx + 16, 49, f.cx + 26, 48, 'N'); }
    });
  } },
  { id: 'thunderhammer', label: 'Only for the worthy', ms: 7500, run(p, t) {
    const worthy = t > 4300;
    p.dx = -13; p.lookX = 1;
    const pull = (t > 600 && t < 2000) || (t > 2700 && t < 4300);
    p.clawR.x = 1; p.clawL.x = 2; p.clawR.open = false; p.clawR.y = worthy ? -8 : 0;
    if (pull) { p.eyes = 'closed'; p.mouth = 'wavy'; p.dx += frame(t, 110); p.bob = frame(t, 220); }
    if (t > 2000 && t < 2700) p.mouth = 'flat';
    if (worthy) { p.eyes = 'open'; p.mouth = 'grin'; p.lookX = 0; if (t % 300 < 150) p.tint = { L: 'A', O: '#ff7a3d' }; }
    back(p, (b) => { if (worthy) { cloud(b, 11, 0, 'N'); cloud(b, 32, 0, 'N'); cloud(b, 50, 0, 'N'); cloud(b, 22, 1, 'D'); cloud(b, 42, 1, 'D'); } });
    front(p, (b, f) => {
      const x = 38;
      const y = worthy ? 17 : 41;
      const head = (hy) => { rect(b, x - 5, hy - 3, 11, 7, 'N'); rect(b, x - 5, hy - 3, 11, 1, 'W'); rect(b, x - 5, hy + 3, 11, 1, 'D'); for (const s of [-1, 1]) { rect(b, x + s * 7 - 1, hy - 4, 3, 9, '#aab3bd'); rect(b, x + s * 7 - 1, hy - 4, 3, 1, 'W'); rect(b, x + s * 7 - 1, hy + 4, 3, 1, 'D'); } rect(b, x - 1, hy - 3, 3, 7, 'Y'); };
      if (worthy) { rect(b, x - 1, y, 3, 10, 'C'); head(y - 4); for (const k of [2, 5, 8]) rect(b, x - 1, y + k, 3, 1, 'T'); if (t % 700 < 420) { bolt(b, 18, 6, x - 9, y - 4, t, 'Y'); bolt(b, 57, 6, x + 10, y - 4, t + 40, 'Y'); bolt(b, x + 1, 5, x + 1, y - 9, t + 80, 'A'); } }
      else { rect(b, x - 1, 32, 3, 9, 'C'); rect(b, x - 1, 33, 3, 1, 'T'); rect(b, x - 1, 36, 3, 1, 'T'); head(43); }
      if (t > 4240 && t < 4420) { for (const [x1, y1] of [[24, 30], [52, 30], [38, 8], [28, 16], [49, 16]]) line(b, x, 24, x1, y1, 'Y'); disc(b, x, 24, 9, 'W'); }
      if (pull && t % 500 < 250) { rect(b, f.cx - 6, f.top - 3, 1, 2, 'B'); rect(b, f.cx + 5, f.top - 4, 1, 2, 'B'); }
    });
  } },
  { id: 'ironsuit', label: 'A suit that comes flying', ms: 7000, run(p, t) {
    const parts = [600, 1200, 1800, 2400, 3000];
    const on = (i) => t > parts[i] + 500;
    const flying = (i) => ramp(t, parts[i], parts[i] + 500);
    const closed = on(4);
    claws(p, closed && t > 4200 ? -4 : -1, false);
    if (t > 4200 && t < 6400) { p.dy = -Math.round(ramp(t, 4200, 4800) * 12 - ramp(t, 5700, 6300) * 12) + wave(t, 400, 1); p.legs = 'stand'; }
    if (!closed) p.lookX = frame(t, 300) ? 1 : -1;
    const plate = { O: 'V', S: '#6c45c4', L: '#c3a5ff' };
    if (on(2)) p.tint = plate;
    front(p, (b, f) => {
      const glove = (x) => { disc(b, x, f.top + p.clawL.y + 5, 5, 'V'); disc(b, x, f.top + p.clawL.y + 5, 2, 'A'); set(b, x, f.top + p.clawL.y + 5, 'W'); };
      const from = (i, x0, y0, x, y) => { const u = flying(i); return [Math.round(x0 + (x - x0) * u), Math.round(y0 + (y - y0) * u)]; };
      if (on(0)) glove(f.cx - 17); else if (flying(0)) { const [x, y] = from(0, 5, 5, f.cx - 17, f.top + 4); disc(b, x, y, 4, 'V'); set(b, x - 1, y + 5, 'Y'); }
      if (on(1)) glove(f.cx + 16); else if (flying(1)) { const [x, y] = from(1, 58, 5, f.cx + 16, f.top + 4); disc(b, x, y, 4, 'V'); set(b, x + 1, y + 5, 'Y'); }
      if (!on(2) && flying(2)) { const [x, y] = from(2, 32, 8, f.cx, f.top + 9); rect(b, x - 8, y - 3, 16, 7, 'V'); disc(b, x, y, 2, 'A'); }
      if (on(3)) { rect(b, f.cx - 11, GROUND - 3 + Math.min(0, p.dy), 7, 3, 'Y'); rect(b, f.cx + 4, GROUND - 3 + Math.min(0, p.dy), 7, 3, 'Y'); } else if (flying(3)) { const [x, y] = from(3, 58, 42, f.cx + 8, GROUND - 2); rect(b, x - 3, y - 1, 7, 3, 'Y'); rect(b, 64 - x - 5, y - 1, 7, 3, 'Y'); }
      const mask = (x, y) => { panel(b, x - 9, y, 18, 9, 'Y'); rect(b, x - 7, y + 3, 5, 2, closed ? 'A' : 'E'); rect(b, x + 2, y + 3, 5, 2, closed ? 'A' : 'E'); rect(b, x - 3, y + 6, 6, 1, '#d19c12'); };
      if (closed) mask(f.cx, f.top + 2); else if (flying(4)) mask(...from(4, 32, 2, f.cx, f.top + 2));
      if (closed) { disc(b, f.cx - 0.5, f.top + 12, 1, 'A'); }
      if (p.dy < -2) for (const x of [-8, 7]) for (let i = 0; i < 7; i++) set(b, f.cx + x + wave(t + i * 70, 130, 1), Math.min(GROUND - 1, GROUND + p.dy + 1 + i), i < 3 ? 'W' : 'A');
    });
  } },
  { id: 'dust', label: 'One snap, half of them gone', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const snap = t > 1700;
      const relaxed = t > 5200;
      // the one with the golden claw
      mini(b, 11, 47, { color: 'V', eyes: relaxed ? 'half' : 'angry', mouth: 'flat', l: 1, lx: 1, claws: 'l', look: 1 });
      const y = 21 + (snap ? 0 : wave(t, 700, 1));
      line(b, 15, 43, 19, y + 9, '#6c45c4'); line(b, 16, 43, 20, y + 9, '#6c45c4');
      const shut = t > 1650 && t < 2300;
      rect(b, 16, y + 10, 8, 3, '#d19c12'); oval(b, 19.5, y + 6, 6, 4.5, 'Y'); oval(b, 18, y + 5, 2, 1.5, '#fff1b0');
      if (shut) { for (const s of [-1, 1]) shape(b, 'Y', 19.5 + s * 5, y + 4, 19.5 + s * 6, y - 1, 19.5 + s * 3, y - 5, 19.5 + s, y - 6, 19.5 + s, y + 4); rect(b, 19, y - 5, 1, 9, '#7a5208'); } else for (const s of [-1, 1]) shape(b, 'Y', 19.5 + s * 5, y + 5, 19.5 + s * 7, y - 1, 19.5 + s * 4, y - 6, 19.5 + s * 2, y - 5, 19.5 + s * 3.5, y, 19.5 + s * 2, y + 4);
      if (snap && t < 2100) { const far = (t - 1700) / 50; for (let i = 0; i < 12; i++) { const a = i * 0.5236; line(b, 19.5 + Math.cos(a) * (9 + far), y + 1 + Math.sin(a) * (9 + far), 19.5 + Math.cos(a) * (12 + far), y + 1 + Math.sin(a) * (12 + far), i % 2 ? 'W' : 'Y'); } }
      [['O', 30], ['B', 39], ['G', 48], ['P', 57]].forEach(([color, x], i) => {
        const lost = i % 2 ? ramp(t, 2400 + i * 400, 4300 + i * 400) : 0;
        const own = new Uint32Array(b.length);
        tiny(own, x, 47, color, { down: !snap || relaxed, step: 0 });
        own.forEach((pixel, at) => {
          if (!pixel) return;
          const [px, py] = [at % W, Math.floor(at / W)];
          const gone = lost * 24 - (x + 4 - px);
          if (gone <= 0) b[at] = pixel;
          else if (gone < 14) { const [dx, dy] = [px - gone * 0.9 - (py % 3), py - gone * 1.3 + Math.sin(gone + py) * 2]; set(b, dx, dy, gone > 9 ? 'N' : 'T'); if (gone < 8) set(b, dx + 1, dy, gone > 4 ? 'T' : color); }
        });
        if (t > 3000 && !relaxed && i % 2 === 0) { rect(b, x, 34, 1, 3, 'W'); set(b, x, 38, 'W'); }
      });
    });
  } },
  { id: 'team', label: 'The team assembles', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      // a page of a comic: they land one by one, then the page bursts
      const all = t > 3300;
      panel(b, 0, 0, 64, 48, '#4b3a86'); for (let y = 2; y < 42; y += 3) for (let x = 2 + (y % 2); x < 63; x += 4) set(b, x, y, '#6350a8');
      if (all) { const burst = (r, c) => { const at = []; for (let i = 0; i < 24; i++) { const a = i * 0.2618; const far = (i % 2 ? 0.72 : 1) * r * ramp(t, 3300, 3500); at.push(32 + Math.cos(a) * far * 31, 24 + Math.sin(a) * far * 23); } shape(b, c, ...at); }; burst(1, 'R'); burst(0.88, 'Y'); burst(0.6, '#fff1b0'); }
      rect(b, 0, 43, 64, 5, '#26315e'); rect(b, 0, 43, 64, 1, 'N'); rect(b, 23, 36, 17, 8, 'D'); rect(b, 22, 35, 19, 2, 'N'); // a roof
      const up = all ? frame(t, 700) : 0;
      const mask = (x, y, c) => { rect(b, x - 4, y - 6, 9, 3, c); for (const k of [-3, 2]) rect(b, x + k, y - 5, 2, 1, 'W'); };
      const lands = (from) => ramp(t, from, from + 300);
      const hero = (from, x, color, suit, more, ground = 43) => {
        const u = lands(from); if (!u) return null;
        const y = ground - (1 - u) * 26;
        cape(b, x, y, suit, t);
        mini(b, x, y, { color, eyes: 'none', mouth: all ? 'open' : 'smile', ...more }); mask(x, y, suit);
        if (t > from + 300 && t < from + 560) dots(b, 8, ['W', 'T'], (i) => [x - 7 + i * 2, ground - 1 - (i * 3) % 4]);
        return y;
      };
      const flying = lands(300);
      if (flying) { const y = 13 + wave(t, 900, 1); const x = 18 + flying * 14; for (let i = 0; i < 11; i++) rect(b, x - 6 - i, y - 6 + wave(t + i * 70, 420, 1), 1, 5 - (i >> 2), 'V'); mini(b, x, y, { color: 'P', eyes: 'none', mouth: 'smile', claws: 'r', r: -2, rx: -2, step: null }); mask(x, y, 'V'); }
      const shield = hero(1000, 11, 'B', 'I', { l: -2 - up, claws: 'l', lx: 1 });
      if (shield) { disc(b, 17, shield - 4, 4, 'Y'); disc(b, 17, shield - 4, 3, '#d19c12'); disc(b, 17, shield - 4, 1, 'Y'); }
      const archer = hero(1700, 50, 'G', 'F', { l: 0, lx: 2, r: 0, rx: 1 });
      if (archer) { line(b, 58, archer - 12, 62, archer - 7, 'T'); line(b, 62, archer - 7, 62, archer - 4, 'T'); line(b, 62, archer - 4, 58, archer + 1, 'T'); line(b, 58, archer - 11, 58, archer, 'W'); }
      hero(2400, 31, 'O', 'R', { l: all ? -3 - up : 2, r: all ? -5 - up * 2 : 2, lx: 2, rx: 2 }, 34);
    });
  } },
];
