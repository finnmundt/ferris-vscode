// The moving pictures in the README, made from the real animations, and the picture GitHub shows for links.
import { W, H, GROUND, art, compose, ink, text, textWidth } from '../webview/sprite.js';
import { REACTIONS, CALM, WORK, working, result } from '../webview/animations/index.js';
import { Body } from '../webview/body.js';
import { Brain } from '../webview/brain.js';
import { CATALOG, job, length } from './catalog.mjs';
import { gif } from './gif.mjs';
import { sheet, picture } from './png.mjs';

const GREY = '#2b2b2b';
const LINE = '#5a5a5a';

/** A picture of any size to paint on. Colours may be translucent, what is below shows through. */
class Canvas {
  constructor(width, height, color) {
    Object.assign(this, { width, height, pixels: new Uint32Array(width * height).fill(ink(color)) });
  }

  copy() {
    const twin = new Canvas(this.width, this.height, GREY);
    twin.pixels.set(this.pixels);
    return twin;
  }

  dot(x, y, pixel) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    const i = y * this.width + x;
    const alpha = (pixel >>> 24) / 255;
    const mix = (shift) => Math.round(((pixel >>> shift) & 255) * alpha + ((this.pixels[i] >>> shift) & 255) * (1 - alpha)) << shift;
    this.pixels[i] = alpha === 1 ? pixel : (0xff000000 | mix(16) | mix(8) | mix(0)) >>> 0;
  }

  rect(x, y, wide, tall, color) {
    for (let j = 0; j < tall; j++) for (let i = 0; i < wide; i++) this.dot(x + i, y + j, ink(color));
    return this;
  }

  /** A picture of Ferris, or anything else that is W wide. */
  blit(buf, x, y, scale = 1) {
    buf.forEach((pixel, i) => {
      if (!pixel) return;
      for (let j = 0; j < scale * scale; j++) this.dot(x + (i % W) * scale + (j % scale), y + Math.floor(i / W) * scale + Math.floor(j / scale), pixel);
    });
    return this;
  }

  write(words, x, y, color) {
    [...words].forEach((char, i) => {
      const buf = new Uint32Array(W * 5);
      text(buf, char, 0, 0, color);
      this.blit(buf, x + i * 4, y);
    });
    return this;
  }
}

/** The pictures of something that takes `ms`, one every `every` ms. */
const film = (ms, every, paint) => Array.from({ length: Math.round(ms / every) }, (_, i) => paint(i * every).pixels);

// ---------- one animation ----------

const SCENE = 6000; // how long a command runs in here
const COUNTED = ['build', 'test']; // the commands in here that say how far they are

function clip(id) {
  const { category, anim } = CATALOG.find((entry) => entry.id === id);
  let ms = length(anim);
  let at = (t) => picture(anim, t);
  if (category === 'rust') {
    const [kind, scene] = id.split('/');
    const command = job(kind, { done: 0, total: COUNTED.includes(kind) ? 40 : 0 });
    const acted = working(command, WORK[kind].findIndex((s) => s.id === scene));
    const over = result(job(kind, { state: 'ok', passed: 40 }));
    ms = SCENE + over.ms;
    at = (t) => {
      if (command.total) command.done = Math.floor((t / SCENE) * 41);
      return t < SCENE ? picture(acted, t) : picture(over, t - SCENE);
    };
  }
  const empty = new Canvas(W, H, GREY).rect(0, GROUND, W, 1, LINE);
  return gif(film(ms, 60, (t) => empty.copy().blit(at(t), 0, 0)), W, 60, 6);
}

// ---------- the whole window ----------

const TYPING = 110; // ms per letter
const CODE = [
  [[0, 12, 'V'], [14, 18, 'B'], [34, 6, 'N']],
  [[0, 12, 'V'], [14, 26, 'B'], [42, 10, 'N']],
  [],
  [[0, 8, 'V'], [10, 14, 'Y'], [26, 6, 'N']],
  [[8, 10, 'V'], [20, 16, 'A'], [38, 6, 'N'], [46, 30, 'L']],
  [[8, 24, 'Y'], [34, 22, 'L'], [58, 8, 'N']],
  [[8, 8, 'V'], [18, 20, 'A'], [40, 14, 'N']],
  [[16, 30, 'Y'], [48, 12, 'A']],
  [[8, 4, 'N']],
  [[0, 4, 'N']],
];

