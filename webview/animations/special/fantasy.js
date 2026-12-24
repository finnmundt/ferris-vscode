// Magic, myths and fairy tales.

import { W, set, rect, art, line } from '../../sprite.js';
import { frame, wave, ramp, part, front, back, happy, claws, grip, disc, dots, spark } from '../kit.js';
import { mini, tiny, wear } from '../crew.js';
import { CRATE } from '../props.js';
import { scene, shape, oval, ring, panel, stars, flames, smoke, bricks, swell } from '../scenery.js';

const HAT = ['...N...', '..NN...', '..NNN..', '.NNNNN.', 'NNNNNNNNN'];
const OWL = ['.NNN.', 'NYNYN', 'NNONN', '.NWN.'];
const CROWN = ['Y.Y.Y', 'YYYYY'];
const LAMP = ['....Y......', '...YYY.....', 'YYYYYYYY.Y.', '.YWYYYYYYY.', '..YYYYYY...', '...YYY.....'];
const HORSE = ['.......WW..', '......NWEW.', '.....NWWWWW', 'NWWWWWWW.WW', 'NWWWWWWW...', 'NWWWWWWW...', '.WW...WW...', '.W....W....', '.W....W....'];
const CAT_FACE = ['T.........T', 'TT.......TT', 'TCTTTTTTTCT', 'TTTTTTTTTTT', 'TTTTTTTTTTT'];

const sword = (b, x, y, up = 1) => { rect(b, x, y - 13 * up, 2, 13, 'W'); rect(b, x + 1, y - 13 * up, 1, 13, 'N'); rect(b, x - 3, y, 8, 2, 'Y'); rect(b, x, y + 2, 2, 4, 'C'); set(b, x, y + 6, 'R'); set(b, x + 1, y + 6, 'R'); };

