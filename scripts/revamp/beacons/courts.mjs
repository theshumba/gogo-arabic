import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs/promises';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131',
  out = '/tmp/gogo-courts';
if (!['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname))
  throw new Error('Use a local Vite host.');
await fs.mkdir(out, { recursive: true });
const browser = await firefox.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const { screens, images } = await page.evaluate(async () => {
    const artModule = await import('/src/revamp/beacons/courtArt.js');
    const { openCourt } = await import('/src/revamp/beacons/arena.js');
    const { settings } = await import('/src/revamp/beacons/athletes.js');
    const { standardise, venues, gateMap, eventFor } =
      await import('/src/revamp/beacons/circuit/rules.js');

    const { lanes, camps, xy } = await import('/src/revamp/beacons/court.js');
    const art = await artModule.loadArt();
    const screens = {},
      images = {};
    function canvas(width = 400, height = 240) {
      const el = document.createElement('canvas');
      el.width = width;
      el.height = height;
      el.getContext('2d').imageSmoothingEnabled = false;
      return el;
    }
    const both = canvas(812, 996),
      all = both.getContext('2d');
    for (let i = 0; i < 4; i++) {
      const config = { ...settings(0, i), course: i * 25, season: 0 };
      const legacy = openCourt(config);
      legacy.tick = [0, 31, 61, 92][i];
      const old = canvas();
      artModule.paint(old, art, legacy, 0, 1, 0);
      const g = openCourt(standardise(config));
      g.tick = legacy.tick;
      const now = canvas();
      artModule.paint(now, art, g, 0, 1, 0);
      all.drawImage(old, 0, i * 252);
      all.drawImage(now, 412, i * 252);
      const event = eventFor(g),
        label = venues[i][0];
      const things = [
        { name: 'Grandstand', kind: 'building', x: 0, y: 0, w: 25, h: 2, note: venues[i][1] },
      ];
      function thing(name, kind, cell, note) {
        const [x, y] = xy(cell);
        things.push({ name, kind, x, y, w: 1, h: 1, note });
      }
      for (const { name, cell } of lanes) thing(name, 'beacon', cell, 'Open on both sides');
      for (const { name, cell } of camps) thing(name, 'camp', cell, 'Opening supply');
      for (const { cell } of gateMap(g))
        thing('Clock gate', 'mechanism', cell, 'Closes a single tile');
      for (const cell of event.stops[0]) thing(event.name, 'objective', cell, event.description);
      for (const p of g.people) thing('Runner ' + p.id, 'person', p.pos, '16 by 24');
      for (const [key, img] of [
        ['old', old],
        ['new', now],
      ]) {
        const file = i + '-' + key + '.png',
          big = canvas(1600, 960);
        big.getContext('2d').drawImage(img, 0, 0, 1600, 960);
        images[file] = big.toDataURL().split(',')[1];
        screens[file] = {
          label: key + ' ' + label,
          squarePx: 16,
          zoom: 4,
          camera: [0, 0],
          things:
            key === 'old'
              ? things.filter((t) => ['beacon', 'camp', 'person'].includes(t.kind))
              : things,
        };
      }
    }
    images['compare.png'] = both.toDataURL().split(',')[1];
    return { images, screens };
  });
  for (const [name, data] of Object.entries(images))
    await fs.writeFile(out + '/' + name, Buffer.from(data, 'base64'));
  await fs.writeFile(out + '/things.json', JSON.stringify({ screens }, null, 2));
  console.log(out + '/compare.png');
} finally {
  await browser.close();
}
