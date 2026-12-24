// Things that leave the ground. Most use `path(u)`: x 0 left..1 right, y 0 floor..1 top.

import { W, GROUND, set, rect, art, line } from '../../sprite.js';
import { frame, wave, clamp01, front, back, happy, aside, steps, flail, grip, claws, dots } from '../kit.js';

const BALLOON = ['.RRRR.', 'RRWRRR', 'RWRRRR', 'RRRRRR', 'RRRRRR', '.RRRR.', '..RR..'];
const FLAME = ['YWWY', 'YYYY', 'RYYR', '.RYR', '.RR.', '..R.'];
const PLANE = ['W......', 'WWW....', '.WWWWWW', '..NWW..', '...W...'];
const SAUCER = ['......BBBB......', '....BBWWBBBB....', '..NNNNNNNNNNNN..', 'NNYNNYNNYNNYNNNN', '..DDDDDDDDDDDD..'];
const TELESCOPE = ['........WWN', '......WWWWN', '....WWWWWN.', '.NNWWWWN...', 'NNNWWN.....', '.NNN.......', '...C.......', '..CCC......', '..C.C......', '.C...C.....', '.C...C.....'];

export default [
  { id: 'balloon', label: 'Floating with a balloon', ms: 7000,
    path: (u) => ({ x: 0.5 + 0.3 * Math.sin(u * Math.PI * 2), y: u > 0.15 && u < 0.9 ? Math.sin(((u - 0.15) / 0.75) * Math.PI) * 0.7 : 0 }),
    run(p, t) {
    const lift = t > 1100 && t < 6300 ? -5 : 0;
    p.legs = lift < 0 ? (frame(t, 250) ? 'flail0' : 'flail1') : 'stand';
    grip(p, -6);
    p.mouth = lift < -4 ? 'open' : 'smile';
    front(p, (b, f) => {
      const x = f.cx + 15 + wave(t, 1400, 2);
      line(b, f.cx + 16, f.top - 2, x + 3, f.top - 9, 'N');
      art(b, BALLOON, x, f.top - 16);
    });
  } },
  { id: 'jetpack', label: 'Jetpack flight', ms: 7000, say: 'wheee, lift-off!',
    path: (u) => ({ x: 0.5 + 0.48 * Math.sin(u * Math.PI * 3), y: Math.sin(u * Math.PI) * 0.85 }),
    run(p, t) {
      happy(p);
      p.legs = 'tuck';
      claws(p, -4 + wave(t, 500, 2));
      back(p, (b, f) => {
        for (const x of [-12, 9]) {
          rect(b, f.cx + x, f.top - 3, 4, 13, 'N'); rect(b, f.cx + x + 1, f.top - 4, 2, 1, 'R');
        }
      });
      front(p, (b, f) => { for (const x of [-12, 9]) art(b, FLAME.slice(frame(t, 90)), f.cx + x, f.top + 10); });
    } },
  { id: 'parachute', label: 'Parachute jump', ms: 7600,
    path: (u) => ({ x: clamp01(0.12 + u * 0.76 + Math.sin(u * 14) * 0.07), y: u < 0.12 ? u / 0.12 : 1 - (u - 0.12) / 0.88 }),
    run(p, t) {
      if (t < 900) { p.eyes = 'wide'; p.mouth = 'open'; claws(p, -8); return; }
      happy(p);
      flail(p, t, 300);
      claws(p, -6, false);
      front(p, (b, f) => {
        const y = f.top - 20;
        [4, 8, 10, 12, 13, 13].forEach((half, row) => {
          for (let x = -half; x < half; x++) set(b, f.cx + x, y - 1 + row, Math.floor((x + 13) / 5) % 2 ? 'W' : 'R');
        });
        line(b, f.cx - 13, y + 5, f.cx - 15, f.top - 4, 'N');
        line(b, f.cx + 12, y + 5, f.cx + 14, f.top - 4, 'N');
      });
    } },
  { id: 'trampoline', label: 'Trampoline', ms: 6000, say: 'higher!',
    path: (u) => ({ x: 0.5 + 0.3 * Math.sin(u * Math.PI * 2), y: Math.abs(Math.sin(u * Math.PI * 6)) * (0.2 + 0.6 * u) * (u > 0.95 ? 0 : 1) }),
    run(p, t) {
      happy(p);
      const high = frame(t, 500);
      claws(p, high ? -8 : 0);
      p.legs = high ? 'tuck' : 'stand';
      front(p, (b, f) => {
        rect(b, f.cx - 15, GROUND - 1, 30, 1, 'B');
        for (const x of [-15, 14]) rect(b, f.cx + x, GROUND - 1, 1, 3, 'N');
      });
    } },
  { id: 'fireworks', label: 'Fireworks', ms: 6500, run(p, t) {
    p.lookY = -1;
    p.mouth = 'open';
    claws(p, frame(t, 600) ? -8 : -2);
    back(p, (b) => {
      for (let i = 0; i < 4; i++) {
        const u = ((t + i * 500) % 1800) / 1800;
        const x = 11 + ((i * 17 + Math.floor((t + i * 500) / 1800) * 13) % 42);
        if (u < 0.35) rect(b, x, 34 - u * 70, 1, 3, 'Y');
        else {
          const r = (u - 0.35) * 16;
          dots(b, 12, [['R', 'Y'], ['G', 'W'], ['B', 'W'], ['P', 'V']][i], (k) => [x + Math.cos((k / 12) * 6.283) * r, 10 + i * 2 + Math.sin((k / 12) * 6.283) * r]);
        }
      }
    });
  } },
  { id: 'paperplane', label: 'Paper plane chase', ms: 6500,
    path: (u) => ({ x: u < 0.2 ? 0.1 : clamp01(0.1 + (u - 0.2) * 1.15), y: 0 }),
    run(p, t) {
      if (t < 1300) { grip(p, -7); p.lookX = 1; }
      else { steps(p, t, 120); p.lookX = 1; p.lookY = -1; p.mouth = 'open'; claws(p, -3); }
      front(p, (b, f) => art(b, PLANE, f.cx + (t < 1300 ? 14 : 18 + wave(t, 900, 5)), f.top - 6 + wave(t, 700, 4)));
    } },
  { id: 'ufo', label: 'Abducted!', ms: 8000, say: 'put me down, aliens',
    path: (u) => ({ x: 0.5 + 0.25 * Math.sin(u * Math.PI * 2), y: u > 0.25 && u < 0.8 ? Math.sin(((u - 0.25) / 0.55) * Math.PI) * 0.75 : 0 }),
    run(p, t) {
      p.lookY = -1;
      p.eyes = 'wide';
      p.mouth = 'open';
      const beamed = t > 1700 && t < 6400;
      if (beamed) { flail(p, t, 130); claws(p, -6 + wave(t, 500, 3)); }
      if (t > 6600) happy(p);
      const leaving = Math.max(0, (t - 6600) / 40);
      if (leaving < 14) {
        back(p, (b, f) => {
          if (!beamed) return;
          for (let y = 9; y < GROUND; y++) {
            const half = 6 + (y - 9) / 3;
            for (let x = -half; x < half; x++) if ((Math.round(x) + y + frame(t, 120)) % 3 === 0) set(b, f.cx + x, y, '#7fe7ff66');
          }
        });
        front(p, (b, f) => art(b, SAUCER, f.cx - 8, 3 + wave(t, 700, 2) - leaving));
      }
    } },
  { id: 'levitate', label: 'Meditating', ms: 8000,
    path: (u) => ({ x: 0.5, y: Math.sin(clamp01((u - 0.1) / 0.8) * Math.PI) * 0.45 + (u > 0.1 && u < 0.9 ? Math.sin(u * 40) * 0.015 : 0) }),
    run(p, t) {
      p.eyes = 'closed'; p.mouth = 'smile'; p.legs = 'tuck';
      claws(p, 3, false);
      back(p, (b, f) => {
        dots(b, 16, ['V', 'B', 'W'], (i) => [f.cx + Math.cos(t / 900 + (i * 6.283) / 16) * 23, f.top + 4 + Math.sin(t / 900 + (i * 6.283) / 16) * 12]);
      });
    } },
  { id: 'telescope', label: 'Stargazing', ms: 8000, run(p, t) {
    aside(p, 9); p.lookY = -1;
    if (t > 5000) { p.eyes = 'star'; p.mouth = 'open'; }
    back(p, (b) => {
      for (let i = 0; i < 18; i++) if (t > i * 150 && frame(t + i * 230, 500, 4)) set(b, (i * 23) % W, (i * 13) % 26, i % 4 ? 'W' : 'Y');
      if (t > 5000 && t < 6200) { const u = (t - 5000) / 1200; line(b, 4 + u * 46, 2 + u * 14, 10 + u * 46, 4 + u * 14, 'Y'); }
    });
    front(p, (b, f) => art(b, TELESCOPE, f.cx + 15, GROUND - 11));
  } },
];
