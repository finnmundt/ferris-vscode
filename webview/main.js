// Runs inside the Ferris view: connects brain, body, stage and mouse, and decides when to wake up next.

import { compose } from './sprite.js';
import { Body } from './body.js';
import { Brain } from './brain.js';
import { Stage } from './stage.js';
import { listenToMouse } from './mouse.js';

// ms between two pictures: pixel art needs few, and fewer still when nobody is looking closely
const PICTURE = { normal: 60, flying: 30, unfocused: 120, gentle: 1000 };
const LOOK_AHEAD = 4000;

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

// ---------- the loop ----------
// It runs at the full frame rate only while he moves through the box. Otherwise it works out when the
// picture will change next and sleeps until then; out of sight it does not run at all.

let timer;
let frame;
let last = null; // when the previous frame of a movement was, null if he stood still
let shown = null; // { picture, at } on screen: `at` is the moment of the animation it shows
let ahead = null; // the next one, worked out in advance

function same(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

function pace() {
  if (brain.gentle) return PICTURE.gentle;
  if (brain.mode === 'fly') return PICTURE.flying;
  return Math.max(brain.focused ? PICTURE.normal : PICTURE.unfocused, brain.anim?.every ?? 0);
}

/** The start of the picture that covers the time `now`. */
const pictureAt = (now) => brain.since + Math.floor((now - brain.since) / pace()) * pace();
/** With a picture per second, one from the middle of that second shows more than one from its start. */
const take = (at) => ({ at, picture: compose(brain.pose(brain.gentle ? at + PICTURE.gentle / 2 : at)) });

/** Call after anything that may change what is on screen. */
function wake() {
  ahead = null;
  if (shown) shown.at = null;
  update();
}

function update() {
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  if (document.hidden || !body.width || !body.height) return;
  const now = clock();
  const moved = last !== null;
  brain.gentle = document.body.classList.contains('vscode-reduce-motion');
  brain.step(now, moved ? Math.min((now - last) / 1000, 0.05) : 0);
  last = null;
  if (moved && !brain.moving && brain.mode === 'anim') spot = body.x / body.width; // he has made room for a prop
  if (brain.mode === 'gone') return stage.hide();

  const at = pictureAt(now);
  if (at !== shown?.at) {
    const next = ahead?.at === at ? ahead : take(at);
    if (!shown || !same(next.picture, shown.picture)) stage.draw(next.picture);
    shown = next;
  }
  stage.place(words(now));

  if (brain.moving) {
    last = now;
    frame = requestAnimationFrame(update);
  } else timer = setTimeout(update, Math.ceil(nextChange(now) - now));
}

/** When the picture, the bubble or his mind changes next. */
function nextChange(now) {
  const { speech } = brain;
  const talk = bubbles && speech ? [speech.from, speech.to].filter((time) => time > now) : [];
  const end = Math.min(brain.due(), now + LOOK_AHEAD, ...talk);
  for (let at = shown.at + pace(); at < end; at += pace()) {
    ahead = take(at);
    if (!same(ahead.picture, shown.picture)) return at;
  }
  return Math.max(end, now);
}

function words(now) {
  if (!bubbles || brain.mode === 'leave') return '';
  const { speech } = brain;
  if (speech && now >= speech.from && now < speech.to) return speech.text;
  return brain.hovered && brain.mode !== 'drag' ? 'Ferris 🦀' : '';
}

// ---------- what comes in ----------

function measure(size = body.scale) {
  const wider = body.width !== window.innerWidth;
  body.resize(window.innerWidth, window.innerHeight, size);
  // standing, he keeps his place relative to the box; on the move he only has to stay inside
  if (wider && (brain.mode === 'anim' || brain.arriving)) body.x = body.clamp(spot * body.width);
}

const receive = {
  state({ hasTerminal, size, roam, bubbles: talk, focused, jobs, resting }, now) {
    measure(size);
    brain.roam = roam;
    brain.attend(focused, now);
    bubbles = talk;
    document.body.classList.toggle('empty', !hasTerminal);
    if (hasTerminal && !brain.present) {
      body.x = body.clamp(spot * body.width);
      brain.arrive(now);
      for (const job of jobs) brain.command(job, now);
      brain.keepResting(resting);
    } else if (!hasTerminal && brain.present) brain.leave(now);
  },
  focus: ({ focused }, now) => brain.attend(focused, now),
  event: ({ id }, now) => brain.react(id, now),
  job: ({ job }, now) => brain.command(job, now),
  do({ action }, now) {
    if (['trick', 'greet', 'nap'].includes(action)) brain[action](now);
  },
};

window.addEventListener('message', ({ data, origin }) => {
  if (origin !== window.origin || !Object.hasOwn(receive, data?.type)) return;
  if (receive[data.type](data, clock()) !== false) wake();
});
window.addEventListener('resize', () => {
  measure();
  wake();
});
document.addEventListener('visibilitychange', wake);
listenToMouse(stage.hit, body, brain, clock, wake);

vscode.postMessage({ type: 'ready' });
