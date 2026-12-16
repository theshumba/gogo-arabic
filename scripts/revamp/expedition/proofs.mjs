// With local Vite running, nice -n 15 node scripts/revamp/expedition/proofs.mjs
import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(root).hostname));
const out = '/tmp/gogo-ports';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', root).href);
  const screens = {},
    timings = {};
  for (let c = 0; c < 12; c++) {
    const result = await page.evaluate(async (c) => {
      const base = '/src/revamp/expedition/';
      const field = await import(base + 'fieldPaint.js');
      const { worlds } = await import(base + 'routes.js');
      const { country } = await import(base + 'country.js');
      const { fieldStation, fieldHouse, streetscape } = await import(base + 'ports/buildings.js');
      const { portMap } = await import(base + 'ports/places.js');
      const { neighbourhoods } = await import(base + 'ports/people.js');
      const staff = neighbourhoods[c].people.map((p) => p.row);
      const { makeScene, paintPort } = await import(base + 'ports/streets.js');
      const { paint: p } = await import('/src/revamp/art/craft/pixel.js');
      const art = (window.stationArt ||= await field.loadArt());
      if (!art.cast) throw Error('Cast not loaded');
      const canvas = (w, h) => {
        const a = document.createElement('canvas');
        a.width = w;
        a.height = h;
        const g = a.getContext('2d');
        g.imageSmoothingEnabled = false;
        g.fillStyle = p.surround;
        g.fillRect(0, 0, w, h);
        return a;
      };
      const board = portMap(c),
        world = worlds[c * 25],
        prefix = String(c + 1).padStart(2, '0');
      const test = country(world.sites[0]),
        images = {},
        things = {};
      const before = field.prepare(test, art, false);
      let start = performance.now();
      // Also runs on a local trial build before the new artwork is connected.
      const after = field.regionalPaint
        ? field.prepare(test, art)
        : field.prepare(
            { ...test, art: test.art.filter((o) => !['house', 'stall'].includes(o.type)) },
            art
          );
      if (!field.regionalPaint) {
        after.board = test;
        for (const ob of test.art.filter((o) => ['house', 'stall'].includes(o.type))) {
          const paint = ob.type === 'house' ? fieldHouse : fieldStation;
          paint(after.layers[ob.y].getContext('2d'), art, world, ob.x * 16 + 8, ob.y * 16 + 14);
        }
        streetscape(after);
      }
      const costField = performance.now() - start;
      const strip = canvas(1080, 208),
        stripG = strip.getContext('2d');
      const draw = (im, name, label, camera, list, zoom = 1) => {
        const copy = canvas(im.width * zoom, im.height * zoom);
        copy.getContext('2d').drawImage(im, 0, 0, copy.width, copy.height);
        const file = prefix + '-' + name + '.png';
        images[file] = copy.toDataURL().split(',')[1];
        things[file] = { label, squarePx: 16, zoom, camera: [camera.x, camera.y], things: list };
      };
      const points = (list) =>
        list.map(({ x, y, name, span = 1 }) => ({
          name,
          kind: 'landmark',
          x: x - span,
          y: y - 3,
          w: span * 2 + 1,
          h: 3,
          note: 'Approach at ' + x + ',' + y,
        }));
      for (const [i, s] of [before, after].entries()) {
        const im = canvas(352, 208),
          v = { ...test.inn, dir: 'down', turn: 0 };
        field.render(im, s, v);
        stripG.drawImage(im, i * 364, 0);
        draw(
          im,
          i ? 'field' : 'old',
          world.name + (i ? ' · new' : ' · old'),
          field.camera(v),
          points(test.pins),
          4
        );
      }
      start = performance.now();
      const scene = makeScene(board, art, 0, 0);
      const costPort = performance.now() - start;
      const port = canvas(352, 208),
        cam = paintPort(port, scene, { ...board.start, staff });
      stripG.drawImage(port, 728, 0);
      draw(port, 'port', board.plan.name, cam, points(board.pins), 4);
      const whole = canvas(448, 288);
      paintPort(whole, scene, { ...board.start, row: 0, dir: 'down', full: true, staff });
      draw(whole, 'whole', board.plan.name, { x: 0, y: 0 }, points(board.pins), 2);
      draw(strip, 'compare', world.name + ' · old field / new field / port', { x: 0, y: 0 }, []);
      const sheets = (window.indexImages ||= [
        canvas(1080, 1308),
        canvas(1080, 1308),
        canvas(1080, 868),
      ]);
      const sheet = sheets[c < 6 ? 0 : 1].getContext('2d');
      sheet.drawImage(strip, 0, (c % 6) * 218);
      sheets[2].getContext('2d').drawImage(port, (c % 3) * 364, Math.floor(c / 3) * 220);
      if (c === 11) {
        for (const [i, name] of ['first-six', 'last-six', 'ports'].entries()) {
          images[name + '.png'] = sheets[i].toDataURL().split(',')[1];
          things[name + '.png'] = {
            label: name,
            squarePx: 16,
            zoom: 1,
            camera: [0, 0],
            things: [],
          };
        }
      }
      return { images, things, costField, costPort };
    }, c);
    Object.assign(screens, result.things);
    for (const [name, base64] of Object.entries(result.images))
      fs.writeFileSync(path.join(out, name), Buffer.from(base64, 'base64'));
    timings[c] = [result.costField, result.costPort];
  }
  fs.writeFileSync(path.join(out, 'things.json'), JSON.stringify({ screens }, null, 2));
  console.log('Field & port scene build (ms)', timings);
} finally {
  await browser.close();
}
