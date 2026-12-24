// What happens in the editor: saving, pasting, undoing and redoing, many cursors, risky Rust. Triggered by lib/triggers/editing.js.

import { set, rect, art, line } from '../../sprite.js';
import { frame, wave, part, clamp01, front, back, jog, grip, disc } from '../kit.js';

const CRABLET = ['O.....O', 'OO...OO', '.OOOOO.', '.OEOEO.', '..OOO..', '.O.O.O.'];
const WARNING = ['.....K.....', '....KYK....', '...KYKYK...', '..KYYKYYK..', '.KYYYYYYYK.', 'KYYYYKYYYYK', 'KKKKKKKKKKK'];

export default [
  { id: 'nod', label: 'Nodding at a save', ms: 900, polite: true, run(p, t) {
    p.bob = t > 150 && t < 450 ? 2 : 0;
    p.eyes = t > 150 && t < 600 ? 'happy' : 'open';
  } },
  { id: 'riskyWord', label: 'Wary of risky code', ms: 2600, say: 'careful now...', run(p, t) {
    p.eyes = 'wide'; p.mouth = 'wavy';
    p.clawL.y = -2; grip(p, -4);
    front(p, (b, f) => {
      art(b, WARNING, f.cx + 13, f.top - 10 + frame(t, 250));
      const drop = (t % 900) / 900;
      rect(b, f.cx - 13, f.top + drop * 7, 2, 3, 'B');
    });
  } },
  { id: 'paste', label: 'Buried in paper', ms: 3200, say: 'that is a lot of code', run(p, t) {
    p.eyes = t < 1500 ? 'wide' : 'half'; p.mouth = 'open'; p.lookY = t < 1200 ? -1 : 0;
    p.clip = true;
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
    grip(p, -4 + wave(t, 300, 2));
    front(p, (b) => {
      disc(b, 53, 30, 10, 'N');
      disc(b, 53, 30, 8, 'W');
      for (let k = 0; k < 4; k++) set(b, 53 + Math.cos((k * Math.PI) / 2) * 7, 30 + Math.sin((k * Math.PI) / 2) * 7, 'D');
      const a = -t / 130;
      line(b, 53, 30, 53 + Math.cos(a) * 6, 30 + Math.sin(a) * 6, 'R');
      line(b, 53, 30, 53 + Math.cos(a / 6) * 4, 30 + Math.sin(a / 6) * 4, 'D');
    });
  } },
  { id: 'redo', label: 'Fast-forward', ms: 2600, run(p, t) {
    jog(p, t, 60);
    p.lookX = 1;
    back(p, (b, f) => {
      for (let i = 0; i < 5; i++) rect(b, f.cx - 14 - part(t + i * 130, 320) * 18, f.top - 2 + i * 4, 7, 1, 'N');
    });
    front(p, (b, f) => {
      for (const dx of [-7, 1]) for (let i = 0; i < 5; i++) rect(b, f.cx + dx + i, f.top - 14 + i, 1, 9 - i * 2, frame(t, 200) ? 'B' : 'W');
    });
  } },
  { id: 'multicursor', label: 'One claw, many cursors', ms: 3200, polite: true, run(p, t) {
    // four little ones copy every move he makes
    const up = frame(t, 400);
    p.clawL.y = up ? -7 : 1; p.clawR.y = up ? 1 : -7;
    p.bob = frame(t, 200); p.mouth = 'grin';
    front(p, (b, f) => {
      const here = clamp01(t / 400);
      [-27, -17, 10, 20].forEach((dx, i) => {
        const y = f.top - 10 - (i % 3 ? 4 : 0) - frame(t, 200) + (1 - here) * 8;
        if (here < 1 && frame(t, 60)) return;
        art(b, CRABLET, f.cx + dx, y);
        // the raised claw is one higher
        set(b, f.cx + dx + (up ? 0 : 6), y - 1, 'O');
        if (frame(t, 500)) rect(b, f.cx + dx + 8, y - 1, 1, 7, 'W');
      });
    });
  } },
];
