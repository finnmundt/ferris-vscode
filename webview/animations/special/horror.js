// Things that go bump in the night.

import { GROUND, set, rect, art, line } from '../../sprite.js';
import { frame, wave, ramp, arc, front, back, disc, dots, spark } from '../kit.js';
import { mini, wear } from '../crew.js';
import { scene, shape, oval, panel, moon, stars, cloud, rain, bolt } from '../scenery.js';

const BAT = [['V.......V', 'VV.V.V.VV', 'VVVRVRVVV', '..VVVVV..', '....V....'], ['...V.V...', '..VRVRV..', '.VVVVVVV.', 'VV..V..VV', 'V.......V']];
const CROW = ['..EEE...', 'DDEYEE..', '..EEEEE.', '...EEEEE', '...EEEEE', '....T.EE'];
const HOOD = ['..YYYYY..', '.YYYYYYY.', 'YYYYYYYYY'];
const JACKET = ['R..R.R..R', 'RRR...RRR', '.RR...RR.'];
const FLAT_TOP = ['EEEEEEEEE', 'EEEEEEEEE', 'E.E.E.E.E'];

const stone = (b, x, h) => { panel(b, x, GROUND - h, 8, h, 'N'); rect(b, x + 3, GROUND - h + 2, 1, 5, 'D'); rect(b, x + 2, GROUND - h + 3, 3, 1, 'D'); };

