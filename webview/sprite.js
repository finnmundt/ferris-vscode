// Ferris as pure pixel data: no DOM in here, so the same code runs in VS Code and in Node tests.

/** The picture. Ferris stands on GROUND; more than four rows below it never fit into his box. */
export const W = 64;
export const H = 52;
export const GROUND = 48;
const BODY_W = 24;
const BODY_X = (W - BODY_W) / 2;
const BODY_Y = GROUND - 16;

export const COLORS = {
  K: '#7a2400', // outline
  O: '#f74c00', // Rust orange
  S: '#c23b00', // shade
  L: '#ff8a47', // highlight
  E: '#140a08', // eye
  W: '#ffffff',
  R: '#e5243b',
  P: '#ff8fb1',
  Y: '#ffd23f',
  G: '#3ecf6a',
  B: '#3fa7ff',
  V: '#9b6bff',
  C: '#7a4a21', // brown
  N: '#8b95a1', // grey
  D: '#4a5563', // dark grey, still visible on a dark theme
  T: '#d9c7a3', // tan
  A: '#8fe9ff', // ice
  F: '#1f7d45', // forest
  I: '#26315e', // night
  M: '#8f1f34', // brick
};

// A picture is a Uint32Array of W×H pixels, each 0xAABBGGRR as ImageData wants it; 0 is empty.
const inks = new Map([[null, 0]]);

/** A COLORS key or '#rrggbb[aa]' as a pixel value; null rubs out. */
export function ink(color) {
  let value = inks.get(color);
  if (value === undefined) {
    const hex = /^#(..)(..)(..)(..)?$/.exec(COLORS[color] || color);
    if (!hex) throw new Error(`unknown colour: ${color}`);
    value = parseInt((hex[4] || 'ff') + hex[3] + hex[2] + hex[1], 16);
    inks.set(color, value);
  }
  return value;
}

export function set(buf, x, y, color) {
  x = Math.round(x);
  y = Math.round(y);
  if (x >= 0 && x < W && y >= 0 && y < H) buf[y * W + x] = ink(color);
}

export function rect(buf, x, y, w, h, color) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(buf, x + i, y + j, color);
}

// 3x5 pixel font, five rows of three bits each
const GLYPHS = {
  A: '75755', B: '65656', C: '74447', D: '65556', E: '74647', F: '74644', G: '74557', H: '55755', I: '72227',
  J: '11157', K: '55655', L: '44447', M: '57755', N: '65555', O: '75557', P: '75744', Q: '75571', R: '65655',
  S: '74717', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247',
  0: '75557', 1: '26227', 2: '71747', 3: '71717', 4: '55711', 5: '74717', 6: '74757', 7: '71111', 8: '75757', 9: '75717',
  '/': '11244', '%': '51245', '!': '22202', '?': '71302', '.': '00002', ':': '02020', '-': '00700', ' ': '00000',
};

export const textWidth = (str) => str.length * 4 - 1;

export function text(buf, str, x, y, color) {
  [...str.toUpperCase()].forEach((char, i) => {
    const rows = GLYPHS[char] || GLYPHS['?'];
    for (let j = 0; j < 5; j++) {
      const bits = Number(rows[j]);
      for (let k = 0; k < 3; k++) if (bits & (4 >> k)) set(buf, x + i * 4 + k, y + j, color);
    }
  });
}

/** Draw an ASCII sprite; each letter is a COLORS key, '.' is transparent. */
export function art(buf, rows, x, y, { flip = false, swap } = {}) {
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      let c = row[flip ? row.length - 1 - i : i];
      if (c === '.') continue;
      if (swap && swap[c]) c = swap[c];
      set(buf, x + i, y + j, c);
    }
  });
}

export function line(buf, x0, y0, x1, y1, color) {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= steps; i++) set(buf, x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, color);
}

