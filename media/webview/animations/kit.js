// The toolbox every animation draws on. An animation is `run(p, t)`: change the fresh pose `p`
// for time `t` (ms since it started). Look here before writing a new helper.

import { art, rect, set, GROUND, W } from '../sprite.js';

export const front = (p, paint) => p.front.push(paint);

export const back = (p, paint) => p.back.push(paint);

export const frame = (t, ms, n = 2) => Math.floor(t / ms) % n;

export const wave = (t, period, amp) => Math.round(Math.sin((t / period) * Math.PI * 2) * amp);

export const part = (t, period) => (t % period) / period;

export const clamp01 = (u) => Math.min(Math.max(u, 0), 1);

export const arc = (u, height) => -Math.round(Math.sin(Math.min(Math.max(u, 0), 1) * Math.PI) * height);

export const happy = (p) => { p.eyes = 'happy'; p.mouth = 'grin'; };

/** Hold something in the right claw at height y. */
export const grip = (p, y) => { p.clawR.y = y; p.clawR.open = false; };

/** Both claws to the middle, working on something in front of him. */
export const busy = (p, t, ms = 200) => {
  p.clawL.x = 5; p.clawR.x = 5;
  p.clawL.y = 4 + frame(t, ms); p.clawR.y = 5 - frame(t, ms);
  p.clawL.open = false; p.clawR.open = false;
  p.lookY = 1;
};

export const claws = (p, y, open) => {
  for (const c of [p.clawL, p.clawR]) {
    c.y = y;
    if (open !== undefined) c.open = open;
  }
};

export const bothClaws = (p, x, y, open) => {
  for (const c of [p.clawL, p.clawR]) {
    c.x = x;
    c.y = y;
    if (open !== undefined) c.open = open;
  }
};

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

export function hat(p, rows) {
  front(p, (b, f) => art(b, rows, f.cx - rows[0].length / 2, f.top - rows.length + 2));
}

/** Little particles that rise from above Ferris' head. */
export function floaters(p, t, rows, { count = 3, period = 1800, spread = 20, rise = 16 } = {}) {
  front(p, (b, f) => {
    for (let i = 0; i < count; i++) {
      const u = ((t + (i * period) / count) % period) / period;
      if (t < (i * period) / count) continue;
      const x = f.cx - spread / 2 + ((i * 7) % (spread + 1)) - 2 + wave(u * period, 900, 2);
      art(b, rows, x, f.top - 4 - u * rise);
    }
  });
}

export function confetti(p, t) {
  front(p, (b) => {
    const colors = ['R', 'Y', 'G', 'B', 'V', 'P'];
    for (let i = 0; i < 28; i++) {
      const y = ((t / 45 + i * 17) % (GROUND - 4)) + 4;
      set(b, (i * 23) % W + wave(t + i * 99, 700, 2), y, colors[i % colors.length]);
    }
  });
}

export function sparkles(p, t, n = 6) {
  front(p, (b, f) => {
    for (let i = 0; i < n; i++) {
      const phase = frame(t + i * 170, 150, 4);
      if (phase === 3) continue;
      const x = f.cx - 24 + ((i * 29 + Math.floor((t + i * 170) / 600) * 11) % 48);
      const y = f.top - 14 + ((i * 13 + Math.floor((t + i * 170) / 600) * 7) % 22);
      set(b, x, y, 'Y');
      if (phase === 1) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) set(b, x + dx, y + dy, 'W');
    }
  });
}

/** Calm breathing and blinking used between the bigger animations. */
export function rest(p, t) {
  p.bob = frame(t, 700);
  p.clawL.y = frame(t + 350, 700);
  p.clawR.y = frame(t + 350, 700);
  if (t % 3100 > 2950) p.eyes = 'closed';
}

export const jog = (p, t, ms = 90) => {
  p.legs = frame(t, ms) ? 'walk0' : 'walk1';
  p.bob = frame(t, ms * 2);
  p.clawL.y = frame(t, ms * 2) ? -4 : 1;
  p.clawR.y = frame(t, ms * 2) ? 1 : -4;
  happy(p);
};