function desk() {
  const [side, edge, panel] = [12, 100, 92]; // where the side bar, the editor and the terminal begin
  const page = new Canvas(256, 144, '#1e1e1e');
  page.rect(0, 0, 256, 8, '#333337');
  ['#ff5f57', '#febc2e', '#28c840'].forEach((color, i) => page.rect(4 + i * 6, 3, 3, 3, color));
  page.rect(0, 8, side, 136, '#2c2c2e');
  [14, 26, 38].forEach((y, i) => page.rect(3, y, 6, 6, i ? '#6a6a6e' : '#d4d4d4').rect(5, y + 2, 2, 2, '#2c2c2e'));
  page.rect(side, 8, edge - side, 136, '#252526').rect(edge, 8, 1, 136, '#3a3a3c');
  page.write('EXPLORER', side + 5, 12, '#9a9a9e');
  [[0, 'SRC', 'folder'], [6, 'LIB.RS'], [6, 'MAIN.RS', 'open'], [0, 'CARGO.TOML'], [0, 'README.MD']].forEach(([indent, name, state], i) => {
    const y = 21 + i * 8;
    if (state === 'open') page.rect(side, y - 1, edge - side, 7, '#37373d');
    page.rect(side + 6 + indent, y + 1, 3, 3, state === 'folder' ? 'Y' : 'O').write(name, side + 12 + indent, y, '#cccccc');
  });
  page.rect(side, 66, edge - side, 1, '#3a3a3c').write('FERRIS', side + 5, 70, '#cccccc');
  page.rect(edge + 1, 8, 155, 9, '#252526').rect(edge + 1, 8, 40, 9, '#1e1e1e').write('MAIN.RS', edge + 7, 10, '#cccccc');
  CODE.forEach((bars, i) => {
    page.write(String(i + 1).padStart(2), edge + 4, 20 + i * 7, '#5a5a5e');
    for (const [x, wide, color] of bars) page.rect(edge + 16 + x, 21 + i * 7, wide, 3, color);
  });
  page.rect(edge + 1, panel, 155, 52, '#181818').rect(edge + 1, panel, 155, 1, '#3a3a3c').write('TERMINAL', edge + 5, panel + 5, '#cccccc');
  return page;
}

/** He acts out a build, then a push. */
function hero() {
  const BUILD = 2700;
  const BUILT = BUILD + SCENE;
  const PUSH = BUILT + 5200;
  const command = job('build');
  const crane = working(command, WORK.build.findIndex((s) => s.id === 'crane'));
  const built = result(job('build', { state: 'ok' }));
  const push = CATALOG.find((entry) => entry.id === 'push').anim;
  const calm = CALM.find((a) => a.id === 'breathe');
  const end = PUSH + push.ms + 1500;
  const acts = [[0, calm], [BUILD, crane], [BUILT, built], [BUILT + built.ms, calm], [PUSH, push], [PUSH + push.ms, calm]];
  const lines = [
    [1200, '> CARGO BUILD', true], [BUILD + 200, 'COMPILING SERDE'], [BUILD + 2000, 'COMPILING TOKIO'], [BUILD + 4400, 'COMPILING MY-APP'], [BUILT, 'FINISHED IN 6.0S'],
    [PUSH - 1300, '> GIT PUSH', true], [PUSH, 'MAIN IS UP TO DATE'],
  ];
  const empty = desk();
  return gif(film(end, 60, (t) => {
    const page = empty.copy();
    const [since, anim] = acts.findLast(([from]) => t >= from);
    command.done = Math.min(40, Math.floor(((t - BUILD) / SCENE) * 41));
    page.blit(picture(anim, t - since), 24, 88);
    const shown = lines.filter(([from]) => t >= from);
    if (t < 1200 || (t > BUILT + 800 && t < PUSH - 1300) || t > PUSH + 600) shown.push([0, '>']);
    shown.slice(-5).forEach(([from, words, typed], i) => {
      const y = 106 + i * 7;
      const seen = typed ? words.slice(0, 2 + (t - from) / TYPING) : words;
      if (words[0] === '>') for (const [x, dy] of [[0, 1], [1, 2], [0, 3]]) page.rect(106 + x, y + dy, 1, 1, 'G');
      page.write(seen.replace('>', ' '), 105, y, words[0] === '>' ? '#e6e6e6' : '#8a8a8e');
      if (words[0] === '>' && i === Math.min(shown.length, 5) - 1) page.rect(105 + Math.max(2, seen.length) * 4, y, 3, 5, '#cccccc');
    });
    return page;
  }), 256, 60, 6);
}

