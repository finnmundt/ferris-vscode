// The real webview script on a fake page with a fake clock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CALM, SPECIALS, EVENTS, REACTIONS, WORK, RESULTS, DIZZY } from '../webview/animations/index.js';
import { Brain } from '../webview/brain.js';
import { openPage, job } from './page.mjs';

let page;
let log = []; // one entry per animation he started to show
const groups = {
  calm: CALM, special: SPECIALS, event: Object.values(EVENTS), click: [...REACTIONS, DIZZY], result: Object.values(RESULTS),
  scene: Object.entries(WORK).flatMap(([kind, list]) => list.map((scene) => ({ id: `${kind}/${scene.id}` }))),
};
const groupOf = (id) => Object.keys(groups).find((group) => groups[group].some((a) => a.id === id)) || id;
let started;
let brain; // the one on the current page
let look; // where he looks
const { pose } = Brain.prototype;
Brain.prototype.pose = function (...args) {
  if (this.anim && started !== this.since) log.push({ group: groupOf(this.anim.id), id: this.anim.id, at: page.now() });
  started = this.since;
  brain = this;
  const now = pose.apply(this, args);
  look = now.lookX;
  return now;
};
const ids = (group, from = 0) => log.slice(from).filter((e) => e.group === group).map((e) => e.id);
const happened = (id) => page.send({ type: 'event', id });
const run = (more) => page.send({ type: 'job', job: job('build', more) });

async function open(options, state) {
  page = await openPage(options);
  page.state(state);
  page.advance(3000);
  log = [];
}

test('mostly calm, with a special every 1 to 5 minutes, all over his box', async () => {
  await open();
  let [lo, hi] = [Infinity, -Infinity];
  page.advance(2 * 60 * 60000, () => {
    const { x } = page.at(2);
    [lo, hi] = [Math.min(lo, x), Math.max(hi, x)];
  });
  const specials = log.filter((e) => e.group === 'special');
  const gaps = specials.slice(1).map((e, i) => (e.at - specials[i].at) / 60000);
  assert.ok(specials.length >= 24 && specials.length <= 70, `${specials.length} specials in two hours`);
  assert.ok(Math.min(...gaps) >= 1, `shortest gap ${Math.min(...gaps)} min`);
  assert.ok(Math.max(...gaps) <= 5.5, `longest gap ${Math.max(...gaps)} min`);
  assert.ok(new Set(gaps.map((g) => Math.round(g * 2))).size > 3, 'the gaps are random');
  assert.equal(new Set(specials.map((e) => e.id)).size, specials.length, 'no repeats before the bag is empty');
  assert.equal(new Set(ids('calm')).size, CALM.length);
  assert.ok(hi - lo > 150, `only moved ${hi - lo}px`);
  assert.equal(page.elements.bubble.hidden, true, 'speech bubbles stay off until switched on');
});

test('speech bubbles can be switched on', async () => {
  await open({}, { bubbles: true });
  page.send({ type: 'do', action: 'greet' });
  page.advance(200);
  assert.equal(page.elements.bubble.hidden, false);
  assert.match(page.elements.bubble.textContent, /Ferris/);
});

test('a command that ends at once still gets a moment of work, then its result', async () => {
  await open();
  run({ kind: 'clean' });
  run({ kind: 'clean', state: 'ok' });
  page.advance(2000);
  assert.equal(log.length, 1);
  assert.equal(log[0].group, 'scene');
  page.advance(4000);
  assert.deepEqual(ids('result'), ['result-ok']);
  page.advance(25000); // possibly a stroll before the next idle
  assert.ok(ids('calm').length, 'he goes back to idling afterwards');
});

test('the scenes of a command take turns', async () => {
  await open();
  for (let id = 0; id < 5; id++) {
    run({ id });
    page.advance(6000);
    run({ id, state: 'ok' });
    page.advance(12000);
  }
  assert.deepEqual(ids('scene').sort(), WORK.build.map((s) => `build/${s.id}`).sort());
});

