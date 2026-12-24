// Jokes from the daily life of people who write software.

import { W, set, rect, art, line, text } from '../../sprite.js';
import { frame, wave, ramp, arc, part, front, happy, disc } from '../kit.js';
import { SMALL } from '../props.js';
import { mini, tiny } from '../crew.js';
import { scene, shape, oval, panel, smoke } from '../scenery.js';

/** Draws into a picture of its own, for everything that is needed twice or in another size. */
const draw = (b, paint) => { const own = new Uint32Array(b.length); paint(own); return own; };

const BIN = ['...WWW...', '.WWWWWWW.', '.........', '.WWWWWWW.', '.WW.W.WW.', '.WW.W.WW.', '..W.W.W..', '..WWWWW..'];

export default [
  { id: 'screensaver', label: 'Will it hit the corner?', ms: 8000, run(p, t) {
    scene(p, t, 8000, (b) => {
      panel(b, 1, 0, 62, 43, 'D'); rect(b, 3, 2, 58, 38, '#07080c'); rect(b, 27, 43, 10, 3, 'D'); rect(b, 20, 46, 24, 2, 'D');
      // from wall to wall inside the screen; the last hit is exactly in the corner
      const [w, h] = [39, 28];
      const END = 6600; const time = Math.min(t, END);
      const there = (way, long) => { const k = ((way % (2 * long)) + 2 * long) % (2 * long); return k < long ? k : 2 * long - k; };
      const wx = w * 5 - (END - time) * 0.024; const wy = h * 7 - (END - time) * 0.0265;
      const x = 13 + there(wx, w); const y = 11 + there(wy, h);
      const hits = Math.floor(wx / w) + Math.floor(wy / h);
      const won = t >= END;
      mini(b, x, y, { color: won ? (frame(t, 110) ? 'Y' : 'O') : ['O', 'B', 'G', 'P', 'V', 'Y'][((hits % 6) + 6) % 6], eyes: won ? 'happy' : 'open', mouth: won ? 'open' : 'smile', l: won ? -1 : 0, r: won ? -1 : 0 });
      if (won) for (let i = 0; i < 14; i++) { const u = ramp(t, END, 7700); const a = Math.PI * (0.52 + (i / 13) * 0.94); set(b, 58 + Math.cos(a) * (8 + u * 30) * (0.6 + (i % 3) * 0.2), 36 - Math.abs(Math.sin(a)) * (6 + u * 22) * (0.6 + (i % 3) * 0.2), ['Y', 'R', 'B', 'G'][i % 4]); }
    });
  } },
  { id: 'forkbomb', label: 'One, two, four, eight, too many', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const COLORS = ['O', 'B', 'G', 'P', 'Y', 'V', 'R', 'A'];
      const step = Math.min(5, Math.floor(t / 850));
      const u = ramp(t % 850, 0, 380);
      const killed = t > 5200;
      const spot = (i, s) => { const n = 2 ** s; const cols = [1, 2, 4, 4, 6, 6][s]; const rows = Math.ceil(n / cols); const row = Math.floor(i / cols); return [32 + ((i % cols) - (Math.min(cols, n - row * cols) - 1) / 2) * [0, 16, 13, 13, 10, 10][s], 46 - (rows - 1 - row) * [0, 0, 0, 13, 13, 8][s]]; };
      if (!killed) for (let i = 0; i < 2 ** step; i++) {
        const [x1, y1] = spot(i, step); const [x0, y0] = step ? spot(i >> 1, step - 1) : [x1, y1];
        const k = t < 850 * 5 + 400 ? u : 1;
        const [x, y] = [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + arc(k, 4)];
        const jitter = step === 5 ? frame(t + i * 37, 70) : 0;
        if (step < 2) mini(b, x, y, { color: COLORS[i % 8], eyes: step ? 'wide' : 'open', mouth: step ? 'open' : 'smile', l: -1, r: -1 });
        else if (y > 6) tiny(b, x + jitter, y, COLORS[i % 8], { step: frame(t + i * 50, 120), down: frame(t + i * 90, 260) === 1 });
      }
      else {
        const v = ramp(t, 5200, 5700);
        if (v < 1) for (let i = 0; i < 32; i++) { const [x, y] = spot(i, 5); if (y > 6) for (const s of [-1, 1]) set(b, x + s * (1 + v * (3 + (i * 5) % 4)), y - 4 - v * ((i * 7) % 6), 'N'); }
        mini(b, 32, 47, { eyes: t < 6000 ? 'wide' : 'happy', mouth: 'open', l: t < 6000 ? 0 : -3, r: t < 6000 ? 0 : -3 });
      }
      if (t > 5100) { rect(b, 13, 1, 17, 9, 'N'); rect(b, 13, 1, 17, 8, 'W'); text(b, 'CTRL', 14, 2, 'E'); rect(b, 33, 1, 7, 9, 'N'); rect(b, 33, 1 + (t > 5100 && t < 5400 ? 1 : 0), 7, 8, 'W'); text(b, 'C', 35, 2 + (t > 5100 && t < 5400 ? 1 : 0), 'R'); }
    });
  } },
  { id: 'garbagetruck', label: 'No garbage collector needed', ms: 7500, run(p, t) {
    scene(p, t, 7500, (b) => {
      const come = ramp(t, 600, 2200); const go = ramp(t, 5200, 7000);
      const x = Math.round(66 - come * 36 + go * 44);
      const c = '#2f9e63'; const own = draw(b, (o) => {
        // drawn at the left edge of a picture of its own, then moved in from the right
        panel(o, 0, 19, 22, 23, c); rect(o, 2, 22, 18, 1, '#8ff0ac'); rect(o, 2, 36, 18, 1, '#8ff0ac'); rect(o, 0, 24, 2, 14, '#1f7d45');
        rect(o, 23, 24, 10, 18, 'W'); rect(o, 26, 27, 6, 6, 'A'); rect(o, 23, 38, 10, 1, 'N'); rect(o, 32, 38, 1, 2, 'Y'); rect(o, 25, 22, 4, 2, frame(t, 200) ? 'O' : 'Y');
        for (const wx of [6, 27]) { disc(o, wx, 43, 4, 'E'); disc(o, wx, 43, 1, 'N'); }
        text(o, 'GC', 3, 27, 'W'); art(o, BIN, 11, 25);
      });
      const j = come < 1 || go > 0 ? frame(t, 90) : 0;
      for (let y = 0; y < 48; y++) for (let k = 0; k < 34; k++) if (own[y * W + k] && x + k < 64) b[(y - (y < 42 ? j : 0)) * W + x + k] = own[y * W + k];
      // he has cleaned up himself: the crates vanish as soon as nobody needs them
      for (let i = 0; i < 3; i++) { const gone = 900 + i * 500; const cx = 3 + i * 6 - (i === 2 ? 9 : 0); const cy = i === 2 ? 38 : 43; if (t < gone) art(b, SMALL, cx, cy); else if (t < gone + 300) for (let k = 0; k < 6; k++) set(b, cx + 2 + Math.cos(k) * ((t - gone) / 50), cy + 1 + Math.sin(k) * ((t - gone) / 60), 'T'); if (t > gone && t < gone + 480) text(b, 'DROP', 4, 31 - (t - gone) / 80, 'Y'); }
      const no = t > 2600 && t < 4900;
      mini(b, 17, 47, { eyes: no ? 'closed' : 'open', mouth: 'smile', look: no ? 0 : 1, l: no ? 1 : 0, r: no ? 1 : t > 5200 ? -5 + frame(t, 200) * 2 : 0 });
      if (no) { panel(b, 3, 20, 25, 10, 'W'); shape(b, 'W', 13, 29, 19, 29, 17, 34); text(b, 'NO', 6, 22, 'R'); text(b, 'GC', 18, 22, 'E'); }
      if ((go || come < 1) && x < 60) smoke(b, t, Math.min(58, x + 1), 41, { color: 'N', rise: 5, size: 1, n: 3 });
    });
  } },
  { id: 'pancakes', label: 'A stack overflow', ms: 7500, run(p, t) {
    p.dx = -11;
    const n = Math.min(13, Math.floor(t / 380));
    const fall = ramp(t, 5400, 6300);
    p.lookX = 1; p.lookY = n > 7 ? -1 : 0;
    p.eyes = fall ? 'wide' : 'open'; p.mouth = fall ? 'open' : n > 9 ? 'flat' : 'smile';
    const flip = fall ? 0 : part(t, 380);
    p.clawR.open = false; p.clawR.y = fall ? -6 : 1 - Math.round(Math.sin(flip * Math.PI) * 4);
    if (t > 6600) { p.eyes = 'half'; p.mouth = 'flat'; }
    front(p, (b, f) => {
      if (!fall) { const [x, y] = [f.x + 30, f.top + 11 + p.clawR.y]; rect(b, x - 2, y - 1, 12, 3, 'N'); rect(b, x - 2, y - 1, 12, 1, 'W'); line(b, x - 5, y, x - 2, y, 'C'); if (n < 13) { const high = y - 3 - Math.sin(flip * Math.PI) * 13; const thick = 1 + Math.abs(Math.sin(flip * Math.PI * 2)) * 2.4; oval(b, x + 4, high, 5, thick, '#b97a2e'); oval(b, x + 4, high - 0.6, 4, Math.max(0.6, thick - 0.8), '#f7d28b'); } }
      rect(b, 44, 46, 18, 1, 'W'); rect(b, 47, 47, 12, 1, 'N');
      const lean = n > 6 ? wave(t, 900, 1) * (n - 6) * 0.35 : 0;
      for (let i = 0; i < n; i++) {
        const high = i / 13;
        let [x, y] = [53 + lean * high * high * 2 + ((i * 5) % 3) - 1, 44 - i * 3];
        if (fall) { x -= high * fall * 36; y = Math.min(45 - (i % 3) * 2, y + fall * fall * 44 * high); }
        x = Math.max(8, Math.min(56, x));
        if (fall) rect(b, x - 7, y - 2, 14, 5, '#8a5a20'); rect(b, x - 7, y, 14, 2, '#e8b465'); rect(b, x - 6, y - 1, 12, 1, '#f7d28b'); rect(b, x - 6, y + 1, 12, 1, '#b97a2e');
      }
      if (n && !fall) { const y = 44 - (n - 1) * 3; rect(b, 51 + lean * 2, y - 3, 4, 2, 'Y'); }
      if (n > 9 && !fall && frame(t, 200)) text(b, '!', 34, 16, 'R');
    });
  } },
  { id: 'finefire', label: 'Everything is under control', ms: 7000, run(p, t) {
    scene(p, t, 7000, (b) => {
      const fire = (x0, w, h, y0 = 48) => { for (let i = 0; i < w; i++) { const tall = h * (0.45 + 0.55 * Math.sin((i / w) * Math.PI)) * (0.7 + 0.3 * Math.sin(i * 1.3 + t / 110) * Math.sin(i * 0.6 - t / 170)); for (let k = 0; k < tall; k++) set(b, x0 + i, y0 - 1 - k, k > tall * 0.72 ? 'R' : k > tall * 0.4 ? 'O' : k > tall * 0.18 ? '#ffb347' : 'Y'); } };
      panel(b, 0, 0, 64, 48, '#31405c'); rect(b, 0, 43, 64, 5, '#232d42'); // the server room
      for (let i = 0; i < 9; i++) { const u = part(t + i * 310, 2800); disc(b, 5 + i * 6.7 + wave(t + i * 200, 1300, 1), 7 - Math.round(u * 4), 3, i % 2 ? '#6b685e' : '#4a4842'); } rect(b, 0, 0, 64, 3, '#4a4842');
      for (const [x, n] of [[2, 0], [16, 1], [48, 2]]) { rect(b, x, 11, 13, 34, '#10151f'); for (let i = 0; i < 6; i++) { rect(b, x + 1, 13 + i * 5, 11, 4, 'D'); for (let k = 0; k < 3; k++) set(b, x + 3 + k * 2, 15 + i * 5, (i * 3 + k + n + Math.floor(t / 180)) % 4 ? 'R' : 'G'); rect(b, x + 9, 15 + i * 5, 2, 1, 'N'); } }
      fire(1, 14, 22); fire(14, 7, 13); fire(47, 15, 24); fire(3, 9, 9, 12); fire(50, 9, 10, 12);
      // he sips his coffee and says that it is all green
      const sip = t % 2600 > 1300 && t % 2600 < 2100;
      mini(b, 29, 47, { eyes: sip ? 'closed' : 'open', mouth: 'smile', l: 2, r: sip ? -2 : 1, rx: 1 });
      rect(b, 38, 44, 9, 1, 'T'); rect(b, 42, 45, 1, 3, 'C'); const [cx, cy] = sip ? [37, 36] : [40, 39]; rect(b, cx, cy, 5, 5, 'W'); rect(b, cx + 5, cy + 1, 1, 3, 'W'); rect(b, cx + 1, cy, 3, 1, 'C'); if (!sip) for (const k of [0, 2]) set(b, cx + 1 + k, cy - 2 - frame(t + k * 90, 300), '#fff7c9');
      if (t > 900) { panel(b, 24, 18, 21, 13, 'W'); shape(b, 'W', 27, 30, 32, 30, 28, 34); if (t % 2600 < 1300) text(b, 'OK', 31, 22, 'G'); else { line(b, 29, 24, 32, 27, 'G'); line(b, 29, 25, 32, 28, 'G'); line(b, 32, 27, 39, 20, 'G'); line(b, 32, 28, 39, 21, 'G'); } }
      fire(0, 13, 9); fire(53, 11, 11);
    });
  } },
];
