// Runs inside the Ferris view: behaviour, movement, mouse handling.

import { W, H, GROUND, compose, defaultPose } from './sprite.js';
import { CALM, SPECIALS, EVENTS, REACTIONS, DIZZY, DRAGGED, LANDING, WALK, WORK, kindOf, working, result } from './animations/index.js';

const vscode = acquireVsCodeApi();
const $ = (id) => document.getElementById(id);
const canvas = $('ferris');
const hit = $('hit');
const bubble = $('bubble');
const ctx = canvas.getContext('2d');

const FLOOR = 4; // css px between his feet and the bottom edge of the view
const GRAVITY = 1400;
const HALF = 21; // half of Ferris' width in logical px, claws included
const TALL = 22; // his height in logical px, raised claws included
const MINUTE = 60000;
const MIN_JOB = 4000; // even an instant command gets long enough to watch the scene
const WAIT = [1, 5]; // minutes between special animations
const BRIEF = new Set(['git', 'npm', 'task']); // everyday commands get a shorter scene and verdict
const SETTLE = 12000; // a command still running after this long only gets a quiet eye
const EVENT_WAIT = 20000; // a reaction that had to wait longer than this is stale

const between = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const reaction = (id) => REACTIONS.find((r) => r.id === id);

const saved = vscode.getState() || {};
let scale = 2;
let roam = true;
let bubbles = false;
let present = false;
let spot = saved.spot ?? 0.7; // position along the floor, 0..1
// wall-clock times, so switching views does not restart the wait
let specialAt = saved.specialAt > Date.now() && saved.specialAt < Date.now() + WAIT[1] * MINUTE ? saved.specialAt : Date.now() + between(...WAIT) * MINUTE;
let strollAt = Date.now() + between(15, 45) * 1000;

let x = 0;
let lift = 0; // css px above the floor
let vx = 0;
let vy = 0;
let fallPeak = 0;

let mode = 'gone'; // gone | anim | walk | drag | fall | leave
let anim = null;
let since = 0;
let from = 0; // x when the current animation began
let target = 0;
let job = null; // the cargo command being acted out
let pending = []; // reactions waiting for him to be free
let resting = null; // replaces idling while set, e.g. dozing while you are away
let cursor = null;
let hovering = false;
let speech = { text: '', from: 0, to: 0 };

const groundY = () => window.innerHeight - FLOOR;
const maxLift = () => Math.max(0, groundY() - TALL * scale);
// leaves space for what flies above him, without grounding him when the view is low
const flyRoom = () => Math.max(groundY() - 46 * scale, maxLift() * 0.6);
function clampX(value, half = HALF) {
  const margin = half * scale;
  const width = window.innerWidth;
  return width < margin * 2 ? width / 2 : Math.min(Math.max(value, margin), width - margin);
}

function bag(list) {
  let left = [];
  return () => {
    if (!left.length) {
      left = [...list];
      for (let i = left.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [left[i], left[j]] = [left[j], left[i]];
      }
    }
    return left.pop();
  };
}
const nextSpecial = bag(SPECIALS);
const nextCalm = bag(CALM);
// one bag of scenes per command, so all five come up before one repeats
const scenes = Object.fromEntries(Object.entries(WORK).map(([kind, list]) => [kind, bag(list.map((_, i) => i))]));

function remember() {
  if (window.innerWidth) spot = x / window.innerWidth;
  vscode.setState({ spot, specialAt });
}

function say(text, now, delay = 0, ms = 2600) {
  if (bubbles) speech = { text, from: now + delay, to: now + delay + ms };
}

function play(next, now = performance.now(), start = now) {
  speech.to = 0;
  if (lift > 0 && !next.path) return drop(now);
  mode = 'anim';
  anim = next;
  since = start;
  from = x;
  if (next.say) say(next.say, now, next.sayAt || 0);
}

function drop(now) {
  mode = 'fall';
  anim = DRAGGED;
  since = now;
  vx = 0;
  vy = 0;
  fallPeak = lift;
}

/** A walk to somewhere properly different, so he uses the whole width. */
function stroll(now) {
  const lo = clampX(0);
  const hi = clampX(window.innerWidth);
  const range = hi - lo;
  if (range < 8) return false;
  do target = lo + Math.random() * range;
  while (Math.abs(target - x) < range * 0.35);
  mode = 'walk';
  anim = WALK;
  since = now;
  return true;
}

function sceneFor(job) {
  const kind = kindOf(job);
  if (job.scene?.kind !== kind) job.scene = { kind, variant: scenes[kind]() };
  return working(job, job.scene.variant);
}

