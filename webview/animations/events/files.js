// Opening Cargo.toml, a README or a file with secrets; creating, renaming and deleting files. Triggered by lib/triggers/files.js.

import { GROUND, set, rect, art, line, text } from '../../sprite.js';
import { frame, clamp01, front, happy, aside, grip, bothClaws, box } from '../kit.js';
import { CRATE, BOOK, SPECS } from '../props.js';

export default [
  { id: 'openManifest', label: 'Checking the crate list', ms: 3400, polite: true, say: 'who do we depend on?', run(p, t) {
    aside(p);
    grip(p, -4 + Math.min(3, Math.floor(t / 700)) * 2);
    front(p, (b) => {
      rect(b, 45, 22, 18, 26, 'W');
      for (let i = 0; i < 4; i++) {
        art(b, ['CCC', 'CTC', 'CCC'], 47, 25 + i * 6);
        rect(b, 52, 26 + i * 6, 8, 1, 'N');
        if (t > 600 + i * 600) { set(b, 60, 27 + i * 6, 'G'); set(b, 61, 26 + i * 6, 'G'); set(b, 62, 25 + i * 6, 'G'); }
      }
    });
  } },
  { id: 'openReadme', label: 'Reading the README', ms: 3400, polite: true, say: 'reading the docs!', run(p, t) {
    p.lookY = 1; p.mouth = 'flat';
    p.lookX = [-1, 0, 1][Math.floor(t / 300) % 3];
    bothClaws(p, 5, 4); p.clawL.open = false; p.clawR.open = false;
    front(p, (b, f) => {
      art(b, SPECS, f.cx - 7, f.top + 3);
      art(b, BOOK, f.cx - 7, f.top + 9);
      if (t % 1100 > 900) line(b, f.cx - 1, f.top + 14, f.cx + 2, f.top + 7, 'W'); // turns a page
    });
  } },
  { id: 'secrets', label: 'Not looking at your secrets', ms: 3200, polite: true, run(p, t) {
    const covered = t > 250 && t < 2700;
    const peeks = t > 1300 && t < 1900;
    p.mouth = covered ? 'flat' : 'smile';
    if (covered) {
      p.eyes = 'none';
      p.clawL.x = 12; p.clawL.y = 1; p.clawL.open = false;
      p.clawR.x = peeks ? 5 : 12; p.clawR.y = peeks ? 4 : 1; p.clawR.open = false;
    }
    front(p, (b, f) => {
      if (covered && peeks) { rect(b, f.cx + 3, f.top + 3, 4, 4, 'E'); set(b, f.cx + 4, f.top + 3, 'W'); }
      const y = f.top - 14;
      box(b, f.cx - 3, y, 7, 6, 'N');
      rect(b, f.cx - 5, y + 5, 11, 7, 'Y'); rect(b, f.cx, y + 7, 1, 3, 'D');
    });
  } },
  { id: 'created', label: 'Unpacking a new file', ms: 2800, say: 'fresh file!', run(p, t) {
    aside(p, 8);
    const open = t > 800;
    p.clawR.y = open ? -5 : 1;
    if (open) happy(p); else p.mouth = 'open';
    front(p, (b, f) => {
      art(b, CRATE, f.cx + 18, GROUND - 6);
      if (!open) return;
      rect(b, f.cx + 15, GROUND - 9, 4, 2, 'C'); rect(b, f.cx + 25, GROUND - 9, 4, 2, 'C');
      const y = GROUND - 9 - Math.min(14, (t - 800) / 50);
      rect(b, f.cx + 19, y - 6, 7, 9, 'W'); rect(b, f.cx + 20, y - 4, 4, 1, 'N'); rect(b, f.cx + 20, y - 2, 5, 1, 'N');
    });
  } },
  { id: 'renamed', label: 'Relabelling a box', ms: 2800, say: 'new name, same crate', run(p, t) {
    aside(p, 8); p.mouth = 'tongue';
    const stuck = t > 1500;
    grip(p, stuck ? -6 : -2 + frame(t, 150));
    if (stuck) happy(p);
    front(p, (b, f) => {
      rect(b, 46, GROUND - 14, 17, 14, 'C'); rect(b, 46, GROUND - 14, 17, 2, 'T');
      const off = clamp01((t - 300) / 600);
      if (off < 1) { rect(b, 49, GROUND - 10 - off * 12, 11, 7, 'N'); text(b, 'A', 53, GROUND - 9 - off * 12, 'D'); }
      const on = clamp01((t - 900) / 600);
      if (on) {
        const [x, y] = [f.cx + 14 + on * (35 - f.cx), f.top + 1 + on * (GROUND - 11 - f.top)];
        rect(b, x, y, 11, 7, 'W'); text(b, 'B', x + 4, y + 1, 'R');
      }
    });
  } },
  { id: 'deleted', label: 'Burying a box', ms: 3000, say: 'rest in bytes', run(p, t) {
    aside(p, 8); p.lookY = 1;
    p.clip = true; // the box sinks into the ground
    const sunk = clamp01((t - 300) / 900);
    grip(p, t < 1600 ? 3 - frame(t, 250) * 5 : -1);
    p.eyes = t > 1800 ? 'closed' : 'open'; p.mouth = 'flat';
    front(p, (b) => {
      if (sunk < 1) art(b, CRATE, 51, GROUND - 7 + sunk * 8);
      const heap = Math.floor(clamp01((t - 900) / 700) * 5);
      for (let i = 0; i < heap; i++) rect(b, 48 + i, GROUND - 1 - i, 14 - i * 2, 1, 'C');
      if (t > 1800) {
        rect(b, 52, GROUND - 15, 6, 1, 'N'); rect(b, 51, GROUND - 14, 8, 9, 'N'); // a headstone
        rect(b, 53, GROUND - 12, 4, 1, 'D'); rect(b, 53, GROUND - 10, 3, 1, 'D');
      }
    });
  } },
];
