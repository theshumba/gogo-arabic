// The field station and the keeper’s wall in the quarter it serves.
// The Vite source modules do all painting, at the campaign's 16px grid.
import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-quarters';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const { screens, images } = await page.evaluate(async () => {
    const base = '/src/revamp/expedition/';
    const field = await import(base + 'fieldPaint.js');
    const { parcel, openLanes } = await import(base + 'quarters/plan.js');
    const { streets, paint } = await import(base + 'quarters/street.js');
    const { panel } = await import(base + 'quarters/pictures.js');
    const { finishStreet } = await import(base + 'quarters/life.js');
    const { schedule, leg, tile } = await import(base + 'routes/legs.js');
    const { scenery, paintTravel } = await import(base + 'routes/skyline.js');
    const { worlds, initial, travel } = await import(base + 'routes.js');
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
      squares = canvas(1072, 856),
      tiles = canvas(520, 520),
      south = canvas(1072, 856);
    for (let c = 0; c < 12; c++) {
      const world = worlds[c * 25 + ((c * 7) % 25)],
        site = world.sites[0];
      const district = parcel(world),
        board = openLanes(district, true, true);
      const scene = finishStreet(streets(board, art, 1, true, 4), 3),
        at = board.home;
      const place = canvas(),
        cam = paint(place, scene, { ...at, dir: 'up' });
      const details = board.things.map(({ name, x, y, w, h, kind }) => ({
        name,
        x,
        y,
        w,
        h,
        kind,
        note: kind === 'resident' ? 'Keeper' : 'Solid base',
      }));
      for (const person of scene.folks.filter((f) => f.stall))
        details.push({
          name: 'Visiting keeper',
          x: person.x,
          y: person.y,
          w: 1,
          h: 1,
          kind: 'person',
          note: 'Behind the counter',
        });
      details.push({
        name: 'Traveller',
        x: at.x,
        y: at.y,
        w: 1,
        h: 1,
        kind: 'person',
        note: 'On the threshold',
      });
      save('quarter-' + c + '.png', place, world.name + ' · ' + at.name, details, cam);
      squares.getContext('2d').drawImage(place, (c % 3) * 360, Math.floor(c / 3) * 216);
      const lower = canvas(),
        work = board.pins[2];
      paint(lower, scene, { ...work, dir: 'up' });
      south.getContext('2d').drawImage(lower, (c % 3) * 360, Math.floor(c / 3) * 216);
      if (c === 0 || c === 4 || c === 8 || c === 11)
        save(
          'streets-' + c + '.png',
          scene.background,
          world.name + ' street plan',
          details.filter((item) => !['person', 'resident'].includes(item.kind)),
          { x: 0, y: 0 },
          1
        );
      const n = [0, 2, 4, 8, 11].indexOf(c);
      if (n < 0) continue;
      const before = canvas(),
        old = country(site),
        view = { ...old.inn, dir: 'up', turn: c };
      field.render(before, field.prepare(old, art), view);
      save(
        'old-' + c + '.png',
        before,
        world.name + ' field station',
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
      compare.getContext('2d').drawImage(place, 364, n * 218);
    }
    for (let n = 0; n < 25; n++) {
      const tile = panel(worlds[n + 25 * (n % 12)]);
      tiles.getContext('2d').drawImage(tile, (n % 5) * 104, Math.floor(n / 5) * 104, 96, 96);
    }
    const journeys = canvas(1072, 520),
      lanes = canvas(1072, 856);
    for (let i = 0; i < 9; i++) {
      const ids = [50, 2, 103, 251, 211, 202, 250, 275, 121];
      const world = worlds[ids[i]],
        sheet = schedule(initial(), world.sites[0], i);
      const scene = scenery(sheet),
        trip = canvas(352, 168);
      let state = leg(sheet);
      for (let j = 0; j < 2; j++)
        state = leg(sheet, [...state.used, state.options.find((o) => o.viable).cmd]);
      paintTravel(trip, scene, sheet, state, art);
      const position = tile(state.y, state.i);
      save('voyage-' + i + '.png', trip, travel[i][0] + ' · ' + world.name, [
        {
          name: travel[i][0],
          kind: 'transport',
          x: position.x / 16 - 1.5,
          y: position.y / 16 - 2,
          w: 3,
          h: 2,
          note: 'Moving towards the next gold mark',
        },
      ]);
      journeys.getContext('2d').drawImage(trip, (i % 3) * 360, Math.floor(i / 3) * 176);
    }
    for (let i = 0; i < 12; i++) {
      const world = worlds[i * 25 + ((i * 3) % 25)],
        board = openLanes(parcel(world), i % 3 === 0, false);
      const k = 5 + (i % 4),
        place = canvas(),
        scene = finishStreet(streets(board, art, 0, false, k, 15));
      paint(place, scene, { ...board.pins[k], dir: 'up' });
      lanes.getContext('2d').drawImage(place, (i % 3) * 360, Math.floor(i / 3) * 216);
    }
    const annex = canvas(1072, 1072),
      service = canvas(716, 640);
    for (let c = 0; c < 3; c++)
      for (let n = 0; n < 5; n++) {
        const w = worlds[[0, 100, 225][c] + n * 5 + c],
          b = openLanes(parcel(w), true, true);
        const old = streets(b, art, 1, true, null, 15),
          next = streets(b, art, 1, true, null, 15);
        const scene = finishStreet(next, n > 1 ? 3 : 0);
        const newer = canvas(),
          before = canvas();
        paint(newer, scene, { ...b.home });
        paint(before, old, { ...b.home });
        annex.getContext('2d').drawImage(newer, c * 360, n * 216);
        if (n === 3) {
          service.getContext('2d').drawImage(before, 0, c * 216);
          service.getContext('2d').drawImage(newer, 364, c * 216);
        }
      }
    // One row per supercluster. This is a contact sheet of actual final
    // frontages assembled from the same region, address and picture code.
    const { workbench } = await import(base + '../art/craft/pixel.js');
    const { hall } = await import(base + 'quarters/houses.js');
    const { memories } = await import(base + 'quarters/memories.js');
    const walls = canvas(3000, 1248);
    const seen = new Set();
    for (let c = 0; c < 12; c++) {
      const plate = canvas(600, 520),
        marks = [];
      for (let i = 0; i < 25; i++) {
        const world = worlds[c * 25 + i],
          board = { world, home: { x: 3, y: 6 }, pins: [] };
        const workshop = workbench({ id: world.name }, 'oasis');
        workshop.layer('Completed wall', 0, 0, 112, 96, 96, (b) => hall(b, world, 1, true));
        const { background } = finishStreet({ background: workshop.extras[0].canvas, board }, 1);
        const x = 4 + (i % 5) * 120,
          y = 4 + Math.floor(i / 5) * 104;
        seen.add(background.toDataURL());
        walls.getContext('2d').drawImage(background, 4 + i * 120, 4 + c * 104);
        plate.getContext('2d').drawImage(background, x, y);
        marks.push({
          name: memories[world.id].name,
          kind: 'hall',
          x: x / 16,
          y: y / 16,
          w: 7,
          h: 6,
          note: world.name,
        });
      }
      save(
        'district-' + c + '.png',
        plate,
        worlds[c * 25].cluster + ' · restored walls',
        marks,
        { x: 0, y: 0 },
        1
      );
    }
    if (seen.size !== 300) throw Error('Two wall pictures are identical');
    for (const [name, image] of Object.entries({
      walls,
      compare,
      squares,
      tiles,
      south,
      journeys,
      lanes,
      annex,
      service,
    }))
      images[name + '.png'] = image.toDataURL().split(',')[1];
    return { images, screens };
  });
  for (const [name, data] of Object.entries(images))
    fs.writeFileSync(path.join(out, name), Buffer.from(data, 'base64'));
  fs.writeFileSync(path.join(out, 'things.json'), JSON.stringify({ screens }, null, 2));
  console.log('Saved ' + Object.keys(images).length + ' quarter proofs in ' + out);
} finally {
  await browser.close();
}
