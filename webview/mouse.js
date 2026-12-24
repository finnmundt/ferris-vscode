// Click, drag and throw, and where the pointer is.

const DRAG_AFTER = 5; // px; less is a click
const TRAIL = 80; // ms of movement that decide how fast he flies when let go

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
      const [first, last] = [trail[0], trail.at(-1)];
      const seconds = trail.length > 1 ? (last.t - first.t) / 1000 : 0;
      if (seconds) brain.letGo(now, (last.x - first.x) / seconds, (first.y - last.y) / seconds);
      else brain.letGo(now, 0, 0);
    } else if (e.type === 'pointerup') brain.poke(now);
    press = null;
    changed();
  }

  hit.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    hit.setPointerCapture(e.pointerId);
    press = { id: e.pointerId, x: e.clientX, y: e.clientY, offX: e.clientX - body.x, offY: e.clientY - (body.floor - body.lift), trail: [] };
  });

  hit.addEventListener('pointermove', (e) => {
    if (e.pointerId !== press?.id) return;
    if (!(e.buttons & 1)) return release(e); // the button came up somewhere we could not see
    const now = clock();
    if (brain.mode !== 'drag') {
      if (press.trail.length || !brain.present) return release({ pointerId: e.pointerId }); // he was taken away
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < DRAG_AFTER) return;
      brain.grab(now);
      hit.classList.add('held');
    }
    brain.carry(e.clientX, e.clientY, now);
    body.x = body.clamp(e.clientX - press.offX);
    body.lift = Math.min(Math.max(0, body.floor - (e.clientY - press.offY)), body.ceiling);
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
