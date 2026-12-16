// An old field at the door and the proposed scene immediately through it.
// The Vite source modules do all painting, at the campaign's 16px grid.
import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-depth';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const { screens, images } = await page.evaluate(async () => {
    const base = '/src/revamp/expedition/';
    const field = await import(base + 'fieldPaint.js');
    const { room, home } = await import(base + 'inside/rooms.js');
    const { drawRoom, render } = await import(base + 'inside/scene.js');
    const { worlds, weatherAt } = await import(base + 'routes.js');
    const { country } = await import(base + 'country.js');
    const art = await field.loadArt();
    if (!art.cast) throw new Error('Cast failed to load');
    const screens = {},
      images = {};
    function canvas(w = 352, h = 208) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      c.getContext('2d').imageSmoothingEnabled = false;
      return c;
    }
    function save(file, c, label, things, cam = { x: 0, y: 0 }, zoom = 4) {
      const copy = canvas(c.width * zoom, c.height * zoom);
      copy.getContext('2d').drawImage(c, 0, 0, copy.width, copy.height);
      screens[file] = { label, squarePx: 16, zoom, camera: [cam.x, cam.y], things };
      images[file] = copy.toDataURL().split(',')[1];
    }
    const compare = canvas(716, 1080),
      rooms = canvas(1072, 424),
      halls = canvas(1072, 856);
    const pairs = [0, 1, 8, 7, 9, 11];
    for (let c = 0; c < 12; c++) {
      const world = worlds[c * 25],
        site = world.sites[0],
        weather = weatherAt(world, site, c).weather;
      for (let n = 0; n < 6; n++) {
        if (n > 0 && pairs[n] !== c) continue;
        const inside = canvas(),
          at = home();
        const state = { angles: [1, 3, 2], target: [2, 2, 2], sequence: 1, sealOrder: [1, 2, 0] };
        const board = room(site, n, state),
          scene = drawRoom(board, state, art, weather);
        render(inside, scene, { ...at, dir: 'up' }, 0);
        const details = board.things.map(({ x, y, w, h, kind, label, id }) => ({
          name: label || kind,
          kind,
          x,
          y,
          w,
          h,
          note: id || 'Solid base',
        }));
        details.push({
          name: 'Traveller',
          kind: 'person',
          x: at.x,
          y: at.y,
          w: 1,
          h: 1,
          note: 'Facing the upper wall',
        });
        const name = 'inside-' + String(c + 1).padStart(2, '0') + '-' + n + '.png';
        save(name, inside, world.cluster + ' · ' + board.name, details);
        if (n === 0)
          halls.getContext('2d').drawImage(inside, (c % 3) * 360, Math.floor(c / 3) * 216);
        if (pairs[n] !== c) continue;
        rooms.getContext('2d').drawImage(inside, (n % 3) * 360, Math.floor(n / 3) * 216);
        if (n === 5) continue;
        const before = canvas(),
          old = country(site),
          pin = old.pins.find((p) => p.id === n),
          view = { ...pin, dir: 'up', turn: c };
        field.render(before, field.prepare(old, art), view);
        save(
          'outside-' + n + '.png',
          before,
          world.name + ' before entry',
          old.pins.map((p) => ({
            name: p.name,
            kind: 'outdoor',
            x: p.x,
            y: p.y,
            w: 1,
            h: 1,
            note: 'Approach',
          })),
          field.camera(view)
        );
        compare.getContext('2d').drawImage(before, 0, n * 218);
        compare.getContext('2d').drawImage(inside, 364, n * 218);
      }
    }
    for (const [label, im] of Object.entries({ compare, rooms, halls }))
      images[label + '.png'] = im.toDataURL().split(',')[1];
    return { images, screens };
  });
  for (const [name, data] of Object.entries(images))
    fs.writeFileSync(path.join(out, name), Buffer.from(data, 'base64'));
  fs.writeFileSync(path.join(out, 'things.json'), JSON.stringify({ screens }, null, 2));
  console.log('Saved ' + Object.keys(images).length + ' interior proofs in ' + out);
} finally {
  await browser.close();
}
