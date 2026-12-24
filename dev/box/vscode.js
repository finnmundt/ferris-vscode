// Stands in for VS Code inside a box, and lets the page around it start any animation.
import { Brain } from '/webview/brain.js';
import { CALM, SPECIALS, EVENTS, REACTIONS, DIZZY } from '/webview/animations/index.js';

const query = new URLSearchParams(location.search);
const send = (data) => window.postMessage(data, window.origin);
let stored = { spot: Number(query.get('spot') ?? 0.5) };

window.acquireVsCodeApi = () => ({
  getState: () => stored,
  setState: (state) => (stored = state),
  postMessage: ({ type }) => type === 'ready' && window.state({}),
});

window.state = (more) => send({ type: 'state', hasTerminal: true, size: Number(query.get('size') ?? 2), roam: false, bubbles: false, jobs: [], resting: null, focused: true, ...more });
window.send = send;

const { step } = Brain.prototype;
Brain.prototype.step = function (...args) {
  window.brain = this;
  return step.apply(this, args);
};

const all = [...CALM, ...SPECIALS, ...REACTIONS, DIZZY, ...Object.values(EVENTS)];
/** Plays an animation by id, over and over if it is to `stay`. */
window.play = (id, stay) => {
  const anim = all.find((a) => a.id === id);
  window.brain.play(stay ? { ...anim, ms: anim.path ? anim.ms : Infinity } : anim, performance.timeOrigin + performance.now());
  send({ type: 'event', id: '' }); // wakes the loop
};