test('two commands at once: the newest is acted out, both get their verdict', async () => {
  await open();
  run({ id: 1, kind: 'build' });
  page.advance(1000);
  run({ id: 2, kind: 'test' });
  for (let i = 1; i < 20; i++) {
    run({ id: 1, kind: 'build', done: i, total: 20 });
    run({ id: 2, kind: 'test', done: i, total: 20 });
    page.advance(150);
  }
  assert.equal(ids('scene').length, 2, `progress must not restart scenes: ${ids('scene')}`);
  run({ id: 1, kind: 'build', state: 'ok' });
  page.advance(1000);
  assert.deepEqual(ids('result'), ['result-ok']);
  page.advance(5000);
  assert.equal(log.at(-1).id, ids('scene')[1], 'back to the command that still runs');
  run({ id: 2, kind: 'test', state: 'fail' });
  page.advance(5000);
  assert.deepEqual(ids('result'), ['result-ok', 'result-fail']);
});

test('closing the terminal of a running command ends its scene', async () => {
  await open();
  run();
  page.advance(1000);
  run({ state: 'gone' });
  page.advance(500);
  assert.notEqual(log.at(-1).group, 'scene');
  assert.deepEqual(ids('result'), []);
});

test('reactions play at once, one after the other', async () => {
  await open();
  happened('commit');
  page.advance(200);
  happened('errors');
  page.advance(1000);
  assert.deepEqual(ids('event'), ['commit'], 'the second one waits its turn');
  page.advance(8000);
  assert.deepEqual(ids('event'), ['commit', 'errors']);
});

test('a reaction waits for the verdict of a command', async () => {
  await open();
  run({ kind: 'check' });
  page.advance(500);
  happened('errors');
  happened('nod');
  page.advance(3000);
  assert.deepEqual(ids('event'), []);
  run({ kind: 'check', state: 'fail' });
  page.advance(12000);
  assert.deepEqual(ids('event'), ['errors'], 'the polite nod is dropped, not queued');
});

test('he dozes while you are away and wakes when you are back', async () => {
  await open();
  happened('dozing');
  page.advance(20 * 60000);
  assert.ok(log.every((e) => e.id === 'dozing'), 'no idling or specials while asleep');
  happened('wake');
  page.advance(40000);
  assert.deepEqual(ids('event'), ['dozing', 'wake']);
  assert.ok(ids('calm').length, 'back to idling');
});

test('a server that keeps running stops neither idling nor reactions, and still gets its verdict', async () => {
  await open();
  run({ kind: 'npm' });
  page.advance(60000);
  assert.ok(ids('calm').length > 2, 'he settled down');
  happened('commit');
  page.advance(12000); // he may have to finish a flight first
  assert.deepEqual(ids('event'), ['commit']);
  run({ kind: 'npm', state: 'ok' });
  page.advance(500);
  assert.deepEqual(ids('result'), ['result-ok']);
});

test('clicks: always a different reaction, two spin him, five make him dizzy', async () => {
  await open();
  for (let i = 0; i < REACTIONS.length - 1; i++) {
    page.mouse('pointerdown', 210, 490);
    page.mouse('pointerup', 210, 490);
    page.advance(3000);
  }
  assert.equal(new Set(ids('click')).size, REACTIONS.length - 1, ids('click').join());
  for (let i = 0; i < 5; i++) {
    page.mouse('pointerdown', 210, 490);
    page.mouse('pointerup', 210, 490);
    page.advance(150);
  }
  assert.ok(ids('click').includes('spin'));
  assert.equal(ids('click').at(-1), 'dizzy');
});

test('he leaves with the last terminal, also when he is in the air', async () => {
  await open();
  page.mouse('pointerdown', 210, 490);
  page.mouse('pointermove', 210, 200);
  page.advance(100);
  page.state({ hasTerminal: false });
  page.advance(6000);
  assert.equal(page.elements.ferris.hidden, true);
  assert.equal(page.elements.hit.hidden, true);
  page.state();
  page.advance(100);
  assert.equal(page.elements.ferris.hidden, false, 'and comes back with a new one');
});

