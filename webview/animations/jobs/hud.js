// The progress bar and its label, drawn in pixels above Ferris.

import { rect, text, textWidth, W } from '../../sprite.js';
import { front } from '../kit.js';

/** Verb on the progress label, per kind. */
export const VERBS = {
  build: 'BUILD', run: 'RUN', test: 'TEST', check: 'CHECK', clippy: 'CLIPPY', clean: 'CLEAN', new: 'NEW', add: 'ADD',
  remove: 'REMOVE', update: 'UPDATE', doc: 'DOC', fmt: 'FMT', publish: 'PUBLISH', install: 'INSTALL', bench: 'BENCH',
  fix: 'FIX', search: 'SEARCH', rustc: 'RUSTC', rustup: 'RUSTUP', cargo: 'CARGO', git: 'GIT', npm: 'NPM', task: 'TASK',
};

/** Draws the bar over everything else. `fraction` is null as long as the end is not in sight. */
export function hud(p, t, { label, fraction, color = 'O' }) {
  front(p, (b) => {
    const wide = Math.max(textWidth(label) + 4, 36);
    const x = Math.floor((W - wide) / 2);
    const y = 4 + p.hudY;
    rect(b, x, y, wide, 13, '#1c1c1cee');
    text(b, label, Math.floor((W - textWidth(label)) / 2), y + 1, 'W');
    rect(b, x + 2, y + 8, wide - 4, 3, 'D');
    const room = wide - 4;
    if (fraction === null) {
      const at = Math.floor(t / 45) % (room + 8);
      for (let i = 0; i < 8; i++) if (at - i >= 0 && at - i < room) rect(b, x + 2 + at - i, y + 8, 1, 3, color);
    } else rect(b, x + 2, y + 8, Math.round(room * Math.min(1, Math.max(0, fraction))), 3, color);
  });
}

export function jobLabel(job) {
  const verb = VERBS[job.kind] || 'CARGO';
  if (job.state === 'ok') return job.kind === 'test' && job.passed ? `${job.passed} PASSED` : `${verb} OK`;
  if (job.state === 'fail') return job.kind === 'test' && job.failed ? `${job.failed} FAILED` : `${verb} FAIL`;
  if (job.state === 'stopped') return `${verb} STOP`;
  if (job.phase === 'running') return 'RUNNING';
  if (job.phase === 'download') return 'FETCHING';
  if (!job.total) return verb;
  const count = `${verb} ${job.done}/${job.total}`;
  return textWidth(count) + 4 <= W ? count : `${verb} ${Math.floor((job.done / job.total) * 100)}%`;
}
