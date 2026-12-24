// Games, tricks and showing off.

import { GROUND, set, rect, art, line } from '../../sprite.js';
import { frame, wave, clamp01, ramp, arc, front, back, happy, aside, grip, bothClaws, ball, box, disc, spark, dots, hat, confetti, sparkles } from '../kit.js';
import { BABY } from '../props.js';

const PARTY = ['...Y...', '...V...', '..VYV..', '..VVV..', '.VYVYV.', '.VVVVV.'];
const SHADES = ['DDDDDDDDDDDDDDDD', 'DWDDDD....DWDDDD', '.DDDD......DDDD.'];
const TOPHAT = ['.DDDDDD.', '.DDDDDD.', '.DDDDDD.', '.RRRRRR.', 'DDDDDDDD'];
const RABBIT = ['.W..W.', 'WP..PW', 'WP..PW', '.W..W.', '.WWWW.', 'WEWWEW', 'WWWWWW', 'WWPPWW', '.WWWW.'];
const CAMERA = ['..NN......', 'NNNNNNNNNN', 'NWWNNNNNRN', 'NNNEEEENNN', 'NNNEBWENNN', 'NNNEBBENNN', 'NNNEEEENNN', 'NNNNNNNNNN'];
const MAGNET = ['WW...WW', 'RR...RR', 'RR...RR', 'RRRRRRR', '.RRRRR.'];

