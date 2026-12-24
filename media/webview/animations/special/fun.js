// Games, tricks and showing off.

import { art, rect, set, line, GROUND } from '../../sprite.js';
import { front, back, frame, wave, clamp01, arc, happy, bothClaws, ball, hat, confetti, sparkles } from '../kit.js';
import { HEART } from '../props.js';

const PARTY = ['...Y...', '...V...', '..VYV..', '..VVV..', '.VYVYV.', '.VVVVV.'];
const SHADES = ['DDDDDDDDDDDDDDDD', 'DWDDDD....DWDDDD', '.DDDD......DDDD.'];
const TOPHAT = ['.DDDDDD.', '.DDDDDD.', '.DDDDDD.', '.RRRRRR.', 'DDDDDDDD'];
const CAMERA = ['..DD......', 'DDDDDDDDDD', 'DNNDDDDDRD', 'DNDDBBDDDD', 'DDDBBBBDDD', 'DDDDBBDDDD', 'DDDDDDDDDD'];
const MAGNET = ['RRRRRRR', 'RR...RR', 'RR...RR', 'NN...NN'];

export default [
  { id: 'bubbles', label: 'Blowing bubbles', ms: 4500, run(p, t) {
    p.mouth = 'open';
    p.eyes = frame(t, 1500) ? 'happy' : 'open';
    front(p, (b, f) => {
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
    p.clawL.y += frame(t, 250);
    p.clawR.y += frame(t + 250, 250);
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
    else { p.dy = -arc((t - 2900) / 500, 4); p.dy = Math.min(0, arc((t - 2900) / 500, 6)); p.eyes = 'happy'; p.mouth = 'grin'; }
  } },
  { id: 'party', label: 'Party time', ms: 4200, say: 'release day!', run(p, t) {
    hat(p, PARTY);
    confetti(p, t);
    bothClaws(p, 0, frame(t, 250) ? -8 : -3, true);
    p.eyes = 'happy';
    p.mouth = 'grin';
    p.dy = arc((t % 500) / 500, 3);
  } },
  { id: 'shades', label: 'Being cool', ms: 3800, say: 'memory safe. very cool.', run(p, t) {
    const y = Math.min(4, Math.round(t / 120) - 8);
    p.mouth = 'grin';
    p.clawL.y = 2;
    p.clawR.y = -4;
    p.clawR.open = false;
    front(p, (b, f) => art(b, SHADES, f.cx - 8, f.top + y));
  } },
  { id: 'magic', label: 'Top hat trick', ms: 4600, run(p, t) {
    const off = t > 1400 && t < 3400;
    if (off) {
      p.clawR.y = -5;
      p.eyes = 'happy';
      front(p, (b, f) => {
        art(b, ['RRRRRRRR', '.DDDDDD.', '.DDDDDD.', '.DDDDDD.'], f.cx + 12, f.top);
        art(b, HEART, f.cx + 14, f.top - 6 - frame(t, 250) * 2);
      });
    } else hat(p, TOPHAT);
    if (off) sparkles(p, t, 5);
  } },
  { id: 'selfie', label: 'Taking a selfie', ms: 3600, say: 'say "cheese"... or "cargo"', run(p, t) {
    p.clawL.y = -2;
    p.clawL.x = -1;
    p.lookX = -1;
    p.eyes = 'happy';
    p.mouth = 'tongue';
    front(p, (b, f) => {
      art(b, CAMERA, f.cx - 26, f.top - 4);
      if (t > 2200 && t < 2450) for (let i = 0; i < 60; i++) set(b, f.cx - 26 + ((i * 7) % 24), f.top - 12 + ((i * 11) % 22), 'W');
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
      for (let i = 0; i < 3; i++) line(b, 8 + i * 24, 0, 8 + i * 24 + wave(t + i * 400, 1600, 14), GROUND - 1, ['#ff4fd855', '#4fd8ff55', '#ffe14f55'][i]);
    });
  } },
  { id: 'magnet', label: 'Magnet mishap', ms: 6000, run(p, t) {
    p.clawR.y = -5; p.clawR.open = false; p.lookX = 1;
    const stuck = t > 2600;
    if (stuck) { p.eyes = 'wide'; p.mouth = 'wavy'; p.dx = wave(t, 150, 1); }
    front(p, (b, f) => {
      art(b, MAGNET, f.cx + 13, f.top - 9);
      for (let i = 0; i < 6; i++) {
        const u = clamp01((t - 400 - i * 300) / 900);
        const x = (i % 2 ? 2 : 60) + u * (f.cx + 14 + (i % 3) * 2 - (i % 2 ? 2 : 60));
        rect(b, x, GROUND - 2 - u * (GROUND - 2 - (f.top - 4 + i)), 3, 2, i % 2 ? 'N' : 'D');
      }
    });
  } },
  { id: 'yoyo', label: 'Yo-yo tricks', ms: 5500, run(p, t) {
    p.clawR.y = -2; p.clawR.open = false; p.lookX = 1; p.lookY = 1;
    if (t > 4200) { happy(p); p.lookY = 0; }
    front(p, (b, f) => {
      const len = Math.abs(Math.sin(t / 420)) * 10;
      const x = f.cx + 18 + (t > 2800 ? wave(t, 500, 7) : 0);
      line(b, f.cx + 16, f.top + 3, x, f.top + 3 + len, 'W');
      ball(b, x - 2, f.top + 3 + len, 'V');
    });
  } },
];
