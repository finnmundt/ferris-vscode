// You step away, come back, or have been at it for a long time. Triggered by lib/triggers/session.js.

import { art, rect, set } from '../../sprite.js';
import { front, frame, wave, happy, bothClaws, floaters } from '../kit.js';

const ZED = ['BBBB', '..B.', '.B..', 'BBBB'];

export default [
  // `stay`: keeps going, and replaces idling, until an animation that `ends` it
  { id: 'dozing', label: 'Dozing while you are away', ms: Infinity, stay: true, asleep: true, run(p, t) {
    p.eyes = 'closed'; p.legs = 'tuck';
    p.bob = 2 + frame(t, 1300);
    bothClaws(p, 0, 4, false);
    if (t > 1500) floaters(p, t - 1500, ZED, { count: 2, period: 3600, spread: 10, rise: 14 });
  } },
  { id: 'wake', label: 'Welcome back', ms: 2600, ends: 'dozing', say: "you're back!", run(p, t) {
    if (t < 500) { p.eyes = 'wide'; p.mouth = 'open'; p.dy = -Math.round(Math.sin((t / 500) * Math.PI) * 7); }
    else { happy(p); p.clawR.y = -8; p.clawR.x = wave(t, 300, 2); }
  } },
  { id: 'takeBreak', label: 'Suggesting a stretch', ms: 4000, say: 'time to stretch!', polite: true, run(p, t) {
    const up = frame(t, 1000) === 1;
    p.eyes = up ? 'closed' : 'happy'; p.mouth = up ? 'open' : 'smile';
    bothClaws(p, up ? 3 : -2, up ? -10 : -1, true);
    p.dy = up ? -2 : 0; p.bob = up ? 0 : 2;
    front(p, (b, f) => { if (up) for (const x of [-23, 22]) for (let i = 0; i < 3; i++) set(b, f.cx + x, f.top - 8 - i * 2, 'W'); });
  } },
];
