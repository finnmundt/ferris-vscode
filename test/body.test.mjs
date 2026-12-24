// How he flies and bounces, without a page around him.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Body, HALF, TALL } from '../webview/body.js';

function thrown({ width = 300, height = 400, scale = 2, x = 150, lift = 100, vx = 0, vy = 0 }) {
  const body = new Body();
  body.resize(width, height, scale);
  body.x = body.clamp(x);
  body.lift = Math.min(lift, body.ceiling);
  body.throw(vx, vy);
  return body;
}

/** Lets him fly until he lies still. `each(body, seconds)` runs after every frame. */
function fly(body, { fps = 60, each = () => {} } = {}) {
  const hits = [];
  let frames = 0;
  while (!body.still && ++frames < fps * 20) {
    hits.push(...body.fly(1 / fps));
    each(body, frames / fps);
  }
  assert.ok(body.still, 'he never comes to rest');
  return { hits, seconds: frames / fps };
}

test('he bounces several times, each time lower, then slides to a stop', () => {
  const body = thrown({ width: 2000, lift: 300, vx: 500 });
  let sliding = 0;
  const { hits } = fly(body, { each: (b) => (sliding += b.lift === 0 && b.vx !== 0 ? 1 / 60 : 0) });
  const speeds = hits.filter((h) => h.side === 'floor').map((h) => h.speed);
  assert.ok(speeds.length >= 3, `${speeds.length} bounces`);
  speeds.slice(1).forEach((speed, i) => assert.ok(speed < speeds[i], speeds.join()));
  assert.ok(sliding > 0.1 && sliding < 1, `slides for ${sliding} s`);
});

test('walls and ceiling throw him back, slower than he came', () => {
  const up = thrown({ vy: 1100 });
  const [ceiling] = up.fly(0.3);
  assert.equal(ceiling.side, 'ceiling');
  assert.ok(up.vy < 0 && -up.vy < ceiling.speed + 1400 * 0.3);

  const aside = thrown({ vx: 900, lift: 300 });
  const [wall] = aside.fly(0.2);
  assert.equal(wall.side, 'right');
  assert.ok(aside.vx < 0 && -aside.vx < wall.speed * 0.7);
});

test('he never leaves the box, whatever its size and his', () => {
  for (const [width, height] of [[170, 90], [300, 150], [300, 400], [1200, 900], [60, 40], [20, 10]]) {
    for (const scale of [1, 1.5, 2, 5]) {
      for (const [vx, vy] of [[5000, 5000], [-5000, 5000], [-800, 0], [0, 5000], [300, -5000]]) {
        const body = thrown({ width, height, scale, vx, vy });
        const inside = (b) => {
          const where = `${width}x${height} at ${scale}: x ${b.x}, lift ${b.lift}`;
          // where he is wider or taller than the box he stays in its middle or on its floor
          if (width >= HALF * 2 * scale) assert.ok(b.x >= HALF * scale && b.x <= width - HALF * scale, where);
          else assert.equal(b.x, width / 2, where);
          assert.ok(b.lift >= 0 && b.lift <= Math.max(0, b.floor - TALL * scale), where);
        };
        inside(body);
        fly(body, { each: inside });
      }
    }
  }
});

test('a throw looks the same on a 60 Hz and a 120 Hz screen', () => {
  const track = (fps) => {
    const places = [];
    const body = thrown({ vx: 700, vy: 600 });
    fly(body, { fps, each: (b, seconds) => Math.abs((seconds * 20) % 1) < 1e-6 && places.push([b.x, b.lift]) });
    return places;
  };
  const [slow, fast] = [track(60), track(120)];
  assert.ok(slow.length > 10);
  slow.forEach(([x, lift], i) => {
    if (!fast[i]) return;
    // one step of 1/240 s apart at most
    assert.ok(Math.abs(x - fast[i][0]) < 6 && Math.abs(lift - fast[i][1]) < 6, `${i}: ${slow[i]} and ${fast[i]}`);
  });
});

test('he enters from above the box without hitting its ceiling', () => {
  const body = thrown({ height: 120, lift: 0 });
  body.enter();
  assert.ok(body.lift > body.ceiling);
  const { hits } = fly(body);
  assert.ok(hits.every((h) => h.side === 'floor'));
});
