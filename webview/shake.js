// Tells shaking from carrying: quick changes of direction, sideways or up and down, several in a short time.

const STROKE = 12; // px the pointer has to come back before it counts as a turn
const QUICK = 300; // ms a stroke may take
const TURNS = 4; // this many turns ...
const WINDOW = 900; // ... within this many ms are shaking
const PAUSE = 350; // ms without a turn end it

/** Watches one axis. Returns true whenever the pointer has turned back after a quick stroke. */
function turns() {
  let peak = null; // the farthest point of the current stroke
  let peakAt = 0;
  let began = 0; // when the current stroke did
  let direction = 0;
  return (value, now) => {
    if (peak === null) [peak, peakAt, began] = [value, now, now];
    const moved = value - peak;
    if (direction === 0) {
      if (Math.abs(moved) >= STROKE) [direction, peak, peakAt] = [Math.sign(moved), value, now];
      return false;
    }
    if (moved * direction >= 0) {
      if (moved) [peak, peakAt] = [value, now];
      return false;
    }
    if (Math.abs(moved) < STROKE) return false;
    const quick = peakAt - began <= QUICK && now - peakAt <= QUICK;
    [began, peak, peakAt, direction] = [peakAt, value, now, -direction];
    return quick;
  };
}

export class ShakeMeter {
  #axes = [turns(), turns()].map((turned) => ({ turned, times: [] })); // x and y
  #since = null; // when the shaking began
  #last = 0; // when he was turned last

  /** The pointer took hold of him or moved while holding him. */
  add(x, y, now) {
    [x, y].forEach((value, i) => {
      const axis = this.#axes[i];
      if (!axis.turned(value, now)) return;
      axis.times = [...axis.times.filter((t) => now - t < WINDOW), now];
      this.#last = now;
      if (axis.times.length >= TURNS) this.#since ??= axis.times[0];
    });
  }

  /** When the shaking that is going on now began, or null. */
  since(now) {
    if (this.#since !== null && now - this.#last > PAUSE) {
      this.#since = null;
      for (const axis of this.#axes) axis.times = [];
    }
    return this.#since;
  }
}
