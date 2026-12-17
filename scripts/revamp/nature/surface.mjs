import { PNG } from 'playwright-core/lib/utilsBundle';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
export function surface(width, height) {
  const png = new PNG({ width, height }),
    tones = new Map();
  let ink;
  function write(x, y, rgba, j = 0) {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const i = 4 * (y * width + x),
      a = (rgba[j + 3] / 255) * ctx.globalAlpha;
    for (let c = 0; c < 3; c++)
      png.data[i + c] = Math.round(a * rgba[j + c] + (1 - a) * png.data[i + c]);
    png.data[i + 3] = 255;
  }
  const ctx = {
    globalAlpha: 1,
    set fillStyle(v) {
      if (!v) throw Error('Missing tone');
      if (!tones.has(v)) tones.set(v, Buffer.from(v.slice(1) + 'ff', 'hex'));
      ink = tones.get(v);
    },
    fillRect(x, y, w, h) {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) write(x + i, y + j, ink);
    },
    drawImage(img, ...args) {
      const [sx, sy, w, h, x, y, dw = w, dh = h] =
        args.length === 2 ? [0, 0, img.width, img.height, ...args] : args;
      for (let b = 0; b < dh; b++)
        for (let a = 0; a < dw; a++)
          write(
            x + a,
            y + b,
            img.data,
            ((Math.floor(((b + 0.5) * h) / dh) + sy) * img.width +
              sx +
              Math.floor(((a + 0.5) * w) / dw)) *
              4
          );
    },
  };
  return { png, ctx };
}
export function save(base, screens, name, frame, zoom, camera, things) {
  const { width: w, height: h, data } = frame.png;
  const scaled = new PNG({ width: w * zoom, height: h * zoom });
  for (let y = 0; y < h * zoom; y++)
    for (let x = 0; x < w * zoom; x++) {
      const from = (Math.floor(y / zoom) * w + Math.floor(x / zoom)) * 4;
      data.copy(scaled.data, 4 * (y * w * zoom + x), from, from + 4);
    }
  writeFileSync(path.join(base, name + '.png'), PNG.sync.write(scaled));
  screens[name + '.png'] = { label: name, squarePx: 16, zoom, camera, things };
}
