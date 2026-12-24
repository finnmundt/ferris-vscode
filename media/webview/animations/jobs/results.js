// How he takes the outcome of a command.

import { rect, set, GROUND, W } from '../../sprite.js';
import { front, frame, happy } from '../kit.js';

import { hud, jobLabel } from './hud.js';

export const RESULTS = {
  ok: { id: 'result-ok', label: 'Success', ms: 3800, run(p, t) {
    happy(p);
    p.clawL.y = -8 - frame(t, 200); p.clawR.y = -8 - frame(t, 200);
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
    p.mouth = 'flat'; p.lookY = t > 800 ? -1 : 0;
    p.clawL.y = t < 1400 ? -3 : 0; p.clawR.y = t < 1400 ? -3 : 0;
  } },
};

export function result(job) {
  const base = RESULTS[job.state] || RESULTS.stopped;
  const color = job.state === 'ok' ? 'G' : job.state === 'fail' ? 'R' : 'N';
  return { ...base, run(p, t) {
    base.run(p, t);
    hud(p, t, { label: jobLabel(job), fraction: 1, color });
  } };
}
