// Commands Ferris acts out: one file of scenes per command.

import build from './cargo/build.js';
import run from './cargo/run.js';
import test from './cargo/test.js';
import check from './cargo/check.js';
import clippy from './cargo/clippy.js';
import clean from './cargo/clean.js';
import newScenes from './cargo/new.js';
import add from './cargo/add.js';
import remove from './cargo/remove.js';
import update from './cargo/update.js';
import doc from './cargo/doc.js';
import fmt from './cargo/fmt.js';
import publish from './cargo/publish.js';
import install from './cargo/install.js';
import bench from './cargo/bench.js';
import fix from './cargo/fix.js';
import search from './cargo/search.js';
import rustc from './cargo/rustc.js';
import rustup from './cargo/rustup.js';
import cargo from './cargo/cargo.js';
import git from './git.js';
import npm from './npm.js';
import task from './task.js';
import { hud, jobLabel } from './hud.js';

export { VERBS, jobLabel } from './hud.js';
export { RESULTS, result } from './results.js';

export const WORK = { build, run, test, check, clippy, clean, new: newScenes, add, remove, update, doc, fmt, publish, install, bench, fix, search, rustc, rustup, cargo, git, npm, task };

/** Which set of scenes a job draws from right now. */
export const kindOf = (job) => (job.phase === 'running' ? 'run' : WORK[job.kind] ? job.kind : 'cargo');

/** The animation for a job that is still running: scene number `variant` of its kind. */
export function working(job, variant = 0) {
  const kind = kindOf(job);
  const scene = WORK[kind][variant % WORK[kind].length];
  return { id: `job-${kind}-${scene.name}`, label: kind, ms: Infinity, run(p, t) {
    scene(p, t);
    const fraction = job.total && job.phase !== 'running' ? job.done / job.total : null;
    // the command may be over already; the verdict waits until the scene has had its time
    hud(p, t, { label: jobLabel({ ...job, state: 'running' }), fraction, color: job.phase === 'running' ? 'G' : 'O' });
  } };
}