export default [
  { id: 'volcanoring', label: 'The ring and the mountain of fire', ms: 7500, run(p, t) {
    p.clip = true;
    scene(p, t, 7500, (b) => {
      const drop = ramp(t, 2900, 4100);
      const boom = ramp(t, 4300, 4900);
      const shake = boom && boom < 1 ? wave(t, 90, 1) : 0;
      shape(b, '#4a2f38', 6 + shake, 48, 23 + shake, 17, 41 + shake, 17, 58 + shake, 48); shape(b, '#6a4450', 23 + shake, 17, 32 + shake, 17, 24 + shake, 48, 6 + shake, 48);
      oval(b, 32 + shake, 18, 9, 2.5, 'R'); oval(b, 32 + shake, 18, 7, 1.5, 'Y');
      if (boom) {
        for (let i = 0; i < 40; i++) { const u = part(t + i * 97, 1300); const side = ((i * 37) % 41) - 20; set(b, 32 + side * u, 17 - Math.sin(u * 2.7) * (6 + (i * 7) % 11), i % 3 ? 'R' : 'Y'); set(b, 33 + side * u, 17 - Math.sin(u * 2.7) * (6 + (i * 7) % 11), 'O'); }
        for (const [x, end, d] of [[28, 20, 0], [36, 44, 300], [32, 33, 600]]) { const long = ramp(t, 4600 + d, 5800 + d); if (long) for (const k of [0, 1, 2]) line(b, x + k, 18, x + k + (end - x) * long, 18 + long * 29, k === 1 ? 'Y' : 'R'); }
      } else if (t < 1500) smoke(b, t, 32, 14, { color: 'D', rise: 12 });
      if (t < 4100) {
        const x = 53 - ramp(t, 200, 1900) * 12;
        const y = 41 - ramp(t, 200, 1900) * 23;
        mini(b, x, y, { eyes: t > 2900 ? 'wide' : 'open', mouth: 'flat', step: t < 1900 ? frame(t, 160) : 0, l: t > 2000 ? -4 : 0, look: -1, rx: 1 });
        const [rx, ry] = drop ? [x - 9 - Math.sin(drop * 1.5) * 1.5, y - 12 + drop * 14] : [x - 9, y - 12 + (t > 2000 ? 0 : 5)];
        if (drop < 0.95) { ring(b, rx, ry, 2.4, 2.4, 'Y'); if (frame(t, 300)) spark(b, rx + 2, ry - 2, 'W'); }
      } else if (t < 5200) { const u = ramp(t, 4150, 5000); mini(b, 41 + u * 12, 18 + u * 29, { eyes: 'wide', mouth: 'open', step: frame(t, 80), l: -5, r: -5, rx: 1 }); } else { const x = 53; mini(b, x, 47, { eyes: 'happy', mouth: 'open', l: -5, r: -5, rx: 1 }); }
    });
  } },
  { id: 'fieryeye', label: 'Past the burning eye', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const look = wave(t, 3500, 4);
      const x = 4 + 5 + ramp(t, 400, 2000) * 11 + ramp(t, 3000, 3900) * 14 + ramp(t, 5000, 6300) * 19;
      const hiding = (t > 2000 && t < 3000) || (t > 3900 && t < 5000);
      shape(b, '#5a5f7d', 25, 48, 28, 22, 36, 22, 39, 48); shape(b, '#747a9c', 26, 48, 29, 22, 31, 22, 31, 48);
      rect(b, 22, 19, 21, 3, '#747a9c'); for (let i = 0; i < 6; i++) rect(b, 22 + i * 4, 17, 2, 2, '#747a9c'); // battlements
      for (let y = 26; y < 44; y += 6) rect(b, 33, y, 1, 3, 'G');
      for (let i = 0; i < 11; i++) { const h = 3 + ((i * 5 + Math.floor(t / 90)) % 4); rect(b, 27 + i, 6 - h + Math.abs(i - 5) * 0.6, 1, h, i % 2 ? 'F' : 'G'); }
      for (const [r, c] of [[8.5, 'F'], [7.5, 'G'], [6, '#d6ffb0']]) oval(b, 32, 11, r, r * 0.8, c);
      oval(b, 32 + look, 11, 1.6, 4, 'E');
      // the beam sweeps over the plain
      const end = 32 + look * 8;
      for (let y = 18; y < 48; y++) { const u = (y - 11) / 36; for (let k = -u * 7; k <= u * 7; k++) if ((Math.round(k) + y) % 2 === 0) set(b, Math.max(0, Math.min(63, 32 + (end - 32) * u + k)), y, '#8fe98f66'); }
      for (const [sx, w] of [[20, 9], [34, 9], [52, 8]]) shape(b, 'D', sx - w, 48, sx - w / 2, 43, sx + w / 2, 42, sx + w, 48);
      tiny(b, x, 47, 'O', { down: true, step: hiding ? 0 : frame(t, 110) });
      if (hiding) { rect(b, x - 5, 45, 11, 3, 'D'); }
    });
  } },
  { id: 'bridge', label: 'Nobody gets past the wizard', ms: 7000, run(p, t) {
    p.clip = true;
    scene(p, t, 7000, (b) => {
      const strike = ramp(t, 2700, 2900);
      const fall = ramp(t, 4100, 5400);
      const y = 30 + fall * fall * 40;
      // the demon
      const flap = frame(t, 260);
      shape(b, '#5c0f20', 48, y - 8, 62, y - 20 + flap * 3, 58, y + 3); shape(b, '#5c0f20', 38, y - 8, 26, y - 20 + flap * 3, 29, y + 2);
      flames(b, t, 36, y - 5, 15, 14); disc(b, 43, Math.round(y), 8, '#3b1218'); rect(b, 36, y + 5, 15, 9, '#3b1218');
      shape(b, 'T', 37, y - 5, 33, y - 13, 40, y - 7); shape(b, 'T', 49, y - 5, 53, y - 13, 46, y - 7);
      rect(b, 39, y - 2, 3, 2, 'Y'); rect(b, 45, y - 2, 3, 2, 'Y'); rect(b, 40, y + 3, 7, 2, 'O'); for (const i of [0, 2, 4, 6]) set(b, 40 + i, y + 3, 'Y');
      if (!fall) if (t < 2700) for (let i = 0; i < 9; i++) rect(b, 34 - i, y + 7 + Math.sin(i / 2 + t / 120) * 3, 1, 2, i % 3 ? 'R' : 'Y');
      // the bridge breaks in front of him
      rect(b, 0, 41, 27, 3, 'N'); for (let i = 0; i < 27; i += 5) rect(b, i, 41, 1, 3, 'D');
      if (t < 4100) { rect(b, 27, 41, 37, 3, 'N'); for (let i = 30; i < 64; i += 5) rect(b, i, 41, 1, 3, 'D'); } else for (let i = 0; i < 7; i++) rect(b, 28 + i * 5, 41 + fall * (6 + (i * 5) % 9) ** 1.3, 4, 3, 'N');
      if (t > 2900 && t < 4100) for (let i = 0; i < 10; i++) set(b, 28 + ((i * 3) % 4), 41 + (i % 3), 'E');
      mini(b, 12, 40, { eyes: t > 4600 ? 'happy' : 'angry', mouth: t > 1800 && t < 4100 ? 'open' : 'flat', r: strike && t < 4100 ? 0 : -4 });
      wear(b, 12, 40, HAT); rect(b, 9, 38, 7, 2, 'N'); rect(b, 11, 40, 3, 1, 'N');
      const top = strike && t < 4100 ? 23 : 18;
      line(b, 22, top, 22, top + 17, 'C');
      disc(b, 22, top - 1, 2, 'W');
      if (t > 1200) for (let i = 0; i < 8; i++) { const r = 4 + ((t / 120 + i) % 3); set(b, 22 + Math.cos(i * 0.785) * r, top - 1 + Math.sin(i * 0.785) * r, 'W'); }
      if (strike && t < 4000) for (const r of [5, 8, 11]) ring(b, 20, 29, r + frame(t, 120), (r + frame(t, 120)) * 1.3, r === 8 ? 'W' : 'A', -0.11, 0.11);
    });
  } },
  { id: 'swordstone', label: 'The sword in the stone', ms: 6500, run(p, t) {
    const out = ramp(t, 3600, 3900);
    const pull = t > 700 && t < 3600;
    p.dx = -13;
    p.lookX = 1;
    if (pull) { p.dx += frame(t, 130); p.eyes = 'closed'; p.mouth = 'wavy'; }
    p.clawR.x = 2; p.clawL.x = 2; grip(p, 1);
    if (out) { happy(p); p.lookX = 0; p.clawR.x = 0; p.clawR.y = -8; p.clawL.y = -4; }
    back(p, (b, f) => { if (out) { const x = f.cx + 16; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283 + t / 1500; line(b, x + Math.cos(a) * 7, 13 + Math.sin(a) * 7, x + Math.cos(a) * 12, 13 + Math.sin(a) * 12, '#ffd23f99'); } } });
    front(p, (b, f) => {
      if (out) { const x = f.cx + 15; rect(b, x, 4, 2, 16, 'W'); rect(b, x + 1, 4, 1, 16, 'N'); rect(b, x - 3, 20, 8, 2, 'Y'); rect(b, x, 22, 2, 3, 'C'); }
      else { const x = 38; const y = 34 - (pull ? frame(t, 260) : 0); rect(b, x, y, 2, 6, 'W'); rect(b, x - 3, y - 1, 8, 2, 'Y'); rect(b, x, y - 6, 2, 5, 'C'); disc(b, x, y - 7, 1, 'R'); }
      shape(b, 'N', 27, 48, 31, 40, 37, 38, 45, 39, 53, 48); shape(b, 'D', 40, 48, 45, 39, 53, 48); rect(b, 37, 39, 5, 1, 'E');
      if (pull && t % 520 < 200) { rect(b, f.cx - 8, f.top - 3, 1, 2, 'B'); rect(b, f.cx + 7, f.top - 4, 1, 2, 'B'); }
    });
  } },
  { id: 'broombug', label: 'After the golden bug', ms: 7000,
    path: (u) => ({ x: 0.5 - 0.5 * Math.cos(u * Math.PI * 3), y: u < 0.92 ? Math.min(1, u * 8) * (0.35 + 0.25 * Math.sin(u * 17)) * Math.min(1, (0.92 - u) * 9) : 0 }),
    run(p, t) {
      const right = Math.sin((t / 7000) * Math.PI * 3) > 0;
      const side = right ? 1 : -1;
      p.legs = 'tuck'; p.dy = -4;
      p.lookX = side; p.lookY = -1; p.mouth = 'open';
      const [near, far] = right ? [p.clawR, p.clawL] : [p.clawL, p.clawR];
      near.y = -4 + wave(t, 500, 1); near.x = 2; far.y = 6; far.open = false; far.x = 5;
      front(p, (b, f) => {
        for (let i = -16; i < 19; i++) { set(b, f.cx + side * i, f.top + 13, '#c98a4a'); set(b, f.cx + side * i, f.top + 14, 'C'); }
        for (let i = 0; i < 9; i++) line(b, f.cx - side * 16, f.top + 13.5, f.cx - side * 25, f.top + 9.5 + i, i % 3 ? 'Y' : '#d19c12'); rect(b, f.cx - side * 17, f.top + 12, 2, 4, 'R');
        // a shiny beetle on the run
        const [x, y] = [f.cx + side * (20 + wave(t, 700, 2)), f.top - 13 + wave(t, 500, 2)];
        const up = frame(t, 80);
        for (const w of [-1, 1]) shape(b, 'A', x + w * 3, y, x + w * 6, y - (up ? 4 : 1), x + w * 6, y + (up ? 0 : 3), x + w * 3, y + 2);
        art(b, ['.E...E.', '..EEE..', '.YYEYY.', 'YWYEYYY', 'YYYEYYY', '.YYEYY.'], x - 3, y - 2);
        for (const [dy, d] of [[-2, 0], [4, 3], [9, 6]]) { const far = (t / 45 + d) % 7; line(b, f.cx - side * (22 + far), f.top + dy, f.cx - side * (24 + far), f.top + dy, 'N'); }
      });
    } },
  { id: 'wandduel', label: 'Two wands, one spark', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const on = t > 900 && t < 5400;
      const push = t > 4400 ? 1 : 0.5 + Math.sin(t / 520) * 0.22;
      const end = ramp(t, 4400, 4900);
      const x = 21 + (0.5 + (push - 0.5) * (t > 4400 ? end : 1)) * 22;
      const lost = t > 5000;
      mini(b, 10, 47, { eyes: lost ? 'happy' : 'angry', mouth: lost ? 'open' : 'flat', r: -2, l: lost ? -5 : 0 });
      wear(b, 10, 47, ['...V...', '..VVV..', '.VVYVV.', 'VVVVVVV']);
      mini(b, 53, 47 + (lost ? 1 : 0), { color: 'G', eyes: lost ? 'dead' : 'angry', mouth: lost ? 'open' : 'flat', l: lost ? -5 : -2, r: lost ? -5 : 0 });
      wear(b, 53, 47, ['...F...', '..FFF..', '.FFWFF.', 'FFFFFFF']);
      line(b, 18, 38, 23, 34, '#c98a4a'); if (!lost) line(b, 45, 38, 40, 34, 'T'); else line(b, 35, 47, 41, 47, 'T');
      if (!on) return;
      for (let i = 23; i <= x; i++) { const y = 34 + Math.round(Math.sin(i * 1.3 + t / 50) * 1.3); rect(b, i, y, 1, 2, i % 2 ? 'R' : 'P'); }
      for (let i = Math.ceil(x); i <= 40; i++) { const y = 34 + Math.round(Math.sin(i * 1.3 - t / 50) * 1.3); rect(b, i, y, 1, 2, i % 2 ? 'G' : 'W'); }
      disc(b, Math.round(x), 34, 2 + frame(t, 80), 'Y'); disc(b, Math.round(x), 34, 1, 'W');
      dots(b, 22, ['Y', 'R', 'G', 'W'], (i) => { const far = 4 + ((t / 28 + i * 5) % 19); const a = -Math.PI * (0.08 + (i / 22) * 0.84); return [Math.max(0, Math.min(63, x + Math.cos(a) * far)), 34 + Math.sin(a) * far]; });
    });
  } },
  { id: 'platform', label: 'Straight through the wall', ms: 6000, run(p, t) {
    scene(p, t, 6000, (b) => {
      const run = ramp(t, 1300, 2700);
      const x = 12 + (t < 1300 ? wave(t, 600, 1) : run * run * 44);
      const own = new Uint32Array(b.length);
      mini(own, x, 47, { eyes: run ? 'closed' : 'open', mouth: run ? 'open' : 'flat', step: frame(t, run ? 80 : 300), r: 1, l: 1 });
      const c = x + 11;
      rect(own, c, 44, 11, 1, 'N'); line(own, c, 44, c - 1, 38, 'N'); disc(own, Math.round(c + 2), 46, 1, 'D'); disc(own, Math.round(c + 9), 46, 1, 'D');
      rect(own, c + 1, 39, 9, 5, 'C'); rect(own, c + 1, 41, 9, 1, 'Y'); rect(own, c + 2, 32, 7, 7, 'T'); art(own, OWL, c + 3, 34); for (const k of [2, 5, 8]) rect(own, c + k, 32, 1, 7, 'Y');
      own.forEach((pixel, i) => { if (pixel && i % W < 41) b[i] = pixel; });
      bricks(b, 41, 4, 20, 44);
      rect(b, 39, 4, 24, 2, 'N');
      disc(b, 51, 14, 5, 'W'); ring(b, 51, 14, 5, 5, 'D'); line(b, 51, 14, 51, 11, 'E'); line(b, 51, 14, 53, 14, 'E');
      const through = swell(t, 1900, 2300, 2700, 3400);
      if (through) for (let i = 0; i < 3; i++) ring(b, 42, 40, 2 + ((t / 90 + i * 3) % 9), Math.min(9, 3 + ((t / 90 + i * 3) % 9) * 1.2), 'A', 0.75, 1), ring(b, 42, 40, 2 + ((t / 90 + i * 3) % 9), Math.min(9, 3 + ((t / 90 + i * 3) % 9) * 1.2), 'A', 0, 0.25);
      const second = t > 3500;
      if (second) { const u = ramp(t, 3500, 4300); const hit = t > 4300; const sx = hit ? 28 - ramp(t, 4300, 4500) * 5 : 10 + u * 18; mini(b, sx, 47, { color: 'B', eyes: hit ? 'dead' : 'open', mouth: 'open', step: hit ? 0 : frame(t, 80), l: hit ? 2 : -3, r: hit ? 2 : -3 }); if (hit) { for (let i = 0; i < 3; i++) spark(b, sx + Math.cos(t / 200 + i * 2.1) * 8, 36 + Math.sin(t / 200 + i * 2.1) * 2, 'Y'); if (t < 4550) spark(b, 38, 42, 'W'); } }
    });
  } },
  { id: 'dragonride', label: 'Riding a dragon', ms: 7500,
    path: (u) => ({ x: u, y: Math.min(1, u * 6, (1 - u) * 6) * (0.55 + 0.25 * Math.sin(u * 12)) }),
    run(p, t) {
      p.gone = true;
      front(p, (b) => {
        const up = Math.sin(t / 170);
        const y = 33 - Math.round(up * 1.5);
        for (let i = 0; i < 4; i++) { const x = 56 - ((t / 22 + i * 17) % 54); rect(b, x, [10, 44, 20, 39][i], 6, 1, i % 2 ? 'A' : 'W'); } // the wind
        const wing = (x, lift, skin, bone) => { shape(b, skin, x, y - 2, x + 8, y - 2, x + 1, y - 8 - lift, x - 13, y - 10 - lift, x - 9, y - 6 - lift * 0.6, x - 7, y - 3 - lift * 0.3); line(b, x + 8, y - 2, x + 1, y - 8 - lift, bone); line(b, x + 1, y - 8 - lift, x - 13, y - 10 - lift, bone); line(b, x + 1, y - 8 - lift, x - 7, y - 3 - lift * 0.3, bone); };
        wing(18, up * 6 + 4, 'F', '#17452a');
        for (let i = 0; i < 12; i++) disc(b, 16 - i, y + 2 + Math.round(Math.sin(t / 260 + i / 3) * (i / 5)), i < 6 ? 2 : i < 11 ? 1 : 0, 'G');
        const tip = y + 2 + Math.sin(t / 260 + 4.6) * 3; shape(b, 'F', 1, tip, 6, tip - 4, 5, tip, 6, tip + 4);
        oval(b, 23, y + 2, 11, 5, 'G'); oval(b, 24, y + 5, 8, 2, '#b9f2c8');
        for (let i = 0; i < 8; i++) disc(b, 32 + i, y - Math.round(i * 0.9), 2, 'G');
        for (let i = 0; i < 4; i++) set(b, 36 + i * 2, y - 4 - i * 2, 'F');
        oval(b, 43, y - 8, 5, 3.6, 'G'); oval(b, 48, y - 7, 4, 2, 'G'); set(b, 51, y - 8, 'F'); rect(b, 43, y - 10, 2, 2, 'Y'); set(b, 44, y - 10, 'E'); rect(b, 46, y - 5, 6, 1, '#17452a');
        line(b, 40, y - 11, 37, y - 15, 'T'); line(b, 42, y - 11, 40, y - 16, 'T');
        for (const x of [17, 28]) rect(b, x, y + 6, 2, 3, 'F');
        wing(16, up * 7 + 7, '#2fae58', '#17452a');
        mini(b, 25, y, { eyes: 'happy', mouth: 'open', l: -4, r: -1, step: null });
        if (t % 2500 > 1300) for (let k = 0; k < 10; k++) { const wide = Math.min(1 + k * 0.7, (10 - k) * 1.3) + (Math.floor(t / 60) + k) % 2; for (let j = -wide; j <= wide; j++) set(b, 53 + k, y - 5 + j + k * 0.2, Math.abs(j) > wide * 0.65 ? 'R' : Math.abs(j) > wide * 0.3 ? '#ff9a1f' : 'Y'); }
      });
    } },
  { id: 'wardrobe', label: 'Winter behind the wardrobe', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const open = ramp(t, 900, 1900);
      rect(b, 14, 3, 36, 45, '#5b3515'); rect(b, 12, 2, 40, 3, 'C'); rect(b, 12, 45, 40, 3, 'C');
      if (open) {
        const left = 32 - open * 16; const wide = open * 32;
        for (let x = left; x < left + wide; x++) for (let y = 6; y < 45; y++) set(b, x, y, y > 37 ? 'W' : y > 26 ? '#5d7fb5' : '#31477e');
        const inside = (x) => x > left && x < left + wide;
        for (const [x, h] of [[20, 20], [27, 14], [44, 22]]) for (let k = 0; k < h; k++) for (let i = -k / 4; i <= k / 4; i++) if (inside(x + i)) set(b, x + i, 38 - h + k, (k + Math.round(i)) % 5 < 2 ? 'W' : 'F');
        if (inside(36)) { rect(b, 36, 20, 1, 20, 'E'); rect(b, 34, 15, 5, 5, 'Y'); rect(b, 34, 14, 5, 1, 'E'); for (const [x, y] of [[32, 13], [41, 13], [32, 22], [41, 22]]) if (inside(x)) set(b, x, y, 'Y'); }
        dots(b, 20, ['W'], (i) => { const x = 17 + ((i * 7 + wave(t + i * 200, 1500, 1)) % 30); return inside(x) ? [x, 7 + ((t / 90 + i * 11) % 32)] : [left + 1, 40]; });
      }
      const go = ramp(t, 3300, 5800);
      const x = 32 + (go ? wave(t, 1200, 1) : 0);
      for (const side of [-1, 1]) {
        // the hinges are at the sides: first the door gets narrow, then it stands out next to the wardrobe
        const w = Math.max(1, Math.round(open < 0.6 ? 17 * (1 - open / 0.6) : (open - 0.6) * 17));
        const at = open < 0.6 ? (side < 0 ? 15 : 49 - w) : side < 0 ? 14 - w : 50;
        rect(b, at, 6, w, 39, 'C'); if (w > 8) { rect(b, at + 2, 9, w - 4, 14, '#93602f'); rect(b, at + 2, 27, w - 4, 14, '#93602f'); }
        set(b, side < 0 ? at + w - 2 : at + 1, 25, 'Y'); set(b, side < 0 ? at + w - 2 : at + 1, 26, 'Y');
      }
      if (go > 0.5 && go < 1) tiny(b, x, 47 - go * 6, 'O', { down: true, step: frame(t, 170) });
      else if (go < 1) mini(b, x, 47 - go * 6, { eyes: t > 1200 && t < 3000 ? 'wide' : t > 3000 ? 'none' : 'none', mouth: t > 1200 && t < 3000 ? 'open' : 'none', step: go ? frame(t, 170) : 0, l: t < 900 ? -4 : 0, r: t < 900 ? -4 : 0 });
      if (go) for (let i = 0; i < 6 * go; i++) rect(b, 29 + (i % 2) * 4, 44 - i, 2, 1, '#8fa3c4');
    });
  } },
  { id: 'pumpkincoach', label: 'Home before midnight', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const magic = t > 1500 && t < 2300;
      const coach = t >= 1900 && t < 5400;
      const roll = ramp(t, 3000, 5000) * 12;
      disc(b, 52, 11, 9, 'W'); ring(b, 52, 11, 9, 9, 'D'); for (let i = 0; i < 12; i++) set(b, 52 + Math.cos(i * 0.5236) * 7, 11 + Math.sin(i * 0.5236) * 7, 'N');
      const a = -Math.PI / 2 - 0.6 * (1 - ramp(t, 2300, 5400)); line(b, 52, 11, 52 + Math.cos(a) * 6, 11 + Math.sin(a) * 6, 'E'); line(b, 52, 11, 52, 7, 'E');
      const x = 16 + (coach ? roll : t >= 5400 ? 12 : 0);
      const pumpkin = (cx, cy, r) => { oval(b, cx, cy, r + 2, r, '#f08a1d'); oval(b, cx, cy, r * 0.55, r, '#d56f10'); oval(b, cx, cy, r * 0.25, r, '#f08a1d'); rect(b, cx - 1, cy - r - 2, 2, 3, 'F'); };
      if (!coach) { pumpkin(x, 42, 6); }
      else {
        const y = 33 - frame(t, 180) * (roll > 0 && roll < 12 ? 1 : 0);
        pumpkin(x, y, 10); rect(b, x - 5, y - 5, 10, 8, 'A'); mini(b, x, y + 5, { eyes: 'happy', step: null, claws: false }); rect(b, x - 6, y + 3, 12, 6, '#f08a1d'); rect(b, x - 6, y - 6, 12, 1, 'Y');
        for (const w of [-8, 8]) { ring(b, x + w, 43, 4, 4, 'Y'); const s = roll / 3; line(b, x + w - Math.cos(s) * 4, 43 - Math.sin(s) * 4, x + w + Math.cos(s) * 4, 43 + Math.sin(s) * 4, 'Y'); line(b, x + w + Math.sin(s) * 4, 43 - Math.cos(s) * 4, x + w - Math.sin(s) * 4, 43 + Math.cos(s) * 4, 'Y'); }
        line(b, x + 12, 40, x + 19, 42, 'C'); art(b, HORSE, x + 17, 39 - frame(t, 180) * (roll > 0 ? 1 : 0));
      }
      if (t < 1900 || t >= 5400) mini(b, t < 1900 ? 40 : x + 18, 47, { eyes: t >= 5400 ? 'wide' : 'open', mouth: t >= 5400 ? 'flat' : 'smile', l: t < 1900 ? -4 : 0, look: -1 });
      if (t < 1900) { line(b, 30, 34, 26, 30, 'T'); spark(b, 25, 29, 'W'); }
      if (magic || (t > 5250 && t < 5700)) dots(b, 40, ['Y', 'W', 'P'], (i) => [x + Math.cos(i * 2.4) * (4 + (i % 14)), 38 + Math.sin(i * 2.4) * (4 + (i % 9))]);
    });
  } },
  { id: 'genie', label: 'Rubbing a magic lamp', ms: 7000, run(p, t) {
    const out = ramp(t, 1700, 2800);
    p.dx = -11; p.lookX = 1; p.lookY = out ? -1 : 1;
    p.clawR.x = 0;
    if (!out) { grip(p, 5); p.clawR.x = wave(t, 260, 2) - 1; }
    else { p.eyes = t > 4500 ? 'star' : 'wide'; p.mouth = t > 4500 ? 'grin' : 'open'; claws(p, -3); }
    front(p, (b, f) => {
      const [x, y] = [45, 42];
      if (out) {
        const sway = wave(t, 1300, 1);
        for (let i = 0; i < 16 * out; i++) disc(b, 53 - Math.round(Math.sin(i / 3) * 2 + i * 0.35) , y - 1 - i, Math.min(5, i >> 2), i % 5 < 2 ? '#7d52e0' : 'V');
        if (out === 1) {
          const gx = 48 + sway;
          oval(b, gx, 19, 9, 6, 'V'); disc(b, gx, 10, 5, 'V');
          rect(b, gx - 3, 8, 2, 2, 'E'); rect(b, gx + 2, 8, 2, 2, 'E'); rect(b, gx - 2, 12, 5, 1, 'E'); rect(b, gx - 4, 4, 9, 2, 'Y'); rect(b, gx - 2, 2, 5, 2, 'R'); set(b, gx, 1, 'Y');
          line(b, gx - 8, 18, gx + 5, 21, '#5a35ad'); line(b, gx + 8, 18, gx - 5, 21, '#5a35ad'); line(b, gx - 8, 17, gx + 5, 20, '#b79bff'); line(b, gx + 8, 17, gx - 5, 20, '#b79bff');
        }
      } else if (t > 900) smoke(b, t, 55, 40, { color: 'V', rise: 8, size: 1 });
      art(b, LAMP, x, y, { flip: false });
      if (t > 4500) { panel(b, f.cx - 9, 5, 16, 14, 'W'); disc(b, f.cx - 3, 20, 1, 'W'); art(b, CRATE, f.cx - 5, 9); }
    });
  } },
  { id: 'carpet', label: 'Flying carpet by night', ms: 7500,
    path: (u) => ({ x: 0.5 - 0.5 * Math.cos(u * Math.PI * 2), y: Math.min(1, u * 7, (1 - u) * 7) * (0.5 + 0.2 * Math.sin(u * 15)) }),
    run(p, t) {
      const right = t < 3750;
      p.legs = 'tuck'; p.dy = -7;
      p.lookX = right ? 1 : -1; p.mouth = 'open'; if (t % 2500 > 1700) p.eyes = 'happy';
      p.clawL.y = -5 + wave(t, 900, 2); p.clawR.y = -5 - wave(t, 900, 2);
      // seen from slightly above: wider in front, with a border, a pattern and tassels
      const carpet = (b, f, from, to) => {
        for (let j = from; j < to; j++) {
          const half = 17 + j * 0.9;
          for (let i = -Math.floor(half); i <= half; i++) {
            const y = f.top + 9 + j + Math.round(Math.sin(i / 6 - t / 140) * 1.4);
            const edge = j === 0 || j === 9 || Math.abs(i) > half - 2.2;
            const diamond = Math.abs((((i + 60) % 12) - 6)) + Math.abs(j - 4.5) * 1.2;
            set(b, f.cx + i, y, edge ? 'Y' : diamond < 2.4 ? 'Y' : diamond < 4.6 ? 'V' : 'R');
            if (j === 9 && i % 2 === 0) { set(b, f.cx + i, y + 1, 'T'); }
          }
        }
      };
      back(p, (b, f) => { stars(b, t, 12, 0, 0, 64, 20); carpet(b, f, 0, 10); });
      front(p, (b, f) => {
        carpet(b, f, 7, 10);
        art(b, ['......A...', '.....AA...', '.....A....', '...WWWW...', '..WWWWWW..', '.WWWRRWWW.', 'WWWWYYWWWW', '.NWWWWWWN.'], f.cx - 5, f.top - 6);
      });
    } },
  { id: 'grin', label: 'A grin without a cat', ms: 6500, run(p, t) {
    scene(p, t, 6500, (b) => {
      const there = Math.min(ramp(t, 900, 1900), ramp(t, 4300, 3300));
      disc(b, 13, 14, 11, 'F'); disc(b, 25, 9, 8, 'F'); disc(b, 5, 20, 5, 'F'); disc(b, 9, 10, 5, '#279450'); disc(b, 25, 7, 4, '#279450');
      shape(b, 'C', 6, 48, 9, 22, 14, 22, 17, 48); line(b, 12, 27, 58, 24, 'C'); line(b, 12, 28, 58, 25, 'C'); line(b, 12, 29, 50, 26, 'C'); disc(b, 58, 22, 4, 'F');
      const own = new Uint32Array(b.length);
      const x = 38;
      oval(own, x + 7, 20, 11, 5, 'T'); for (let i = -2; i < 9; i += 3) rect(own, x + 5 + i, 15, 1, 9, 'C');
      line(own, x + 17, 20, x + 20, 27, 'T'); line(own, x + 18, 20, x + 21, 27, 'T'); line(own, x + 21, 27, x + 19 + wave(t, 700, 2), 32, 'C');
      art(own, CAT_FACE, x - 11, 9); oval(own, x - 6, 16, 7, 6, 'T');
      own.forEach((pixel, i) => { if (pixel && (i * 7 + Math.floor(i / W) * 5) % 13 < there * 13) b[i] = pixel; });
      if (t > 700) {
        if (t < 4900) for (const ex of [-10, -4]) { rect(b, x + ex, 13, 3, 3, 'G'); rect(b, x + ex + 1, 13, 1, 3, 'E'); }
        for (let i = -6; i <= 6; i++) { const y = 21 - Math.round((i * i) / 13); rect(b, x - 6 + i, y - 1, 1, 3, i % 2 ? 'W' : 'A'); }
      }
      mini(b, 34, 47, { eyes: t > 900 ? 'wide' : 'open', mouth: t > 4300 ? 'open' : 'flat', l: t > 4300 ? -3 : 0, r: t > 4300 ? -3 : 0 });
      
    });
  } },
  { id: 'twister', label: 'A house in the whirlwind', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      for (let i = 0; i < 15; i++) {
        const [y, r] = [45 - i * 2.8, 3 + i * 1.5];
        const cx = 32 + Math.sin(t / 600 + i / 4) * (1 + i / 5);
        oval(b, cx, y, r, 1.6, i % 2 ? '#6b7683' : 'D');
        for (let k = 0; k < r; k++) { const x = Math.sin(k * 0.35 + t / 170 + i * 0.8) * r; if (Math.cos(k * 0.35 + t / 170 + i * 0.8) > 0) set(b, cx + x, y + 1, k % 4 ? 'N' : 'W'); }
      }
      const orbit = (speed, start, y, rx) => { const a = t / speed + start; return [32 + Math.cos(a) * rx, y + Math.sin(a) * 3]; };
      const house = () => { const [x, y] = orbit(620, 0, 16 + wave(t, 1700, 2), 18); rect(b, x - 6, y - 3, 13, 9, 'T'); shape(b, 'R', x - 8, y - 3, x + 8, y - 3, x, y - 10); rect(b, x - 4, y, 3, 3, 'A'); rect(b, x + 2, y, 3, 6, 'C'); set(b, x + 4, y - 9, 'C'); };
      const cow = () => { const [x, y] = orbit(620, 2.1, 27, 22); art(b, ['........E.E', '........WWW', 'WWWEEWWWWEW', 'WWEEEWWWWWP', 'WWWEWWWEE..', '.WWWWWWWE..', '.W.W..W.W..', '.E.E..E.E..'], Math.max(0, Math.min(53, x - 5)), y - 4); };
      const crab = () => { const [x, y] = orbit(620, 4.2, 40, 14); mini(b, x, y + 3, { eyes: 'wide', mouth: 'open', l: -3, r: -3, step: frame(t, 90) }); };
      house(); cow(); crab();
      dots(b, 9, ['C', 'T'], (i) => [32 + Math.cos(t / 200 + i * 2) * (12 + i * 1.6), 44 - i * 4]);
    });
  } },
];
