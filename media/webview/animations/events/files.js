// Opening Cargo.toml or a README; creating, renaming and deleting files. Triggered by lib/triggers/files.js.

import { art, rect, set, line, text, GROUND } from '../../sprite.js';
import { front, frame, wave, clamp01, happy, grip } from '../kit.js';
import { CRATE, BOARD } from '../props.js';

const SPECS = ['DDDDD..DDDDD', 'D...DDDD...D', 'D...D..D...D', 'DDDDD..DDDDD'];
const PAGES = ['CCCCCCCCCCCC', 'CWWWWCCWWWWC', 'CWNNWCCWNNWC', 'CWWWWCCWWWWC', 'CCCCCCCCCCCC'];

export default [
  { id: 'openManifest', label: 'Checking the crate list', ms: 3400, polite: true, say: 'who do we depend on?', run(p, t) {
    p.dx = -10; p.lookX = 1;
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
    p.clawL.x = 5; p.clawR.x = 5; p.clawL.y = 4; p.clawR.y = 4; p.clawL.open = false; p.clawR.open = false;
    front(p, (b, f) => {
      art(b, SPECS, f.cx - 6, f.top + 3);
      art(b, PAGES, f.cx - 6, f.top + 10);
    });
  } },
  { id: 'created', label: 'Unpacking a new file', ms: 2800, say: 'fresh file!', run(p, t) {
    p.dx = -8; p.lookX = 1;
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
    p.dx = -8; p.lookX = 1; p.mouth = 'tongue';
    const stuck = t > 1500;
    grip(p, stuck ? -6 : -2 + frame(t, 150));
    if (stuck) happy(p);
    front(p, (b, f) => {
      rect(b, 46, GROUND - 14, 17, 14, 'C'); rect(b, 46, GROUND - 14, 17, 2, 'T');
      const off = clamp01((t - 300) / 600);
      if (off < 1) rect(b, 49, GROUND - 9 - off * 12, 11, 5, 'N');
      const on = clamp01((t - 900) / 600);
      if (on) rect(b, f.cx + 14 + on * (49 - f.cx - 14), f.top + 2 + on * (GROUND - 9 - f.top - 2), 11, 5, 'W');
      if (stuck) line(b, 51, GROUND - 7, 57, GROUND - 7, 'D');
    });
  } },
  { id: 'deleted', label: 'Burying a box', ms: 3000, say: 'rest in bytes', run(p, t) {
    p.dx = -8; p.lookX = 1; p.lookY = 1;
    const sunk = clamp01((t - 300) / 900);
    grip(p, t < 1600 ? 3 - frame(t, 250) * 5 : -1);
    p.eyes = t > 1800 ? 'closed' : 'open'; p.mouth = 'flat';
    front(p, (b) => {
      if (sunk < 1) {
        art(b, CRATE, 51, GROUND - 7 + sunk * 8);
        rect(b, 51, GROUND, 8, 8, null);
      }
      const heap = Math.floor(clamp01((t - 900) / 700) * 5);
      for (let i = 0; i < heap; i++) rect(b, 48 + i, GROUND - 1 - i, 14 - i * 2, 1, 'C');
      if (t > 1800) { rect(b, 54, GROUND - 16, 2, 11, 'N'); rect(b, 51, GROUND - 13, 8, 2, 'N'); }
    });
  } },
];
