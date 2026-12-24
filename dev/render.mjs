// Look at animations without VS Code.
//   node dev/render.mjs out.png [names] [pictures] [scale]
//     names     ids or categories, separated by commas: idle, special, click, build/crane, commit ... (default: all)
//     pictures  how many per animation, spread over its length (default 6); or moments in ms: 0,250,900
//     scale     size of a pixel (default 2)
//   node dev/render.mjs icon   writes media/icon.png
import { writeFileSync } from 'node:fs';
import { W, H, GROUND, compose, defaultPose, text } from '../webview/sprite.js';
import { CATALOG, length } from './catalog.mjs';
import { sheet, picture } from './png.mjs';

const [out, names, moments = '6', size = 2] = process.argv.slice(2);

if (out === 'icon') {
  const size = 128;
  const icon = sheet(size, size, '#1e1e1e');
  icon.blit(compose(defaultPose()), (size - W * 3) / 2, -46, 3);
  writeFileSync(new URL('../media/icon.png', import.meta.url), icon.png());
} else {
  const wanted = names?.split(',');
  const list = CATALOG.filter((a) => !wanted || wanted.includes(a.id) || wanted.includes(a.category));
  const times = ({ anim }) => (moments.includes(',') ? moments.split(',').map(Number) : Array.from({ length: Number(moments) }, (_, i) => ((i + 0.5) / moments) * length(anim)));
  const scale = Number(size);
  const wide = times(list[0]).length * (W * scale + 4);
  const tall = H * scale + 16;
  const across = Math.max(1, Math.floor(1700 / wide));
  const page = sheet(wide * across, tall * Math.ceil(list.length / across), '#1e1e1e');
  list.forEach((entry, n) => {
    const x = (n % across) * wide;
    const y = Math.floor(n / across) * tall;
    const label = new Uint32Array(W * 6);
    [entry.id.slice(0, 16), entry.id.slice(16)].forEach((line, i) => {
      label.fill(0);
      text(label, line, 0, 0, 'W');
      page.blit(label, x + 2 + i * W * 2, y + 2, 2);
    });
    times(entry).forEach((t, i) => {
      const left = x + i * (W * scale + 4);
      page.rect(left, y + 14, W * scale, H * scale, '#2b2b2b');
      page.rect(left, y + 14 + GROUND * scale, W * scale, 1, '#5a5a5a');
      page.blit(picture(entry.anim, t), left, y + 14, scale);
    });
  });
  writeFileSync(out, page.png());
}
