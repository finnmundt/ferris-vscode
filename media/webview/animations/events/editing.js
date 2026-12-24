// What happens in the editor: saving, pasting, undoing, typing risky Rust. Triggered by lib/triggers/editing.js.

import { art, rect, set, line } from '../../sprite.js';
import { front, frame, wave, clamp01, happy, disc, hat } from '../kit.js';

const WARNING = ['.....K.....', '....KYK....', '...KYKYK...', '..KYYKYYK..', '.KYYYYYYYK.', 'KYYYYKYYYYK', 'KKKKKKKKKKK'];

export default [
  { id: 'nod', label: 'Nodding at a save', ms: 900, polite: true, run(p, t) {
    p.bob = t > 150 && t < 450 ? 2 : 0;
    p.eyes = t > 150 && t < 600 ? 'happy' : 'open';
  } },
  { id: 'riskyWord', label: 'Wary of risky code', ms: 2600, say: 'careful now...', run(p, t) {
    p.eyes = 'wide'; p.mouth = 'wavy';
    p.clawL.y = -2; p.clawR.y = -4; p.clawR.open = false;
    front(p, (b, f) => {
      art(b, WARNING, f.cx + 13, f.top - 10 + frame(t, 250));
      const drop = (t % 900) / 900;
      rect(b, f.cx - 13, f.top + drop * 7, 2, 3, 'B');
    });
  } },
  { id: 'paste', label: 'Buried in paper', ms: 3200, say: 'that is a lot of code', run(p, t) {
    p.eyes = t < 1500 ? 'wide' : 'half'; p.mouth = 'open'; p.lookY = t < 1200 ? -1 : 0;
    front(p, (b, f) => {
      for (let i = 0; i < 16; i++) {
        const u = clamp01((t - i * 110) / 500);
        if (!u) continue;
        const x = f.cx - 20 + ((i * 13) % 34);
        const rest = f.top + 12 - Math.floor(i / 3) * 3;
        const y = t > 2700 ? rest + (t - 2700) / 20 : 8 + u * (rest - 8);
        rect(b, x, y, 9, 4, 'W');
        rect(b, x + 1, y + 1, 6, 1, 'N');
      }
    });
  } },
  { id: 'undo', label: 'Rewinding time', ms: 3000, say: 'ctrl+z, ctrl+z...', run(p, t) {
    p.lookX = 1; p.mouth = 'flat'; p.dx = -8;
    p.clawR.y = -4 + wave(t, 300, 2); p.clawR.open = false;
    front(p, (b) => {
      disc(b, 53, 30, 10, 'N');
      disc(b, 53, 30, 8, 'W');
      for (let k = 0; k < 4; k++) set(b, 53 + Math.cos((k * Math.PI) / 2) * 7, 30 + Math.sin((k * Math.PI) / 2) * 7, 'D');
      const a = -t / 130;
      line(b, 53, 30, 53 + Math.cos(a) * 6, 30 + Math.sin(a) * 6, 'R');
      line(b, 53, 30, 53 + Math.cos(a / 6) * 4, 30 + Math.sin(a / 6) * 4, 'D');
    });
  } },
];