// ---------- playing with him ----------

const POINTER = ['K.......', 'KK......', 'KWK.....', 'KWWK....', 'KWWWK...', 'KWWWWK..', 'KWWWWWK.', 'KWWKKKKK', 'KWK.....', 'KK......'];

/** Runs `make` with random numbers that are the same every time. */
function repeatable(make) {
  const { random } = Math;
  let seed = 7;
  Math.random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  try {
    return make();
  } finally {
    Math.random = random;
  }
}

/** A click, a shake and a throw, with the real body and brain. */
function play() {
  const [width, height, size] = [384, 150, 2];
  const body = new Body();
  body.resize(width, height, size);
  body.x = width / 2;
  const brain = new Brain(body, 0, 0, () => {});
  brain.roam = false;
  brain.arrive(0);

  const hand = [ // [ms, x, y] of the pointer
    [0, 350, 40], [800, 350, 40], [1400, 200, 104], [3600, 200, 104], [4000, 190, 60],
    ...[90, 280, 90, 280, 90, 280, 90].map((x, i) => [4150 + i * 150, x, 60 - (i % 2) * 6]),
    [5300, 80, 90], [5420, 190, 40], [6000, 330, 30], [10000, 350, 40],
  ];
  const at = (t) => {
    const i = Math.max(1, hand.findIndex(([ms]) => ms > t));
    const [[from, x0, y0], [to, x1, y1]] = [hand[i - 1], hand[i]];
    const u = Math.min(1, (t - from) / (to - from));
    return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u];
  };
  const [CLICK, GRAB, THROW, END, STEP] = [1600, 3600, 5420, 9400, 10];
  const empty = new Canvas(width, height, GREY).rect(0, body.floor, width, 1, LINE);
  const pictures = [];
  let hold;
  for (let t = 0; t < END; t += STEP) {
    const [x, y] = at(t);
    if (t === CLICK) brain.play(REACTIONS.find((r) => r.id === 'pet'), t);
    if (t === GRAB) {
      hold = [body.x - x, body.lift + y];
      brain.grab(t);
    }
    if (t > GRAB && t < THROW) {
      brain.carry(x, y, t);
      body.hold(x + hold[0], hold[1] - y);
    }
    if (t === THROW) {
      const [x0, y0] = at(t - 60);
      brain.letGo(t, ((x - x0) / 60) * 1000, ((y0 - y) / 60) * 1000);
    }
    brain.step(t, STEP / 1000);
    if (t % 40) continue;
    const page = empty.copy();
    page.blit(compose(brain.pose(t)), Math.round(body.x - (W * size) / 2), Math.round(body.floor - GROUND * size - body.lift), size);
    const pointer = new Uint32Array(W * 10);
    art(pointer, POINTER, 0, 0, { swap: { K: '#000000' } });
    pictures.push(page.blit(pointer, Math.round(x), Math.round(y), size).pixels);
  }
  return gif(pictures, width, 40, 4);
}

// ---------- the picture for links ----------

function social() {
  const page = sheet(1280, 640, '#1e1e1e');
  const words = (line, y, scale) => {
    const buf = new Uint32Array(W * 6);
    const parts = line.match(/.{1,15}/g);
    parts.forEach((part, i) => {
      buf.fill(0);
      text(buf, part, 0, 0, 'W');
      page.blit(buf, (1280 - textWidth(line) * scale) / 2 + i * 60 * scale, y, scale);
    });
  };
  words('FERRIS', 70, 18);
  words('A PIXEL PET FOR VS CODE', 190, 6);
  ['build/crane', 'push', 'guitar'].forEach((id, i) => {
    const { anim } = CATALOG.find((entry) => entry.id === id);
    page.blit(picture(anim, [1140, 1920, 3000][i]), 64 + i * 384, 270, 6);
  });
  page.rect(0, 270 + GROUND * 6, 1280, 3, LINE);
  return page.png();
}

const CLIPS = ['test/darts', 'clean/vacuum', 'fmt/ironing', 'commit', 'conflict', 'debugStart', 'boulder', 'greatwave', 'groupphoto'];

/** All of them, by file name in docs/. */
export const demos = () => [
  ['demo.gif', hero()],
  ['play.gif', repeatable(play)],
  ['social.png', social()],
  ...CLIPS.map((id) => [`clips/${id.replace('/', '-')}.gif`, clip(id)]),
];