test('he keeps his place and his next special when the view is rebuilt', async () => {
  await open({ saved: { spot: 0.2, specialAt: 1e12 + 90000 } }, { roam: false });
  assert.equal(page.at(2).x, 60);
  page.advance(80000);
  assert.deepEqual(ids('special'), []);
  assert.equal(page.saved().spot, 0.2);
  page.advance(25000);
  assert.equal(ids('special').length, 1);
  assert.ok(page.saved().specialAt > 1e12 + 90000);
});

test('a box that gets its size late or a new one leaves him where he was', async () => {
  page = await openPage({ width: 0, height: 0, saved: { spot: 0.7 } });
  page.state({ roam: false });
  page.advance(100);
  page.resize(300, 300);
  page.advance(3000);
  assert.equal(page.at(2).x, 210);
  page.resize(200, 300);
  assert.equal(brain.mode, 'anim');
  page.advance(100);
  assert.equal(page.at(2).x, 140);
});

test('with walking switched off he stays where he is', async () => {
  await open({}, { roam: false });
  const places = new Set();
  page.advance(55000, () => places.add(page.at(2).x));
  assert.equal(places.size, 1);
});

test('a nap lasts a minute, and a click startles him out of it', async () => {
  await open();
  page.send({ type: 'do', action: 'nap' });
  page.advance(50000);
  assert.equal(log.at(-1).id, 'sleep');
  page.mouse('pointerdown', 210, 490);
  page.mouse('pointerup', 210, 490);
  page.advance(100);
  assert.equal(log.at(-1).id, 'startle');
});

test('he looks at the pointer, also after he has moved', async () => {
  await open({}, { roam: false });
  brain.play({ ...CALM[0], ms: Infinity }, 1e12 + page.now());
  page.fire('pointermove', { clientX: 60 });
  page.advance(100);
  assert.equal(look, 0, 'only idles follow it');
  brain.play(CALM[0], 1e12 + page.now());
  page.advance(100);
  assert.equal(look, -1);
  page.resize(100, 500);
  page.advance(100);
  assert.equal(look, 0);
});

test('a program started by cargo run gets a while before he turns to other things', async () => {
  await open();
  run({ kind: 'run' });
  page.advance(20000); // a long compilation
  run({ kind: 'run', phase: 'running' });
  page.advance(11000);
  assert.equal(log.at(-1).group, 'scene');
  page.advance(2000);
  assert.notEqual(log.at(-1).group, 'scene');
});

test('a reaction that waited too long is dropped', async () => {
  await open();
  run({ kind: 'check' });
  page.advance(500);
  happened('commit');
  page.advance(25000);
  run({ kind: 'check', state: 'ok' });
  page.advance(8000);
  assert.deepEqual(ids('event'), []);
});

test('in the air: a command waits until he is down, and is forgotten if its terminal closes', async () => {
  for (const closed of [false, true]) {
    await open();
    brain.play(SPECIALS.find((a) => a.id === 'jetpack'), 1e12 + page.now());
    page.advance(3000);
    assert.ok(page.at(2).ground < 400);
    run();
    page.advance(100);
    if (closed) run({ state: 'gone' });
    page.advance(3000);
    assert.equal(ids('scene').length, closed ? 0 : 1);
  }
});

test('a press that outlives his leaving does not bring him back', async () => {
  await open();
  page.mouse('pointerdown', 210, 490);
  page.state({ hasTerminal: false });
  page.advance(3000);
  page.mouse('pointerup', 210, 490);
  page.advance(1000);
  assert.equal(page.elements.ferris.hidden, true);
});

test('messages he does not know are ignored', async () => {
  await open();
  for (const data of [null, 'state', {}, { type: 'constructor' }, { type: 'event', id: 'toString' }, { type: 'do', action: 'step' }, { type: 'job', job: { id: 1, kind: 'valueOf', state: 'running' } }]) page.send(data);
  page.advance(1000);
  assert.ok(log.every((e) => e.group === 'calm'));
});
