// Nothing may be cut off: not at the sides, not at the top, not below the ground, not behind the progress bar.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { jobLabel } from '../webview/animations/jobs/hud.js';
import { textWidth, W } from '../webview/sprite.js';
import { CATALOG, job } from '../dev/catalog.mjs';

// Something enters or leaves here, so it has to cross the edge.
const CROSSES = {
  mail: ['top', 'the plane flies in'],
  ufo: ['top', 'the saucer leaves'],
  push: ['top', 'the crate flies off to the remote'],
  crown: ['right', 'the subject walks in'],
  snail: ['right', 'the snail crawls through'],
  babycrab: ['right', 'the little one comes running'],
  pull: ['right', 'the crate is pulled in'],
  shaken: ['left right', 'what he carried flies out'],
  mothership: ['top', 'the saucer comes down'],
  platform: ['right', 'he runs on inside the wall'],
  portals: ['top', 'he falls in from above'],
  penguin: ['left right', 'the ice goes by'],
  catkeyboard: ['left', 'the cat walks in'],
  moonlanding: ['top', 'the lander comes down'],
  meteor: ['right top', 'the meteor falls in'],
  crossing: ['left right', 'the crabs walk through'],
  'build/conveyor': ['left', 'the belt goes on'],
  'add/plusmagnet': ['left', 'the crate is drawn in'],
  'remove/toss': ['right', 'the crate is thrown away'],
  'publish/rocket': ['right', 'the rocket leaves'],
  'publish/pigeon': ['right', 'the pigeon leaves'],
};
const BAR = 17; // the progress bar ends above this row
const CUT = 50; // from this row on a picture is below the box

/** The animations on a copy of the page that reports every single pixel drawn, also outside the picture. */
async function instrumented() {
  const dir = mkdtempSync(join(tmpdir(), 'ferris-'));
  for (const part of ['webview', 'dev/catalog.mjs']) cpSync(new URL(`../${part}`, import.meta.url), join(dir, part), { recursive: true });
  const file = join(dir, 'webview/sprite.js');
  const source = readFileSync(file, 'utf8');
  const line = '  y = Math.round(y);\n';
  assert.ok(source.includes(line), 'set() looks different now');
  writeFileSync(file, source.replace(line, `${line}  globalThis.drawn?.(x, y, color);\n`));
  try {
    const load = (path) => import(pathToFileURL(join(dir, path)));
    return { ...(await load('webview/sprite.js')), ...(await load('dev/catalog.mjs')), ...(await load('webview/animations/index.js')) };
  } finally {
    rmSync(dir, { recursive: true });
  }
}

test('nothing is cut off at the edges unless it enters or leaves', async () => {
  const copy = await instrumented();
  // without the bar, which would paint over whatever is behind it
  const bare = Object.fromEntries(Object.entries(copy.WORK).flatMap(([kind, list]) => list.map((scene) => [`${kind}/${scene.id}`, scene])));
  const found = {};
  for (const { id, anim } of copy.CATALOG) {
    const sides = new Set();
    let clip;
    globalThis.drawn = (x, y, color) => {
      if (color === null) return;
      if (x < 0) sides.add('left');
      else if (x >= W) sides.add('right');
      else if (y < 0) sides.add('top');
      else if (y >= CUT && !clip) sides.add('below');
      else if (bare[id] && y < BAR) sides.add('bar');
    };
    for (let t = 0; t < copy.length(anim); t += 60) {
      const pose = copy.defaultPose();
      (bare[id] || anim).run(pose, t, bare[id] && copy.job('build'));
      clip = pose.clip; // sinks into the ground on purpose
      copy.compose(pose);
    }
    if (sides.size) found[id] = [...sides].sort().join(' ');
  }
  delete globalThis.drawn;
  const allowed = Object.fromEntries(Object.entries(CROSSES).map(([id, [sides]]) => [id, sides]));
  assert.deepEqual(found, allowed);
});

test('the progress bar fits, however many crates there are', () => {
  for (const { kind } of CATALOG.filter((a) => a.id.includes('/')).map(({ id }) => ({ kind: id.split('/')[0] }))) {
    for (const [done, total] of [[0, 1], [99, 100], [1000, 1200], [12345, 67890]]) {
      for (const room of [W, 60]) {
        const label = jobLabel(job(kind, { done, total }), room);
        assert.ok(textWidth(label) + 4 <= room, label);
      }
    }
    for (const state of ['ok', 'fail', 'stopped']) {
      const label = jobLabel(job(kind, { state, passed: 12345, failed: 12345 }));
      assert.ok(textWidth(label) + 4 <= W, label);
    }
  }
  assert.equal(jobLabel(job('install', { done: 1000, total: 1200 })), 'INSTALL 83%');
});
