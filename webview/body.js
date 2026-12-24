// Where Ferris is in his box and how he gets around in it. Plain numbers, no browser in here.
// `x` is his middle and `lift` his height above the floor, in css px; speeds are px per second, up is positive.

export const HALF = 21; // half his width in picture pixels, claws included
export const TALL = 22; // his height in picture pixels, raised claws included
const FLOOR = 4; // css px between his feet and the bottom edge of the box
const WALKING = 13; // picture pixels per second
const MAKING_ROOM = 60;

const STEP = 1 / 240; // flights advance in fixed steps, so they look the same on every screen
const GRAVITY = 1400;
const AIR = 0.5; // share of the sideways speed left after a second in the air
const FRICTION = 1000; // px/s lost per second of sliding
const KEPT = { wall: 0.6, ceiling: 0.35, floor: 0.55 }; // share of the speed left after a bounce
const TOO_SLOW = 60; // no more bouncing below this speed
const TOP_SPEED = 1100; // px per second

const between = (a, b) => a + Math.random() * (b - a);
const limit = (speed) => Math.min(Math.max(speed, -TOP_SPEED), TOP_SPEED);

export class Body {
  x = 0;
  lift = 0;
  vx = 0;
  vy = 0;
  scale = 2; // css px per picture pixel
  width = 0; // of the box
  height = 0;
  target = 0; // where a walk ends
  #owed = 0; // time not yet turned into steps
  #entering = false; // still above the box

  get floor() {
    return this.height - FLOOR;
  }

  /** The highest his feet can be with all of him still in the box. */
  get ceiling() {
    return Math.max(0, this.floor - TALL * this.scale);
  }

  /** How high animations fly. Leaves space for what is above him, without grounding him in a low box. */
  get flyRoom() {
    return Math.max(this.floor - 46 * this.scale, this.ceiling * 0.6);
  }

  /** The range of x that keeps `left` and `right` picture pixels beside his middle in the box. */
  range(left = HALF, right = left) {
    const lo = left * this.scale;
    const hi = this.width - right * this.scale;
    return lo < hi ? [lo, hi] : [(lo + hi) / 2, (lo + hi) / 2];
  }

  clamp(x, left, right) {
    const [lo, hi] = this.range(left, right);
    return Math.min(Math.max(x, lo), hi);
  }

  /** The box has a new size, or he has. */
  resize(width, height, scale = this.scale) {
    Object.assign(this, { width, height, scale });
    this.x = this.clamp(this.x);
    this.target = this.clamp(this.target);
    if (!this.#entering) this.lift = Math.min(this.lift, this.ceiling);
  }

  // ---------- in the air ----------

  /** From above the box, straight down. */
  enter() {
    this.throw(0, 0);
    this.lift = this.floor + 20 * this.scale;
    this.#entering = true;
  }

  /** Carried to a place, as far as the box allows. */
  hold(x, lift) {
    this.x = this.clamp(x);
    this.lift = Math.min(Math.max(0, lift), this.ceiling);
    this.#entering = false;
  }

  throw(vx, vy) {
    const [lo, hi] = this.range();
    // where he fills the box there is nowhere to fly
    this.vx = lo < hi ? limit(vx) : 0;
    this.vy = this.ceiling > 0 ? limit(vy) : 0;
    this.#owed = 0;
  }

  /** On the floor at once. */
  land() {
    this.lift = this.vx = this.vy = 0;
  }

  /** On the floor and out of speed. */
  get still() {
    return this.lift === 0 && this.vx === 0 && this.vy === 0;
  }

  /** Flies, bounces and slides for `dt` seconds. Returns what he hit: `{ side, speed }`. */
  fly(dt) {
    const hits = [];
    for (this.#owed += dt; this.#owed >= STEP && !this.still; this.#owed -= STEP) this.#flyStep(hits);
    return hits;
  }

  #flyStep(hits) {
    if (this.lift === 0 && this.vy === 0) {
      this.vx = Math.sign(this.vx) * Math.max(0, Math.abs(this.vx) - FRICTION * STEP);
    } else {
      this.vy -= GRAVITY * STEP;
      this.vx *= AIR ** STEP;
    }
    this.x += this.vx * STEP;
    this.lift += this.vy * STEP;

    const inside = this.clamp(this.x);
    if (this.x !== inside) {
      hits.push({ side: this.vx < 0 ? 'left' : 'right', speed: Math.abs(this.vx) });
      this.x = inside;
      this.vx *= -KEPT.wall;
    }
    if (this.lift <= this.ceiling) this.#entering = false;
    else if (!this.#entering) {
      hits.push({ side: 'ceiling', speed: this.vy });
      this.lift = this.ceiling;
      this.vy *= -KEPT.ceiling;
    }
    if (this.lift < 0 || (this.lift === 0 && this.vy < 0)) {
      hits.push({ side: 'floor', speed: -this.vy });
      this.lift = 0;
      this.vy = -this.vy * KEPT.floor > TOO_SLOW ? -this.vy * KEPT.floor : 0;
    }
  }

  // ---------- on his feet ----------

  /** Picks somewhere properly different, so he uses the whole width. False if there is nowhere to go. */
  pickTarget() {
    const [lo, hi] = this.range();
    if (hi - lo < 8) return false;
    do this.target = between(lo, hi);
    while (Math.abs(this.target - this.x) < (hi - lo) * 0.35);
    return true;
  }

  get heading() {
    return Math.sign(this.target - this.x);
  }

  /** One step of a walk. True once he is there. */
  walk(dt) {
    const way = WALKING * this.scale * dt;
    if (Math.abs(this.target - this.x) <= Math.max(way, 2)) return true;
    this.x += this.heading * way;
    return false;
  }

  /** Steps away from the walls until `left` and `right` picture pixels fit in beside him. True once they do. */
  makeRoom(left, right, dt) {
    const gap = this.clamp(this.x, left, right) - this.x;
    const way = MAKING_ROOM * this.scale * dt;
    this.x += Math.abs(gap) <= way ? gap : Math.sign(gap) * way;
    return Math.abs(gap) <= way;
  }
}
