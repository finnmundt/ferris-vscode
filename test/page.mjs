// A fake page with a fake clock, to run the real webview script in Node.

const ORIGIN = 'vscode-webview://test';
let pages = 0;
let draws = 0; // pictures put on the canvas

const element = () => ({
  style: {}, hidden: false, textContent: '', offsetWidth: 80, offsetHeight: 16, on: {},
  classList: { add() {}, remove() {} },
  addEventListener(type, fn) { this.on[type] = fn; },
  setPointerCapture() {},
  getContext: () => ({ putImageData: () => draws++ }),
});

/** Loads a fresh copy of main.js into a box of the given size. `advance()` lets its time pass. */
export async function openPage({ width = 300, height = 500, saved } = {}) {
  const elements = { ferris: element(), hit: element(), bubble: element() };
  const classes = new Set();
  const listeners = {};
  const posted = [];
  const listen = (type, fn) => (listeners[type] = fn);
  let now = 0;
  let timers = new Map();
  let ids = 0;
  const later = (kind) => (fn, ms = 0) => timers.set(++ids, { kind, fn, at: now + ms }) && ids;

  const page = {
    elements, posted, classes,
    wakes: { timer: 0, frame: 0 },
    fps: 60,
    now: () => now,
    draws: () => draws,
    waiting: () => timers.size,
    send: (data) => listeners.message({ data, origin: ORIGIN }),
    fire: (type, event = {}) => listeners[type]?.(event),
    mouse: (type, x, y, more) => elements.hit.on[type]?.({ type, pointerId: 1, button: 0, buttons: 1, clientX: x, clientY: y, ...more }),
    resize(w, h) {
      window.innerWidth = w;
      window.innerHeight = h;
      listeners.resize();
    },
    /** Where the canvas is: his middle and the ground line, in css px. */
    at(size) {
      const [, x, y] = /translate\((-?\d+)px, (-?\d+)px\)/.exec(elements.ferris.style.transform);
      return { x: Number(x) + 32 * size, ground: Number(y) + 48 * size };
    },
    advance(ms, each = () => {}) {
      const end = now + ms;
      for (;;) {
        // animation frames come at the refresh rate, timers when they are due
        const frame = (Math.floor((now * page.fps) / 1000 + 1e-6) + 1) * (1000 / page.fps);
        const due = [...timers].map(([id, t]) => ({ id, ...t, at: t.kind === 'frame' ? frame : Math.max(t.at, now) }));
        const first = due.sort((a, b) => a.at - b.at)[0];
        if (!first || first.at > end) break;
        now = first.at;
        timers.delete(first.id);
        page.wakes[first.kind]++;
        first.fn(now);
        each();
      }
      now = end;
    },
  };

  globalThis.window = { innerWidth: width, innerHeight: height, origin: ORIGIN, addEventListener: listen };
  globalThis.document = {
    hidden: false,
    getElementById: (id) => elements[id],
    addEventListener: listen,
    body: { classList: { toggle: (name, on) => (on ? classes.add(name) : classes.delete(name)), contains: (name) => classes.has(name) } },
  };
  page.document = document;
  globalThis.ImageData = class { constructor(data) { this.data = data; } };
  globalThis.setTimeout = later('timer');
  globalThis.requestAnimationFrame = later('frame');
  globalThis.clearTimeout = globalThis.cancelAnimationFrame = (id) => timers.delete(id);
  globalThis.acquireVsCodeApi = () => ({ getState: () => saved, setState: (state) => (saved = state), postMessage: (m) => posted.push(m) });
  Object.defineProperty(globalThis, 'performance', { value: { timeOrigin: 1e12, now: () => now }, configurable: true });

  await import(`../webview/main.js?page=${++pages}`);
  page.state = (more) => page.send({ type: 'state', hasTerminal: true, size: 2, roam: true, bubbles: false, focused: true, jobs: [], resting: null, ...more });
  page.saved = () => saved;
  return page;
}

export const job = (kind, more) => ({ id: 1, kind, state: 'running', phase: '', done: 0, total: 0, passed: 0, failed: 0, ...more });
