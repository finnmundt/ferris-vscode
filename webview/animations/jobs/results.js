// How he takes the outcome of a command.

import { W, GROUND, set, rect } from '../../sprite.js';
import { frame, front, happy, grip, claws } from '../kit.js';
import { hud } from './hud.js';

export const RESULTS = {
  ok: { id: 'result-ok', label: 'Success', ms: 3800, run(p, t) {
    happy(p);
    claws(p, -8 - frame(t, 200));
    p.dy = -Math.round(Math.abs(Math.sin(t / 190)) * 4);
    front(p, (b) => {
      for (let i = 0; i < 18; i++) set(b, (i * 23) % W, 18 + ((t / 40 + i * 17) % (GROUND - 20)), ['R', 'Y', 'G', 'B', 'V', 'P'][i % 6]);
    });
  } },
  fail: { id: 'result-fail', label: 'Failure', ms: 4600, run(p, t) {
    p.eyes = t < 1200 ? 'wide' : 'half';
    p.mouth = 'wavy'; p.bob = t < 1200 ? 0 : 2;
    p.clawL.y = t < 1200 ? -5 : 5; p.clawR.y = t < 1200 ? -5 : 5;
    front(p, (b, f) => {
      for (const [dx, w, dy] of [[-8, 16, 2], [-5, 9, 0], [-11, 22, 4]]) rect(b, f.cx + dx, f.top - 11 + dy, w, 3, 'N');
      for (let i = 0; i < 6; i++) rect(b, f.cx - 9 + i * 3 + (i % 2), f.top - 4 + ((t / 60 + i * 3) % 6), 1, 2, 'B');
    });
  } },
  stopped: { id: 'result-stopped', label: 'Stopped', ms: 2400, run(p, t) {
    // holds up a stop sign
    p.mouth = 'flat'; p.lookX = 1; grip(p, t < 200 ? -1 : -4);
    front(p, (b, f) => {
      const y = f.top - (t < 200 ? 7 : 10);
      rect(b, f.cx + 16, y + 4, 1, 9, 'N');
      for (const [x, w] of [[2, 5], [1, 7], [0, 9]]) rect(b, f.cx + 12 + x, y - 4 + x, w, 9 - x * 2, 'R');
      rect(b, f.cx + 13, y - 1, 7, 2, 'W');
    });
  } },
};

export function result(job) {
  const base = RESULTS[job.state] || RESULTS.stopped;
  return { ...base, run(p, t) {
    base.run(p, t);
    hud(p, t, job);
  } };
}
