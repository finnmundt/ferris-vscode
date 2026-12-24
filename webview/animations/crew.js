// The small cast for scenes with more than one figure. All of them stand on the row `y`, their middle at `x`.

import { art, line, rect, set } from '../sprite.js';

const SHADES = { O: 'S', B: '#2a74bd', G: '#279450', V: '#6c45c4', Y: '#d19c12', N: 'D', R: '#a01526', P: '#d8628a', D: '#333c48', W: 'N', T: 'C', C: '#54310f', E: 'E' };

const MINI = ['..OOOOOOO..', '.OLOOOOOOO.', 'OOOOOOOOOOO', 'OOOOOOOOOOO', '.SOOOOOOOS.', '..SSSSSSS..'];
const PINCER = { open: ['O..O', 'O.OO', 'OOOO', '.OO.'], shut: ['.OO.', 'OOOO', 'OOOO', '.OO.'] };
const LOOKS = {
  open: ['EE', 'WE', 'EE'], wide: ['WWW', 'WEW', 'WWW'], closed: ['..', 'EE', '..'], half: ['..', 'WE', 'EE'], happy: ['.E.', 'E.E', '...'],
  angry: ['E..', 'EE.', 'WE.'], glow: ['..', 'YY', '..'], red: ['..', 'RR', '..'], dead: ['E.E', '.E.', 'E.E'], none: [],
};
const MOUTHS = { smile: ['E.E', '.E.'], open: ['EEE', 'ERE'], flat: ['EEE'], fangs: ['EEE', 'W.W'], none: [] };

/**
 * A small crab, 11 pixels wide, 19 with his claws, 8 tall. `l` and `r` are the heights of his claws (negative is
 * up), `lx` and `rx` move them towards the middle; `claws` can be 'l' or 'r' for only one of them, or false.
 * `step` 0 or 1 moves his legs, null hides them.
 */
export function mini(b, x, y, { color = 'O', eyes = 'open', mouth = 'smile', l = 0, r = 0, lx = 0, rx = 0, open = true, step = 0, look = 0, claws = true } = {}) {
  x = Math.round(x) - 5;
  y = Math.round(y) - 7;
  const shade = SHADES[color] || color;
  const swap = { O: color, S: shade, L: color === 'O' ? 'L' : color };
  if (step !== null) {
    for (const [root, foot] of [[2, 1 - step], [4, 3 + step], [6, 7 - step], [8, 9 + step]]) {
      set(b, x + root, y + 6, shade);
      set(b, x + foot, y + 7, shade);
    }
  }
  art(b, MINI, x, y, { swap });
  if (claws) {
    for (const [side, up, inward] of [[-1, l, lx], [1, r, rx]]) {
      if (claws === (side < 0 ? 'r' : 'l')) continue;
      const cx = side < 0 ? x - 4 + inward : x + 11 - inward;
      const cy = y - 1 + up;
      line(b, side < 0 ? x : x + 10, y + 3, cx + (side < 0 ? 2 : 1), cy + 3, shade);
      art(b, PINCER[open ? 'open' : 'shut'], cx, cy, { flip: side > 0, swap });
    }
  }
  const eye = LOOKS[eyes];
  art(b, eye, x + 2 + look, y + 1);
  art(b, eye, x + 9 - (eye[0]?.length || 0) + look, y + 1, { flip: eyes !== 'open' });
  art(b, MOUTHS[mouth], x + 4, y + 4);
}

const TINY = [
  ['O.O...O.O', 'OOO...OOO', '.O.OOO.O.', '..OEOEO..', '..OOOOO..', '...OOO...'],
  ['.........', 'O.O...O.O', 'OOOOOOOOO', '..OEOEO..', '..OOOOO..', '...OOO...'],
];

/** A crab for crowds, 9 pixels wide and 7 tall, with his claws up or down. */
export function tiny(b, x, y, color = 'O', { step = 0, down = false, eye = 'E' } = {}) {
  x = Math.round(x) - 4;
  y = Math.round(y) - 6;
  art(b, TINY[down ? 1 : 0], x, y, { swap: { O: color, E: eye } });
  for (const leg of step ? [2, 5] : [3, 6]) set(b, x + leg, y + 6, SHADES[color] || color);
}

/** Something to wear for a small crab, its lowest row on his forehead. */
export const wear = (b, x, y, rows, options) => art(b, rows, Math.round(x) - Math.floor(rows[0].length / 2), Math.round(y) - 6 - rows.length, options);

/** A cape behind a small crab, blowing to the left (or right). */
export function cape(b, x, y, color, t, side = -1) {
  for (let i = 0; i < 7; i++) {
    const lift = Math.round(Math.sin(t / 110 + i) * (i / 4));
    rect(b, Math.round(x) + side * (3 + i), Math.round(y) - 6 + lift, 1, 6 - Math.floor(i / 3), color);
  }
}
