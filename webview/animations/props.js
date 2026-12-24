// Pixel art used by more than one file. Props used once stay next to their animation.

import { art, rect, set, line, GROUND } from '../sprite.js';
import { disc, dots, wave } from './kit.js';

export const NOTE = ['..VV', '..V.', '..V.', 'VVV.', 'VV..'];
export const HEART = ['RR.RR', 'RPRRR', 'RRRRR', '.RRR.', '..R..'];
export const ZED = ['BBBB', '..B.', '.B..', 'BBBB'];
export const GEAR = ['..N.N..', '.NNNNN.', 'NNDDDNN', '.ND.DN.', 'NNDDDNN', '.NNNNN.', '..N.N..'];
export const GOLD = ['..Y.Y..', '.YYYYY.', 'YYDDDYY', '.YD.DY.', 'YYDDDYY', '.YYYYY.', '..Y.Y..'];
export const CRATE = ['CCCCCCCC', 'CTCCCCTC', 'CCTCCTCC', 'CCCTTCCC', 'CCTCCTCC', 'CCCCCCCC'];
export const SMALL = ['CCCCC', 'CTCTC', 'CCTCC', 'CTCTC', 'CCCCC'];
export const FLASK = ['.WWW.', '..W..', '..W..', '.WGW.', 'WGGGW', 'WWWWW'];
export const BOARD = ['..NNN..', 'CWWWWWC', 'CWNNWWC', 'CWWWWWC', 'CWNNNWC', 'CWWWWWC', 'CCCCCCC'];
export const BOOK = ['.WWWW...WWWW.', 'WWWWWW.WWWWWW', 'WNNNWWCWWNNNW', 'WWWWWWCWWWWWW', 'WNNWWWCWNNNWW', 'WWWWWWCWWWWWW', 'CCCCCCCCCCCCC'];
export const SPECS = ['DDDDD..DDDDD', 'D...DDDD...D', 'D...D..D...D', 'DDDDD..DDDDD'];
/** A little blue crab. */
export const BABY = ['B.B...B.B', 'BBB...BBB', '.B.BBB.B.', '..BWBWB..', '..BBBBB..', '...BBB...', '..V.V.V..'];
const ROCKET = ['...R...', '..WWW..', '..WBW..', '..WWW..', '..WWW..', '.RWWWR.', 'RR.W.RR'];

/** A magnifying glass held in the claw at (x, y), its middle at (lx, ly). `show()` paints what is behind it. */
export function lens(b, x, y, lx, ly, color, show) {
  line(b, x, y, lx - 3, ly + 3, 'C'); line(b, x, y + 1, lx - 3, ly + 4, 'C');
  disc(b, lx, ly, 6, color === 'W' ? 'D' : 'N');
  disc(b, lx, ly, 5, color);
  show();
}

/** A pole with a waving flag; (x, y) is its top. */
export function flag(b, x, y, t, color) {
  rect(b, x, y, 1, 23, 'N');
  for (let i = 0; i < 9; i++) rect(b, x + 1 + i, y + wave(t + i * 60, 500, 1), 1, 7, color);
}

/** Stands on the ground until it is lit, then climbs `rise` pixels on a tail of fire. */
export function rocket(b, x, t, lit, rise = 0) {
  const y = GROUND - 7 - rise;
  art(b, ROCKET, x, y);
  if (lit) dots(b, 9, ['R', 'Y'], (i) => [x + 2 + (i % 3) + wave(t + i * 90, 250, 1), Math.min(GROUND, y + 7 + ((t / 30 + i * 3) % 8))]);
}

/** A broom in his right claw, its brush `swing` pixels out. */
export function broom(b, f, swing) {
  line(b, f.cx + 14, f.top + 4, f.cx + 18 + swing, GROUND - 5, 'T');
  rect(b, f.cx + 16 + swing, GROUND - 5, 5, 1, 'R');
  rect(b, f.cx + 15 + swing, GROUND - 4, 7, 3, 'Y');
  for (let i = 0; i < 4; i++) set(b, f.cx + 15 + swing + i * 2, GROUND - 1, 'Y');
}
