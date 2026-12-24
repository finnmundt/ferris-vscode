// You step away, come back, or have been at it for a long time. Triggered by lib/triggers/session.js.

import { art, line } from '../../sprite.js';
import { frame, wave, front, happy, bothClaws } from '../kit.js';
import { ZED } from '../props.js';

export default [
  // `stay`: keeps going, and replaces idling, until an animation that `ends` it
  { id: 'dozing', label: 'Dozing while you are away', ms: Infinity, every: 1200, stay: true, asleep: true, run(p, t) {
    // he may do this all night, so there is a new picture only every now and then
    p.eyes = 'closed'; p.legs = 'tuck';
    p.bob = 2 + frame(t, 2400);
    bothClaws(p, 0, 4, false);
    const n = frame(t, 1200, 4);
    front(p, (b, f) => { for (let i = 0; i < n; i++) art(b, ZED, f.cx + 2 + i * 5, f.top - 6 - i * 6); });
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
    if (up) front(p, (b, f) => { for (const side of [-1, 1]) line(b, f.cx - 0.5 + side * 20.5, f.top - 6, f.cx - 0.5 + side * 22.5, f.top - 11, 'W'); });
  } },
];
