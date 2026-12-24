// Waves, dances and acrobatics.

import { GROUND, CLAW_OPEN, rect, art, line, text } from '../../sprite.js';
import { frame, wave, part, ramp, arc, front, back, happy, claws, bothClaws, squash, dots, spark, floaters } from '../kit.js';
import { NOTE } from '../props.js';

const POMPOM = ['.Y.Y.Y.', 'Y.YYY.V', '.YVYYY.', 'YYYYYVY', '.YYVYY.', 'V.YYY.Y', '.Y.Y.Y.'];

const turned = (rows) => [...rows[0]].map((_, x) => rows.map((row) => row[x]).reverse().join(''));
const TUMBLING = [CLAW_OPEN];
while (TUMBLING.length < 4) TUMBLING.push(turned(TUMBLING.at(-1)));

export default [
  { id: 'wave', label: 'Waving too hard', ms: 4400, say: 'Hi! I\'m Ferris!', run(p, t) {
    // so hard that the claw flies off, goes once around him and clicks back into place
    const u = ramp(t, 1500, 3100);
    happy(p);
    p.clawR.y = -8 + wave(t, t < 900 ? 420 : 220, 2);
    if (u === 0) return;
    p.clawR.y = -8;
    if (u === 1) {
      if (t < 3500) front(p, (b, f) => { for (const [x, y] of [[9, -8], [25, -8], [17, -13]]) spark(b, f.cx + x, f.top + y); });
      return;
    }
    const angle = u * Math.PI * 2;
    p.clawR.hidden = true;
    p.eyes = 'wide'; p.mouth = 'open'; p.lookX = Math.round(Math.cos(angle));
    (Math.sin(angle) > 0 ? front : back)(p, (b, f) => {
      art(b, TUMBLING[frame(t, 90, 4)], f.cx - 4 + Math.cos(angle) * 17, f.top - 11 + Math.sin(angle) * 5);
      dots(b, 7, ['W'], (i) => { const a = Math.max(0, angle - 0.6 - i * 0.18); return [f.cx + Math.cos(a) * 17, f.top - 7 + Math.sin(a) * 5]; });
    });
  } },
  { id: 'cheer', label: 'Cheering with pompoms', ms: 4000, say: '0 warnings!!', run(p, t) {
    const beat = frame(t, 400, 5);
    const jump = beat > 2;
    happy(p);
    p.clawL.y = jump || beat === 0 ? -9 : 2;
    p.clawR.y = jump || beat === 1 ? -9 : 2;
    p.clawL.x = p.clawR.x = beat === 2 ? 5 : 0;
    p.dx = beat < 2 ? 2 - beat * 4 : 0;
    if (jump) { p.dy = arc(((t % 2000) - 1200) / 800, 11); p.legs = p.dy < -2 ? 'tuck' : 'stand'; }
    front(p, (b, f) => {
      art(b, POMPOM, f.cx - 20 + p.clawL.x, f.top + p.clawL.y, { flip: frame(t, 100) });
      art(b, POMPOM, f.cx + 13 - p.clawR.x, f.top + p.clawR.y, { flip: !frame(t, 100) });
    });
  } },
  { id: 'dance', label: 'Dancing', ms: 4000, run(p, t) {
    const beat = frame(t, 320, 4);
    p.dx = [-2, 0, 2, 0][beat];
    p.bob = beat % 2;
    p.clawL.y = beat < 2 ? -8 : 1;
    p.clawR.y = beat < 2 ? 1 : -8;
    p.legs = beat % 2 ? 'walk0' : 'walk1';
    p.eyes = 'happy';
    floaters(p, t, NOTE, { spread: 34 });
  } },
  { id: 'hop', label: 'Jumping in puddles', ms: 4200, run(p, t) {
    const n = Math.floor(t / 1050);
    const u = part(t, 1050);
    p.dy = arc((u - 0.25) / 0.45, 6 + n * 4);
    p.bob = u < 0.25 ? 2 : 0;
    p.legs = p.dy < -2 ? 'tuck' : 'stand';
    claws(p, p.dy < -2 ? -7 : 0);
    if (u > 0.6) happy(p);
    front(p, (b, f) => {
      rect(b, f.cx - 17, GROUND - 1, 34, 2, 'B');
      rect(b, f.cx - 9 + wave(t, 900, 3), GROUND - 1, 6, 1, 'W');
      const splash = ramp(u, 0.7, 1);
      if (!splash) return;
      dots(b, 16 + n * 8, ['B', 'B', 'W'], (i) => {
        const far = 13 + ((i * 3.7) % (6 + n * 3)) * splash;
        return [f.cx + (i % 2 ? far : -far), GROUND - 2 - Math.sin(splash * Math.PI) * (4 + ((i * 5) % (8 + n * 6)))];
      });
    });
  } },
  { id: 'backflip', label: 'Backflip for the jury', ms: 4600, say: 'watch this', run(p, t) {
    const u = ramp(t, 600, 1700);
    p.dy = arc(u, 20);
    p.turn = -Math.floor(ramp(u, 0.2, 0.8) * 8);
    p.legs = p.dy < 0 ? 'tuck' : 'stand';
    if (t < 600) p.bob = Math.min(3, Math.floor(t / 150));
    if (t < 1700) return;
    if (t < 1950) return squash(p, 0.25);
    happy(p);
    bothClaws(p, 0, t < 2400 ? -8 : -2);
    if (t < 2400) return;
    back(p, (b, f) => {
      ['10', '9', '10'].forEach((points, i) => {
        const x = f.cx - 19 + i * 13;
        const y = f.top - 13 + Math.round(12 * (1 - ramp(t, 2400 + i * 350, 2600 + i * 350))) + (i === 1 ? -2 : 0);
        line(b, x + 5, y + 8, x + 5, f.top + 4, 'C');
        rect(b, x, y, 11, 9, 'W');
        text(b, points, x + (points.length > 1 ? 2 : 4), y + 2, 'E');
      });
    });
  } },
  { id: 'cartwheel', label: 'Cartwheels', ms: 5000,
    path: (u) => ({ x: u < 0.5 ? u * 2 : 2 - u * 2, y: Math.abs(Math.sin(u * Math.PI * 10)) * 0.08 }),
    run(p, t) {
      p.turn = t > 4800 ? 0 : (t < 2500 ? 1 : -1) * Math.floor(t / 160);
      p.dy = [0, -11, 3, -11][Math.abs(p.turn) % 4]; // whatever is lowest rolls along the ground
      p.legs = 'tuck';
      happy(p);
    } },
];
