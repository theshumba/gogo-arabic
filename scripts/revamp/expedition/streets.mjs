// Side by side from one saved position. No campaign save or sound is needed.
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
  await page.goto(host + '/src/revamp/expedition/field.css');
  const { screens, images } = await page.evaluate(async () => {
    const base = '/src/revamp/expedition/';
    const field = await import(base + 'fieldPaint.js');
    const { lanes } = await import(base + 'rounds/lane.js');
    const { onStreet, dressLanes } = await import(base + 'rounds/courtyard.js');
    const { worlds, weatherAt } = await import(base + 'routes.js');
    const { country } = await import(base + 'country.js');
    const art = await field.loadArt();
    if (!art.cast) throw new Error('Missing player art');
    function canvas(w, h) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      c.getContext('2d').imageSmoothingEnabled = false;
      return c;
    }
    const images = {},
      screens = {},
      panel = canvas(716, 1080),
      line = canvas(1072, 856);
    function save(file, c) {
      images[file] = c.toDataURL().split(',')[1];
    }
    for (let i = 0; i < 12; i++) {
      const world = worlds[i * 25],
        site = world.sites[0];
      const core = country(site),
        board = lanes(core),
        turn = (i % 3) * 7;
      const weather = weatherAt(world, site, turn).weather;
      const visit = [0, 3, 1, 2, 4, 0, 1, 2, 3, 4, 1, 4][i];
      const view = { ...board.pins[visit], dir: 'up', turn };
      const old = field.prepare(core, art),
        scene = dressLanes(field.prepare(board, art));
      scene.street = { weather, condition: 5, fed: true };
      for (const obj of board.buildings)
        if (!field.liveLanes) onStreet(scene.layers[obj.y].getContext('2d'), scene, view, obj.y);
      const next = canvas(352, 208),
        prior = canvas(352, 208);
      field.render(next, scene, view);
      field.render(prior, old, view);
      line.getContext('2d').drawImage(next, (i % 3) * 360, Math.floor(i / 3) * 216);
      if (i < 5) {
        panel.getContext('2d').drawImage(prior, 0, i * 218);
        panel.getContext('2d').drawImage(next, 364, i * 218);
      }
      const cam = field.camera(view);
      const shots = ['before', 'after'];
      for (let j = 0; j < 2; j++) {
        const doc = j ? board : core;
        const enlarged = canvas(1408, 832);
        enlarged.getContext('2d').drawImage(j ? next : prior, 0, 0, 1408, 832);
        const file = 'street-' + (i + 1) + '-' + shots[j] + '.png';
        screens[file] = {
          squarePx: 16,
          zoom: 4,
          label: world.name + ' · ' + weather,
          camera: [cam.x, cam.y],
          things: doc.pins.map((p) => ({
            name: p.name,
            kind: 'outdoor',
            x: p.x,
            y: p.y,
            w: 1,
            h: 1,
            note: 'Doorstep',
          })),
        };
        save(file, enlarged);
      }
    }
    save('lanes.png', panel);
    save('neighbours.png', line);
    return { screens, images };
  });
  for (const [name, data] of Object.entries(images))
    fs.writeFileSync(path.join(out, name), Buffer.from(data, 'base64'));
  fs.writeFileSync(path.join(out, 'street-things.json'), JSON.stringify({ screens }, null, 2));
  console.log('Saved ' + Object.keys(images).length + ' street proofs in ' + out);
} finally {
  await browser.close();
}
