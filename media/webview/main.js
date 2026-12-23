// Runs inside the Ferris view: behaviour, physics, mouse handling.

import { W, H, GROUND, compose, defaultPose } from './sprite.js';
import { IDLE, REACTIONS, DIZZY, DRAGGED, LANDING, WALK, rest } from './animations.js';

const vscode = acquireVsCodeApi();
const $ = (id) => document.getElementById(id);
const canvas = $('ferris');
const hit = $('hit');
const bubble = $('bubble');
const ledge = $('ledge');
const ctx = canvas.getContext('2d');

const LEDGE = 24; // height of the terminal ledge in css px, matches style.css
const GRAVITY = 1400;
const HALF = 21; // half of Ferris' width in logical px, claws included
const TALL = 22; // his height in logical px, raised claws included

const saved = vscode.getState() || {};
let scale = 2;
let roam = true;
let present = false;
let spot = saved.spot ?? 0.5; // position along the ledge, 0..1

let x = 0;
let lift = 0; // css px above the ledge
let vx = 0;
let vy = 0;
let fallPeak = 0;

let mode = 'gone'; // gone | rest | anim | walk | drag | fall | leave
let anim = null;
let since = 0;
let until = 0;
let target = 0;
let cursor = null;
let hovering = false;
let speech = { text: '', from: 0, to: 0 };
let bag = [];
let drawn = '';

const groundY = () => window.innerHeight - LEDGE;
const clampX = (value) => {
  const margin = HALF * scale;
  const width = window.innerWidth;
  return width < margin * 2 ? width / 2 : Math.min(Math.max(value, margin), width - margin);
};
/** How high he can be held and still be completely inside the view. */
const maxLift = () => Math.max(0, groundY() - TALL * scale);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** Shuffle bag, so every idle animation shows up before any repeats. */
function nextIdle() {
  if (!bag.length) {
    bag = [...IDLE];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
  }
  return bag.pop();
}

function say(text, now, delay = 0, ms = 2200) {
  speech = { text, from: now + delay, to: now + delay + ms };
}

function play(next, now = performance.now()) {
  mode = 'anim';
  anim = next;
  since = now;
  speech.to = 0;
  if (next.say) say(next.say, now, next.sayAt || 0);
}

function relax(now, ms = 900 + Math.random() * 2600) {
  mode = 'rest';
  anim = null;
  since = now;
  until = now + ms;
}

function decide(now) {
  if (roam && Math.random() < 0.3) {
    const margin = HALF * scale;
    target = margin + Math.random() * Math.max(0, window.innerWidth - margin * 2);
    mode = 'walk';
    anim = WALK;
    since = now;
  } else {
    let next = nextIdle();
    if (!roam && (next.id === 'skate' || next.id === 'scuttle')) next = nextIdle();
    play(next, now);
  }
}

function spawn(now) {
  x = clampX(spot * window.innerWidth);
  lift = groundY() + 20 * scale; // drop in from above the view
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
  const hard = fallPeak > Math.max(140, 60 * scale) && Math.abs(vy) > 420;
  if (hard && speech.text !== 'Ferris here!') {
    play(DIZZY, now);
  } else {
    mode = 'anim';
    anim = LANDING;
    since = now;
  }
  vx = 0;
  vy = 0;
  remember();
}

function remember() {
  if (!window.innerWidth) return;
  spot = x / window.innerWidth;
  vscode.setState({ spot });
}

function step(now, dt) {
  const t = now - since;
  if (mode === 'rest' && now >= until) decide(now);
  else if (mode === 'anim') {
    if (t >= anim.ms) {
      relax(now);
      remember();
    }
  } else if (mode === 'walk') {
    const dir = Math.sign(target - x);
    x += dir * 22 * scale * dt;
    if (Math.abs(target - x) < 2 || Math.sign(target - x) !== dir) {
      relax(now);
      remember();
    }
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
  } else if (mode === 'leave' && t > 700) {
    mode = 'gone';
  }
}

