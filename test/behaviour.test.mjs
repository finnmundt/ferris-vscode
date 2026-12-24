// The real webview script on a fake page with a fake clock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CALM, SPECIALS, EVENTS, REACTIONS, WORK, RESULTS } from '../webview/animations/index.js';
import { hud } from '../webview/animations/jobs/hud.js';
import { Brain } from '../webview/brain.js';
import { W, compose, defaultPose } from '../webview/sprite.js';
import { openPage, job } from './page.mjs';

let page;
let log = []; // one entry per animation he started to show
const groups = {
  calm: CALM, special: SPECIALS, event: Object.values(EVENTS), click: REACTIONS, result: Object.values(RESULTS),
  scene: Object.entries(WORK).flatMap(([kind, list]) => list.map((scene) => ({ id: `${kind}/${scene.id}` }))),
};
const groupOf = (id) => Object.keys(groups).find((group) => groups[group].some((a) => a.id === id)) || id;
let shown = [];
let brain; // the one on the current page
let look; // where he looks
const { pose } = Brain.prototype;
Brain.prototype.pose = function (...args) {
  if (this.anim && (shown[0] !== this.anim || shown[1] !== this.since)) log.push({ group: groupOf(this.anim.id), id: this.anim.id, at: page.now() });
  shown = [this.anim, this.since];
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
  page.advance(1000);
  assert.deepEqual(ids('result'), ['result-ok']);
});

