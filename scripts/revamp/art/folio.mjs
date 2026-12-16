// A plain RGB proof at 4x source resolution, with hit boxes in native pixels.
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { deflateSync, crc32 } from 'node:zlib';
import { size, places } from '../../../src/revamp/art/folio/paper.js';
import { drawFolio } from '../../../src/revamp/art/folio/views.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/folio');
const zoom = 4;
mkdirSync(dir, { recursive: true });
function int(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(name, b) {
  const d = Buffer.concat([Buffer.from(name), b]);
  return Buffer.concat([int(b.length), d, int(crc32(d))]);
}
const screens = {};
for (const scene of process.argv.length > 3 ? process.argv.slice(3) : places) {
  const w = size[0] * zoom,
    h = size[1] * zoom,
    data = Buffer.alloc((3 * w + 1) * h);
  const things = [];
  drawFolio(
    (x, y, a, b, c) => {
      if (!/^#[0-9a-f]{6}$/i.test(c)) throw Error('Palette missing in ' + scene + ' at ' + [x, y]);
      const color = parseInt(c.slice(1), 16);
      for (let n = y * zoom; n < (y + b) * zoom; n++)
        for (let m = x * zoom; m < (x + a) * zoom; m++)
          data.writeUIntBE(color, n * (3 * w + 1) + 1 + m * 3, 3);
    },
    scene,
    ({ label, x, y, width, height }) =>
      things.push({ name: label, kind: 'woodcut', x, y, w: width, h: height })
  );
  screens[scene + '.png'] = {
    label: 'Manuscript · ' + scene,
    zoom,
    squarePx: 1,
    camera: [0, 0],
    things,
  };
  writeFileSync(
    resolve(dir, scene + '.png'),
    Buffer.concat([
      Buffer.from('89504e470d0a1a0a', 'hex'),
      chunk('IHDR', Buffer.concat([int(w), int(h), Buffer.from([8, 2, 0, 0, 0])])),
      chunk('IDAT', deflateSync(data)),
      chunk('IEND', Buffer.alloc(0)),
    ])
  );
}
writeFileSync(resolve(dir, 'things.json'), JSON.stringify({ screens }, null, 2) + '\n');
