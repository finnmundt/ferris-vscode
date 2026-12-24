// Where Ferris is in his box and how he gets around in it. Plain numbers, no browser in here.
// `x` is his middle and `lift` his height above the floor, in css px; speeds are per second.

export const HALF = 21; // half his width in picture pixels, claws included
export const TALL = 22; // his height in picture pixels, raised claws included
const FLOOR = 4; // css px between his feet and the bottom edge of the box
const GRAVITY = 1400;
const WALKING = 13; // picture pixels per second
const MAKING_ROOM = 60;
const TOP_SPEED = 700; // px per second

const between = (a, b) => a + Math.random() * (b - a);

export class Body {
  x = 0;
  lift = 0;
  vx = 0;
  vy = 0;
  scale = 2; // css px per picture pixel
  width = 0; // of the box
  height = 0;
  target = 0; // where a walk ends
  peak = 0;

  get floor() {
    return this.height - FLOOR;
  }

  /** The highest his feet can be with all of him still in the box. */
  get ceiling() {
    return Math.max(0, this.floor - TALL * this.scale);
  }

  /** How high flights go. Leaves space for what is above him, without grounding him in a low box. */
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

  drop(vx = 0, vy = 0) {
    this.vx = Math.min(Math.max(vx, -TOP_SPEED), TOP_SPEED);
    this.vy = Math.min(Math.max(vy, -TOP_SPEED), TOP_SPEED);
    this.peak = this.lift;
  }

  /** One step of a fall. True once he is down. */
  fall(dt) {
    this.vy -= GRAVITY * dt;
    this.lift += this.vy * dt;
    this.x += this.vx * dt;
    this.vx *= 0.5 ** dt;
    const inside = this.clamp(this.x);
    if (this.x !== inside) {
      this.x = inside;
      this.vx *= -0.6;
    }
    return this.lift <= 0;
  }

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
