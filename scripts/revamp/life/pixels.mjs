// A tiny offline proof surface for the rectangle-only pixel painters.
// Signed scales and right angle turns use integral destination pixels.
// This tool never starts a browser and writes only to an explicit proof path.
import { deflateSync, crc32 } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { inks } from '../../../src/revamp/life/pixels.js';

const palette = new Map();
function rgb(token) {
  if (!palette.has(token)) {
    if (!/^#[a-f\d]{6}(?:[a-f\d]{2})?$/i.test(token)) throw Error('Colour missing: ' + token);
    palette.set(token, [
      ...token
        .slice(1)
        .match(/../g)
        .map((s) => parseInt(s, 16)),
    ]);
  }
  return palette.get(token);
}
export function pixels(w = 48, h = 48) {
  const ink = rgb(inks.ink),
    sheet = new Uint8Array(w * h * 4);
  const history = [];
  let a = 1,
    b = 0,
    c = 0,
    d = 1,
    x = 0,
    y = 0,
    clipped = 0;
  return {
    sheet,
    width: w,
    height: h,
    get clips() {
      return clipped;
    },
    fillStyle: inks.ink,
    globalAlpha: 1,
    save() {
      history.push([a, b, c, d, x, y, this.fillStyle, this.globalAlpha]);
    },
    restore() {
      [a, b, c, d, x, y, this.fillStyle, this.globalAlpha] = history.pop();
    },
    translate(dx, dy) {
      x += a * dx + c * dy;
      y += b * dx + d * dy;
    },
    rotate(angle) {
      const turns = Math.round((2 * angle) / Math.PI);
      for (let j = 0; j < turns; j++) [a, b, c, d] = [c, d, -a, -b];
    },
    scale(sx, sy) {
      a *= sx;
      b *= sx;
      c *= sy;
      d *= sy;
    },
    fillRect(px, py, dw, dh) {
      const [red, green, blue, alpha = 255] = rgb(this.fillStyle);
      const u = x + px * a + py * c,
        v = y + px * b + py * d,
        far = u + a * dw + c * dh,
        end = v + b * dw + d * dh;
      const opacity = (alpha / 255) * this.globalAlpha;
      const left = Math.min(u, far),
        right = Math.max(u, far),
        top = Math.min(v, end),
        bottom = Math.max(v, end);
      if (opacity === 1 && (left < 0 || right > w || top < 0 || bottom > h)) clipped++;
      for (let yy = Math.max(0, top); yy < Math.min(h, bottom); yy++)
        for (let xx = Math.max(0, left); xx < Math.min(w, right); xx++) {
          const dst = 4 * (yy * w + xx),
            prev = (sheet[dst + 3] / 255) * (1 - opacity),
            total = opacity + prev;
          sheet[dst] = Math.round((red * opacity + sheet[dst] * prev) / total);
          sheet[dst + 1] = Math.round((green * opacity + sheet[dst + 1] * prev) / total);
          sheet[dst + 2] = Math.round((blue * opacity + sheet[dst + 2] * prev) / total);
          sheet[dst + 3] = Math.round(total * 255);
        }
    },
    fingerprint(mode = 'ink') {
      const sample = Buffer.alloc(w * h);
      for (let i = 0; i < sample.length; i++) {
        const off = i * 4;
        if (sheet[off + 3] !== 255) continue;
        const edge =
          sheet[off] === ink[0] && sheet[off + 1] === ink[1] && sheet[off + 2] === ink[2];
        sample[i] = mode === 'outline' ? 1 : edge ? 2 : 1;
      }
      return createHash('sha256').update(sample).digest('hex');
    },
  };
}
const chunk = (name, data) => {
  const bytes = Buffer.alloc(12 + data.length);
  bytes.writeUInt32BE(data.length);
  bytes.write(name, 4);
  data.copy(bytes, 8);
  bytes.writeUInt32BE(crc32(bytes.subarray(4, bytes.length - 4)), bytes.length - 4);
  return bytes;
};
export function sheet(path, samples, cols = 8, scale = 3) {
  const width = samples[0]?.width || 48,
    height = samples[0]?.height || 48,
    cell = (width + 4) * scale,
    cellH = (height + 4) * scale,
    w = cols * cell,
    h = Math.ceil(samples.length / cols) * cellH;
  const rows = Buffer.alloc((3 * w + 1) * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const col = Math.floor(x / cell),
        row = Math.floor(y / cellH);
      const img = samples[col + row * cols]?.sheet;
      const u = Math.floor((x % cell) / scale) - 2,
        v = Math.floor((y % cellH) / scale) - 2;
      const bg = rgb(
        u < 0 || v < 0 || u >= width || v >= height
          ? inks.edge
          : (row + col) % 2
            ? inks.cream
            : inks.linen
      );
      const pixel = 4 * (width * v + u),
        target = y * (3 * w + 1) + 1 + 3 * x;
      const blend = img && u >= 0 && v >= 0 && u < width && v < height ? img[pixel + 3] / 255 : 0;
      for (let j = 0; j < 3; j++)
        rows[target + j] = blend ? Math.round(bg[j] * (1 - blend) + blend * img[pixel + j]) : bg[j];
    }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(w);
  header.writeUInt32BE(h, 4);
  header[8] = 8;
  header[9] = 2;
  writeFileSync(
    path,
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IHDR', header),
      chunk('IDAT', deflateSync(rows)),
      chunk('IEND', Buffer.alloc(0)),
    ])
  );
}
