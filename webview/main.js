// Runs inside the Ferris view: connects brain, body, stage and mouse, and listens to the extension.

import { compose } from './sprite.js';
import { Body } from './body.js';
import { Brain } from './brain.js';
import { Stage } from './stage.js';
import { listenToMouse } from './mouse.js';

const PICTURE = 60; // ms; pixel art needs few pictures, only movement runs at full rate

const vscode = acquireVsCodeApi();
const clock = () => performance.timeOrigin + performance.now(); // like Date.now(), but never jumps

const saved = vscode.getState() || {};
let spot = saved.spot ?? 0.7; // his place along the floor, 0..1
let bubbles = false;

const body = new Body();
const brain = new Brain(body, clock(), saved.specialAt, save);
const stage = new Stage(body);

function save() {
  if (body.width) spot = body.x / body.width;
  vscode.setState({ spot, specialAt: brain.specialAt });
}

function measure() {
  const resized = body.width !== window.innerWidth;
  body.width = window.innerWidth;
  body.height = window.innerHeight;
  // standing, he keeps his place relative to the box; on the move he only has to stay inside
  const standing = brain.mode === 'anim' || brain.arriving;
  body.x = body.clamp(resized && standing ? spot * body.width : body.x);
  body.target = body.clamp(body.target);
  body.lift = Math.min(body.lift, body.ceiling);
}

function words(now) {
  if (!bubbles || brain.mode === 'leave') return '';
  const { speech } = brain;
  if (speech && now >= speech.from && now < speech.to) return speech.text;
  return brain.hovered && brain.mode !== 'drag' ? 'Ferris 🦀' : '';
}

let last = clock();
let drawnAt = 0;
let shown = '';
function tick() {
  const now = clock();
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  brain.step(now, dt);
  if (brain.mode === 'gone') stage.hide();
  else {
    if (now - drawnAt > PICTURE) {
      drawnAt = now;
      const picture = compose(brain.pose(now));
      const key = picture.join();
      if (key !== shown) stage.draw(picture);
      shown = key;
    }
    stage.place(words(now));
  }
  requestAnimationFrame(tick);
}

listenToMouse(stage.hit, body, brain, clock, () => {});
window.addEventListener('resize', measure);

const receive = {
  state({ hasTerminal, size, roam, bubbles: talk, jobs, resting }, now) {
    body.scale = size;
    brain.roam = roam;
    bubbles = talk;
    document.body.classList.toggle('empty', !hasTerminal);
    measure();
    if (hasTerminal && !brain.present) {
      body.x = body.clamp(spot * body.width);
      brain.arrive(now);
      for (const job of jobs) brain.command(job, now);
      brain.keepResting(resting);
    } else if (!hasTerminal && brain.present) brain.leave(now);
  },
  event: ({ id }, now) => brain.react(id, now),
  job: ({ job }, now) => brain.command(job, now),
  do({ action }, now) {
    if (['trick', 'greet', 'nap'].includes(action)) brain[action](now);
  },
};
window.addEventListener('message', ({ data }) => {
  if (Object.hasOwn(receive, data?.type)) receive[data.type](data, clock());
});

vscode.postMessage({ type: 'ready' });
requestAnimationFrame(tick);
