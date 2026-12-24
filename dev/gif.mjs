// Moving pictures to GIF files, without a library.

/** Packs numbers below 2 ** `bits` the way GIF wants it (LZW). */
function pack(values, bits) {
  const clear = 1 << bits;
  const out = [];
  let held = 0; // bits not yet written
  let count = 0;
  let codes;
  let next;
  let width;
  const write = (code) => {
    held |= code << count;
    for (count += width; count >= 8; count -= 8) {
      out.push(held & 255);
      held >>>= 8;
    }
  };
  const restart = () => {
    codes = new Map();
    next = clear + 2;
    width = bits + 1;
  };
  restart();
  write(clear);
  let run = values[0];
  for (let i = 1; i < values.length; i++) {
    const key = run * 256 + values[i];
    const longer = codes.get(key);
    if (longer !== undefined) {
      run = longer;
      continue;
    }
    write(run);
    if (next === 4096) {
      write(clear);
      restart();
    } else {
      if (next === 1 << width) width++;
      codes.set(key, next++);
    }
    run = values[i];
  }
  write(run);
  write(clear + 1);
  if (count) out.push(held & 255);
  return out;
}

const short = (n) => [n & 255, n >> 8];

/** The part that differs between two pictures as [x, y, width, height], or null. */
function changed(before, after, width) {
  let [left, right, top, bottom] = [width, -1, -1, -1];
  after.forEach((pixel, i) => {
    if (before && pixel === before[i]) return;
    const y = Math.floor(i / width);
    left = Math.min(left, i % width);
    right = Math.max(right, i % width);
    if (top < 0) top = y;
    bottom = y;
  });
  return right < 0 ? null : [left, top, right - left + 1, bottom - top + 1];
}

/**
 * A GIF that repeats for ever. `pictures` are Uint32Arrays without transparency, `width` pixels wide, each shown for
 * `ms` (a multiple of 10) and enlarged by `scale`.
 */
export function gif(pictures, width, ms, scale) {
  const height = pictures[0].length / width;
  const colors = new Map(); // pixel value -> number; 0 stands for "as before"
  for (const picture of pictures) for (const pixel of picture) if (!colors.has(pixel)) colors.set(pixel, colors.size + 1);
  if (colors.size > 255) throw new Error(`${colors.size} colours are too many for a GIF`);
  const bits = Math.max(2, Math.ceil(Math.log2(colors.size + 1)));
  const palette = new Uint8Array(3 << bits);
  for (const [pixel, n] of colors) palette.set([pixel & 255, (pixel >> 8) & 255, (pixel >> 16) & 255], n * 3);

  const frames = []; // { part, picture, before, times }: a picture that stays the same is stored once
  let before = null;
  for (const picture of pictures) {
    const part = changed(before, picture, width);
    if (part) frames.push({ part, picture, before, times: 1 });
    else frames.at(-1).times++;
    before = picture;
  }

  const chunks = [
    Buffer.from('GIF89a'), Buffer.from([...short(width * scale), ...short(height * scale), 0xf0 | (bits - 1), 0, 0]), palette,
    Buffer.from([0x21, 0xff, 11, ...Buffer.from('NETSCAPE2.0'), 3, 1, 0, 0, 0]),
  ];
  for (const { part: [left, top, wide, tall], picture, before, times } of frames) {
    const values = new Uint8Array(wide * tall * scale * scale);
    let at = 0;
    for (let y = 0; y < tall * scale; y++) {
      for (let x = 0; x < wide; x++) {
        const i = (top + Math.floor(y / scale)) * width + left + x;
        values.fill(before?.[i] === picture[i] ? 0 : colors.get(picture[i]), at, (at += scale));
      }
    }
    chunks.push(Buffer.from([
      0x21, 0xf9, 4, 0b101, ...short((times * ms) / 10), 0, 0,
      0x2c, ...[left, top, wide, tall].flatMap((n) => short(n * scale)), 0, bits,
    ]));
    const data = pack(values, bits);
    for (let i = 0; i < data.length; i += 255) chunks.push(Buffer.from([Math.min(255, data.length - i)]), Buffer.from(data.slice(i, i + 255)));
    chunks.push(Buffer.from([0]));
  }
  return Buffer.concat([...chunks, Buffer.from([0x3b])]);
}
