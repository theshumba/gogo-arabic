// Read the project's own unscaled RGBA sprite sheet for offline artwork checks.
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
const png = readFileSync(
  new URL('../../../public/assets/kenmi/base/crops/crops.png', import.meta.url)
);
const blocks = [];
for (let i = 8; i < png.length; ) {
  const n = png.readUInt32BE(i);
  if (png.toString('ascii', i + 4, i + 8) === 'IDAT') blocks.push(png.subarray(i + 8, i + 8 + n));
  i += 12 + n;
}
const w = png.readUInt32BE(16),
  h = png.readUInt32BE(20),
  stride = 4 * w;
if (w !== 112 || h !== 688 || png[25] !== 6 || png[24] !== 8 || png[28])
  throw Error('Recheck crop sheet dimensions.');
const data = inflateSync(Buffer.concat(blocks));
const decoded = Buffer.alloc(stride * h);
function paeth(a, b, c) {
  const p = a + b - c,
    l = Math.abs(p - a),
    u = Math.abs(p - b),
    q = Math.abs(p - c);
  return l <= u && l <= q ? a : u <= q ? b : c;
}
for (let y = 0; y < h; y++) {
  const filter = data[y * (1 + stride)];
  for (let x = 0; x < stride; x++) {
    const i = y * stride + x;
    const left = x >= 4 ? decoded[i - 4] : 0,
      above = y ? decoded[i - stride] : 0,
      corner = x >= 4 && y ? decoded[i - stride - 4] : 0;
    const a = [0, left, above, (left + above) >> 1, paeth(left, above, corner)][filter];
    decoded[i] = a + data[i + 1 + y];
  }
}
export function drawCrop(g, sx, sy, x, y) {
  for (let v = 0; v < 16; v++)
    for (let u = 0; u < 16; u++) {
      const offset = ((sy + v) * w + sx + u) * 4;
      if (!decoded[offset + 3]) continue;
      g.fillStyle = '#' + decoded.toString('hex', offset, offset + 4);
      g.fillRect(x + u, y + v, 1, 1);
    }
}