export default [
  { id: 'bubbles', label: 'Blowing bubbles', ms: 4500, run(p, t) {
    p.mouth = 'open';
    p.eyes = frame(t, 1500) ? 'happy' : 'open';
    p.clawR.x = 5; grip(p, 4);
    front(p, (b, f) => {
      box(b, f.cx + 2, f.top + 6, 5, 5, 'V');
      for (let i = 0; i < 5; i++) {
        if (t < i * 400) continue;
        const u = ((t - i * 400) % 2000) / 2000;
        const x = f.cx + 2 + u * 20 + wave(t + i * 300, 800, 2);
        const y = f.top + 8 - u * 24;
        for (const [dx, dy] of [[0, 1], [0, 2], [1, 0], [2, 0], [3, 1], [3, 2], [1, 3], [2, 3]]) set(b, x + dx, y + dy, 'B');
        set(b, x + 1, y + 1, 'W');
      }
    });
  } },
  { id: 'juggle', label: 'Juggling crates', ms: 4200, say: 'cargo juggle', run(p, t) {
    bothClaws(p, 0, -1, true);
    p.clawL.y -= frame(t, 180) * 4;
    p.clawR.y -= frame(t + 180, 180) * 4;
    p.lookY = -1;
    front(p, (b, f) => {
      for (let i = 0; i < 3; i++) {
        const a = (t / 1100 + i / 3) * Math.PI * 2;
        const x = f.cx - 2 + Math.cos(a) * 15;
        const y = f.top - 9 + Math.sin(a) * 7;
        rect(b, x, y, 4, 4, 'C');
        line(b, x, y, x + 3, y + 3, 'T');
      }
    });
  } },
  { id: 'peek', label: 'Hide and seek', ms: 4200, say: 'peekaboo!', sayAt: 2900, run(p, t) {
    p.clip = true;
    if (t < 800) p.dy = Math.round((t / 800) * 18);
    else if (t < 1700) p.dy = 18;
    else if (t < 2900) { p.dy = 9; p.lookX = frame(t, 400, 3) - 1; }
    else { p.dy = -arc((t - 2900) / 500, 4); p.dy = Math.min(0, arc((t - 2900) / 500, 6)); happy(p); }
  } },
  { id: 'party', label: 'Party time', ms: 4200, say: 'release day!', run(p, t) {
    hat(p, PARTY);
    confetti(p, t);
    bothClaws(p, 0, frame(t, 250) ? -8 : -3, true);
    happy(p);
    p.dy = arc((t % 500) / 500, 3);
  } },
  { id: 'shades', label: 'Too cool for explosions', ms: 5000, say: 'memory safe. very cool.', run(p, t) {
    const bang = ramp(t, 2000, 2600);
    p.mouth = t < 1500 ? 'smile' : 'grin';
    p.clawL.y = 2;
    grip(p, t < 1500 ? -4 : 0);
    front(p, (b, f) => {
      art(b, SHADES, f.cx - 8, f.top + Math.min(4, Math.round(t / 120) - 8));
      if (t > 1500 && t < 1900) spark(b, f.cx + 6, f.top + 4, 'W');
    });
    if (!bang) return;
    back(p, (b, f) => {
      const fade = ramp(t, 3400, 4700);
      [['R', 19], ['O', 14], ['Y', 9], ['W', 4]].forEach(([color, r]) => {
        const size = Math.round(r * bang - fade * 19);
        if (size > 0) for (const [x, y] of [[0, -3], [-10, 2], [10, 2]]) disc(b, f.cx + x, f.top + y, size * (x ? 0.7 : 1) | 0, color);
      });
      dots(b, 20, ['Y', 'N', 'R'], (i) => { const far = 8 + bang * 12 + ((i * 5 + t / 60) % 9); return [f.cx + Math.cos(i * 2.4) * far, f.top - Math.abs(Math.sin(i * 2.4)) * far]; });
    });
  } },
  { id: 'magic', label: 'Top hat trick', ms: 5200, run(p, t) {
    const off = t > 1300;
    const out = Math.round(ramp(t, 2300, 2900) * 9);
    if (!off) return hat(p, TOPHAT);
    aside(p, 6);
    grip(p, 3);
    p.clawL.y = t < 2300 ? -7 + wave(t, 400, 2) : -3;
    if (out) happy(p);
    front(p, (b, f) => {
      if (out) art(b, RABBIT.slice(0, out), f.cx + 17, f.top - 1 - out + (out === 9 && frame(t, 300) ? 1 : 0));
      art(b, [...TOPHAT].reverse(), f.cx + 16, f.top - 1);
      line(b, f.cx - 16, f.top + 5 + p.clawL.y, f.cx - 21, f.top - 5 + p.clawL.y, 'T');
      spark(b, f.cx - 21, f.top - 6 + p.clawL.y, 'W');
    });
    if (t < 3400) sparkles(p, t, 5);
  } },
  { id: 'selfie', label: 'Taking a selfie', ms: 5000, say: 'say "cheese"... or "cargo"', run(p, t) {
    const flash = t > 1700 && t < 2000;
    const print = t > 2600;
    p.clawL.y = -2; p.clawL.x = -1;
    p.lookX = print ? 1 : -1;
    p.eyes = print ? 'open' : 'happy';
    p.mouth = print ? 'grin' : 'tongue';
    if (print) grip(p, -2);
    front(p, (b, f) => {
      art(b, CAMERA, f.cx - 27, f.top - 4);
      if (flash) for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; line(b, f.cx - 22, f.top, f.cx - 22 + Math.cos(a) * 9, f.top + Math.sin(a) * 9, 'W'); }
      if (print) {
        // the photo: himself, very small
        rect(b, f.cx + 13, f.top - 13, 13, 14, 'W'); rect(b, f.cx + 14, f.top - 12, 11, 9, 'B');
        art(b, BABY, f.cx + 15, f.top - 11, { swap: { B: 'O', V: 'S', W: 'E' } });
      }
    });
  } },
  { id: 'rave', label: 'Crab rave', ms: 7000, say: '🦀🦀🦀',
    path: (u) => ({ x: 0.5 + 0.45 * Math.sin(u * Math.PI * 4), y: 0 }), run(p, t) {
    const beat = frame(t, 260, 4);
    const tints = [null, { O: 'V', S: '#6d3fd6', L: '#c3a5ff' }, { O: 'G', S: '#25a04c', L: '#8ff0ac' }, { O: 'B', S: '#2378c4', L: '#97d0ff' }];
    p.tint = tints[frame(t, 520, 4)];
    bothClaws(p, 0, beat % 2 ? -10 : -2, beat % 2 === 0);
    p.dx = [-3, 0, 3, 0][beat];
    p.legs = beat % 2 ? 'walk0' : 'walk1';
    p.eyes = 'happy';
    p.mouth = 'open';
    confetti(p, t);
    back(p, (b) => {
      for (let i = 0; i < 3; i++) line(b, 8 + i * 24, 0, 8 + i * 24 + wave(t + i * 400, 1600, 7), GROUND - 1, ['#ff4fd855', '#4fd8ff55', '#ffe14f55'][i]);
    });
  } },
  { id: 'magnet', label: 'Magnet mishap', ms: 6000, run(p, t) {
    grip(p, -5); p.lookX = 1;
    const stuck = t > 2600;
    if (stuck) { p.eyes = 'wide'; p.mouth = 'wavy'; p.dx = wave(t, 150, 1); }
    front(p, (b, f) => {
      art(b, MAGNET, f.cx + 13, f.top - 8);
      for (let i = 0; i < 6; i++) {
        const u = clamp01((t - 400 - i * 300) / 900);
        const x = (i % 2 ? 2 : 60) + u * (f.cx + 14 + (i % 3) * 2 - (i % 2 ? 2 : 60));
        rect(b, x, GROUND - 2 - u * (GROUND - 2 - (f.top - 11 + i)), 3, 2, 'NYW'[i % 3]);
      }
    });
  } },
  { id: 'yoyo', label: 'Yo-yo tricks', ms: 5500, run(p, t) {
    grip(p, -2); p.lookX = 1; p.lookY = 1;
    if (t > 4200) { happy(p); p.lookY = 0; }
    front(p, (b, f) => {
      const len = Math.abs(Math.sin(t / 420)) * 10;
      const x = f.cx + 18 + (t > 2800 ? wave(t, 500, 7) : 0);
      line(b, f.cx + 16, f.top + 3, x, f.top + 3 + len, 'W');
      ball(b, x - 2, f.top + 3 + len, 'V');
    });
  } },
];