function currentPose(now) {
  const pose = defaultPose();
  const t = now - since;
  if (mode === 'rest') {
    rest(pose, t);
    if (cursor) {
      const dx = cursor.x - x;
      const dy = cursor.y - (groundY() - 10 * scale);
      pose.lookX = Math.abs(dx) < 6 * scale ? 0 : Math.sign(dx);
      pose.lookY = dy < -20 * scale ? -1 : 0;
    }
    if (hovering) pose.eyes = 'happy';
  } else if (mode === 'leave') {
    pose.clip = true;
    pose.eyes = 'happy';
    pose.clawR.y = -8;
    pose.dy = Math.round(Math.max(0, t - 250) / 22);
  } else if (anim) {
    anim.run(pose, t);
    if (mode === 'walk') pose.lookX = Math.sign(target - x);
  }
  return pose;
}

function draw(pose) {
  const ratio = window.devicePixelRatio || 1;
  const size = scale * ratio;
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
  const text = talking ? speech.text : hovering && mode !== 'drag' ? 'Ferris 🦀' : '';
  bubble.hidden = !text || mode === 'leave';
  if (bubble.hidden) return;
  if (bubble.textContent !== text) bubble.textContent = text;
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
function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (mode !== 'gone' && window.innerHeight > 0) {
    step(now, dt);
    if (mode !== 'gone') {
      const pose = currentPose(now);
      if (mode === 'anim' && pose.move) {
        x += pose.move * scale * dt;
        if (x !== clampX(x)) x = clampX(x);
      }
      draw(pose);
      place(now);
    }
  }
  const visible = mode !== 'gone';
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
    vx = span > 0 ? Math.max(-700, Math.min(700, (end.x - first.x) / span)) : 0;
    vy = span > 0 ? Math.max(-700, Math.min(500, -(end.y - first.y) / span)) : 0;
    fallPeak = lift;
    mode = 'fall';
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
  } else if (previous && now - previous < 350) play(REACTIONS.find((r) => r.id === 'spin'), now);
  else if (anim?.id === 'sleep') play(REACTIONS.find((r) => r.id === 'startle'), now);
  else play(pick(REACTIONS.filter((r) => r.id !== 'spin')), now);
}

hit.addEventListener('pointerenter', () => (hovering = true));
hit.addEventListener('pointerleave', () => (hovering = false));
window.addEventListener('pointermove', (e) => (cursor = { x: e.clientX, y: e.clientY }));
document.addEventListener('pointerleave', () => (cursor = null));
ledge.addEventListener('click', () => vscode.postMessage({ type: 'focusTerminal' }));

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
    if (mode === 'walk' && !roam) relax(now);
    if (mode !== 'gone') x = clampX(x);
    ledge.querySelector('.name').textContent = data.hasTerminal ? data.terminalName || 'terminal' : 'no terminal';
    document.body.classList.toggle('empty', !data.hasTerminal);
    if (data.hasTerminal && !present) spawn(now);
    else if (!data.hasTerminal && present) {
      mode = 'leave';
      anim = null;
      since = now;
      lift = 0;
      press = null;
    }
    present = data.hasTerminal;
  } else if (data.type === 'do' && present && mode !== 'drag' && mode !== 'fall') {
    if (data.action === 'trick') play(nextIdle(), now);
    else if (data.action === 'greet') play(REACTIONS.find((r) => r.id === 'greet'), now);
    else if (data.action === 'nap') play({ ...IDLE.find((a) => a.id === 'sleep'), ms: 60000 }, now);
    else if (data.action === 'play') {
      const found = [...IDLE, ...REACTIONS, DIZZY].find((a) => a.id === data.id);
      if (found) play(found, now);
    }
  }
});

vscode.postMessage({ type: 'ready' });
requestAnimationFrame(tick);
