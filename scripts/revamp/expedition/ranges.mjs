// From the old field outpost to the walkable country beyond.
// The Vite source modules do all painting, at the campaign's 16px grid.
import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-ranges';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const { screens, images } = await page.evaluate(async () => {
    const base = '/src/revamp/expedition/';
    const field = await import(base + 'fieldPaint.js');

    const { landFor, conditions } = await import(base + 'ranges/land.js');
    const { landscape, panels, metadata, draw, spot } = await import(base + 'ranges/panorama.js');
    const { sites, initial, worlds } = await import(base + 'routes.js');
    const { specimen } = await import(base + 'ranges/cabinet.js');
    const { profiles } = await import(base + 'ranges/families.js');
    const { returnPicture } = await import(base + 'ranges/aftercare.js');
    const { country } = await import(base + 'country.js');
    const { lanes } = await import(base + 'rounds/lane.js');
    const { dressLanes } = await import(base + 'rounds/courtyard.js');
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
      landmarks = canvas(1072, 856),
      stops = canvas(1072, 424);
    for (let c = 0; c < 12; c++) {
      const options = sites.filter((s) => worlds[s.world].c === c);
      const site = options[[0, 3, 9, 0, 0, 0, 1, 0, 4, 0, 0, 0][c] % options.length],
        land = landFor(site.id);
      const state = { ...initial(), site: site.id, turn: 0 },
        record = { day: 0, depth: 1, cuts: 17, secret: c === 4 };
      const scene = landscape(land, art, conditions(state, land, record), record),
        boards = panels(land, record);
      function sample(tag, grid, n) {
        const place = canvas(),
          view = spot(land, land.pins[tag]),
          cam = draw(place, scene, boards, view, record);
        save(
          tag + c + '.png',
          place,
          land.profile.name + ' · ' + land.world.name,
          metadata(scene, view),
          cam,
          2
        );
        grid.getContext('2d').drawImage(place, (n % 3) * 360, Math.floor(n / 3) * 216);
        return place;
      }
      const place = sample('L', landmarks, c);
      if (c < 6) sample('OCUDVO'[c], stops, c);
      if (c === 1 || c === 4 || c === 9) {
        const sheet = canvas(960, 640),
          view = spot(land, land.pins.O);
        draw(sheet, scene, boards, view, record);
        save(
          'plan-' + c + '.png',
          sheet,
          land.world.name,
          metadata(scene, view),
          { x: 0, y: 0 },
          1
        );
      }
      const i = [0, 2, 4, 8, 11].indexOf(c);
      if (i < 0) continue;
      const before = canvas(),
        old = lanes(country(site)),
        view = {
          ...old.source,
          dir: 'up',
          row: 0,
          turn: 0,
          slot: 0,
          frame: 0,
          street: { condition: 0, fed: false, weather: 'Clear' },
        };
      field.render(before, dressLanes(field.prepare(old, art)), view);
      save(
        'before-' + c + '.png',
        before,
        land.world.name + ' · Outpost',
        old.pins.map((p) => ({
          name: p.name || p.label,
          x: p.x,
          y: p.y,
          w: 1,
          h: 1,
          kind: 'outdoor',
          note: 'Approach',
        })),
        field.camera(view),
        2
      );
      compare.getContext('2d').drawImage(before, 0, i * 218);
      compare.getContext('2d').drawImage(place, 364, i * 218);
    }

    const cabinet = canvas(576, 576),
      marks = [];
    for (const [i, profile] of [...profiles.values()].entries()) {
      const im = specimen(profile),
        x = (i % 8) * 72 + 4,
        y = Math.floor(i / 8) * 72 + 4;
      marks.push({
        name: profile.find,
        kind: 'field rubbing',
        x: x / 16,
        y: y / 16,
        w: 4,
        h: 4,
        note: profile.name,
      });
      cabinet.getContext('2d').drawImage(im, x, y);
    }
    save('cabinet.png', cabinet, 'Studies of the second layer', marks, { x: 0, y: 0 }, 2);
    const both = canvas(1072, 640);
    for (const [i, k] of [0, 107, 201].entries()) {
      const site = worlds[k].sites[0],
        land = landFor(site.id);
      const state = { ...initial(), site: site.id, turn: 0 };
      for (let choice = 0; choice <= 2; choice++) {
        const record = {
          day: 0,
          depth: choice ? 3 : 0,
          cuts: 0,
          secret: choice > 0,
          choice,
          returned: choice > 0,
          stamp: 3,
        };
        const scene = returnPicture(
          landscape(land, art, conditions(state, land, record), record),
          record
        );
        const boards = panels(land, record),
          view = spot(land, land.pins.L);
        const c = canvas(),
          cam = draw(c, scene, boards, view, record);
        save(
          'return-' + i + '-' + choice + '.png',
          c,
          land.profile.name + ' · ' + ['First visit', 'Raised walk', 'Sheltered beds'][choice],
          metadata(scene, view),
          cam,
          2
        );
        both.getContext('2d').drawImage(c, 360 * choice, 216 * i);
      }
    }
    images['care.png'] = both.toDataURL().split(',')[1];
    for (const [name, im] of Object.entries({ compare, landmarks, stops }))
      images[name + '.png'] = im.toDataURL().split(',')[1];
    return { images, screens };
  });
  for (const [name, data] of Object.entries(images))
    fs.writeFileSync(path.join(out, name), Buffer.from(data, 'base64'));
  fs.writeFileSync(path.join(out, 'things.json'), JSON.stringify({ screens }, null, 2));
  console.log('Saved ' + Object.keys(images).length + ' survey proofs in ' + out);
} finally {
  await browser.close();
}