/** Is he busy acting out a command or its verdict? */
const acting = () => Boolean(job && !job.finished && !job.quiet);

function startJob(now) {
  job.shown = job.quiet ? { ...CALM[0], ms: Infinity, id: 'job-quiet' } : sceneFor(job);
  job.startedAt = now;
  play(job.shown, now);
}

/** Decide what comes next, once an animation or walk is over. */
function next(now) {
  remember();
  pending = pending.filter((p) => now - p.at < EVENT_WAIT);
  if (job && !job.finished) {
    if (job.showingResult) job.finished = true;
    else if (!(job.quiet && pending.length)) return startJob(now);
  }
  if (job?.finished) job = null;
  if (pending.length) return play(pending.shift().event, now);
  if (resting) return play(resting, now);

  if (Date.now() >= specialAt) {
    specialAt = Date.now() + between(...WAIT) * MINUTE;
    remember();
    return play(nextSpecial(), now);
  }
  if (roam && Date.now() >= strollAt) {
    strollAt = Date.now() + between(20, 60) * 1000;
    if (stroll(now)) return;
  }
  play(nextCalm(), now);
}

/** Something happened in VS Code. */
function react(id, now) {
  const event = EVENTS[id];
  if (!event || !present) return;
  if (event.stay) resting = event;
  if (event.ends) {
    resting = null;
    pending = [];
    if (Date.now() >= specialAt) specialAt = Date.now() + between(...WAIT) * MINUTE;
  }
  const calm = mode === 'walk' || (mode === 'anim' && !acting() && CALM.includes(anim));
  const free = calm || (mode === 'anim' && !acting() && (SPECIALS.includes(anim) || anim.stay || anim.id === 'sleep' || anim.id === 'job-quiet'));
  // polite reactions only ever interrupt calm moments, and are skipped otherwise
  if (event.polite ? calm : free && lift === 0) play(event, now);
  else if (!event.polite && !event.stay) pending = [...pending.filter((p) => p.event !== event), { event, at: now }].slice(-3);
}

function updateJob(update, now) {
  if (!update) {
    if (job) {
      job = null;
      if (mode === 'anim') next(now);
    }
    return;
  }
  if (!job || job.id !== update.id) {
    job = { ...update };
    if (mode === 'anim' || mode === 'walk') startJob(now);
    return;
  }
  const phase = job.phase;
  Object.assign(job, update);
  // a new phase changes what he is doing; progress numbers are picked up on the fly
  if (phase !== job.phase && job.shown && anim === job.shown) {
    job.quiet = false;
    since = now;
    job.shown = sceneFor(job);
    anim = job.shown;
  }
}

function spawn(now) {
  x = clampX(spot * window.innerWidth);
  lift = Math.min(groundY() + 20 * scale, 180); // drop in from above
  vx = 0;
  vy = 0;
  fallPeak = 0;
  mode = 'fall';
  anim = DRAGGED;
  since = now;
  say('Ferris here!', now, 700);
}

function land(now) {
  lift = 0;
  const hard = fallPeak > Math.max(220, 90 * scale) && Math.abs(vy) > 520;
  vx = 0;
  vy = 0;
  remember();
  play(hard ? DIZZY : LANDING, now);
}

function step(now, dt) {
  const t = now - since;
  if (mode === 'anim') {
    // a finished command cuts the work short and shows how it went
    const brief = BRIEF.has(job?.kind);
    if (job?.state && job.state !== 'running' && !job.showingResult && job.startedAt && (job.quiet || now - job.startedAt >= (brief ? 1500 : MIN_JOB))) {
      job.showingResult = true;
      job.quiet = false;
      lift = 0;
      play(brief ? { ...result(job), ms: 2000 } : result(job), now);
    } else if (t >= anim.ms) {
      lift = 0;
      next(now);
    } else if (job && anim === job.shown && !job.quiet && (job.phase === 'running' || brief) && t > SETTLE) {
      // a long-running program: settle down and only keep a quiet eye on it
      job.quiet = true;
      startJob(now);
    }
  } else if (mode === 'walk') {
    const dir = Math.sign(target - x);
    x += dir * 13 * scale * dt;
    if (Math.abs(target - x) < 2 || Math.sign(target - x) !== dir) next(now);
  } else if (mode === 'leave' && t > 700) {
    mode = 'gone';
  } else if (mode === 'fall') {
    vy -= GRAVITY * dt;
    lift += vy * dt;
    x += vx * dt;
    vx *= Math.pow(0.5, dt);
    if (x !== clampX(x)) {
      x = clampX(x);
      vx = -vx * 0.6;
    }
    if (lift <= 0) land(now);
  }
}

