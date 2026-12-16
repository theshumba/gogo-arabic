// Off-screen art reviews. Use the same native 16 px cast and renderer as
// the player with a software PNG surface, no live browser or audio.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const out = process.env.GOGO_CAREERS_PROOF || '/tmp/gogo-careers-dec/studies';
mkdirSync(out, { recursive: true });
const base = 'src/revamp/careers';
const art = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
async function source(file) {
  const result = await build({
    entryPoints: [join(base, file + '.js')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    define: { 'import.meta.env.BASE_URL': '"/"' },
  });
  const path = join(out, file + '.mjs');
  writeFileSync(path, result.outputFiles[0].contents);
  return import(pathToFileURL(path));
}
const { jobs } = await source('occupations');
const { drawRoom: old } = await source('rooms');
const { blankJob } = await source('fieldwork');
const screens = {};
function frame(width, height) {
  const png = new PNG({ width, height });
  const colours = new Map();
  const stack = [];
  let style,
    left = 0,
    top = 0,
    reflect = false;
  function pixel(x, y, data, i = 0) {
    x = left + (reflect ? -x - 1 : x);
    y += top;
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const a = (g.globalAlpha * data[i + 3]) / 255,
      index = (y * width + x) * 4;
    if (!a) return;
    for (let k = 0; k < 3; k++)
      png.data[index + k] = Math.round(png.data[index + k] * (1 - a) + a * data[i + k]);
    png.data[index + 3] = 255;
  }
  const g = {
    globalAlpha: 1,
    save() {
      stack.push([style, this.globalAlpha, left, top, reflect]);
    },
    restore() {
      [style, this.globalAlpha, left, top, reflect] = stack.pop();
    },
    translate(x, y) {
      left += x;
      top += y;
    },
    rotate(angle) {
      if (angle) throw Error('Use an unrotated piece.');
    },
    scale(x, y) {
      if (x !== -1 || y !== 1) throw Error('Mixed pixel size');
      reflect = !reflect;
    },
    set fillStyle(c) {
      if (!c || !/^#[a-f0-9]{6}([a-f0-9]{2})?$/i.test(c)) throw Error('Bad tone ' + c);
      if (!colours.has(c))
        colours.set(c, Buffer.from(c.slice(1, 9) + (c.length === 7 ? 'ff' : ''), 'hex'));
      style = colours.get(c);
    },
    fillRect(x, y, w, h) {
      for (let a = 0; a < h; a++) for (let b = 0; b < w; b++) pixel(x + b, y + a, style);
    },
    drawImage(img, sx, sy, w, h, x, y, dw, dh) {
      if (w !== dw || h !== dh) throw Error('Mixed pixel size');
      for (let a = 0; a < h; a++)
        for (let b = 0; b < w; b++)
          pixel(x + b, y + a, img.data, ((sy + a) * img.width + sx + b) * 4);
    },
  };
  return { png, g };
}
function save(name, page, zoom, things = []) {
  const { width: w, height: h, data } = page.png;
  const png = new PNG({ width: w * zoom, height: h * zoom });
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++) {
      const i = (Math.floor(y / zoom) * w + Math.floor(x / zoom)) * 4;
      data.copy(png.data, (y * png.width + x) * 4, i, i + 4);
    }
  writeFileSync(join(out, name + '.png'), PNG.sync.write(png));
  screens[name + '.png'] = { label: name, squarePx: 16, zoom, camera: [0, 0], things };
}
const fresh = existsSync(join(base, 'workshopArt.js')) ? await source('workshopArt') : null;
for (const id of (process.env.GOGO_CAREER_IDS || '0,3,7,10,14,16,21,24,28,30,32,37,41')
  .split(',')
  .map(Number)) {
  const b = { ...blankJob(), focus: id % 3 };
  const first = frame(192, 112);
  old(first.g, jobs[id], b, art, 0, 6);
  save('before-' + id, first, 4);
  if (!fresh) continue;
  const run = fresh.study(id, b.focus);
  const current = frame(...fresh.workshopSize);
  fresh.paintWorkshop(current.g, art, run, 6);
  const things = fresh.inspect(run);
  save('after-' + id, current, 4, things);
  save('proof-' + id, current, 2, things);
}
writeFileSync(join(out, 'things.json'), JSON.stringify({ screens }, null, 2));
if (existsSync(join(base, 'keepsakes.js'))) {
  const badges = await source('keepsakes');
  const gallery = frame(320, 246);
  for (let j = 0; j < 9; j++)
    for (let i = 0; i < 5; i++) {
      const ids = Array.from({ length: 3 }, (_, k) => j * 15 + i * 3 + k).filter((id) => id < 126);
      if (ids.length) badges.displayShelf(gallery.g, ids, i * 64, j * 27);
    }
  save('cabinet', gallery, 4);
  const study = fresh.study(16, 2),
    room = frame(...fresh.workshopSize);
  fresh.paintWorkshop(room.g, art, study, 6);
  save('bare-wall', room, 3);
  badges.displayShelf(room.g, [50, 45, 90]);
  save('souvenir-wall', room, 3);
}
