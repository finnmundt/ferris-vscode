// The repertoire: how many there are, that they are all different, and that every picture is sound.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { W, H, GROUND, compose, defaultPose } from '../webview/sprite.js';
import { CALM, SPECIALS, EVENTS, REACTIONS, WORK, working } from '../webview/animations/index.js';
import { VERBS } from '../webview/animations/jobs/hud.js';
import { CATALOG, FILES, TOOLS, job, length } from '../dev/catalog.mjs';

const require = createRequire(import.meta.url);
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const RUST = Object.keys(WORK).filter((kind) => !TOOLS.includes(kind));

const picture = (anim, t) => {
  const pose = defaultPose();
  anim.run(pose, t);
  return compose(pose);
};
/** Every picture of an animation as he shows it, one string each. Throws on an unknown colour. */
const pictures = (anim) => {
  const seen = [];
  for (let t = 0; t < length(anim); t += 60) seen.push(picture(anim, t).join());
  return seen;
};

test('the size of the repertoire', () => {
  assert.equal(CALM.length, 30);
  assert.equal(SPECIALS.length, 70);
  assert.equal(REACTIONS.length, 30);
  assert.equal(Object.keys(EVENTS).length, 31);
  assert.deepEqual([RUST.length, ...new Set(RUST.map((kind) => WORK[kind].length))], [20, 5]);
  assert.deepEqual(TOOLS.map((kind) => WORK[kind].length), [1, 1, 1]);
  assert.deepEqual(Object.keys(WORK).sort(), Object.keys(VERBS).sort());
});

test('ids are unique, titles are there, no two animations look the same', () => {
  const ids = CATALOG.map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length, `twice: ${ids.filter((id, i) => ids.indexOf(id) !== i)}`);
  const looks = new Map();
  const bare = Object.entries(WORK).flatMap(([kind, list]) => list.map((scene) => ({ ...scene, id: `${kind}/${scene.id}` })));
  // scenes are compared without the progress bar, which would tell commands apart on its own
  for (const anim of [...CATALOG.filter((a) => !['rust', 'tool'].includes(a.category)).map((a) => a.anim), ...bare]) {
    assert.ok(anim.label, `${anim.id} has no title`);
    const all = pictures(anim);
    assert.ok(new Set(all).size > 1, `${anim.id} is a still image`);
    const look = all.join('|');
    assert.ok(!looks.has(look), `${anim.id} looks like ${looks.get(look)}`);
    looks.set(look, anim.id);
  }
});

test('every animation file is registered and imports only what it uses', () => {
  const registry = read('webview/animations/index.js') + read('webview/animations/jobs/index.js');
  for (const file of FILES) {
    assert.ok(registry.includes(`/${file.split('/').slice(-2).join('/')}'`) || registry.includes(`/${file.split('/').pop()}'`), `${file} is not imported`);
    const [, imports, code] = /^((?:\/\/.*\n|\n|import .*\n)*)([^]*)$/.exec(read(`webview/animations/${file}`));
    for (const name of imports.match(/(?<=import \{ ).*(?= \})/g).join(', ').split(', ')) {
      assert.match(code, new RegExp(`\\b${name}\\b`), `${file} does not use ${name}`);
    }
  }
});

test('every trigger has its animation and every animation its trigger', () => {
  const emitted = new Set();
  for (const name of Object.keys(require('../lib/triggers/index.js').GROUPS)) {
    const source = read(`lib/triggers/${name}.js`);
    const own = read(`webview/animations/events/${name}.js`);
    for (const id of Object.keys(EVENTS)) {
      if (!source.includes(`'${id}'`)) continue;
      emitted.add(id);
      assert.ok(own.includes(`id: '${id}'`), `${id} belongs into events/${name}.js`);
    }
  }
  assert.deepEqual([...emitted].sort(), Object.keys(EVENTS).sort());
});

test('reactions to VS Code are short', () => {
  for (const anim of Object.values(EVENTS)) if (!anim.stay) assert.ok(anim.ms <= 4000, `${anim.id} takes ${anim.ms} ms`);
});

test('calm idles stay calm: no flying, no bubbles, no hurry', () => {
  for (const anim of CALM) {
    assert.equal(anim.path, undefined, anim.id);
    assert.equal(anim.say, undefined, anim.id);
    assert.ok(anim.ms >= 5000, anim.id);
  }
});

test('answers to a click are short, specials take their time but not too much', () => {
  for (const anim of REACTIONS) assert.ok(anim.ms >= 600 && anim.ms <= 2000, `${anim.id} takes ${anim.ms} ms`);
  for (const anim of SPECIALS) assert.ok(anim.ms >= 3000 && anim.ms <= 8000, `${anim.id} takes ${anim.ms} ms`);
  const typical = SPECIALS.filter((anim) => anim.ms <= 6000);
  assert.ok(typical.length > SPECIALS.length / 2, `only ${typical.length} specials last 3 to 6 s`);
});

test('what he does right at a wall fits beside it: nothing further than 21 pixels from his middle', () => {
  for (const anim of [...CALM, ...REACTIONS]) {
    for (let t = 0; t < anim.ms; t += 60) {
      const far = picture(anim, t).reduce((most, pixel, i) => (pixel ? Math.max(most, Math.abs((i % W) - (W - 1) / 2)) : most), 0);
      assert.ok(far <= 21, `${anim.id} reaches ${far} pixels at ${t} ms`);
    }
  }
});

test('flight paths stay inside the box and come back down', () => {
  for (const anim of SPECIALS.filter((a) => a.path)) {
    for (let u = 0; u <= 1; u += 0.005) {
      const { x, y } = anim.path(u);
      assert.ok(x >= -0.001 && x <= 1.001 && y >= -0.001 && y <= 1.001, `${anim.id} at ${u}: ${x}, ${y}`);
    }
    assert.ok(Math.abs(anim.path(1).y) < 0.01, `${anim.id} ends in the air`);
  }
});

test('Ferris stands on the ground line', () => {
  const rows = [...compose(defaultPose())].map((c, i) => (c ? Math.floor(i / W) : -1));
  assert.equal(compose(defaultPose()).length, W * H);
  assert.equal(Math.max(...rows), GROUND - 1);
});

test('the working scene does not give away the verdict', () => {
  assert.deepEqual(picture(working(job('clean', { state: 'ok' })), 500), picture(working(job('clean')), 500));
});
