// Heists, detectives and other nail-biters.

import { W, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, arc, front, back, happy, claws, disc, spark, grip } from '../kit.js';
import { mini, tiny } from '../crew.js';
import { scene, shape, oval, panel } from '../scenery.js';

const FEDORA = ['..DDDDD..', '..DDDDD..', '..EEEEE..', 'DDDDDDDDD'];
const BIPLANE = ['...YYYYYYYYYYY.', '....N.......N..', '....N..OO...N..', 'RR..N.OEOE..N..', 'RRR.RRRRRRRRRR.', 'RRRRRRRRRRRRRRN', '.RRRRRRRRRRRRRN', '...YYYYYYYYYYY.', '.....N....N....', '....EEE..EEE...'];

export default [
  { id: 'vault', label: 'Hanging above the lasers', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const down = ramp(t, 400, 2300);
      const up = ramp(t, 5400, 7000);
      const y = 7 + down * 22 - up * 22;
      const sway = wave(t, 1500, 1);
      rect(b, 20, 0, 24, 2, 'N'); rect(b, 25, 0, 14, 2, 'E');
      for (const [x0, y0, x1, y1] of [[1, 12, 63, 17], [1, 26, 20, 47], [63, 25, 44, 47], [1, 20, 14, 6]]) line(b, x0, y0, x1 - 1, y1, frame(t + x0 * 9, 700, 6) ? 'R' : '#ff8a8a');
      rect(b, 23, 41, 18, 7, 'N'); rect(b, 25, 39, 14, 2, 'D'); rect(b, 30, 34, 4, 5, up ? 'D' : 'A'); if (!up) { set(b, 30, 34, 'W'); if (t % 700 < 350) spark(b, 35, 33, 'W'); }
      line(b, 32, 1, 32 + sway, y - 3, 'W');
      // face down, legs behind him
      const x = 32 + sway;
      for (let i = 0; i < 3; i++) { line(b, x + 6, y - 1 + i, x + 13, y - 3 + i * 2 + (frame(t, 600) ? 0 : 1), 'S'); line(b, x - 6, y - 1 + i, x - 13, y - 3 + i * 2 + (frame(t, 600) ? 1 : 0), 'S'); }
      mini(b, x, y + 4, { eyes: t > 3000 && t < 4600 ? 'wide' : 'open', mouth: 'flat', step: null, l: down === 1 && !up ? 5 : 3, r: down === 1 && !up ? 5 : 3, lx: 3, rx: 3 });
      rect(b, x - 5, y - 3, 11, 1, 'E');
      if (up) { rect(b, x - 2, y + 3, 4, 5, 'A'); set(b, x - 2, y + 3, 'W'); }
      const drop = ramp(t, 3300, 4100);
      if (drop && drop < 1) rect(b, x + 6, y + 1 + drop * 12, 1, 2, 'A');
    });
  } },
  { id: 'wires', label: 'Which wire?', ms: 6500, run(p, t) {
    const cut = t > 5000;
    p.dx = -13; p.clawL.x = 2; p.lookX = 1; p.lookY = 1;
    p.eyes = cut ? 'closed' : 'wide'; p.mouth = cut ? 'open' : 'wavy';
    const which = Math.min(2, Math.floor(t / 1500) % 3);
    p.clawR.x = 1; p.clawR.y = [-8, -9, -8][which]; p.clawR.open = !(t > 4900 && t < 5200);
    p.clawL.y = cut ? -6 : 0;
    if (t > 5600) { happy(p); p.lookX = p.lookY = 0; claws(p, -8); }
    front(p, (b, f) => {
      rect(b, 40, 36, 22, 12, 'D'); for (const x of [41, 48, 55]) { rect(b, x, 33, 6, 15, 'R'); rect(b, x, 33, 6, 1, 'P'); rect(b, x, 47, 6, 1, 'M'); } rect(b, 40, 38, 22, 2, 'E');
      rect(b, 41, 22, 20, 10, 'E'); rect(b, 40, 21, 22, 1, 'N'); rect(b, 40, 32, 22, 1, 'N');
      const left = cut ? 1 : Math.max(1, 9 - Math.floor(t / 600));
      text(b, `0:0${left}`, 43, 25, cut ? 'G' : frame(t, 300) ? 'R' : 'O');
      line(b, 43, 14, 45, 21, 'B'); if (!cut) line(b, 51, 12, 51, 21, 'Y'); line(b, 58, 14, 57, 21, 'G');
      line(b, 43, 14, 51, 12, 'B'); line(b, 51, 12, 58, 14, 'G'); if (cut) { line(b, 51, 13, 50, 15, 'Y'); line(b, 51, 20, 52, 18, 'Y'); }
      // pliers in his claw
      const [gx, gy] = [f.cx + 18, f.top + 4 + p.clawR.y]; const near = ramp(t, 4300, 4900) * (1 - ramp(t, 5250, 5500)); const [tx, ty] = [gx + 2 + near * 7, gy - 7 - near * 2]; const bite = t > 4950 ? 0 : 2;
      line(b, gx, gy, tx, ty, 'B'); line(b, gx + 2, gy + 1, tx + 1, ty + 1, 'R'); line(b, tx, ty, tx + 3, ty - 3 - bite / 2, 'W'); line(b, tx + 1, ty + 1, tx + 4 + bite / 2, ty - 2 + bite / 2, 'W');
      if (!cut) { for (const [x, y, d] of [[-7, -2, 0], [6, -3, 300], [0, -4, 600]]) if ((t + d) % 900 < 500) rect(b, f.cx + x, f.top + y + ((t + d) % 900) / 120, 1, 2, 'A'); }
    });
  } },
  { id: 'redstring', label: 'It is all connected', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      rect(b, 2, 2, 60, 30, 'C'); rect(b, 3, 3, 58, 28, '#c79a62');
      const cards = [[6, 5], [22, 4], [39, 6], [53, 4], [9, 20], [27, 17], [46, 19]];
      cards.forEach(([x, y], i) => {
        if (t < i * 180) return;
        const w = i === 3 ? 6 : 9;
        rect(b, x, y, w, 9, 'W');
        if (i % 3 === 0) { rect(b, x + 1, y + 1, w - 2, 5, 'B'); rect(b, x + w / 2 - 1.5, y + 3, 4, 3, 'O'); rect(b, x + 1, y + 7, w - 3, 1, 'N'); }
        else if (i % 3 === 1) { rect(b, x + 1, y + 2, 7, 1, 'N'); rect(b, x + 1, y + 4, 6, 1, 'N'); rect(b, x + 1, y + 6, 7, 1, 'N'); }
        else { rect(b, x + 1, y + 1, 7, 7, 'Y'); text(b, '?', x + 3, y + 2, 'R'); }
      });
      const pins = cards.map(([x, y]) => [x + 4, y + 1]);
      const links = [[0, 5], [5, 2], [2, 6], [6, 4], [4, 1], [1, 6], [3, 5], [0, 4], [3, 2]];
      const drawn = Math.max(0, t - 1500) / 380;
      links.forEach(([m, n], i) => { const u = Math.min(1, drawn - i); if (u > 0) line(b, ...pins[m], pins[m][0] + (pins[n][0] - pins[m][0]) * u, pins[m][1] + (pins[n][1] - pins[m][1]) * u, 'R'); });
      pins.forEach(([x, y], i) => t >= i * 180 && rect(b, x, y, 2, 2, 'M'));
      const mad = t > 3000;
      const x = 32 + (mad ? wave(t, 1400, 12) : 0);
      mini(b, x, 47, { eyes: mad ? 'wide' : 'open', mouth: mad ? 'open' : 'flat', l: -5 + (mad ? wave(t, 230, 2) : 0), r: -4 - (mad ? wave(t, 230, 2) : 0), step: mad ? frame(t, 110) : 0 });
      for (const i of [-4, -1, 2, 4]) line(b, x + i, 39, x + i + (i > 0 ? 1 : -1), 37, '#54310f'); rect(b, x - 1, 46, 2, 2, 'R');
    });
  } },
  { id: 'noir', label: 'A detective in the dark', ms: 6500, run(p, t) {
    const g = ['#f2f2f2', '#cfcfd3', '#96969d', '#5c5c64', '#19191d'];
    p.tint = { O: g[1], S: g[2], L: g[0], K: g[4], R: g[3] };
    p.dx = 7; p.dy = -1;
    p.eyes = 'half'; p.mouth = 'flat'; p.lookX = t > 2600 && t < 4400 ? -1 : 0;
    p.clawL.y = 1; p.clawR.y = t > 1500 && t % 2400 < 1500 ? 3 : 1; p.clawR.x = 4; p.clawR.open = false;
    back(p, (b) => {
      panel(b, 1, 1, 62, 47, g[3]);
      for (let i = 0; i < 5; i++) shape(b, '#6b6b73', 24, 4 + i * 5, 62, 1 + i * 5, 62, 3 + i * 5, 24, 6 + i * 5); // light through the blinds
      const flash = t % 2600 > 1200 && t % 2600 < 1290;
      rect(b, 4, 4, 18, 22, g[2]); rect(b, 5, 5, 16, 20, flash ? g[0] : g[4]); if (!flash) for (let i = 0; i < 9; i++) rect(b, 6 + ((i * 5) % 14), 6 + ((t / 25 + i * 7) % 17), 1, 2, g[2]); rect(b, 12, 5, 2, 20, g[2]); rect(b, 5, 14, 16, 2, g[2]);
    });
    front(p, (b, f) => {
      const [x, y] = [f.cx, f.top];
      art(b, ['......EEEEE...EEEE........', '.....EEEEEEE.EEEEEE.......', '.....EEEEEEEEEEEEEE.......', '.....EEEEEEEEEEEEEE.......', '.....EEEEEEEEEEEEEE.......', '.....WWWWWWWWWWWWWW.......', '.....WWWWWWWWWWWWWW.......', '..EEEEEEEEEEEEEEEEEEEEE...', 'EEEEEEEEEEEEEEEEEEEEEEEEE.', '...................EEEEEEE'], x - 13, y - 8); // the hat, its brim pulled down on one side
      for (const side of [-1, 1]) { shape(b, g[4], x + side * 12, y + 8, x + side * 2, y + 15, x + side * 11, y + 15); line(b, x + side * 12, y + 8, x + side * 2, y + 15, g[2]); } // the collar
      line(b, x + 3, y + 9, x + 10, y + 7, g[0]); disc(b, x + 11, y + 6, 1, g[0]); // a lollipop
    });
  } },
  { id: 'lineup', label: 'The usual line-up', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      const flash = t % 1500 < 80;
      panel(b, 0, 3, 64, 45, flash ? 'W' : '#dfe4ea');
      for (let i = 0; i < 6; i++) rect(b, i % 2 ? 0 : 6, 7 + i * 6, i % 2 ? 64 : 52, 1, i % 2 ? 'N' : '#b8c0ca');
      for (const [y, n] of [[5, '6'], [17, '5'], [29, '4']]) { text(b, n, 1, y, 'D'); text(b, n, 60, y, 'D'); }
      const called = t > 2000 && t < 4900;
      const caught = t > 3000;
      ['V', 'B', 'O', 'G', 'P'].forEach((color, i) => {
        const x = 8 + i * 12;
        const y = 41 - [2, 0, 1, 4, 0][i] - (i === 2 && called ? 2 : 0);
        const guilty = i === 2 && caught;
        mini(b, x, y, { color, claws: false, step: 0, look: caught && i !== 2 ? Math.sign(2 - i) : 0, eyes: guilty ? 'wide' : t % 2100 > 1950 ? 'closed' : 'open', mouth: guilty ? 'open' : 'flat' });
        if (i === 0) rect(b, x - 5, y - 9, 11, 2, 'E'); if (i === 3) { rect(b, x - 3, y - 11, 7, 4, 'E'); rect(b, x - 5, y - 8, 11, 1, 'E'); } if (i === 4) disc(b, x, y - 9, 2, 'E');
        rect(b, x - 4, 40, 9, 8, 'E'); text(b, `${i + 1}`, x - 1, 41, 'W');
      });
      if (called && frame(t, 260)) shape(b, 'R', 28, 22, 36, 22, 32, 27);
    });
  } },
  { id: 'suitcase', label: 'What is in the case?', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      const open = ramp(t, 1300, 1900) - ramp(t, 4900, 5300);
      const lit = open > 0.4;
      if (lit) for (let i = 0; i < 13; i++) { const a = -Math.PI * (0.06 + i * 0.0735); const far = 17 + ((i * 5 + Math.floor(t / 130)) % 4) + (i % 2) * 3; line(b, 32 + Math.cos(a) * 9, 34 + Math.sin(a) * 6, 32 + Math.cos(a) * far * 1.3, 31 + Math.sin(a) * far * 1.2, i % 2 ? '#fff1b0' : 'Y'); }
      for (const [x, color, side] of [[12, 'O', 1], [52, 'B', -1]]) {
        mini(b, x, 45, { color, eyes: lit ? 'wide' : 'open', mouth: lit ? 'open' : 'flat', look: side, l: lit ? -3 : 0, r: lit ? -3 : 0, lx: 1, rx: 1 });
        // a dark suit with a white shirt and a tie
        rect(b, x - 5, 43, 11, 5, '#5d6980'); shape(b, 'W', x - 2, 43, x + 2, 43, x, 47); rect(b, x, 43, 1, 4, 'R'); set(b, x - 3, 44, 'N'); set(b, x + 3, 44, 'N');
        if (lit) { rect(b, x + side * 5, 39, 1, 3, 'Y'); rect(b, x + side * 4, 38, 1, 2, 'Y'); }
      }
      if (open > 0) { const h = Math.round(open * 5); rect(b, 23, 37 - h, 18, h, '#5b3515'); rect(b, 24, 38 - h, 16, h, '#d19c12'); rect(b, 23, 35, 18, 3, lit ? '#fff1b0' : 'Y'); }
      rect(b, 23, 37, 18, 11, 'C'); rect(b, 23, 37, 18, 1, 'T'); rect(b, 23, 47, 18, 1, '#5b3515'); for (const x of [23, 40]) rect(b, x, 38, 1, 9, '#5b3515'); rect(b, 26, 38, 3, 3, 'Y'); rect(b, 35, 38, 3, 3, 'Y');
      if (open <= 0) { rect(b, 28, 34, 8, 1, '#a8612a'); rect(b, 28, 34, 1, 3, '#a8612a'); rect(b, 35, 34, 1, 3, '#a8612a'); }
    });
  } },
  { id: 'chessdeath', label: 'Chess against the reaper', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const g = ['#f0f0f0', '#b4b4ba', '#7c7c84', '#3c3c44', '#131316'];
      panel(b, 1, 2, 62, 46, '#6f6f78'); rect(b, 1, 24, 62, 9, '#4e4e58'); for (let i = 0; i < 9; i++) rect(b, 3 + ((i * 17 + Math.floor(t / 300)) % 56), 25 + (i % 4) * 2, 4, 1, g[2]); rect(b, 1, 33, 62, 15, '#a2a2aa');
      disc(b, 32, 11, 4, g[0]);
      // the hooded one
      shape(b, g[4], 45, 13, 53, 13, 59, 30, 61, 47, 40, 47, 43, 28); disc(b, 49, 14, 6, g[4]);
      oval(b, 48, 15, 3.5, 4.5, g[0]); rect(b, 45, 14, 2, 2, g[4]); rect(b, 49, 14, 2, 2, g[4]); rect(b, 47, 17, 1, 1, g[4]); for (const i of [0, 2, 4]) set(b, 46 + i, 18, g[4]);
      line(b, 58, 7, 58, 47, g[4]); shape(b, g[0], 58, 6, 48, 4, 42, 9, 50, 6, 58, 9);
      const his = t > 3300 && t < 4300;
      const mine = t > 1200 && t < 2300;
      line(b, 45, 26, his ? 36 : 40, his ? 32 : 36, g[4]); rect(b, his ? 34 : 38, his ? 31 : 35, 3, 2, g[0]);
      mini(b, 13, 47, { color: g[0], eyes: t > 4600 ? 'wide' : 'open', mouth: t > 4600 ? 'open' : 'flat', r: mine ? -3 : 1, look: 1 });
      rect(b, 25, 39, 15, 3, g[0]); for (let i = 0; i < 8; i++) rect(b, 25 + i * 2, 39 + (i % 2), 1, 1, g[4]); rect(b, 28, 42, 2, 6, g[4]); rect(b, 35, 42, 2, 6, g[4]);
      const moved = ramp(t, 1500, 2100) * 4;
      const taken = t > 3900;
      const piece = (x, y, c, tall) => { rect(b, x, y - tall, 2, tall, c); set(b, x, y - tall - 1, c); };
      piece(26, 39, g[0], 3); if (!taken) piece(28 + moved, 39 - (mine && moved > 0 && moved < 4 ? 2 : 0), g[0], 4); piece(37 - (t > 3500 ? 5 : 0), 39, g[4], 4); piece(38, 39, g[4], 2);
      if (t > 4800 && frame(t, 300)) text(b, '!', 12, 29, g[0]);
    });
  } },
  { id: 'spinningtop', label: 'Is this a dream?', ms: 7500, run(p, t) {
    p.dx = -13; p.clawL.x = 2; p.lookX = 1; p.lookY = 1;
    const wobble = ramp(t, 3800, 7000);
    p.eyes = t > 5200 ? 'wide' : 'half'; p.mouth = t > 5200 ? 'open' : 'flat';
    if (t < 700) grip(p, 2);
    front(p, (b) => {
      const spin = ramp(t, 400, 900);
      const lean = Math.sin(t / 260) * (0.04 + wobble * 0.26) * spin;
      const [x, y] = [50, 45];
      rect(b, 38, 46, 25, 2, 'C'); rect(b, 38, 46, 25, 1, '#a8612a');
      // half as wide as it is at each height, from the tip to the knob
      const HALF = [0, 0.6, 1.4, 2.4, 3.6, 5, 6.4, 7.6, 8, 7.2, 4.4, 1.6, 1, 1, 1, 1, 1, 1.8, 1.8];
      const turn = Math.floor(t / 90) % 4;
      for (let row = 22; row < 46; row++) {
        for (let col = 38; col < 63; col++) {
          const [dx, dy] = [col - x, y - row];
          const high = Math.round(dy * Math.cos(lean) + dx * Math.sin(lean));
          const wide = dx * Math.cos(lean) - dy * Math.sin(lean);
          const half = HALF[high];
          if (half === undefined || Math.abs(wide) > half + 0.3) continue;
          // bands of light run around the metal
          const band = Math.floor((Math.asin(Math.max(-1, Math.min(1, wide / (half + 0.5)))) / Math.PI + 0.5) * 8 + (spin ? turn : 0)) % 4;
          set(b, col, row, high > 10 ? (wide > 0 ? 'D' : 'N') : ['W', 'N', '#66738a', 'N'][band]);
        }
      }
      // he sees himself asleep
      const cloud = ramp(t, 1600, 2000);
      if (cloud === 1) {
        oval(b, 17, 9, 15, 8, 'W'); disc(b, 21, 20, 1, 'W'); set(b, 22, 23, 'W');
        rect(b, 6, 13, 22, 2, 'C'); rect(b, 7, 10, 4, 3, 'A'); mini(b, 14, 13, { eyes: 'closed', mouth: 'none', claws: false, step: null }); rect(b, 14, 9, 13, 4, 'B'); rect(b, 14, 9, 13, 1, 'A');
        text(b, 'Z', 21, 3 - frame(t, 500) + 1, 'V');
      }
      if (wobble > 0.3 && frame(t, 260)) { rect(b, 38, 5, 5, 2, 'Y'); rect(b, 42, 6, 2, 4, 'Y'); rect(b, 40, 9, 2, 3, 'Y'); rect(b, 37, 6, 2, 2, 'Y'); rect(b, 40, 13, 2, 2, 'Y'); }
    });
  } },
  { id: 'foldingcity', label: 'A city that folds over', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const u = ramp(t, 900, 3900) ** 1.3;
      const houses = [[6, 9], [5, 14], [7, 11], [5, 17], [6, 8], [6, 13]];
      panel(b, 0, 0, 64, 48, '#aecbe0');
      // left half stands, right half rises, tips and ends up overhead
      let x = 0;
      const lay = (w, h, n, place) => { for (let i = 0; i < w; i += 0.7) for (let j = 0; j < h; j += 0.7) { const win = Math.floor(i) % 2 === 1 && Math.floor(j) % 3 === 1; place(i, j, win ? (n % 3 ? '#ffe9a8' : '#5d7fb5') : ['#53687d', '#6d8298', '#465a6e'][n % 3]); } };
      houses.slice(0, 5).forEach(([w, h], n) => { const at = x; lay(w, h, n, (i, j, c) => set(b, at + i, 44 - j, c)); x += w + 1; });
      rect(b, 0, 44, 34, 4, '#39434e'); for (let i = 1; i < 32; i += 6) rect(b, i, 46, 3, 1, 'Y');
      const a = u * Math.PI;
      const bend = (d, h) => { const r = 21; const turn = Math.min(a, d / r); const rest = d - turn * r; const [cx, cy] = [34, 44 - r]; const [px, py] = [cx + Math.sin(turn) * r + Math.cos(turn) * rest, cy + Math.cos(turn) * r - Math.sin(turn) * rest]; return [px - Math.sin(turn) * h, py - Math.cos(turn) * h]; };
      for (let d = 0; d < 92; d += 0.5) for (const k of [0, -1, -2, -3]) { const [px, py] = bend(d, k); if (px < 63.4 && px > -0.4 && py > -0.4) set(b, px, py, k === -2 && Math.floor(d / 3) % 2 ? 'Y' : '#39434e'); }
      let d0 = 2;
      [...houses, ...houses, ...houses].forEach(([w, h], n) => { if (d0 > 86) return; const at = d0; const tall = Math.min(h, 11); lay(w, tall, n + 1, (i, j, c) => { const [px, py] = bend(at + i, j); if (px < 63.4 && px > -0.4 && py > -0.4) set(b, px, py, c); }); d0 += w + 1; });
      const awe = t > 1300;
      mini(b, 12, 47, { eyes: awe ? 'wide' : 'open', mouth: awe ? 'open' : 'smile', l: awe ? -4 : 0, r: awe ? -4 : 0, step: awe ? 0 : frame(t, 200) });
    });
  } },
  { id: 'redlight', label: 'Red light, green light', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const round = t % 2400;
      const go = round < 1300;
      const steps = Math.floor(t / 2400) * 1300 + Math.min(round, 1300);
      const u = Math.min(1, steps / 3900);
      // three lanes and a finish line
      for (const y of [28, 38, 47]) { rect(b, 0, y, 57, 1, 'D'); for (let x = 2; x < 56; x += 8) rect(b, x, y, 4, 1, 'N'); }
      for (let y = 19; y < 48; y += 4) for (const [x, dy, c] of [[57, 0, 'W'], [59, 0, 'E'], [61, 0, 'W'], [57, 2, 'E'], [59, 2, 'W'], [61, 2, 'E']]) if (y + dy < 48) rect(b, x, y + dy, 2, 2, c);
      panel(b, 15, 1, 34, 15, 'D'); disc(b, 23, 8, 5, go ? '#5c1a24' : 'R'); disc(b, 40, 8, 5, go ? 'G' : '#17452a');
      if (go) { disc(b, 38, 6, 1, '#b9f2c8'); } else disc(b, 21, 6, 1, 'P');
      const out = t > 3900;
      [['G', 27, 0.9], ['B', 37, 0.62], ['O', 46, 1]].forEach(([color, y, fast], i) => {
        const x = 6 + (i === 1 ? Math.min(u * fast, 0.42) : u * fast) * 45;
        if (i === 1 && out) { // he moved: on his back, crossed out
          const hop = arc(ramp(t, 3900, 4250), 5); const own = new Uint32Array(b.length); tiny(own, x, y, 'N', { step: frame(t, 200) });
          own.forEach((pixel, at) => { if (pixel) { const row = 2 * y - 6 - Math.floor(at / W) + hop; if (row >= 0) b[row * W + (at % W)] = pixel; } });
          if (t > 4250) for (const k of [0, 1]) { line(b, x - 4 + k, y - 7, x + 3 + k, y, 'R'); line(b, x + 3 + k, y - 7, x - 4 + k, y, 'R'); }
          return;
        }
        const wobble = i === 1 && t > 3700 ? wave(t, 90, 2) : 0;
        tiny(b, x + wobble, y, color, { down: go, step: go ? frame(t + i * 50, 90) : 0 });
      });
    });
  } },
  { id: 'spiral', label: 'Falling into the spiral', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      const turn = t / 420;
      panel(b, 4, 0, 56, 47, '#2c1f5e');
      for (let i = 0; i < 620; i++) { const a = i * 0.05; const r = a * 1.22; const [x, y] = [32 + Math.cos(a - turn) * r, 23 + Math.sin(a - turn) * r]; if (x > 4.5 && x < 59 && y > 0.5 && y < 46 && r < 38) { set(b, x, y, '#8fe9ff'); if (r > 12) set(b, x + 1, y, '#8fe9ff'); } }
      // he turns and gets smaller and smaller
      const u = ramp(t, 200, 5800);
      const s = 2.1 - u * 1.75; const a = Math.sin(t / 900) * 0.9 + u * 7;
      const own = new Uint32Array(b.length); mini(own, 32, 26, { eyes: 'wide', mouth: 'open', l: -4 + frame(t, 200) * 2, r: -2 - frame(t, 200) * 2, step: frame(t, 150) });
      const [x, y] = [32 + Math.cos(t / 700) * 4 * (1 - u), 23 + Math.sin(t / 700) * 3 * (1 - u)];
      for (let j = 0; j < 47; j++) for (let i = 4; i < 60; i++) { const [dx, dy] = [(i - x) / s, (j - y) / s]; const [sx, sy] = [Math.round(32 + Math.cos(a) * dx + Math.sin(a) * dy), Math.round(22 - Math.sin(a) * dx + Math.cos(a) * dy)]; if (sx < 0 || sx > 63 || sy < 0 || sy > 47) continue; const pixel = own[sy * W + sx]; if (pixel) b[j * W + i] = pixel; }
    });
  } },
  { id: 'cropduster', label: 'Chased by a crop duster', ms: 6500,
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: 0 }), run(p, t) {
      p.gone = true;
      const right = t < 3250;
      front(p, (b) => {
        const side = right ? 1 : -1;
        const dive = Math.sin((t % 3250) / 3250 * Math.PI);
        const x = right ? 2 + dive * 12 : 46 - dive * 12;
        const y = 3 + dive * 9;
        // what it sprays hangs behind it like a cloud
        for (let i = 0; i < 9; i++) { const far = (t / 70 + i * 2.7) % 24; const px = x + 7 - side * far; const r = 2 + Math.floor(far / 9); if (px > r && px < 63 - r) disc(b, Math.round(px), Math.round(y + 12 + far * 0.25 + wave(t + i * 200, 900, 0.6)), r, i % 3 ? '#e9dfc2' : 'W'); }
        art(b, BIPLANE, x, y, { flip: !right });
        const nose = right ? x + 15 : x - 1;
        if (frame(t, 60)) rect(b, nose, y + 2, 1, 8, 'W'); else rect(b, nose, y + 5, 1, 2, 'W');
        const cx = right ? 45 : 18;
        const duck = dive > 0.8;
        const corn = (from) => { for (let i = from; i < 11; i += 2) { const gx = Math.floor(((i * 7 - side * t / 28) % 70 + 70) % 70) - 3; if (gx < 2 || gx > 61) continue; const h = 12 + ((i * 5) % 4); rect(b, gx, 48 - h, 1, h, 'F'); line(b, gx, 48 - h + 6, gx - 2, 48 - h + 3, 'G'); line(b, gx, 48 - h + 9, gx + 2, 48 - h + 6, 'G'); rect(b, gx - 1, 48 - h - 1, 2, 4, 'Y'); set(b, gx, 48 - h - 2, 'T'); } };
        for (let i = 0; i < 16; i++) { const gx = ((i * 4.3 - (side * t) / 45) % 66 + 66) % 66 - 1; if (gx < 1 || gx > 62) continue; rect(b, gx, 37 + (i * 3) % 4, 1, 11 - (i * 3) % 4, '#1a6b3b'); set(b, gx - 1, 41 + (i % 3), 'F'); set(b, gx + 1, 40 + (i % 4), 'F'); set(b, gx, 36 + (i * 3) % 4, '#d19c12'); } // rows of corn behind
        corn(0);
        mini(b, cx, 47, { eyes: 'wide', mouth: 'open', step: frame(t, 70), l: duck ? -6 : -4 + frame(t, 90) * 2, r: duck ? -6 : -2 - frame(t, 90) * 2, lx: duck ? 4 : 0, rx: duck ? 4 : 0, look: -side });
        rect(b, cx - 5, 45, 11, 2, '#66738a'); rect(b, cx - 1, 45, 3, 1, 'W'); set(b, cx, 46, 'R');
      });
    } },
  { id: 'wallletters', label: 'Fairy lights with a message', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      panel(b, 1, 1, 62, 33, '#cdb98a'); for (let x = 5; x < 62; x += 6) for (let y = 4 + (x % 4); y < 33; y += 7) set(b, x, y, '#b39c66');
      const word = 'RUN';
      const step = Math.floor((t - 1000) / 900);
      const all = t > 4700;
      const colors = ['R', 'Y', 'G', 'B', 'P'];
      for (let i = 0; i < 26; i++) {
        const [col, row] = [i % 9, Math.floor(i / 9)];
        const x = 5 + col * 6 + (row === 2 ? 3 : 0);
        const y = 8 + row * 10;
        const letter = String.fromCharCode(65 + i);
        const on = all ? word.includes(letter) || frame(t + i * 90, 120) : t > 1000 && step < 3 && word[step] === letter && (t - 1000) % 900 < 700;
        const c = colors[i % 5];
        set(b, x + 1, y - 5, 'E'); if (col < 8 && i < 25) line(b, x + 1, y - 5, x + 7, y - 5 + (i % 2), '#3b5a34');
        rect(b, x, y - 4, 3, 3, on ? c : '#8d7f5c'); if (on) { set(b, x + 1, y - 3, 'W'); set(b, x - 1, y - 3, c); set(b, x + 3, y - 3, c); }
        text(b, letter, x, y, on ? 'M' : '#4a3b22');
      }
      const scared = t > 3700;
      const flee = ramp(t, 5200, 7200);
      mini(b, 32 - flee * 20, 47, { eyes: scared ? 'wide' : t < 1000 ? 'open' : 'none', mouth: scared ? 'open' : 'none', l: scared ? -3 : -4, r: scared ? -3 : 0, step: flee ? frame(t, 70) : 0 });
      if (!scared && t >= 1000) rect(b, 28, 41, 9, 1, 'S');
    });
  } },
];
