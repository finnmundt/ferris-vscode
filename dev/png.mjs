// Pictures to PNG files, without a browser or a library.
import { deflateSync, crc32 } from 'node:zlib';
import { W, compose, defaultPose, ink } from '../webview/sprite.js';

export const picture = (anim, t) => {
  const pose = defaultPose();
  anim.run(pose, t);
  return compose(pose);
};

/** An RGBA canvas filled with `background`, or transparent. */
export function sheet(width, height, background) {
  const data = Buffer.alloc(width * height * 4);
  const fill = (x, y, w, h, pixel) => {
    const alpha = (pixel >>> 24) / 255;
    for (let j = Math.max(0, y); j < Math.min(height, y + h); j++) {
      for (let i = Math.max(0, x); i < Math.min(width, x + w); i++) {
        const o = (j * width + i) * 4;
        const under = data[o + 3] / 255;
        const over = alpha + under * (1 - alpha);
        for (let c = 0; c < 3; c++) data[o + c] = (((pixel >>> (8 * c)) & 255) * alpha + data[o + c] * under * (1 - alpha)) / over;
        data[o + 3] = over * 255;
      }
    }
  };
  if (background) fill(0, 0, width, height, ink(background));
  return {
    rect: (x, y, w, h, color) => fill(x, y, w, h, ink(color)),
    /** Draws a picture (or any buffer that is W wide) enlarged by `scale`. */
    blit(buf, x, y, scale) {
      buf.forEach((pixel, i) => pixel && fill(x + (i % W) * scale, y + Math.floor(i / W) * scale, scale, scale, pixel));
    },
    png() {
      const chunk = (type, body) => {
        const typed = Buffer.concat([Buffer.from(type), body]);
        const out = Buffer.alloc(typed.length + 8);
        out.writeUInt32BE(body.length, 0);
        typed.copy(out, 4);
        out.writeUInt32BE(crc32(typed), typed.length + 4);
        return out;
      };
      const head = Buffer.alloc(13);
      head.writeUInt32BE(width, 0);
      head.writeUInt32BE(height, 4);
      head.set([8, 6], 8);
      const rows = Buffer.alloc((width * 4 + 1) * height);
      for (let y = 0; y < height; y++) data.copy(rows, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
      return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
    },
  };
}
