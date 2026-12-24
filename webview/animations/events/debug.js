// A breakpoint is set, and the debugger starts, stops at one, and ends. Triggered by lib/triggers/debug.js.

import { GROUND, set, rect, text, art, line } from '../../sprite.js';
import { frame, wave, clamp01, front, happy, aside, grip, box, disc, ball } from '../kit.js';

const BUG = ['G.G.G', '.GGG.', 'GGDGG', '.GGG.', 'G.G.G'];
const LAPTOP = ['NNNNNNNNNNN', 'NBBBBBBBBBN', 'NBBBBBBBBBN', 'NBBBBBBBBBN', 'NBBBBBBBBBN', 'NBBBBBBBBBN', 'NBBBBBBBBBN', 'NBBBBBBBBBN', 'NNNNNNNNNNN', 'WWWWWWWWWWWWW', 'NNNNNNNNNNNNN'];

export default [
  { id: 'breakpointSet', label: 'Trying on a breakpoint', ms: 2400, polite: true, run(p, t) {
    // the red dot ends up as a clown's nose
    const u = clamp01((t - 200) / 700);
    const on = t > 1000;
    p.clawR.x = on ? 0 : Math.round(u * 10); p.clawR.y = on ? 0 : Math.round(-6 + u * 8); p.clawR.open = false;
    p.lookX = on ? 0 : 1 - Math.round(u); p.lookY = on ? 0 : Math.round(-1 + u);
    if (on) { happy(p); p.dx = t > 1300 && t < 2000 ? wave(t, 300, 1) : 0; }
    front(p, (b, f) => {
      if (on) ball(b, f.cx - 3, f.top + 3, 'R');
      else ball(b, f.cx + 13 - u * 15, f.top - 5 + u * 10, 'R');
    });
  } },
  { id: 'debugStart', label: 'Bug hunt', ms: 3400, run(p, t) {
    // the bug hops out of the machine and over his net
    aside(p);
    const u = clamp01((t - 700) / 2300);
    const swing = Math.max(0, wave(t, 700, 1));
    p.lookX = u > 0.8 ? -1 : 1; p.lookY = -1; p.mouth = 'open'; p.eyes = t > 500 ? 'wide' : 'open';
    grip(p, swing ? 1 : -5);
    front(p, (b, f) => {
      art(b, LAPTOP, 49, GROUND - 11);
      const [x, y] = swing ? [f.cx + 22, f.top + 1] : [f.cx + 19, f.top - 11];
      line(b, f.cx + 15, f.top + 5 + p.clawR.y, x, y, 'T');
      disc(b, x, y, 4, 'W'); disc(b, x, y, 3, '#ffffff33');
      art(b, BUG, 53 - u * 42, u ? GROUND - 9 - Math.abs(Math.sin(u * Math.PI * 3)) * 22 : GROUND - 9);
    });
  } },
  { id: 'breakpoint', label: 'Hit a breakpoint', ms: 2800, run(p, t) {
    p.eyes = 'wide'; p.mouth = 'open';
    p.bob = 0;
    grip(p, -5);
    p.clawL.y = -3;
    front(p, (b, f) => {
      const x = f.cx + 9;
      const y = f.top - 19 + (t < 200 ? frame(t, 50) * 2 : 0);
      rect(b, x + 3, y, 13, 17, 'R');
      rect(b, x, y + 3, 19, 11, 'R');
      for (let i = 1; i < 3; i++) rect(b, x + 3 - i, y + i, 13 + i * 2, 17 - i * 2, 'R');
      text(b, 'STOP', x + 2, y + 6, 'W');
      rect(b, x + 8, y + 17, 3, 8, 'N');
    });
  } },
  { id: 'debugStop', label: 'Putting the bug in a jar', ms: 3000, run(p, t) {
    aside(p, 8);
    const shut = t > 1100;
    grip(p, shut ? 1 : -6 + Math.round(clamp01((t - 400) / 700) * 5));
    p.lookY = 1;
    if (shut) { happy(p); p.lookY = 0; }
    front(p, (b, f) => {
      const x = f.cx + 18;
      const y = GROUND - 14;
      box(b, x, y, 13, 14, 'B');
      set(b, x + 2, y + 3, 'W'); set(b, x + 2, y + 4, 'W');
      art(b, BUG, x + 4 + wave(t, shut ? 900 : 300, 2), y + 7 - (frame(t, 260) && !shut ? 2 : 0));
      const lid = shut ? y - 2 : f.top - 6 + clamp01((t - 400) / 700) * 6;
      rect(b, x + 1, lid, 11, 2, 'C');
    });
  } },
];
