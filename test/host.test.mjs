// The extension side: commands, progress, triggers, manifest. None of it needs a running VS Code.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { jobLabel } from '../webview/animations/jobs/hud.js';
import { EVENTS } from '../webview/animations/index.js';
import { job as newJob } from './page.mjs';

const require = createRequire(import.meta.url);
const { parseCommand, progressReader, stateFor } = require('../lib/parse.js');

test('git commits, pushes, conflicts and branch switches are told apart', () => {
  const { changes } = require('../lib/triggers/git.js');
  const at = (more) => ({ branch: 'main', commit: 'a', upstream: true, ahead: 0, behind: 0, conflicts: 0, ...more });
  assert.deepEqual(changes(at(), at({ commit: 'b', ahead: 1 })), ['commit']);
  assert.deepEqual(changes(at({ upstream: false }), at({ upstream: false, commit: 'b', parents: ['a'] })), ['commit']);
  assert.deepEqual(changes(at({ ahead: 2 }), at()), ['push']);
  assert.deepEqual(changes(at({ upstream: false }), at()), ['push']);
  assert.deepEqual(changes(at({ behind: 1 }), at({ commit: 'b' })), ['pull']);
  assert.deepEqual(changes(at({ ahead: 1, behind: 1 }), at({ commit: 'b', ahead: 2 })), ['pull'], 'with a merge commit');
  assert.deepEqual(changes(at(), at({ commit: 'b', age: 3600000 })), ['pull'], 'without a fetch before');
  assert.deepEqual(changes(at(), at({ commit: 'b', age: 1000 })), [], 'committed and pushed at once');
  assert.deepEqual(changes(at({ ahead: 1 }), at({ commit: 'b', ahead: 1, age: 3600000 })), [], 'amended');
  assert.deepEqual(changes(at(), at({ branch: 'topic', commit: 'b' })), ['branch']);
  assert.deepEqual(changes(at(), at({ conflicts: 2 })), ['conflict']);
  assert.deepEqual(changes(at({ conflicts: 2 }), at({ conflicts: 1 })), []);
  assert.deepEqual(changes(at({ conflicts: 1 }), at()), ['conflictSolved']);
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

test('what is kept while he is hidden leaves out the polite reactions', () => {
  const { createHeld, FLEETING } = require('../lib/held.js');
  assert.deepEqual([...FLEETING].sort(), Object.values(EVENTS).filter((e) => e.polite).map((e) => e.id).sort());
  const held = createHeld();
  for (const id of ['commit', ...FLEETING]) held.add({ id });
  assert.deepEqual(held.take().map((m) => m.id), ['commit']);
});

test('no output and no command line keeps the parser busy', () => {
  const size = 200000;
  const outputs = ['\u2028', ' ', '\t', '\x1b[', '\x1b]', 'Building [', 'Running `', 'Compiling ', '\r'].map((part) => part.repeat(size / part.length));
  const lines = ['A=1 ', 'sudo ', '-c ', ';', ' '].map((part) => part.repeat(size / part.length));
  const started = performance.now();
  for (const output of outputs) for (const end of ['', '\n']) progressReader(newJob('build'))(output + end);
  for (const line of lines) for (const program of ['', 'cargo ']) parseCommand(program + line);
  assert.ok(performance.now() - started < 1000, `${performance.now() - started} ms`);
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