const SHELL = [
  '.....K....K..K....K.....',
  '....KOK..KOKKOK..KOK....',
  '...KOLOKKOLOOOOKKOOOK...',
  '..KOLLOOOOOOOOOOOOOOOK..',
  '.KOLOOOOOOOOOOOOOOOOOOK.',
  'KOOOOOOOOOOOOOOOOOOOOOOK',
  'KOOOOOOOOOOOOOOOOOOOOOOK',
  'KOOOOOOOOOOOOOOOOOOOOOOK',
  'KSOOOOOOOOOOOOOOOOOOOOSK',
  '.KSOOOOOOOOOOOOOOOOOOSK.',
  '..KSSOOOOOOOOOOOOOOSSK..',
  '...KKSSSSSSSSSSSSSSKK...',
  '.....KKKKKKKKKKKKKK.....',
];

export const CLAW_OPEN = [
  '.KK...KK.',
  'KOOK.KOOK',
  'KLOK.KOOK',
  'KLOOKOOOK',
  'KOOOOOOOK',
  'KOOOOOOSK',
  '.KOOOOSK.',
  '..KSSSK..',
  '...KKK...',
];

const CLAW_SHUT = [
  '...KKK...',
  '.KKOOOKK.',
  'KOLOKOOOK',
  'KLOOKOOOK',
  'KOOOKOOOK',
  'KOOOOOOSK',
  '.KOOOOSK.',
  '..KSSSK..',
  '...KKK...',
];

const EYES = {
  open: ['.EE.', 'EWWE', 'EWEE', 'EEEE', '.EE.'],
  wide: ['WWWW', 'WEEW', 'WEEW', 'WEEW', 'WWWW'],
  half: ['....', '....', 'KKKK', 'EWEE', '.EE.'],
  closed: ['....', '....', '....', 'EEEE', '....'],
  happy: ['....', '....', '.EE.', 'E..E', '....'],
  dizzy: ['....', 'E..E', '.EE.', '.EE.', 'E..E'],
  heart: ['....', 'RR.R', 'RRRR', '.RR.', '....'],
  star: ['.Y..', 'YYY.', '.Y..', '...Y', '....'],
  angry: ['E...', 'EE..', 'EWEE', 'EEEE', '.EE.'],
  crossed: ['WWWW', 'WWEE', 'WWEE', 'WWWW'],
  none: [],
};

const MOUTHS = {
  smile: ['E....E', '.EEEE.'],
  grin: ['EEEEEE', '.ERRE.', '..EE..'],
  open: ['..EE..', '.ERRE.', '..EE..'],
  flat: ['.EEEE.'],
  wavy: ['.E..E.', 'E.EE.E'],
  tongue: ['EEEEEE', '...PP.'],
  none: [],
};

export function defaultPose() {
  return {
    dx: 0, // whole crab offset
    dy: 0,
    bob: 0, // body only; legs stay planted
    eyes: 'open',
    lookX: 0,
    lookY: 0,
    mouth: 'smile',
    blush: false,
    clawL: { x: 0, y: 0, open: true, hidden: false },
    clawR: { x: 0, y: 0, open: true, hidden: false },
    legs: 'stand',
    turn: 0, // quarter turns, for flips
    squash: null, // { wide, tall, px, py }: stretch factors, and the point that stays put (default: his feet)
    gone: false, // only the painters below draw anything
    clip: false, // hide whatever sinks below the ground
    tint: null, // { fromColor: toColor }
    back: [], // painters drawn behind Ferris
    front: [], // painters drawn in front
    seen: { left: 0, right: W, top: 0 }, // the part of the picture that is inside the box
  };
}

function drawLegs(buf, x, y, pose) {
  const top = y + 12;
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i < 3; i++) {
      const dir = side === 0 ? -1 : 1;
      const rootX = x + (side === 0 ? 3 + i * 3 : BODY_W - 4 - i * 3);
      const step = (i + side) % 2;
      let lift = 0;
      let spread = 0;
      if (pose.legs === 'walk0') lift = step === 0 ? 1 : 0;
      if (pose.legs === 'walk1') lift = step === 1 ? 1 : 0;
      if (pose.legs === 'flail0') spread = step === 0 ? 1 : -1;
      if (pose.legs === 'flail1') spread = step === 0 ? -1 : 1;
      if (pose.legs === 'tuck') lift = 2;
      const kneeX = rootX + dir * (2 + spread);
      line(buf, rootX, top - 1, kneeX, top + 1 - lift, 'S');
      line(buf, rootX + dir, top - 1, kneeX + dir, top + 1 - lift, 'O');
      line(buf, kneeX + dir, top + 1 - lift, kneeX + dir, top + 3 - lift, 'S');
    }
  }
}

