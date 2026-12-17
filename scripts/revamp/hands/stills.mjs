// Exported original classroom and the new optional classroom view, at the
// same scale. No browser, client save or network access.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { inks } from '../../../src/revamp/life/pixels.js';
import { art, surface } from '../life/blockArt.mjs';
import { save, place, finish } from '../life/estateProof.mjs';
const output = process.env.GOGO_ESTATE_PROOF;
if (!output) throw Error('Set a local gallery directory');
const { PNG } = createRequire(import.meta.url)(
  '../../../node_modules/playwright-core/lib/utilsBundle.js'
);
const path = join(output, 'bench.mjs');
const file = await build({
  entryPoints: ['src/revamp/hands/school.js'],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
writeFileSync(path, file.outputFiles[0].contents);
const { school } = await import(pathToFileURL(path));
const dir = 'public/revamp/places/script-class/';
const read = (id) => PNG.sync.read(readFileSync(dir + id + '.png'));
const plan = JSON.parse(readFileSync(dir + 'place.json'));
const ground = read('ground'),
  objects = read('objects');
const room = surface(320, 224),
  before = [];
const dx = 80,
  dy = 48;
room.fillStyle = inks.night;
room.fillRect(0, 0, 320, 224);
room.drawImage(ground, 0, 0, ground.width, ground.height, dx, dy, ground.width, ground.height);
before.push(place('Script class export', 'room', dx, dy, ground.width, ground.height));
for (const { name, kind, frame, x, y } of plan.objects.sort((a, b) => a.depth - b.depth)) {
  const [, , w, h] = frame;
  room.drawImage(objects, ...frame, x + dx, y + dy, w, h);
  before.push(place(name, kind, x + dx, y + dy, w, h));
}
for (const p of [...plan.people, { ...plan.start, row: 0, name: 'Pupil' }]) {
  const x = dx + 16 * p.x,
    y = dy + 16 * p.y - 8;
  room.drawImage(
    art.people,
    ['down', 'left', 'right', 'up'].indexOf(p.dir) * 64,
    p.row * 24,
    16,
    24,
    x,
    y,
    16,
    24
  );
  before.push(place(p.name, 'actor', x, y, 16, 24));
}
const offset = (things, x = 2) => things.map((o) => ({ ...o, x: o.x + x / 16, y: o.y + 2 / 16 }));
const alphabet = [],
  marks = [];
for (let n = 1; n <= 36; n++) {
  const now = surface(320, 224);
  const schoolThings = school(now, art.people, {
    station: n === 7 ? 0 : n % 4,
    number: n,
    found: n === 7 ? 7 : 12,
    done: Array.from({ length: 36 }, (_, j) => j + 1 < n),
    ready: [n > 7, n > 16, n > 24, n > 30],
    late: n > 24,
  });
  if (now.clips) throw Error('Outside the classroom');
  if ([7, 18, 35].includes(n)) {
    for (const [title, zoom] of [
      ['phone', 1],
      ['laptop', 2],
      ['monitor', 4],
    ]) {
      save(n + '-' + title + '-before', [room], 1, zoom, offset(before));
      save(n + '-' + title + '-after', [now], 1, zoom, offset(schoolThings));
    }
    save(n + '-study', [room, now], 2, 2, [...offset(before), ...offset(schoolThings, 326)]);
  }
  const slate = surface(90, 50);
  const data = now.sheet;
  if (data) {
    const x = 2 + 94 * ((n - 1) % 6),
      y = 2 + 54 * Math.floor((n - 1) / 6);
    marks.push(place('Lesson ' + n, 'board', x, y, 90, 50));
    slate.drawImage({ width: 320, data: Buffer.from(data) }, 115, 4, 90, 50, 0, 0, 90, 50);
    alphabet.push(slate);
  }
}
if (alphabet.length) save('slates', alphabet, 6, 2, marks);
finish();