test('clicks: always a different reaction, two spin him, five make him dizzy', async () => {
  await open();
  brain.specialAt = Infinity; // a click while he sleeps would startle him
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
  assert.equal(log.at(-1).id, 'dizzy');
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
  brain.play(CALM[0], 1e12 + page.now());
  page.fire('pointermove', { clientX: 150 });
  page.advance(100);
  assert.equal(look, -1);
  page.resize(200, 500);
  page.advance(100);
  assert.equal(page.at(2).x, 140);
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

test('a view rebuilt while a program runs does not keep him busy with it', async () => {
  page = await openPage();
  page.state({ jobs: [job('run', { phase: 'running' })] });
  page.advance(3000);
  log = [];
  page.advance(20000);
  assert.notEqual(log.at(-1).group, 'scene');
  happened('commit');
  page.advance(12000);
  assert.deepEqual(ids('event'), ['commit']);
});

test('he turns away from a command that is silent for a minute, and back when it gets further', async () => {
  await open({}, { roam: false });
  run({ total: 90, done: 1 });
  page.advance(50000);
  run({ total: 90, done: 2 });
  page.advance(59000);
  assert.equal(log.at(-1).group, 'scene');
  page.advance(2000);
  assert.notEqual(log.at(-1).group, 'scene');
  run({ total: 90, done: 3 });
  page.advance(20000);
  assert.equal(log.at(-1).group, 'scene');
  run({ state: 'ok' });
  page.advance(1000);
  assert.deepEqual(ids('result'), ['result-ok']);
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

// ---------- carrying, shaking, throwing ----------

/** Holds him and moves the pointer along `path(t)` (px from where it took hold) for `ms`, 60 times a second. */
function carry(ms, path, from = [210, 480]) {
  page.mouse('pointerdown', ...from);
  for (let t = 0; t <= ms; t += 16) {
    const [x, y] = path(t);
    page.mouse('pointermove', from[0] + x, from[1] + y);
    page.advance(16);
  }
  return (then = [0, 0]) => page.mouse('pointerup', from[0] + then[0], from[1] + then[1]);
}
const zigzag = (t, period, amp) => amp * Math.sin((t / period) * 2 * Math.PI);

test('shaking him sideways or up and down makes him dizzy', async () => {
  for (const path of [(t) => [zigzag(t, 260, 40), -100], (t) => [0, -100 + zigzag(t, 260, 40)]]) {
    await open();
    const release = carry(1500, path);
    assert.ok(log.some((e) => e.id === 'shaken'), log.map((e) => e.id).join());
    release();
    page.advance(3000);
    assert.ok(log.some((e) => e.id === 'dizzy'), 'dizzy after a soft drop');
  }
});

test('carrying him around is not shaking', async () => {
  const still = (t) => [Math.min(t / 5, 80), -60];
  const wander = (t) => [zigzag(t, 1600, 90), -100 + zigzag(t, 2300, 60)]; // slowly to and fro
  const tremble = (t) => [t / 30 + zigzag(t, 120, 3), -80 + zigzag(t, 90, 3)];
  const correct = (t) => [t < 200 ? t / 2 : t < 350 ? 100 - (t - 200) / 3 : 50, -90]; // too far, and back
  for (const path of [still, wander, tremble, correct]) {
    await open();
    carry(4000, path)();
    page.advance(3000);
    assert.ok(log.every((e) => !['shaken', 'dizzy'].includes(e.id)), log.map((e) => e.id).join());
  }
});

test('he calms down when the shaking stops', async () => {
  await open();
  const release = carry(5000, (t) => [t < 1200 ? zigzag(t, 260, 40) : 0, -30]);
  assert.deepEqual(log.map((e) => e.id).filter((id, i, all) => id !== all[i - 1]), ['dragged', 'shaken', 'dragged']);
  release();
  page.advance(3000);
  assert.ok(!log.some((e) => e.id === 'dizzy'));
});

test('a throw ends softly, hard or dizzy, depending on how hard he hits', async () => {
  const thrown = async (height, speed) => {
    await open();
    carry(400, (t) => [Math.max(0, t - 300) * speed, -height])([100 * speed, -height]);
    page.advance(3000);
    return ['landing', 'thud', 'dizzy'].find((id) => log.some((e) => e.id === id));
  };
  assert.equal(await thrown(40, 0), 'landing');
  assert.equal(await thrown(150, 0), 'thud');
  assert.equal(await thrown(400, 0), 'dizzy');
  assert.equal(await thrown(40, -1.1), 'dizzy', 'against the wall');
});

test('he flies the way he was thrown, equally far at 60 and 120 Hz', async () => {
  const thrown = async (fps, x, y) => {
    await open({ width: 900, height: 400 });
    page.fps = fps;
    const from = [630, 380];
    carry(400, (t) => [Math.max(0, t - 320) * x, -100 - Math.max(0, t - 320) * y], from)([80 * x, -100 - 80 * y]);
    const start = page.at(2);
    const thrownAt = page.now();
    let [top, ms, last] = [start.ground, 0, start];
    page.advance(3000, () => {
      const at = page.at(2);
      if (at.x !== last.x || at.ground !== last.ground) ms = page.now() - thrownAt;
      last = at;
      top = Math.min(top, at.ground);
    });
    return { along: last.x - start.x, rise: start.ground - top, ms };
  };
  const left = await thrown(60, -0.4, 0.4);
  assert.ok(left.along < -100, JSON.stringify(left));
  assert.ok(left.rise > 30, JSON.stringify(left));
  assert.deepEqual(await thrown(60, 0.4, -0.4).then(({ along, rise }) => [along > 50, rise]), [true, 0], 'to the right and down');
  const fast = await thrown(120, -0.4, 0.4);
  assert.ok(Math.abs(fast.along - left.along) <= 6 && Math.abs(fast.rise - left.rise) <= 4 && Math.abs(fast.ms - left.ms) < 60, JSON.stringify([left, fast]));
});

test('holding still and letting go with a tremble is no throw', async () => {
  await open({ width: 900 });
  const from = [630, 480];
  carry(1000, () => [0, 0], from);
  page.mouse('pointermove', 640, 480);
  page.advance(500);
  const { x } = page.at(2);
  page.mouse('pointermove', 642, 480);
  page.advance(8);
  page.mouse('pointermove', 645, 480);
  page.mouse('pointerup', 645, 480);
  page.advance(3000);
  assert.ok(Math.abs(page.at(2).x - x - 5) < 8, `slid from ${x} to ${page.at(2).x}`);
});

test('carried around he stays inside the box, and he can be caught in the air', async () => {
  await open();
  page.mouse('pointerdown', 210, 480);
  for (const [x, y] of [[-500, 480], [900, 480], [210, -900], [210, 2000]]) {
    page.mouse('pointermove', x, y);
    page.advance(20);
    const at = page.at(2);
    assert.ok(at.x >= 42 && at.x <= 258 && at.ground >= 44 && at.ground <= 496, `${x},${y}: ${JSON.stringify(at)}`);
  }
  page.mouse('pointermove', 210, 200);
  page.mouse('pointerup', 210, 200);
  page.advance(100);
  const falling = page.at(2);
  page.mouse('pointerdown', falling.x, falling.ground - 20);
  page.advance(1000);
  assert.ok(Math.abs(page.at(2).ground - falling.ground) < 4, 'held where he was caught');
  page.mouse('pointermove', falling.x + 10, falling.ground - 20);
  page.advance(20);
  assert.ok(Math.abs(page.at(2).x - falling.x - 10) < 3, 'without a jump');
});

test('a second finger changes nothing', async () => {
  await open();
  page.mouse('pointerdown', 210, 480);
  page.mouse('pointermove', 210, 300);
  const second = { pointerId: 2 };
  page.mouse('pointerdown', 200, 300, second);
  page.mouse('pointermove', 150, 250, second);
  page.mouse('pointerup', 150, 250, second);
  page.mouse('pointermove', 210, 290);
  page.advance(20);
  const { x, ground } = page.at(2);
  assert.ok(x === 210 && ground < 496, 'still held by the first');
  page.mouse('pointerup', 210, 290);
  page.advance(3000);
  assert.equal(page.at(2).ground, 496);
});

test('making the box a little wider does not make him jump, also when he made room for a prop', async () => {
  for (const variant of [0, 1, 2, 3, 4]) {
    await open({ saved: { spot: 0.95 } }, { roam: false });
    const wall = page.at(2).x;
    for (let id = 1; id <= variant + 1; id++) {
      run({ id });
      page.advance(5000);
      if (id <= variant) run({ id, state: 'gone' });
    }
    const before = page.at(2).x;
    assert.ok(before <= wall);
    page.resize(303, 500);
    assert.ok(Math.abs(page.at(2).x - before) <= 4, `${before} to ${page.at(2).x}`);
  }
});

test('he is let go when the pointer gets lost', async () => {
  const lost = [
    () => page.mouse('pointercancel', 210, 300),
    () => page.mouse('lostpointercapture', 210, 300),
    () => page.fire('blur'),
    () => page.mouse('pointermove', 210, 290, { buttons: 0 }),
  ];
  for (const lose of lost) {
    await open();
    carry(200, () => [0, -180]);
    lose();
    page.advance(3000);
    assert.equal(page.at(2).ground, 496, String(lose));
  }
});

test('resizing the box in mid-flight keeps him inside', async () => {
  await open();
  carry(300, (t) => [-t / 2, -t])([-150, -300]);
  page.advance(50);
  page.resize(170, 90);
  const at = page.at(2);
  assert.ok(at.x >= 42 && at.x <= 128, `x ${at.x}`);
  assert.ok(at.ground >= 44 && at.ground <= 86, `ground ${at.ground}`);
  page.advance(4000);
  assert.equal(page.at(2).ground, 86);
});

test('shaken dizzy he recovers before he shows how a command went', async () => {
  await open();
  run();
  page.advance(5000);
  const release = carry(1500, (t) => [zigzag(t, 260, 40), -100]);
  run({ state: 'ok' });
  release();
  page.advance(6000);
  const [dizzy, verdict] = ['dizzy', 'result-ok'].map((id) => log.find((e) => e.id === id)?.at);
  assert.ok(verdict - dizzy > 2000, `${verdict} - ${dizzy}`);
});

test('a command that starts while he is carried is acted out once he is down', async () => {
  await open();
  const release = carry(500, () => [0, -100]);
  run();
  page.advance(1000);
  assert.deepEqual(ids('scene'), []);
  release();
  page.advance(3000);
  assert.equal(ids('scene').length, 1);
});

// ---------- how little he costs ----------

/** Wake-ups and new pictures per second over the next `seconds`. */
function load(seconds) {
  const before = { ...page.wakes, draws: page.draws() };
  page.advance(seconds * 1000);
  return { frames: (page.wakes.frame - before.frame) / seconds, timers: (page.wakes.timer - before.timer) / seconds, draws: (page.draws() - before.draws) / seconds };
}

test('at rest he wakes up only when the picture changes', async () => {
  await open({}, { roam: false });
  page.advance(100);
  const { frames, timers, draws } = load(50);
  assert.equal(frames, 0, 'no loop');
  assert.ok(timers < 5, `${timers} wake-ups per second`);
  assert.ok(timers < draws + 0.5, `${timers} wake-ups for ${draws} pictures per second`);
});

test('out of sight nothing runs, and he goes on when he is back', async () => {
  await open();
  run({ kind: 'check' });
  page.advance(1000);
  page.document.hidden = true;
  page.fire('visibilitychange');
  assert.equal(page.waiting(), 0);
  run({ kind: 'check', state: 'ok' });
  happened('commit');
  assert.equal(page.waiting(), 0, 'messages do not wake him either');
  page.advance(60000);
  page.document.hidden = false;
  page.fire('visibilitychange');
  page.advance(100);
  assert.deepEqual(ids('result'), ['result-ok']);
});

test('a folded view and an empty one need nothing', async () => {
  await open();
  page.resize(300, 0);
  assert.equal(page.waiting(), 0);
  page.resize(300, 500);
  assert.notEqual(page.waiting(), 0);
  page.state({ hasTerminal: false });
  page.advance(3000);
  assert.equal(page.elements.ferris.hidden, true);
  assert.equal(page.waiting(), 0);
});

test('while another window has the focus he sits still, but still reacts', async () => {
  await open();
  page.send({ type: 'focus', focused: false });
  const away = load(20 * 60);
  assert.ok(away.timers < 0.6 && away.frames === 0, JSON.stringify(away));
  happened('commit');
  page.advance(100);
  assert.deepEqual(ids('event'), ['commit']);
  page.advance(5000);
  page.send({ type: 'focus', focused: true });
  page.advance(30000);
  assert.ok(ids('calm').length, 'awake again');
  assert.deepEqual(ids('special'), [], 'but no special the moment you are back');
});

test('reduced motion: he never moves through the box, and shows at most a picture per second', async () => {
  page = await openPage();
  page.classes.add('vscode-reduce-motion');
  page.state();
  page.advance(100);
  const { x, ground } = page.at(2);
  assert.equal(ground, 496, 'he is there at once');
  const calm = load(10 * 60);
  assert.equal(page.wakes.frame, 0);
  assert.ok(calm.timers < 0.6, JSON.stringify(calm));
  page.send({ type: 'do', action: 'trick' });
  assert.ok(load(6).draws <= 1.5);
  assert.equal(page.wakes.frame, 0);
  assert.deepEqual(page.at(2), { x, ground });
});

test('the progress bar stays inside the box', async () => {
  for (const [width, height, size] of [[170, 90, 2], [300, 150, 5], [300, 400, 1]]) {
    for (const spot of [0, 1]) {
      page = await openPage({ width, height, saved: { spot } });
      page.state({ size, roam: false });
      page.advance(3000);
      run();
      run({ done: 1000, total: 1200 }); // the label gets longer while he is standing there
      page.advance(1500);
      const { left, right, top } = brain.pose(1e12 + page.now()).seen;
      const pose = { ...defaultPose(), gone: true, seen: { left, right, top } };
      hud(pose, 0, job('build', { done: 1000, total: 1200 }));
      const drawn = [...compose(pose)].flatMap((color, i) => (color ? [[i % W, Math.floor(i / W)]] : []));
      const [columns, rows] = [drawn.map(([x]) => x), drawn.map(([, y]) => y)];
      const where = `${width}x${height} at ${size}, spot ${spot}: ${Math.min(...columns)}..${Math.max(...columns)} of ${left}..${right}`;
      assert.ok(Math.min(...columns) >= left && Math.min(...rows) > top, where);
      assert.ok(Math.max(...columns) < right, where);
    }
  }
});

/** How big he is: css px per picture pixel. */
const big = () => parseFloat(page.elements.ferris.style.width) / W;
const special = (id) => {
  brain.play(SPECIALS.find((a) => a.id === id), 1e12 + page.now());
  happened(''); // wakes the page
};

test('a special that is too big for the box makes him smaller, only for as long as it lasts', async () => {
  const endings = {
    'its end': () => page.advance(9000),
    'a command': () => run(),
    'a click': () => { page.mouse('pointerdown', 85, 75); page.mouse('pointerup', 85, 75); },
    'a reaction': () => happened('commit'),
  };
  for (const [name, end] of Object.entries(endings)) {
    await open({ width: 170, height: 90 }, { roam: false });
    assert.equal(big(), 2);
    special('muncher');
    page.advance(1000);
    assert.ok(big() < 2 && big() >= 1, `${big()} in a low box`);
    end();
    page.advance(1000);
    assert.equal(big(), 2, `after ${name}`);
    assert.equal(page.at(2).ground, 86);
  }
});

test('in a box with enough room he keeps his size', async () => {
  await open({ width: 300, height: 400 }, { roam: false });
  special('muncher');
  page.advance(1000, () => assert.equal(big(), 2));
});

test('a new box or another size while he is smaller', async () => {
  await open({ width: 170, height: 90 }, { roam: false });
  special('muncher');
  page.advance(1000);
  page.resize(400, 300);
  page.advance(1000);
  assert.equal(big(), 2, 'there is room now');
  page.resize(170, 90);
  page.state({ roam: false, size: 5 });
  page.advance(1000);
  assert.ok(big() < 2, `${big()} in the low box again`);
  page.resize(400, 300);
  page.advance(9000);
  assert.equal(big(), 5, 'the size he has been given meanwhile');
});

test('reduced motion: he is smaller at once, without growing or shrinking', async () => {
  page = await openPage({ width: 170, height: 90 });
  page.classes.add('vscode-reduce-motion');
  page.state();
  page.advance(100);
  const sizes = new Set();
  special('muncher');
  page.advance(9000, () => sizes.add(big()));
  assert.equal(sizes.size, 2, [...sizes].join());
  assert.equal(page.wakes.frame, 0);
});
