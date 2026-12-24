// The progress bar and its label, drawn in pixels above Ferris.

import { rect, text, textWidth, W } from '../../sprite.js';
import { front, clamp01 } from '../kit.js';

/** Verb on the progress label, per kind. */
export const VERBS = {
  build: 'BUILD', run: 'RUN', test: 'TEST', check: 'CHECK', clippy: 'CLIPPY', clean: 'CLEAN', new: 'NEW', add: 'ADD',
  remove: 'REMOVE', update: 'UPDATE', doc: 'DOC', fmt: 'FMT', publish: 'PUBLISH', install: 'INSTALL', bench: 'BENCH',
  fix: 'FIX', search: 'SEARCH', rustc: 'RUSTC', rustup: 'RUSTUP', cargo: 'CARGO', git: 'GIT', npm: 'NPM', task: 'TASK',
};

const COLORS = { ok: 'G', fail: 'R', stopped: 'N' };

/** Draws the bar of a command over everything else, inside the box as far as it fits. */
export function hud(p, t, job) {
  const running = job.state === 'running';
  const started = job.phase === 'running'; // the program itself: nobody knows how long that takes
  const color = COLORS[job.state] || (started ? 'G' : 'O');
  front(p, (b) => {
    const { left, right, top } = p.seen;
    const label = jobLabel(job, right - left);
    const wide = Math.max(textWidth(label) + 4, 36);
    const x = Math.max(left, Math.min(Math.floor((W - wide) / 2), right - wide));
    const y = Math.max(4, top + 1);
    rect(b, x, y, wide, 13, '#1c1c1cee');
    text(b, label, x + Math.floor((wide - textWidth(label)) / 2), y + 1, 'W');
    rect(b, x + 2, y + 8, wide - 4, 3, 'D');
    const room = wide - 4;
    if (!running) rect(b, x + 2, y + 8, room, 3, color);
    else if (job.total && !started) rect(b, x + 2, y + 8, Math.round(room * clamp01(job.done / job.total)), 3, color);
    else {
      const at = Math.floor(t / 45) % (room + 8);
      for (let i = 0; i < 8; i++) if (at - i >= 0 && at - i < room) rect(b, x + 2 + at - i, y + 8, 1, 3, color);
    }
  });
}

/** What the bar says, in at most `room` pixels. */
export function jobLabel(job, room = W) {
  const verb = VERBS[job.kind] || 'CARGO';
  if (job.state === 'ok') return job.kind === 'test' && job.passed ? `${job.passed} PASSED` : `${verb} OK`;
  if (job.state === 'fail') return job.kind === 'test' && job.failed ? `${job.failed} FAILED` : `${verb} FAIL`;
  if (job.state === 'stopped') return `${verb} STOP`;
  if (job.phase === 'running') return 'RUNNING';
  if (job.phase === 'download') return 'FETCHING';
  if (!job.total) return verb;
  const count = `${verb} ${job.done}/${job.total}`;
  return textWidth(count) + 4 <= room ? count : `${verb} ${Math.floor((job.done / job.total) * 100)}%`;
}
