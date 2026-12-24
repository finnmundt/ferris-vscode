// Scenes in which the big Ferris gives way to a stage of its own, and what is built up on it.

import { GROUND, W, H, rect, set, line } from '../sprite.js';
import { clamp01, frame, ramp, wave, disc } from './kit.js';

const GRAIN = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const DISSOLVE = 300;

/** Shows only what `paint` draws. It dissolves in over him and out again at the end. */
export function scene(p, t, ms, paint) {
  const there = Math.min(ramp(t, 0, DISSOLVE), ramp(t, ms, ms - DISSOLVE));
  if (there === 1) p.gone = true;
  p.front.push(there === 1 ? paint : (b, f) => {
    const own = new Uint32Array(W * H);
    paint(own, f);
    for (let i = 0; i < own.length; i++) if (GRAIN[(i % W) % 4 + (Math.floor(i / W) % 4) * 4] < there * 16) b[i] = own[i];
  });
}

// ---------- shapes ----------

export function oval(b, cx, cy, rx, ry, color) {
  for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) {
    const half = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2));
    for (let x = Math.ceil(cx - half); x <= cx + half; x++) set(b, x, y, color);
  }
}

/** An outline, dot by dot; `from` and `to` are shares of the full round, starting on the right. */
export function ring(b, cx, cy, rx, ry, color, from = 0, to = 1) {
  const n = Math.ceil((rx + ry) * 4);
  for (let i = Math.ceil(from * n); i <= to * n; i++) set(b, cx + Math.cos((i / n) * Math.PI * 2) * rx, cy + Math.sin((i / n) * Math.PI * 2) * ry, color);
}

/** A filled polygon: x and y of each corner, one after the other. */
export function shape(b, color, ...at) {
  const corners = [];
  for (let i = 0; i < at.length; i += 2) corners.push([at[i], at[i + 1]]);
  const rows = corners.map(([, y]) => y);
  for (let y = Math.round(Math.min(...rows)); y <= Math.round(Math.max(...rows)); y++) {
    const cuts = [];
    corners.forEach(([x0, y0], i) => {
      const [x1, y1] = corners[(i + 1) % corners.length];
      if (y0 === y1 ? false : y >= Math.min(y0, y1) && y < Math.max(y0, y1)) cuts.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0));
    });
    cuts.sort((m, n) => m - n);
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let x = Math.round(cuts[i]); x <= Math.round(cuts[i + 1]); x++) set(b, x, y, color);
  }
}

/** A screen with rounded corners, for scenes that need their own background. */
export function panel(b, x, y, w, h, color) {
  rect(b, x + 1, y, w - 2, h, color);
  rect(b, x, y + 1, w, h - 2, color);
}

// ---------- sky ----------

export function stars(b, t, n, x, y, w, h) {
  for (let i = 0; i < n; i++) if (frame(t + i * 370, 700, 5)) set(b, x + ((i * 23 + 5) % w), y + ((i * 13 + (i >> 2)) % h), i % 4 ? 'W' : 'Y');
}

export function moon(b, x, y, r, color = 'Y', spots = '#e0b022') {
  disc(b, x, y, r, color);
  for (const [dx, dy, size] of [[-0.4, -0.3, 0.2], [0.35, 0.1, 0.15], [-0.1, 0.5, 0.17]]) disc(b, Math.round(x + dx * r), Math.round(y + dy * r), Math.round(size * r), spots);
}

export function cloud(b, x, y, color = 'W') {
  rect(b, x, y + 2, 13, 3, color); rect(b, x + 2, y + 1, 5, 1, color); rect(b, x + 6, y, 4, 2, color); rect(b, x + 1, y + 5, 11, 1, color);
}

/** Lightning from one point to another; it looks different every 80 ms. */
export function bolt(b, x0, y0, x1, y1, t, color = 'Y') {
  let [x, y] = [x0, y0];
  for (let i = 1; i <= 5; i++) {
    const off = i === 5 ? 0 : (((Math.floor(t / 80) * 7 + i * 5) % 7) - 3);
    const [nx, ny] = [x0 + ((x1 - x0) * i) / 5 + off, y0 + ((y1 - y0) * i) / 5];
    line(b, x, y, nx, ny, color);
    [x, y] = [nx, ny];
  }
}

export function rain(b, t, color = 'B', n = 20, top = 0) {
  for (let i = 0; i < n; i++) rect(b, (i * 13 + 3) % W, top + ((t / 22 + i * 19) % (GROUND - top - 2)), 1, 2, color);
}

// ---------- ground and town ----------

/** Waves from the row `y` down to the ground. */
export function sea(b, t, y, x0 = 0, x1 = W, color = 'B') {
  for (let x = x0; x < x1; x++) {
    const top = y + wave(t + x * 90, 1500, 1.2);
    rect(b, x, top, 1, GROUND + 1 - top, color);
    if ((x + Math.floor(t / 260)) % 7 < 3) set(b, x, top, 'W');
    if ((x * 3 + Math.floor(t / 400)) % 17 < 3) set(b, x, top + 4, '#7cc4ff');
  }
}

/** A row of houses standing on `base`: each entry is [width, height]. Their windows go on and off. */
export function skyline(b, t, x, base, houses, color = 'D') {
  houses.forEach(([w, h], n) => {
    rect(b, x, base - h, w, h, color);
    for (let j = 2; j < h - 1; j += 3) for (let i = 1; i < w - 1; i += 2) if ((i * 7 + j * 5 + n * 3 + Math.floor(t / 900)) % 5 < 2) set(b, x + i, base - h + j, 'Y');
    x += w + 1;
  });
}

export function flames(b, t, x, y, w, h) {
  for (let i = 0; i < w; i++) {
    const rim = Math.min(1, 0.45 + Math.min(i, w - 1 - i) / 4);
    const tall = Math.max(1, Math.round(h * rim * (0.6 + 0.4 * Math.sin(t / 70 + i * 2.1))));
    rect(b, x + i, y - tall, 1, tall, 'R');
    rect(b, x + i, y - Math.round(tall * 0.6), 1, Math.round(tall * 0.6), 'Y');
  }
}

/** Puffs that rise from a point and fade by getting smaller. */
export function smoke(b, t, x, y, { color = 'N', rise = 14, drift = 3, n = 4, size = 2 } = {}) {
  for (let i = 0; i < n; i++) {
    const u = ((t / 1400) + i / n) % 1;
    const r = Math.round(size * (1 - Math.abs(u - 0.4)));
    const [px, py] = [x + u * drift + wave(t + i * 300, 900, 1), y - u * rise];
    if (r > 0) disc(b, Math.round(px), Math.round(py), r, color);
    else set(b, px, py, color);
  }
}

export function bricks(b, x, y, w, h, color = 'M', joint = '#5c0f20') {
  rect(b, x, y, w, h, color);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (j % 4 === 3 || (i + (Math.floor(j / 4) % 2) * 3) % 6 === 5) set(b, x + i, y + j, joint);
}

/** From 0 up and back down to 0 again within the time from `a` to `d`, resting at 1 from `b` to `c`. */
export const swell = (t, a, b, c, d) => clamp01(Math.min((t - a) / (b - a), (d - t) / (d - c)));