/** Where the running animation wants him to be. */
function move(now, dt) {
  if (mode !== 'anim') return;
  const t = now - since;
  if (anim.path) {
    const at = anim.path(Math.min(1, t / anim.ms));
    const blend = Math.min(1, t / 700);
    const lo = clampX(0);
    const goal = lo + at.x * (clampX(window.innerWidth) - lo);
    x = from + (goal - from) * blend;
    lift = at.y * flyRoom() * blend;
  } else if (anim.ms > 1700 && !CALM.includes(anim)) {
    // props are wider than he is: step away from the walls first
    const room = clampX(x, W / 2);
    x += Math.sign(room - x) * Math.min(Math.abs(room - x), 60 * scale * dt);
  }
}

function currentPose(now) {
  const pose = defaultPose();
  const t = now - since;
  if (mode === 'leave') {
    // wave, then slip down out of sight
    pose.clip = true;
    pose.eyes = 'happy';
    pose.clawR.y = -8;
    pose.dy = Math.round(Math.max(0, t - 250) / 22);
    return pose;
  }
  // at large sizes the top of the canvas is outside the view: keep the progress bar inside
  pose.hudY = Math.max(0, Math.ceil((48 * scale + lift - groundY()) / scale));
  anim?.run(pose, t);
  if (mode === 'walk') pose.lookX = Math.sign(target - x);
  if (mode === 'anim' && CALM.includes(anim)) {
    if (cursor && cursor.y > 0) {
      const dx = cursor.x - x;
      pose.lookX = Math.abs(dx) < 8 * scale ? 0 : Math.sign(dx);
    }
    if (hovering) pose.eyes = 'happy';
  }
  return pose;
}