export default [
  { id: 'shark', label: 'Something in the water', ms: 6000, run(p, t) {
    p.clip = true;
    scene(p, t, 6000, (b) => {
      const y = 50 - ramp(t, 600, 4200) * 27;
      const seen = t > 4200;
      rect(b, 0, 12, 64, 36, '#17507f');
      for (let x = 0; x < 64; x++) set(b, x, 11 + wave(t + x * 90, 1500, 1), x % 6 < 2 ? 'W' : 'B');
      shape(b, 'N', 32, y, 40, y + 8, 46, y + 20, 49, 50, 15, 50, 18, y + 20, 24, y + 8);
      shape(b, 'W', 32, y + 9, 42, y + 19, 44, 50, 20, 50, 22, y + 19);
      oval(b, 32, y + 18, 8, 6 + frame(t, 400), 'M');
      for (let i = -3; i <= 3; i++) { rect(b, 31 + i * 2, y + 13 + Math.abs(i), 1, 2, 'W'); rect(b, 31 + i * 2, y + 22 - Math.abs(i), 1, 2, 'W'); }
      for (const x of [23, 40]) rect(b, x, y + 11, 2, 2, 'E');
      mini(b, 32 + (seen ? 0 : wave(t, 2400, 5)), 15 + (seen ? arc((t - 4300) / 700, 3) : wave(t, 900, 1)), { eyes: seen ? 'wide' : 'happy', mouth: seen ? 'open' : 'smile', l: seen ? -4 : frame(t, 260) * 2, r: seen ? -4 : 2 - frame(t, 260) * 2, step: frame(t, 180) });
      dots(b, 8, ['A'], (i) => [6 + ((i * 17) % 52), 46 - ((t / 60 + i * 9) % 30)]);
    });
  } },
  { id: 'tvghost', label: 'A ghost out of the television', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const out = ramp(t, 2000, 4600);
      line(b, 22, 10, 14, 2, 'N'); line(b, 24, 10, 33, 1, 'N');
      panel(b, 2, 10, 44, 36, 'C'); rect(b, 6, 46, 4, 2, 'D'); rect(b, 38, 46, 4, 2, 'D');
      rect(b, 5, 13, 32, 28, 'E');
      for (let y = 14; y < 40; y++) for (let x = 6; x < 36; x++) { const n = (x * 7 + y * 13 + Math.floor(t / 70) * 11 + ((x * y) % 5)) % 9; if (n < 6) set(b, x, y, n < 3 ? 'N' : n < 5 ? 'W' : 'D'); }
      for (const y of [16, 23]) disc(b, 41, y, 2, 'T');
      const scared = t > 2600;
      mini(b, 54 + (scared ? wave(t, 130, 1) : 0), 47, { eyes: scared ? 'wide' : 'open', mouth: scared ? 'open' : 'flat', l: scared ? -3 : 0, r: scared ? -3 : 0, lx: 2, rx: 1, look: -1 });
      if (t < 1500) return;
      const near = ramp(t, 1500, 2600);
      const [x, y] = [21 + out * 9, 30 + out * 9 - (1 - near) * 4];
      const w = 3 + near * 3;
      oval(b, x - out * 6, y + 2, w + 3, w - 1, '#dfe8ee'); // the gown
      for (const side of [-1, 1]) { const reach = side === (frame(t, 900) ? 1 : -1) ? 2 : 0; line(b, x + side * 5, y + 2, x + side * 7 + reach, y + w + 1, 'W'); line(b, x + side * 5 + 1, y + 2, x + side * 7 + reach + 1, y + w + 1, 'W'); }
      oval(b, x, y, w - 1, w + 1, 'E');
      for (let i = -2; i <= 2; i++) rect(b, x + i * 2, y + w, 1, 3, 'E');
      if (near === 1) { rect(b, x - 1, y - 1, 3, 3, 'W'); set(b, x, y, 'R'); }
    });
  } },
  { id: 'shower', label: 'A shadow behind the curtain', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      const open = ramp(t, 4100, 4600);
      const near = ramp(t, 400, 2600);
      rect(b, 4, 5, 56, 43, '#5b86a8');
      for (let x = 4; x < 60; x += 7) rect(b, x, 5, 1, 43, '#4a7190');
      for (let y = 11; y < 48; y += 7) rect(b, 4, y, 56, 1, '#4a7190');
      if (open) {
        rect(b, 30, 8, 7, 2, 'N'); dots(b, 18, ['A', 'W'], (i) => [30 + (i % 7), 11 + ((t / 30 + i * 7) % 26)]);
        mini(b, 32, 47, { eyes: 'happy', mouth: 'open', r: -4 });
        line(b, 44, 38, 46, 25, 'C'); rect(b, 43, 21, 5, 5, 'T'); rect(b, 42, 21, 1, 5, 'W');
        dots(b, 9, ['W'], (i) => [26 + ((i * 5) % 13), 38 + (i % 3)]);
      }
      const edge = 60 - open * 46;
      for (let x = 4; x < edge; x++) rect(b, x, 6, 1, 41 + (x % 4 < 2 ? 1 : 0), x % 6 < 2 ? '#c9dce6' : '#e8f3f8');
      if (!open) {
        const [x, s, c] = [28, 0.7 + near * 0.5, '#51606e'];
        const stab = t > 2800 ? frame(t, 300) * 4 : 0;
        oval(b, x, 36, 12 * s, 7 * s, c); rect(b, x - 8 * s, 40, 16 * s, 8, c);
        line(b, x - 11 * s, 36, x - 16 * s, 30, c); line(b, x - 11 * s, 37, x - 16 * s, 31, c); disc(b, Math.round(x - 16 * s), 28, 3, c);
        for (const side of [-1, 1]) rect(b, x + side * 5 * s, 34 - 7 * s, 2, 4, c);
        line(b, x + 11 * s, 32, x + 17 * s, 20 + stab, c); line(b, x + 11 * s, 33, x + 17 * s, 21 + stab, c); disc(b, Math.round(x + 17 * s), 18 + stab, 3, c);
        shape(b, c, x + 15 * s, 17 + stab, x + 19 * s, 17 + stab, x + 18 * s, 5 + stab, x + 15 * s, 8 + stab);
      }
      rect(b, 2, 4, 60, 1, 'N'); for (let i = 0; i < 9; i++) set(b, 5 + i * (6.6 - open * 5), 5, 'Y');
    });
  } },
  { id: 'stormdrain', label: 'A balloon from the drain', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const up = ramp(t, 1500, 3000);
      const away = ramp(t, 4600, 6300);
      rain(b, t, 'B', 18);
      rect(b, 0, 24, 64, 7, 'N'); rect(b, 0, 24, 64, 1, 'W'); for (const x of [20, 44]) rect(b, x, 25, 1, 5, 'D'); rect(b, 0, 31, 64, 14, '#6b7683'); rect(b, 0, 30, 64, 1, '#c9d2da'); rect(b, 0, 45, 64, 3, '#39434e'); // pavement, kerb and road
      rect(b, 4, 33, 32, 12, 'E'); for (const x of [3, 36]) rect(b, x, 33, 1, 12, 'D');
      if (t > 800 && t < 5200 && t % 1700 > 160) for (const x of [14, 23]) { rect(b, x, 36, 4, 3, 'Y'); rect(b, x + 1 + frame(t, 900), 37, 1, 2, 'R'); }
      if (t > 3200 && t < 5200) for (let i = 0; i < 9; i++) set(b, 15 + i, 41 + (i % 2), 'W');
      if (up) {
        const y = 29 - up * 15 - away * 5;
        const x = 30 + wave(t, 1500, 1);
        line(b, x, y + 6, away ? x - 1 : 29, away ? y + 14 : 38, 'T');
        disc(b, x, y, 5, 'R'); rect(b, x - 3, y - 3, 2, 2, 'W'); set(b, x, y + 6, 'R');
      }
      const boat = ramp(t, 0, 2900);
      if (boat < 1) { const x = 41 - boat * 14; const y = 44 + frame(t, 400); shape(b, 'W', x - 4, y, x + 4, y, x + 2, y + 3, x - 2, y + 3); shape(b, '#d5dbe2', x, y - 4, x + 3, y, x - 3, y); } // a paper boat drifts into the drain
      const scared = t > 3200;
      mini(b, 53, 47, { eyes: scared ? 'wide' : 'open', mouth: scared ? 'open' : 'flat', look: -1, l: scared ? -3 : 0, lx: 1, rx: 1, color: 'O' });
      wear(b, 53, 47, HOOD); rect(b, 48, 42, 11, 3, 'Y'); rect(b, 47, 45, 13, 1, '#d19c12'); set(b, 53, 43, 'C');
    });
  } },
  { id: 'twins', label: 'Two at the end of the corridor', ms: 5500, run(p, t) {
    scene(p, t, 5500, (b) => {
      const dark = [1500, 2700, 3900].some((at) => t > at && t < at + 220);
      const near = t > 3950 ? 2 : t > 2750 ? 1 : 0;
      panel(b, 2, 4, 60, 44, 'T');
      shape(b, '#efe4c8', 2, 4, 61, 4, 41, 14, 22, 14);
      shape(b, 'M', 22, 32, 41, 32, 61, 48, 2, 48);
      for (let y = 32; y < 48; y++) { const half = 10 + (y - 32) * 1.25; for (let x = -half; x < half; x++) if ((Math.floor((x / half) * 5 + 10) + Math.floor((y - 32) / (2 + (y - 32) / 8))) % 2) set(b, 32 + x, y, '#5c0f20'); }
      rect(b, 22, 14, 20, 18, '#b9a47c');
      for (const x of [6, 14]) { shape(b, 'C', x, 15 + x / 6, x + 5, 16 + x / 6, x + 5, 38 - x / 2, x, 43 - x / 2); shape(b, 'C', 63 - x, 15 + x / 6, 58 - x, 16 + x / 6, 58 - x, 38 - x / 2, 63 - x, 43 - x / 2); }
      const y = [38, 42, 47][near];
      for (const side of [-1, 1]) {
        const x = 32 + side * 7;
        shape(b, 'A', x - 4, y - 7, x + 4, y - 7, x + 6, y + 1, x - 6, y + 1); rect(b, x - 5, y - 2, 11, 1, 'W');
        mini(b, x, y - 5, { mouth: 'flat', l: 1, r: 1, lx: side < 0 ? 1 : 3, rx: side < 0 ? 3 : 1, step: null });
        rect(b, x - 4, y - 6, 9, 1, 'P'); rect(b, x - 3, y - 13, 2, 2, 'P'); rect(b, x + 2, y - 13, 2, 2, 'P'); set(b, x, y - 12, 'P');
      }
      if (dark) { panel(b, 2, 4, 60, 44, 'E'); for (const x of [22, 27, 36, 41]) rect(b, x, y - 11, 2, 2, 'W'); }
    });
  } },
  { id: 'axe', label: 'An axe through the door', ms: 6200, run(p, t) {
    scene(p, t, 6200, (b) => {
      const hits = [700, 1500, 2300].filter((at) => t > at).length;
      const next = [700, 1500, 2300].find((at) => t <= at);
      const shake = hits && t - [700, 1500, 2300][hits - 1] < 160 ? 1 : 0;
      panel(b, 10 + shake, 2, 44, 46, '#5b3515'); rect(b, 12 + shake, 4, 40, 44, 'C');
      for (const x of [22, 32, 42]) rect(b, x + shake, 4, 1, 44, '#5b3515');
      disc(b, 16 + shake, 31, 2, 'Y');
      if (hits) {
        const s = [0, 0.35, 0.65, 1][hits];
        shape(b, 'E', 32 - 14 * s, 15, 32 - 6 * s, 15 - 6 * s, 32, 15 - 3 * s, 32 + 8 * s, 15 - 8 * s, 32 + 15 * s, 16, 32 + 12 * s, 18 + 9 * s, 32 + 4 * s, 18 + 7 * s, 32 - 5 * s, 18 + 10 * s, 32 - 13 * s, 18 + 6 * s);
      }
      if (hits === 3 && t > 2900) {
        const x = 32 + Math.round((1 - ramp(t, 2900, 3300)) * 5);
        const look = frame(t, 700, 3) - 1;
        oval(b, x, 18, 11, 7, 'O'); rect(b, x - 6, 13, 5, 1, 'S'); rect(b, x + 2, 13, 5, 1, 'S');
        for (const side of [-5, 3]) { rect(b, x + side - 1, 14, 5, 5, 'W'); rect(b, x + side + 1 + look, 15, 2, 3, 'E'); }
        rect(b, x - 5, 21, 11, 3, 'E'); rect(b, x - 4, 21, 9, 1, 'W'); for (let i = 0; i < 5; i++) set(b, x - 4 + i * 2, 22, 'W');
      }
      if (next) {
        const back = Math.min(1, (next - t) / 350);
        const y = 14 - back * 5;
        line(b, 33, y - 1, 46, y - 7, 'T'); line(b, 33, y, 46, y - 6, 'T');
        shape(b, 'N', 34, y - 3, 34, y + 4, 24, y + 9, 22, y - 7); shape(b, 'W', 24, y + 9, 22, y - 7, 20, y - 3, 20, y + 5);
      }
      if (shake) dots(b, 14, ['T', 'C', 'Y'], (i) => [32 + Math.cos(i * 2.4) * (7 + i), 16 + Math.sin(i * 2.4) * (6 + i * 0.7)]);
    });
  } },
  { id: 'vampire', label: 'Rising from the coffin', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const lid = ramp(t, 700, 1800);
      const bat = t > 4000;
      moon(b, 49, 13, 11);
      const box = (x, color, rim) => { shape(b, rim, x + 5, 12, x + 17, 12, x + 23, 23, x + 17, 48, x + 5, 48, x - 1, 23); shape(b, color, x + 6, 14, x + 16, 14, x + 21, 23, x + 16, 46, x + 6, 46, x + 1, 23); };
      box(12, 'M', 'C');
      if (t > 900 && !bat) {
        const up = t > 2500 ? -5 : 2;
        const c = '#4b3a78'; shape(b, c, 15, 32, 31, 32, 35, 46, 11, 46); if (t > 2500) for (const s of [-1, 1]) { shape(b, c, 23 + s * 8, 32, 23, 46, 23 + s * 13, 44, 23 + s * 17, 26); line(b, 23 + s * 17, 26, 23 + s * 13, 44, 'R'); }
        mini(b, 23, 40, { color: '#d5dbe2', eyes: t > 1700 ? 'red' : 'closed', mouth: 'fangs', l: up, r: up, lx: t > 2500 ? 0 : 4, rx: t > 2500 ? 0 : 4 });
        art(b, ['..E..', '.EEE.'], 21, 31);
        for (const x of [17, 28]) rect(b, x, 38, 2, 3, 'R');
      }
      if (lid < 1) { const x = 12 - Math.round(lid * 11); box(x, '#93602f', 'C'); if (lid < 0.7) { rect(b, x + 10, 20, 2, 12, 'Y'); rect(b, x + 7, 24, 8, 2, 'Y'); } }
      if (!bat) return;
      if (t < 4300) for (let i = 0; i < 5; i++) disc(b, 14 + i * 4, 38 - (i % 2) * 6, 3, 'N');
      const u = ramp(t, 4100, 6300);
      art(b, BAT[frame(t, 130)], 18 + u * 27 + wave(t, 900, 3), 30 - Math.sin(u * 2.2) * 24 + wave(t, 500, 2));
    });
  } },
  { id: 'werewolf', label: 'Full moon', ms: 6000, run(p, t) {
    const out = ramp(t, 300, 1500);
    const wolf = t > 2300 && t < 5400;
    const turning = t > 1700 && t < 2300;
    const howl = wolf && t % 1500 > 500;
    p.dy = 0;
    back(p, (b) => { stars(b, t, 9, 2, 1, 40, 16); moon(b, 50, 12, 9, 'W', '#c9d2da'); if (out < 1) { cloud(b, 42 - out * 36, 8, 'N'); cloud(b, 48 - out * 44, 13, 'D'); } });
    if (turning || (t > 1700 && t < 2300)) { p.dx = wave(t, 110, 1); p.eyes = 'wide'; p.mouth = 'wavy'; }
    if (turning ? frame(t, 120) : wolf) p.tint = { O: '#8a5a34', S: '#64401f', L: '#a97a50', K: '#3b2410' };
    if (t <= 1700) { p.lookX = 1; p.lookY = -1; }
    if (!wolf) return;
    p.eyes = howl ? 'closed' : 'angry';
    p.mouth = 'none';
    p.clawL.y = howl ? 3 : -2; p.clawR.y = howl ? 3 : -2;
    front(p, (b, f) => {
      for (const side of [-1, 1]) { const x = f.cx + side * 8 - (side < 0 ? 0 : 1); shape(b, '#64401f', x - 3, f.top + 2, x + 3, f.top + 2, x + side * 2, f.top - 6); shape(b, 'P', x - 1, f.top + 1, x + 1, f.top + 1, x + side, f.top - 3); }
      const y = f.top + (howl ? 5 : 8);
      oval(b, f.cx - 0.5, y, 5, 3, '#a97a50'); rect(b, f.cx - 2, y - 3, 3, 2, 'E');
      if (howl) { oval(b, f.cx - 0.5, y + 1, 2, 2, 'M'); for (let i = 0; i < 3; i++) { const far = 5 + ((t / 60 + i * 5) % 14); for (const a of [-0.5, 0, 0.5]) set(b, f.cx + Math.sin(a) * far, f.top - 1 - Math.cos(a) * far, 'W'); } }
      else { rect(b, f.cx - 4, y + 1, 7, 1, 'E'); set(b, f.cx - 3, y + 2, 'W'); set(b, f.cx + 1, y + 2, 'W'); }
      for (const [dx, dy] of [[-12, 6], [-11, 9], [11, 6], [10, 9], [-6, 0], [5, 0], [0, -1]]) { set(b, f.cx + dx, f.top + dy, '#a97a50'); set(b, f.cx + dx, f.top + dy + 1, '#a97a50'); }
    });
  } },
  { id: 'zombies', label: 'Dancing with the undead', ms: 7000, run(p, t) {
    p.clip = true;
    scene(p, t, 7000, (b) => {
      const rise = ramp(t, 600, 2200);
      const beat = frame(t, 350, 4);
      moon(b, 32, 11, 9, 'W', '#c9d2da');
      stone(b, 3, 17); stone(b, 27, 14); stone(b, 53, 17);
      const dancing = t > 2500;
      const [side, l, r] = dancing ? [[-2, 0, 2, 0][beat], beat < 2 ? -5 : 1, beat < 2 ? 1 : -5] : [0, -5, -5];
      for (const x of [11, 52]) {
        mini(b, x + side, 47 + Math.round((1 - rise) * 16), { color: 'G', eyes: 'dead', mouth: 'flat', l, r, step: beat % 2 });
        dots(b, 9, ['C', '#54310f'], (i) => [x - 9 + i * 2, 47 - (rise < 1 ? (i * 5 + Math.floor(t / 90)) % 4 : 0)]);
      }
      mini(b, 32 + side, 47 + (dancing ? 0 : wave(t, 200, 0)), { eyes: dancing ? 'open' : 'wide', mouth: dancing ? 'smile' : 'flat', l: dancing ? l : 0, r: dancing ? r : 0, step: beat % 2 });
      art(b, JACKET, 28 + side, 44);
    });
  } },
  { id: 'crows', label: 'More and more crows', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      panel(b, 0, 0, 64, 48, '#e9c79b'); rect(b, 1, 0, 62, 9, '#c9a3a8'); rect(b, 0, 9, 64, 8, '#dbb39f'); rect(b, 0, 42, 64, 6, '#8a7a5a'); // a pale evening
      for (const x of [2, 60]) { rect(b, x, 6, 2, 42, 'C'); rect(b, x - 2, 9, 6, 1, 'C'); rect(b, x - 2, 22, 6, 1, 'C'); }
      const sag = (x) => Math.round(2 * (1 - ((x - 32) / 28) ** 2));
      for (let x = 3; x < 61; x++) { set(b, x, 10 + sag(x), 'D'); set(b, x, 23 + sag(x), 'D'); }
      const staring = t > 5300;
      for (let i = 0; i < 11; i++) {
        const age = t - 300 - i * 420;
        if (age < 0) continue;
        const place = (i * 4) % 11;
        const [x, wire] = place < 6 ? [5 + place * 9, 10] : [9 + (place - 6) * 10, 23];
        const down = Math.min(1, age / 350);
        const y = wire + sag(x + 4) - 5 - Math.round((1 - down) * 3);
        art(b, CROW, x, y, { flip: (i + Math.floor(t / 1100)) % 3 === 0 && !staring ? true : x > 32 && !staring, swap: staring ? { Y: 'R' } : undefined });
        if (down < 1) { const flap = frame(t, 90) * 3; shape(b, 'E', x + 3, y + 3, x - 2, y - 3 + flap, x + 1, y - 3 + flap, x + 6, y + 1); shape(b, 'E', x + 6, y + 3, x + 11, y - 3 + flap, x + 8, y - 3 + flap, x + 3, y + 1); }
      }
      const worried = t > 2600;
      mini(b, 32 + (staring ? wave(t, 140, 1) : 0), 46, { eyes: worried ? 'wide' : 'open', mouth: staring ? 'open' : worried ? 'flat' : 'smile', l: staring ? -2 : 1, r: staring ? -2 : 1, lx: worried ? 2 : 0, rx: worried ? 2 : 0 });
    });
  } },
  { id: 'monster', label: 'It is alive!', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const charge = t > 900 && t < 3400;
      const up = ramp(t, 3900, 4600);
      for (const x of [5, 56]) { rect(b, x, 14, 3, 34, 'N'); for (let y = 18; y < 44; y += 4) rect(b, x - 2, y, 7, 2, 'C'); disc(b, x + 1, 10, 4, charge ? 'A' : 'N'); }
      rect(b, 16, 39, 32, 2, 'N'); rect(b, 19, 41, 2, 7, 'D'); rect(b, 43, 41, 2, 7, 'D');
      if (charge) { bolt(b, 9, 10, 26, 31, t, 'A'); bolt(b, 55, 10, 38, 31, t + 40, 'W'); if (frame(t, 90)) disc(b, 32, 32, 9, '#8fe9ff44'); }
      const step = up === 1 ? frame(t, 350) : 0;
      const y = 38;
      const x = 32 + (charge ? wave(t, 90, 1) : 0);
      mini(b, x, y, { color: 'G', eyes: t > 3700 ? 'open' : 'closed', mouth: up === 1 ? 'open' : 'flat', l: up ? -4 - step : 2, r: up ? -5 + step : 2, step: up ? step : null });
      wear(b, x, y, FLAT_TOP, { swap: { E: '#3b2f63' } }); rect(b, x - 7, y - 4, 2, 2, 'N'); rect(b, x + 6, y - 4, 2, 2, 'N'); rect(b, x - 1, y - 5, 1, 2, '#1f5c31');
      if (up === 1) for (let i = 0; i < 6; i++) spark(b, 18 + ((i * 11 + Math.floor(t / 200) * 5) % 28), 12 + ((i * 7) % 12), 'Y');
    });
  } },
];
