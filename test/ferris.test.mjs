import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { W, H, GROUND, compose, defaultPose } from '../media/webview/sprite.js';
import { CALM, SPECIALS, EVENTS, REACTIONS, DIZZY, DRAGGED, LANDING, WALK, VERBS, WORK, working, result, jobLabel } from '../media/webview/animations/index.js';

const require = createRequire(import.meta.url);
const { parseCommand, progressReader, stateFor } = require('../lib/parse.js');

const TOOLS = ['git', 'npm', 'task']; // one scene each; every other kind is cargo's and has five
const CARGO = Object.keys(VERBS).filter((kind) => !TOOLS.includes(kind));
const newJob = (kind, more) => ({ id: 1, kind, state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0, ...more });
const jobAnims = [
  ...Object.keys(VERBS).flatMap((kind) => WORK[kind].map((_, i) => working(newJob(kind), i))),
  ...['ok', 'fail', 'stopped'].map((state) => result(newJob('build', { state }))),
];
const all = [...CALM, ...SPECIALS, ...Object.values(EVENTS), ...REACTIONS, DIZZY, DRAGGED, LANDING, WALK, ...jobAnims];

const frames = (anim) => {
  const ms = Number.isFinite(anim.ms) ? anim.ms : 4000;
  const seen = new Set();
  for (let t = 0; t < ms; t += 50) {
    const pose = defaultPose();
    anim.run(pose, t);
    const buf = compose(pose);
    assert.equal(buf.length, W * H);
    for (const c of buf) if (c) assert.match(c, /^#[0-9a-f]{6}([0-9a-f]{2})?$/i, `${anim.id}: ${c}`);
    seen.add(buf.join());
  }
  return seen;
};

test('the repertoire: 10+ calm idles and 71 specials, all different', () => {
  assert.ok(CALM.length >= 10, `calm: ${CALM.length}`);
  assert.equal(SPECIALS.length, 71);
  const ids = [...CALM, ...SPECIALS, ...Object.values(EVENTS), ...REACTIONS].map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate id');
  assert.equal(new Set(SPECIALS.map((a) => [...frames(a)].join('|'))).size, SPECIALS.length, 'two specials look identical');
});

test('every animation file is registered', () => {
  const root = new URL('../media/webview/animations/', import.meta.url);
  const registry = readFileSync(new URL('index.js', root), 'utf8') + readFileSync(new URL('jobs/index.js', root), 'utf8');
  for (const dir of ['special', 'events', 'jobs/cargo']) {
    for (const file of readdirSync(new URL(`${dir}/`, root))) assert.ok(registry.includes(`/${file}'`), `${dir}/${file} is not imported`);
  }
});

test('every trigger has its animation and every animation its trigger', () => {
  const root = new URL('../lib/triggers/', import.meta.url);
  const emitted = new Set();
  for (const name of require('../lib/triggers/index.js').FILES) {
    const source = readFileSync(new URL(`${name}.js`, root), 'utf8');
    // ids reach emit() directly, through report(), or as the git subcommand
    for (const id of Object.keys(EVENTS)) if (source.includes(`'${id}'`)) emitted.add(id);
    assert.ok(readFileSync(new URL(`../media/webview/animations/events/${name}.js`, import.meta.url), 'utf8').length, name);
  }
  assert.deepEqual([...emitted].sort(), Object.keys(EVENTS).sort());
});

test('reactions to VS Code are short', () => {
  for (const anim of Object.values(EVENTS)) if (!anim.stay) assert.ok(anim.ms <= 4000, `${anim.id} takes ${anim.ms} ms`);
});

test('git commits, pushes, conflicts and branch switches are told apart', () => {
  const { changes } = require('../lib/triggers/git.js');
  const at = (more) => ({ branch: 'main', commit: 'a', upstream: true, ahead: 0, behind: 0, conflicts: 0, ...more });
  assert.deepEqual(changes(at(), at({ commit: 'b', ahead: 1 })), ['commit']);
  assert.deepEqual(changes(at({ upstream: false }), at({ upstream: false, commit: 'b', parents: ['a'] })), ['commit']);
  assert.deepEqual(changes(at({ ahead: 2 }), at()), ['push']);
  assert.deepEqual(changes(at({ upstream: false }), at()), ['push']);
  assert.deepEqual(changes(at({ behind: 1 }), at({ commit: 'b' })), [], 'a pull is not a commit');
  assert.deepEqual(changes(at(), at({ branch: 'topic', commit: 'b' })), ['branch']);
  assert.deepEqual(changes(at(), at({ conflicts: 2 })), ['conflict']);
  assert.deepEqual(changes(at(), at({ behind: 3 })), [], 'a fetch is nothing');
});

test('risky Rust and big pastes are spotted in the editor', () => {
  const { risky, bigInsert } = require('../lib/triggers/editing.js');
  for (const text of ['    unsafe', 'let x = y.unwrap()', 'y.unwrap(', 'todo!()']) assert.ok(risky(text), text);
  for (const text of ['unsafely', 'not_unsafe', 'unwrap_or(', 'todo']) assert.ok(!risky(text), text);
  const change = (lines, replaced = 0) => ({ text: 'x\n'.repeat(lines), range: { start: { line: 0 }, end: { line: replaced } } });
  assert.ok(bigInsert([change(40)]));
  assert.ok(!bigInsert([change(5)]));
  assert.ok(!bigInsert([change(200, 200)]), 'reformatting a file is not a paste');
  assert.ok(!bigInsert([change(40), change(1)]));
});

test('every command has five scenes of its own, all different', () => {
  assert.deepEqual(Object.keys(WORK).sort(), Object.keys(VERBS).sort());
  for (const kind of TOOLS) assert.equal(WORK[kind].length, 1, kind);
  const looks = new Map();
  for (const kind of CARGO) {
    assert.equal(WORK[kind].length, 5, kind);
    WORK[kind].forEach((scene, i) => {
      // compare the scenes without the progress bar, which would tell commands apart on its own
      const bare = { id: `${kind}-${scene.name}`, ms: Infinity, run: scene };
      const shot = [...frames(bare)].join('|');
      assert.ok(!looks.has(shot), `${bare.id} looks like ${looks.get(shot)}`);
      looks.set(shot, bare.id);
      assert.ok(frames(working(newJob(kind), i)).size > 1);
    });
  }
  assert.equal(looks.size, 100);
});

test('every animation renders and actually moves', () => {
  for (const anim of all) assert.ok(frames(anim).size > 1, `${anim.id} is a still image`);
});

test('calm idles stay calm: no flying, no bubbles', () => {
  for (const anim of CALM) {
    assert.equal(anim.path, undefined, anim.id);
    assert.equal(anim.say, undefined, anim.id);
    assert.ok(anim.ms >= 5000, anim.id);
  }
});

test('flight paths stay inside the view and come back down', () => {
  for (const anim of SPECIALS.filter((a) => a.path)) {
    for (let u = 0; u <= 1; u += 0.005) {
      const { x, y } = anim.path(u);
      assert.ok(x >= -0.001 && x <= 1.001 && y >= -0.02 && y <= 1.001, `${anim.id} at ${u}: ${x}, ${y}`);
    }
    assert.ok(Math.abs(anim.path(1).y) < 0.01, `${anim.id} ends in the air`);
  }
});

test('Ferris stands on the ground line', () => {
  const rows = compose(defaultPose()).map((c, i) => (c ? Math.floor(i / W) : -1));
  assert.equal(Math.max(...rows), GROUND - 1);
});

test('cargo commands are recognised', () => {
  const kind = (line) => parseCommand(line)?.kind ?? null;
  for (const sub of ['build', 'run', 'test', 'check', 'clippy', 'clean', 'new', 'add', 'remove', 'update', 'doc', 'fmt', 'publish', 'install', 'bench', 'fix', 'search']) {
    assert.equal(kind(`cargo ${sub}`), sub);
  }
  assert.equal(kind('cargo b --release'), 'build');
  assert.equal(kind('cargo +nightly --color always test -- --nocapture'), 'test');
  assert.equal(kind('RUSTFLAGS="-Dwarnings" cargo clippy'), 'clippy');
  assert.equal(kind('cd app && ~/.cargo/bin/cargo init'), 'new');
  assert.equal(kind('cargo clean && cargo build'), 'build');
  assert.equal(kind('rustc main.rs'), 'rustc');
  assert.equal(kind('rustup update'), 'rustup');
  assert.equal(kind('cargo --version'), 'cargo');
  assert.equal(kind('echo cargo build'), null);
  assert.equal(kind('ls -la'), null);
});

test('git and npm commands are recognised, and cargo wins in a chain', () => {
  assert.deepEqual(parseCommand('git -C app status'), { kind: 'git', sub: 'status' });
  assert.deepEqual(parseCommand('git commit -m "x"'), { kind: 'git', sub: 'commit', quiet: true });
  assert.equal(parseCommand('git add . && git push').quiet, true);
  assert.equal(parseCommand('npm run dev').kind, 'npm');
  assert.equal(parseCommand('npx vite').kind, 'npm');
  assert.equal(parseCommand('cargo build && git push').kind, 'build');
});

test('progress is read from cargo output', () => {
  const job = newJob('run');
  const feed = progressReader(job);
  feed('\x1b[1m\x1b[92m    Updating\x1b[0m index\r\n\x1b[1m Downloaded\x1b[0m serde v1.0\r\n');
  assert.equal(job.phase, 'download');
  feed('\x1b[1m\x1b[92m   Compiling\x1b[0m serde v1.0\r\n\x1b[1m\x1b[96m    Building\x1b[0m [=====>     ] 12/40: serde\r');
  assert.deepEqual([job.done, job.total, job.phase], [12, 40, '']);
  assert.equal(jobLabel(job), 'RUN 12/40');
  feed('     Runn');
  feed('ing `target/debug/demo`\r\n');
  assert.equal(job.phase, 'running');
});

test('test results are added up once', () => {
  const job = newJob('test');
  const feed = progressReader(job);
  feed('test result: ok. 3 passed; 0 fail');
  feed('ed; 0 ignored\r\n');
  feed('test result: FAILED. 1 passed; 2 failed; 0 ignored\r\n');
  // libtest colours the verdict and resets with ESC ( B
  feed('test result: \x1b[32mok\x1b(B\x1b[m. 2 passed; 0 failed\r\n');
  feed('more output\r\n');
  assert.deepEqual([job.passed, job.failed], [6, 2]);
  assert.equal(jobLabel({ ...job, state: 'fail' }), '2 FAILED');
});

test('the working scene does not give away the verdict', () => {
  const picture = (job) => {
    const pose = defaultPose();
    working(job).run(pose, 500);
    return compose(pose).join();
  };
  assert.equal(picture(newJob('clean', { state: 'ok' })), picture(newJob('clean')));
});

test('reactions missed while he was hidden are kept briefly', () => {
  const { createHeld } = require('../lib/held.js');
  let clock = 0;
  const held = createHeld(() => clock);
  held.add({ id: 'commit' });
  clock = 3 * 60000;
  for (const id of ['push', 'errors', 'push', 'branch', 'created']) held.add({ id });
  assert.deepEqual(held.take().map((m) => m.id), ['push', 'branch', 'created']);
  assert.deepEqual(held.take(), []);
});

test('exit codes', () => {
  assert.deepEqual([0, 101, 130, undefined].map(stateFor), ['ok', 'fail', 'stopped', 'stopped']);
});

test('the manifest matches the code', () => {
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
  const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const source = read('lib/commands.js');
  for (const { command } of manifest.contributes.commands) {
    const name = command.replace('ferris.', '');
    const registered = name.startsWith('size.') ? source.includes(`${name.slice(5)}:`) : source.includes(`command('${name}'`);
    assert.ok(registered, command);
  }
  assert.equal(manifest.contributes.configuration.properties['ferris.speechBubbles'].default, false);
  assert.equal(manifest.contributes.viewsContainers, undefined);
  assert.ok(read('lib/view.js').includes(`'${manifest.contributes.views.explorer[0].id}'`));
});
