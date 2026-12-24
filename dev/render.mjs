// Renders Ferris to PNG without a browser.
//   node dev/render.mjs sheet out.png [id,id]   contact sheet of all animations, or of the listed ids
//                                             (job scenes are kind + number, e.g. build0)
//   node dev/render.mjs icon  out.png   the extension icon
import { writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import { W, H, compose, defaultPose } from '../media/webview/sprite.js';
import { CALM, SPECIALS, EVENTS, REACTIONS, DIZZY, DRAGGED, LANDING, WALK, VERBS, WORK, working, result } from '../media/webview/animations/index.js';

function png(width, height, rgba) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(crc32(body), body.length + 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head.set([8, 6, 0, 0, 0], 8);
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

function image(width, height, bg) {
  const data = Buffer.alloc(width * height * 4);
  const fill = (x, y, w, h, color) => {
    const [r, g, b, a = 255] = color.slice(1).match(/../g).map((v) => parseInt(v, 16));
    for (let j = Math.max(0, y); j < Math.min(height, y + h); j++) {
      for (let i = Math.max(0, x); i < Math.min(width, x + w); i++) {
        const o = (j * width + i) * 4;
        const k = a / 255;
        data[o] = r * k + data[o] * (1 - k);
        data[o + 1] = g * k + data[o + 1] * (1 - k);
        data[o + 2] = b * k + data[o + 2] * (1 - k);
        data[o + 3] = 255;
      }
    }
  };
  if (bg) fill(0, 0, width, height, bg);
  return { data, fill };
}

function blit(img, buf, ox, oy, scale) {
  buf.forEach((color, i) => {
    if (color) img.fill(ox + (i % W) * scale, oy + Math.floor(i / W) * scale, scale, scale, color);
  });
}

const [mode, out] = process.argv.slice(2);

if (mode === 'icon') {
  const size = 128;
  const img = image(size, size, '#1e1e1e');
  const buf = compose(defaultPose());
  blit(img, buf, (size - W * 3) / 2, -46, 3);
  writeFileSync(out, png(size, size, img.data));
} else {
  const job = (kind, state = 'running') => ({ id: 1, kind, state, phase: '', done: 12, total: 40, passed: 0, failed: 0 });
  const jobs = [...Object.keys(VERBS).flatMap((k) => WORK[k].map((_, i) => ({ ...working(job(k), i), id: `${k}${i}` }))), ...['ok', 'fail', 'stopped'].map((s) => result(job('build', s)))];
  const all = [...CALM, ...SPECIALS, ...Object.values(EVENTS), ...jobs, ...REACTIONS, DIZZY, DRAGGED, LANDING, WALK];
  const only = process.argv[4] ? process.argv[4].split(',') : null;
  const list = only ? all.filter((a) => only.includes(a.id)) : all;
  const scale = 2;
  const isJob = only?.every((id) => /^[a-z]+\d$/.test(id));
  const cols = isJob ? 5 : 3;
  const frames = isJob ? [0.3, 0.62] : [0.15, 0.5, 0.82];
  const cw = W * scale * frames.length + 4;
  const ch = H * scale + 8;
  const img = image(cw * cols, ch * Math.ceil(list.length / cols), '#1e1e1e');
  list.forEach((anim, n) => {
    const ox = (n % cols) * cw;
    const oy = Math.floor(n / cols) * ch;
    frames.forEach((u, f) => {
      const pose = defaultPose();
      anim.run(pose, Number.isFinite(anim.ms) ? anim.ms * u : 4000 * u);
      const x = ox + f * W * scale;
      img.fill(x, oy + 48 * scale, W * scale, 1, '#5a5a5a');
      blit(img, compose(pose), x, oy, scale);
    });
    img.fill(ox, oy + ch - 1, cw, 1, '#444444');
    img.fill(ox + cw - 1, oy, 1, ch, '#888888');
  });
  writeFileSync(out, png(cw * cols, ch * Math.ceil(list.length / cols), img.data));
  console.log(list.map((a, i) => `${i}:${a.id}`).join('  '));
}
