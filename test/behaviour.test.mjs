// Runs the real behaviour engine (main.js) against a fake page and a fake clock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CALM, SPECIALS, EVENTS, WORK } from '../media/webview/animations/index.js';

let clock = 0;
let frame;
const listeners = {};
const posted = [];
const element = () => ({
  style: {}, hidden: false, textContent: '', offsetWidth: 80, offsetHeight: 16,
  classList: { add() {}, remove() {} }, addEventListener() {}, setPointerCapture() {},
  getContext: () => ({ fillRect() {}, clearRect() {}, set fillStyle(_) {} }),
});
const elements = { ferris: element(), hit: element(), bubble: element() };
globalThis.document = { getElementById: (id) => elements[id], addEventListener() {}, body: { classList: { toggle() {} } } };
globalThis.window = { innerWidth: 300, innerHeight: 500, devicePixelRatio: 1, addEventListener: (type, fn) => (listeners[type] = fn) };
globalThis.requestAnimationFrame = (fn) => (frame = fn);
globalThis.acquireVsCodeApi = () => ({ getState: () => undefined, setState() {}, postMessage: (m) => posted.push(m) });
Object.defineProperty(globalThis, 'performance', { value: { now: () => clock }, configurable: true });
Date.now = () => 1_000_000 + clock;

const log = []; // one entry per animation that started
for (const [group, list] of [['special', SPECIALS], ['calm', CALM], ['event', Object.values(EVENTS)]]) {
  for (const anim of list) {
    const run = anim.run;
    let last = Infinity;
    anim.run = (pose, t) => {
      if (t < last) log.push({ group, id: anim.id, at: clock });
      last = t;
      run(pose, t);
    };
  }
}
await import('../media/webview/main.js');

const send = (data) => listeners.message({ data });
const xs = [];
let bubbleShown = false;
function advance(ms, step = 200) {
  for (const end = clock + ms; clock < end; ) {
    clock += step;
    frame(clock);
    bubbleShown ||= !elements.bubble.hidden;
    const m = /translate\((-?\d+)px/.exec(elements.ferris.style.transform || '');
    if (m) xs.push(Number(m[1]));
  }
}

send({ type: 'state', hasTerminal: true, size: 2, roam: true, bubbles: false });

test('mostly calm, with a special every 1 to 5 minutes', () => {
  advance(2 * 60 * 60000);
  const specials = log.filter((e) => e.group === 'special');
  const gaps = specials.slice(1).map((e, i) => (e.at - specials[i].at) / 60000);
  assert.ok(specials.length >= 24 && specials.length <= 70, `${specials.length} specials in two hours`);
  assert.ok(Math.min(...gaps) >= 1, `shortest gap ${Math.min(...gaps)} min`);
  assert.ok(Math.max(...gaps) <= 5.5, `longest gap ${Math.max(...gaps)} min`);
  assert.ok(new Set(gaps.map((g) => Math.round(g * 2))).size > 3, 'the gaps are random');
  assert.equal(new Set(specials.map((e) => e.id)).size, specials.length, 'no repeats before the bag is empty');
  assert.ok(new Set(log.filter((e) => e.group === 'calm').map((e) => e.id)).size >= 10);
});

test('he uses the width of his box', () => {
  assert.ok(Math.max(...xs) - Math.min(...xs) > 150, `only moved ${Math.max(...xs) - Math.min(...xs)}px`);
});

test('speech bubbles stay off until switched on', () => {
  assert.equal(bubbleShown, false);
});

test('a command that ends at once still gets a moment of work, then its result', () => {
  const job = { id: 7, kind: 'clean', state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0 };
  send({ type: 'job', job });
  send({ type: 'job', job: { ...job, state: 'ok' } });
  const before = log.length;
  advance(2000, 50);
  assert.equal(log.length, before, 'calm or special animations must not cut in');
  advance(25000, 50); // the verdict, then possibly a stroll, then the next idle
  assert.ok(log.length > before, 'he goes back to idling afterwards');
});

test('the scenes of a command take turns', () => {
  const seen = [];
  WORK.build.forEach((scene, i) => {
    WORK.build[i] = (pose, t) => {
      if (seen.at(-1) !== i) seen.push(i);
      scene(pose, t);
    };
  });
  for (let n = 0; n < 5; n++) {
    const job = { id: 100 + n, kind: 'build', state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0 };
    send({ type: 'job', job });
    advance(6000, 50);
    send({ type: 'job', job: { ...job, state: 'ok' } });
    advance(12000, 50);
  }
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3, 4], `scenes played: ${seen}`);
});

const happened = (id) => send({ type: 'event', id });
const played = (since) => log.slice(since).filter((e) => e.group === 'event').map((e) => e.id);

test('reactions play at once, one after the other', () => {
  advance(30000);
  const start = log.length;
  happened('commit');
  advance(200, 50);
  happened('errors');
  advance(1000, 50);
  assert.deepEqual(played(start), ['commit'], 'the second one waits its turn');
  advance(8000, 50);
  assert.deepEqual(played(start), ['commit', 'errors']);
});

test('a reaction waits for the verdict of a command', () => {
  const job = { id: 200, kind: 'check', state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0 };
  send({ type: 'job', job });
  advance(500, 50);
  const start = log.length;
  happened('errors');
  happened('nod');
  advance(3000, 50);
  assert.deepEqual(played(start), []);
  send({ type: 'job', job: { ...job, state: 'fail' } });
  advance(12000, 50);
  assert.deepEqual(played(start), ['errors'], 'the polite nod is dropped, not queued');
});

test('he dozes while you are away and wakes when you are back', () => {
  advance(30000);
  const start = log.length;
  happened('dozing');
  advance(20 * 60000);
  assert.ok(log.slice(start).every((e) => e.id === 'dozing'), 'no idling or specials while asleep');
  happened('wake');
  advance(8000, 50);
  assert.deepEqual(played(start), ['dozing', 'wake']);
  advance(40000); // he may take a stroll before the next idle
  assert.ok(log.slice(start).some((e) => e.group === 'calm'), 'back to idling');
});

test('a server that keeps running does not block reactions', () => {
  const job = { id: 300, kind: 'npm', state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0 };
  send({ type: 'job', job });
  advance(20000, 100);
  const start = log.length;
  happened('commit');
  advance(200, 50);
  assert.deepEqual(played(start), ['commit']);
  send({ type: 'job', job: { ...job, state: 'ok' } });
  advance(12000, 100);
});

test('he leaves with the terminal', () => {
  send({ type: 'state', hasTerminal: false, size: 2, roam: true, bubbles: false });
  advance(1000);
  assert.equal(elements.ferris.hidden, true);
});
