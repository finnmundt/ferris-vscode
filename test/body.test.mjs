// How he flies and bounces, without a page around him.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Body, HALF, TALL } from '../webview/body.js';
import { Brain } from '../webview/brain.js';
import { GROUND, W, compose, defaultPose } from '../webview/sprite.js';
import { SPECIALS } from '../webview/animations/index.js';
import { FLYING, SHAKEN } from '../webview/animations/moves.js';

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

test('in a box of the usual size he bounces more than once as well', () => {
  const { hits } = fly(thrown({ height: 150, lift: 150 }));
  assert.ok(hits.length >= 3, `${hits.length} bounces`);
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

// ---------- what he looks like meanwhile ----------

const posed = (anim, t, ...motion) => {
  const pose = defaultPose();
  anim.run(pose, t, ...motion);
  return pose;
};

test('a fast flight with room around him is a tumble, forwards', () => {
  const turns = (motion) => posed(FLYING, 300, { vx: 900, vy: 0, room: true, sliding: false, ...motion }).turn;
  assert.ok(turns({}) > 0);
  assert.ok(turns({ vx: -900 }) < 0);
  assert.equal(turns({ room: false }), 0);
  assert.equal(turns({ vx: 300 }), 0);
});

test('he looks where he flies and slides on his bottom', () => {
  const right = posed(FLYING, 300, { vx: 300, vy: -300, room: true, sliding: false });
  assert.deepEqual([right.lookX, right.lookY], [1, 1]);
  assert.equal(posed(FLYING, 300, { vx: -300, vy: 300, room: true, sliding: false }).lookX, -1);
  const sliding = posed(FLYING, 300, { vx: 300, vy: 0, room: false, sliding: true });
  assert.equal(sliding.legs, 'tuck');
  assert.ok(sliding.bob > 0);
});

test('the longer he is shaken, the worse he looks', () => {
  const looks = [500, 1500, 3000].map((t) => posed(SHAKEN, t));
  assert.deepEqual(looks.map((p) => p.eyes), ['wide', 'dizzy', 'dizzy']);
  assert.deepEqual(looks.map((p) => Boolean(p.tint)), [false, false, true]);
});

test('he is pressed flat against what he hits, for a moment, and never beyond the walls', () => {
  /** Throws him and returns his pose right after the first hit and a little later. */
  const hit = (options) => {
    const body = thrown(options);
    const brain = new Brain(body, 0, 0, () => {});
    brain.grab(0);
    brain.letGo(0, options.vx || 0, options.vy || 0);
    const speed = () => Math.hypot(body.vx, body.vy);
    for (let now = 16; now < 3000; now += 16) {
      const before = speed();
      brain.step(now, 0.016);
      if (speed() < before - 40) return [brain.pose(now), brain.pose(now + 200), body];
    }
    throw new Error('he hit nothing');
  };
  const [left, later] = hit({ x: 100, lift: 200, vx: -1000, vy: 300 });
  assert.ok(left.squash.wide < 1 && left.squash.px < W / 2);
  assert.equal(later.squash, null);
  assert.ok(hit({ x: 200, lift: 200, vx: 1000, vy: 300 })[0].squash.px > W / 2);

  for (const x of [0, 300]) {
    const [floor, , body] = hit({ x, lift: 300 });
    const { wide, px } = floor.squash;
    assert.ok(wide > 1.1);
    // his left and right edge, in picture pixels from his middle
    const [lo, hi] = [-HALF, HALF].map((edge) => (px - W / 2) * (1 - wide) + edge * wide);
    assert.ok(body.x + lo * 2 >= -2 && body.x + hi * 2 <= 302, `${x}: ${body.x + lo * 2} to ${body.x + hi * 2}`);
  }
});

test('every special fits into the box, whatever its size and his: he gets smaller for it if he has to', () => {
  // the outermost pixels of every tenth picture
  const outlines = SPECIALS.map((anim) => {
    const moments = [];
    for (let t = 0; t < anim.ms; t += 100) {
      const pose = defaultPose();
      anim.run(pose, t);
      const edge = { left: W, right: 0, top: GROUND };
      compose(pose).forEach((pixel, i) => {
        if (!pixel) return;
        edge.left = Math.min(edge.left, i % W);
        edge.right = Math.max(edge.right, (i % W) + 1);
        edge.top = Math.min(edge.top, Math.floor(i / W));
      });
      moments.push(edge);
    }
    return { anim, moments };
  });
  for (const [width, height] of [[170, 90], [100, 300], [220, 120], [300, 150], [300, 400], [900, 200]]) {
    for (const size of [1, 2, 3.5, 5]) {
      const body = new Body();
      body.resize(width, height, size);
      const brain = new Brain(body, 0, Infinity, () => {});
      for (const { anim, moments } of outlines) {
        const where = `${anim.id} in ${width}x${height} at size ${size}`;
        body.x = body.clamp(Math.random() * width);
        body.land();
        brain.play(anim, 0);
        moments.forEach((edge, i) => {
          for (let now = i * 100 - 90; now <= i * 100; now += 10) brain.step(now, 0.01);
          if (i < 8) return; // on the way: he makes room and gets smaller
          const across = (column) => body.x + (column - W / 2) * body.scale;
          assert.ok(across(edge.left) > -1 && across(edge.right) < width + 1, `${where}: ${across(edge.left)}..${across(edge.right)} after ${i * 100} ms`);
          const top = body.floor - body.lift - (GROUND - edge.top) * body.scale;
          assert.ok(top > -1, `${where}: ${top} px above the box after ${i * 100} ms`);
        });
        assert.ok(body.scale <= size);
        for (let now = 0; now < 1000; now += 10) body.zoom(size, 0.01);
      }
    }
  }
});
