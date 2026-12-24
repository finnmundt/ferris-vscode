// Click, drag and throw, and where the pointer is.

const DRAG_AFTER = 5; // px; less is a click
const TRAIL = 80; // ms of movement that decide how fast he flies when let go
const THROW = 50; // ms: a jerk shorter than this, after holding still, is a tremble and hardly counts

const recent = (trail, now) => trail.filter((p) => now - p.t < TRAIL);

/** Calls `changed()` after everything that may change what is on screen. */
export function listenToMouse(hit, body, brain, clock, changed) {
  let press = null;

  function release(e) {
    if (e.pointerId !== press?.id) return;
    const now = clock();
    hit.classList.remove('held');
    if (brain.mode === 'drag') {
      const trail = recent(press.trail, now);
      const [first, last] = trail.length ? [trail[0], trail.at(-1)] : [press, press];
      const seconds = Math.max(last.t - first.t, THROW) / 1000;
      brain.letGo(now, (last.x - first.x) / seconds, (first.y - last.y) / seconds);
    } else if (e.type === 'pointerup') brain.poke(now);
    press = null;
    changed();
  }

  function take(now) {
    body.hold(body.x, body.lift);
    // he hangs from the pointer where it was pressed
    press.dx = body.x - press.x;
    press.dy = body.lift + press.y;
    press.held = true;
    brain.grab(now);
    hit.classList.add('held');
  }

  hit.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || press) return; // a second finger changes nothing
    hit.setPointerCapture(e.pointerId);
    press = { id: e.pointerId, x: e.clientX, y: e.clientY, t: clock(), held: false, trail: [] };
    if (brain.mode !== 'fly' || !brain.present) return;
    take(clock()); // caught in the air
    changed();
  });

  hit.addEventListener('pointermove', (e) => {
    if (e.pointerId !== press?.id) return;
    if (!(e.buttons & 1)) return release(e); // the button came up somewhere we could not see
    const now = clock();
    if (brain.mode !== 'drag') {
      if (press.held || !brain.present) return release({ pointerId: e.pointerId }); // he was taken away
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < DRAG_AFTER) return;
      take(now);
    }
    brain.carry(e.clientX, e.clientY, now);
    body.hold(e.clientX + press.dx, press.dy - e.clientY);
    press.trail = [...recent(press.trail, now), { x: e.clientX, y: e.clientY, t: now }];
    changed();
  });

  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) hit.addEventListener(type, release);
  window.addEventListener('blur', () => press && release({ pointerId: press.id }));

  const hover = (over) => () => {
    brain.hovered = over;
    changed();
  };
  hit.addEventListener('pointerenter', hover(true));
  hit.addEventListener('pointerleave', hover(false));

  let look = null;
  function pointAt(x) {
    brain.pointer = x;
    if (brain.look !== look) changed();
    look = brain.look;
  }
  window.addEventListener('pointermove', (e) => pointAt(e.clientX));
  document.addEventListener('pointerleave', () => pointAt(null));
}
