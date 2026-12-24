// Puts Ferris on the screen: the canvas, the area that takes the mouse, the speech bubble.

import { W, H, GROUND } from './sprite.js';
import { HALF, TALL } from './body.js';

const HIT_TALL = 18; // picture pixels

const $ = (id) => document.getElementById(id);

export class Stage {
  hit = $('hit');
  #canvas = $('ferris');
  #bubble = $('bubble');
  #ctx = this.#canvas.getContext('2d');
  #body;
  #scale = 0;

  constructor(body) {
    this.#body = body;
    this.#canvas.width = W;
    this.#canvas.height = H;
  }

  draw(picture) {
    this.#ctx.putImageData(new ImageData(new Uint8ClampedArray(picture.buffer), W, H), 0, 0);
  }

  /** `words` go into the bubble; no words, no bubble. */
  place(words) {
    const { x, lift, floor, scale } = this.#body;
    if (scale !== this.#scale) {
      this.#scale = scale;
      this.#canvas.style.width = `${W * scale}px`;
      this.#canvas.style.height = `${H * scale}px`;
      this.hit.style.width = `${HALF * 2 * scale}px`;
      this.hit.style.height = `${HIT_TALL * scale}px`;
    }
    const at = (el, left, top) => (el.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`);
    at(this.#canvas, x - (W * scale) / 2, floor - GROUND * scale - lift);
    at(this.hit, x - HALF * scale, floor - HIT_TALL * scale - lift);
    this.#canvas.hidden = false;
    this.hit.hidden = false;
    this.#speak(words, at);
  }

  hide() {
    this.#canvas.hidden = true;
    this.hit.hidden = true;
    this.#bubble.hidden = true;
  }

  #speak(words, at) {
    const bubble = this.#bubble;
    bubble.hidden = !words;
    if (!words) return;
    if (bubble.textContent !== words) bubble.textContent = words;
    const { x, lift, floor, scale, width } = this.#body;
    const wide = bubble.offsetWidth;
    const fit = (left) => Math.min(Math.max(left, 3), Math.max(3, width - wide - 3));
    let left = x - wide / 2;
    let top = floor - lift - (TALL + 4) * scale - bubble.offsetHeight;
    if (top < 2) {
      // no headroom: speak from the side, so the bubble does not cover him
      const right = x + HALF * scale + 4;
      left = right + wide <= width ? right : x - HALF * scale - 4 - wide;
      top = Math.max(2, floor - lift - 16 * scale);
    }
    at(bubble, fit(left), top);
  }
}
