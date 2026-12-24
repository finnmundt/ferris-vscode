// You step away, come back, or have been at it for a long time. Triggered by lib/triggers/session.js.

import { art, line, rect } from '../../sprite.js';
import { frame, wave, front, happy, bothClaws, disc, squash, back } from '../kit.js';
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
    if (t < 1300) {
      // an hour is over: the clock rings
      p.eyes = 'wide'; p.lookY = -1; p.mouth = 'open';
      return front(p, (b, f) => {
        const x = f.cx + frame(t, 80);
        disc(b, x, f.top - 10, 6, 'N'); disc(b, x, f.top - 10, 5, 'W');
        rect(b, x, f.top - 14, 1, 5, 'E'); rect(b, x, f.top - 10, 3, 1, 'E');
        for (const side of [-1, 1]) { disc(b, x + side * 5, f.top - 17, 1, 'R'); line(b, f.cx + side * 10, f.top - 13, f.cx + side * 13, f.top - 15, 'Y'); }
      });
    }
    // up on his toes, and down again
    const up = Math.sin(((t - 1300) / 1350) * Math.PI) ** 2;
    squash(p, up > 0.3 ? -0.25 * up : 0.1);
    p.eyes = up > 0.3 ? 'closed' : 'happy'; p.mouth = up > 0.3 ? 'open' : 'smile';
    bothClaws(p, 3 * up, -2 - 8 * up, true);
  } },
];