function drawClaw(buf, x, y, claw, side) {
  if (claw.hidden) return;
  const left = side < 0;
  const cx = (left ? x - 9 : x + BODY_W) + (left ? claw.x : -claw.x);
  const cy = y + 1 + claw.y;
  // arm from the shell to the wrist
  const shoulderX = left ? x + 1 : x + BODY_W - 2;
  const wristX = cx + 4;
  line(buf, shoulderX, y + 6, wristX, cy + 6, 'O');
  line(buf, shoulderX, y + 7, wristX, cy + 7, 'O');
  line(buf, shoulderX, y + 8, wristX, cy + 8, 'S');
  art(buf, claw.open ? CLAW_OPEN : CLAW_SHUT, cx, cy, { flip: !left });
}

function drawFace(buf, x, y, pose) {
  const eye = EYES[pose.eyes] || EYES.open;
  const ex = Math.round(pose.lookX);
  const ey = Math.round(pose.lookY);
  art(buf, eye, x + 5 + ex, y + 3 + ey);
  art(buf, eye, x + 15 + ex, y + 3 + ey, { flip: ['angry', 'crossed'].includes(pose.eyes) });
  art(buf, MOUTHS[pose.mouth] || [], x + 9, y + 8);
  if (pose.blush) {
    rect(buf, x + 3, y + 8, 2, 1, 'P');
    rect(buf, x + 19, y + 8, 2, 1, 'P');
  }
}

/** Quarter turns around his middle, then squashing or stretching towards the point (px, py). */
function warp(layer, turns, { wide, tall, px, py }, cx, cy) {
  const out = new Uint32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let dx = px + (x - px) / wide - cx;
      let dy = py + (y - py) / tall - cy;
      for (let i = 0; i < turns; i++) [dx, dy] = [dy, -dx];
      const from = [Math.round(cx + dx), Math.round(cy + dy)];
      if (from[0] >= 0 && from[0] < W && from[1] >= 0 && from[1] < H) out[y * W + x] = layer[from[1] * W + from[0]];
    }
  }
  return out;
}

function tinted(layer, tint) {
  const map = new Map(Object.entries(tint).map(([from, to]) => [ink(from), ink(to)]));
  return layer.map((pixel) => map.get(pixel) ?? pixel);
}

/** Turn a pose into a picture. */
export function compose(pose) {
  const x = BODY_X + Math.round(pose.dx);
  const legY = BODY_Y + Math.round(pose.dy);
  const y = legY + Math.round(pose.bob);
  const cx = x + BODY_W / 2;

  let crab = new Uint32Array(W * H);
  if (!pose.gone) {
    drawLegs(crab, x, legY, pose);
    art(crab, SHELL, x, y);
    drawClaw(crab, x, y, pose.clawL, -1);
    drawClaw(crab, x, y, pose.clawR, 1);
    drawFace(crab, x, y, pose);
  }
  if (pose.tint) crab = tinted(crab, pose.tint);
  const turns = ((pose.turn % 4) + 4) % 4;
  const { squash } = pose;
  if (turns || squash) crab = warp(crab, turns, { wide: 1, tall: 1, px: cx - 0.5, py: GROUND - 0.5 + Math.round(pose.dy), ...squash }, cx - 0.5, y + 6.5);

  const buf = new Uint32Array(W * H);
  const info = { x, y, cx, top: y, ground: GROUND };
  for (const paint of pose.back) paint(buf, info);
  for (let i = 0; i < buf.length; i++) if (crab[i]) buf[i] = crab[i];
  for (const paint of pose.front) paint(buf, info);
  if (pose.clip) buf.fill(0, GROUND * W);
  return buf;
}
