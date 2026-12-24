// The toolbox every animation draws on. An animation is `run(p, t)`: change the fresh pose `p`
// for time `t` (ms since it started). Look here before writing a new helper.

import { art, rect, set, GROUND, W } from '../sprite.js';

// ---------- time ----------

/** Which of `n` steps of `ms` each it is now: 0, 1, 0, 1 ... */
export const frame = (t, ms, n = 2) => Math.floor(t / ms) % n;

/** Swings between -amp and amp, in whole pixels. */
export const wave = (t, period, amp) => Math.round(Math.sin((t / period) * Math.PI * 2) * amp);

/** How far into the current period, 0..1. */
export const part = (t, period) => (t % period) / period;

export const clamp01 = (u) => Math.min(Math.max(u, 0), 1);

/** How far between two moments, 0 before and 1 after. */
export const ramp = (t, from, to) => clamp01((t - from) / (to - from));

/** A jump: 0, up to -height, back to 0 as u goes from 0 to 1. */
export const arc = (u, height) => -Math.round(Math.sin(clamp01(u) * Math.PI) * height);

// ---------- posture ----------

export const front = (p, paint) => p.front.push(paint);

export const back = (p, paint) => p.back.push(paint);

export const happy = (p) => { p.eyes = 'happy'; p.mouth = 'grin'; };

/** Steps aside to the left and looks at what happens on the right. */
export const aside = (p, by = 10) => { p.dx = -by; p.lookX = 1; };

export const steps = (p, t, ms) => { p.legs = frame(t, ms) ? 'walk0' : 'walk1'; };

export const flail = (p, t, ms) => { p.legs = frame(t, ms) ? 'flail0' : 'flail1'; };

/** Hold something in the right claw at height y. */
export const grip = (p, y) => { p.clawR.y = y; p.clawR.open = false; };

export const claws = (p, y, open) => {
  for (const c of [p.clawL, p.clawR]) {
    c.y = y;
    if (open !== undefined) c.open = open;
  }
};

/** Both claws, moved towards the middle by x. */
export const bothClaws = (p, x, y, open) => {
  claws(p, y, open);
  p.clawL.x = x;
  p.clawR.x = x;
};

/** Both claws in the middle, working on something in front of him. */
export const busy = (p, t, ms = 200) => {
  bothClaws(p, 5, 4 + frame(t, ms), false);
  p.clawR.y = 5 - frame(t, ms);
  p.lookY = 1;
};

/** Squashed (by > 0) or stretched (by < 0) by a share of his height; his feet stay on the ground. */
export const squash = (p, by) => { p.squash = { wide: 1 + by * 0.7, tall: 1 - by }; };

export const jog = (p, t, ms = 90) => {
  steps(p, t, ms);
  p.bob = frame(t, ms * 2);
  p.clawL.y = frame(t, ms * 2) ? -4 : 1;
  p.clawR.y = frame(t, ms * 2) ? 1 : -4;
  happy(p);
};

// ---------- shapes ----------

export const box = (b, x, y, w, h, color) => {
  rect(b, x, y, w, 1, color); rect(b, x, y + h - 1, w, 1, color);
  rect(b, x, y, 1, h, color); rect(b, x + w - 1, y, 1, h, color);
};

export const disc = (b, x, y, r, color) => {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1) set(b, x + i, y + j, color);
};

export const spark = (b, x, y, color = 'Y') => {
  for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) set(b, x + dx, y + dy, color);
};

export const dots = (b, n, colors, fn) => {
  for (let i = 0; i < n; i++) {
    const [x, y] = fn(i);
    set(b, x, y, colors[i % colors.length]);
  }
};

export const ball = (b, x, y, color, shine = 'W') => {
  rect(b, x + 1, y, 3, 5, color);
  rect(b, x, y + 1, 5, 3, color);
  set(b, x + 1, y + 1, shine);
};

// ---------- effects around him ----------

export function hat(p, rows) {
  front(p, (b, f) => art(b, rows, f.cx - rows[0].length / 2, f.top - rows.length + 2));
}

/** Little pictures that rise from above his head. */
export function floaters(p, t, rows, { count = 3, period = 1800, spread = 20, rise = 16 } = {}) {
  front(p, (b, f) => {
    for (let i = 0; i < count; i++) {
      const delay = (i * period) / count;
      if (t < delay) continue;
      const u = part(t + delay, period);
      const x = f.cx - spread / 2 + ((i * 7) % (spread + 1)) - 2 + wave(u * period, 900, 2);
      art(b, rows, x, f.top - 4 - u * rise);
    }
  });
}

export function confetti(p, t) {
  front(p, (b) => dots(b, 28, ['R', 'Y', 'G', 'B', 'V', 'P'], (i) => [
    2 + ((i * 23) % (W - 4)) + wave(t + i * 99, 700, 2),
    ((t / 45 + i * 17) % (GROUND - 4)) + 4,
  ]));
}

export function sparkles(p, t, n = 6) {
  front(p, (b, f) => {
    for (let i = 0; i < n; i++) {
      const phase = frame(t + i * 170, 150, 4);
      if (phase === 3) continue;
      const round = Math.floor((t + i * 170) / 600);
      const x = f.cx - 24 + ((i * 29 + round * 11) % 48);
      const y = f.top - 14 + ((i * 13 + round * 7) % 22);
      if (phase === 1) spark(b, x, y, 'W');
      set(b, x, y, 'Y');
    }
  });
}