let drawn = '';
function draw(pose) {
  const size = scale * (window.devicePixelRatio || 1);
  const buf = compose(pose);
  const key = `${size}|${buf.join()}`;
  if (key === drawn) return;
  drawn = key;
  const width = Math.round(W * size);
  const height = Math.round(H * size);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${W * scale}px`;
    canvas.style.height = `${H * scale}px`;
  } else ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < buf.length; i++) {
    if (!buf[i]) continue;
    const px = i % W;
    const py = Math.floor(i / W);
    ctx.fillStyle = buf[i];
    const left = Math.round(px * size);
    const top = Math.round(py * size);
    ctx.fillRect(left, top, Math.round((px + 1) * size) - left, Math.round((py + 1) * size) - top);
  }
}

function place(now) {
  const top = groundY() - GROUND * scale - lift;
  canvas.style.transform = `translate(${Math.round(x - (W * scale) / 2)}px, ${Math.round(top)}px)`;
  hit.style.width = `${HALF * 2 * scale}px`;
  hit.style.height = `${18 * scale}px`;
  hit.style.transform = `translate(${Math.round(x - HALF * scale)}px, ${Math.round(groundY() - 18 * scale - lift)}px)`;

  const talking = now >= speech.from && now < speech.to;
  const words = talking ? speech.text : hovering && mode !== 'drag' ? 'Ferris 🦀' : '';
  bubble.hidden = !bubbles || !words || mode === 'leave';
  if (bubble.hidden) return;
  if (bubble.textContent !== words) bubble.textContent = words;
  const wide = bubble.offsetWidth;
  const fit = (value) => Math.min(Math.max(value, 3), Math.max(3, window.innerWidth - wide - 3));
  let left = fit(x - wide / 2);
  let bubbleTop = groundY() - lift - 26 * scale - bubble.offsetHeight;
  if (bubbleTop < 2) {
    // no headroom: speak from the side, so the bubble does not cover him
    const right = x + HALF * scale + 4;
    left = fit(right + wide <= window.innerWidth ? right : x - HALF * scale - 4 - wide);
    bubbleTop = Math.max(2, groundY() - lift - 16 * scale);
  }
  bubble.style.transform = `translate(${Math.round(left)}px, ${Math.round(bubbleTop)}px)`;
}

let last = performance.now();
let posedAt = 0;
let pose = defaultPose();
function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  const visible = mode !== 'gone' && window.innerHeight > 0;
  if (visible) {
    step(now, dt);
    move(now, dt);
    // pixel art needs few frames; only the movement runs at full rate
    if (now - posedAt > 60) {
      posedAt = now;
      pose = currentPose(now);
      draw(pose);
    }
    place(now);
  }
  canvas.hidden = !visible;
  hit.hidden = !visible || mode === 'leave';
  if (!visible) bubble.hidden = true;
  requestAnimationFrame(tick);
}

// ---------- mouse ----------

let press = null;
let clicks = [];

hit.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  hit.setPointerCapture(e.pointerId);
  press = { id: e.pointerId, x: e.clientX, y: e.clientY, offX: e.clientX - x, offY: e.clientY - (groundY() - lift), trail: [] };
});

hit.addEventListener('pointermove', (e) => {
  if (!press || e.pointerId !== press.id) return;
  if (!(e.buttons & 1)) return release(e); // the button came up somewhere we could not see
  if (mode !== 'drag') {
    if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < 5) return;
    mode = 'drag';
    anim = DRAGGED;
    since = performance.now();
    hit.classList.add('held');
    speech.to = 0;
    say('put me down!', since, 300, 1400);
  }
  x = clampX(e.clientX - press.offX);
  lift = Math.min(Math.max(0, groundY() - (e.clientY - press.offY)), maxLift());
  press.trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
  if (press.trail.length > 5) press.trail.shift();
});

function release(e) {
  if (!press || e.pointerId !== press.id) return;
  const now = performance.now();
  hit.classList.remove('held');
  if (mode === 'drag') {
    // throw him with the speed of the last few pointer moves
    const first = press.trail[0];
    const end = press.trail[press.trail.length - 1];
    const span = first && end && now - end.t < 80 ? (end.t - first.t) / 1000 : 0;
    drop(now);
    vx = span > 0 ? Math.max(-700, Math.min(700, (end.x - first.x) / span)) : 0;
    vy = span > 0 ? Math.max(-700, Math.min(500, -(end.y - first.y) / span)) : 0;
    speech.to = 0;
  } else if (e.type === 'pointerup') poke(now);
  press = null;
}
hit.addEventListener('pointerup', release);
hit.addEventListener('pointercancel', release);
hit.addEventListener('lostpointercapture', release);
window.addEventListener('blur', () => press && release({ pointerId: press.id, type: 'blur' }));

function poke(now) {
  if (mode === 'fall' || mode === 'leave') return;
  clicks = [...clicks.filter((c) => now - c < 2500), now];
  const previous = clicks[clicks.length - 2];
  if (clicks.length >= 5) {
    clicks = [];
    play(DIZZY, now);
  } else if (previous && now - previous < 350) play(reaction('spin'), now);
  else if (anim?.id === 'sleep' || anim?.asleep) play(reaction('startle'), now);
  else play(pick(REACTIONS.filter((r) => r.id !== 'spin')), now);
}

hit.addEventListener('pointerenter', () => (hovering = true));
hit.addEventListener('pointerleave', () => (hovering = false));
window.addEventListener('pointermove', (e) => (cursor = { x: e.clientX, y: e.clientY }));
document.addEventListener('pointerleave', () => (cursor = null));

window.addEventListener('resize', () => {
  if (mode === 'gone') return;
  x = clampX(spot * window.innerWidth);
  lift = Math.min(lift, maxLift());
  target = clampX(target);
});

// ---------- messages from the extension ----------

window.addEventListener('message', ({ data }) => {
  const now = performance.now();
  if (data.type === 'state') {
    scale = data.size;
    roam = data.roam;
    bubbles = data.bubbles;
    document.body.classList.toggle('empty', !data.hasTerminal);
    if (mode !== 'gone') x = clampX(x);
    if (mode === 'walk' && !roam) next(now);
    if (data.hasTerminal && !present) spawn(now);
    else if (!data.hasTerminal && present) {
      mode = 'leave';
      anim = null;
      since = now;
      lift = 0;
      press = null;
      job = null;
      pending = [];
      resting = null;
    }
    present = data.hasTerminal;
    if (present && data.job) updateJob(data.job, now);
    // the view can be rebuilt while you are away
    if (present && data.resting) resting = EVENTS[data.resting];
  } else if (data.type === 'event') {
    react(data.id, now);
  } else if (data.type === 'job') {
    if (present) updateJob(data.job, now);
  } else if (data.type === 'do' && present && mode !== 'drag' && mode !== 'fall') {
    if (data.action === 'trick') play(nextSpecial(), now);
    else if (data.action === 'greet') {
      if (!bubbles) speech.to = 0;
      play(reaction('greet'), now);
    } else if (data.action === 'nap') play({ ...SPECIALS.find((a) => a.id === 'sleep'), ms: MINUTE }, now);
  }
});

vscode.postMessage({ type: 'ready' });
requestAnimationFrame(tick);
