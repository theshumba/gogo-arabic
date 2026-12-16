import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs/promises';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3187';
if (!['localhost', '127.0.0.1'].includes(new URL(host).hostname))
  throw new Error('Local Vite only');
const out = '/tmp/gogo-pitches';
await fs.mkdir(out, { recursive: true });
const browser = await firefox.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const { screens, images } = await page.evaluate(async () => {
    const { paint, loadArt } = await import('/src/revamp/beacons/courtArt.js');
    const { ground } = await import('/src/revamp/beacons/grounds/maps.js');
    const { openCourt } = await import('/src/revamp/beacons/arena.js');
    const { settings } = await import('/src/revamp/beacons/athletes.js');
    const { lanes, camps, xy, water } = await import('/src/revamp/beacons/court.js');
    const { standardise, gateMap, eventFor } = await import('/src/revamp/beacons/circuit/rules.js');
    const { decoders } = await import('/src/revamp/beacons/circuit/signals.js');
    const art = await loadArt(),
      screens = {},
      images = {};
    function canvas(w = 400, h = 240) {
      const el = document.createElement('canvas');
      el.width = w;
      el.height = h;
      el.getContext('2d').imageSmoothingEnabled = false;
      return el;
    }
    const pages = Array.from({ length: 3 }, (_, i) => canvas(812, i === 2 ? 492 : 996));
    const atlas = canvas(4000, 2400);
    for (let id = 0; id < 100; id++) {
      const m = ground(id);
      const feature = id % 10 === [3, 0, 8, 4, 1, 5, 6, 7, 9, 2][m.garden];
      for (const current of feature ? [false, true] : [true]) {
        const cfg = standardise({
          ...settings(0, m.garden),
          course: id,
          season: 0,
          ...(current ? { grounds: 1 } : {}),
        });
        const g = openCourt(cfg);
        g.tick = (m.garden % 6) * 30 + 3;
        const view = canvas();
        paint(view, art, g);
        if (current) atlas.getContext('2d').drawImage(view, m.cut * 400, m.garden * 240);
        if (!feature) continue;
        const both = pages[Math.floor(m.garden / 4)];
        both.getContext('2d').drawImage(view, current ? 412 : 0, (m.garden % 4) * 252);
        const things = [];
        const mark = (name, kind, cell, note, w = 1, h = 1) => {
          const [x, y] = xy(cell);
          things.push({ name, kind, x, y, w, h, note });
        };
        mark('North stand', 'building', 0, '30-beat clock', 25, 2);
        mark('South rail', 'building', current ? 325 : 350, 'Low boundary', 25, current ? 2 : 1);
        for (const { name, cell } of lanes)
          mark(name, 'beacon', cell, 'Score on the two marked sides');
        for (const { name, cell } of camps) mark(name, 'camp', cell, 'Supplies');
        for (const { cell } of gateMap(g)) mark('Clock gate', 'mechanism', cell, 'Closed');
        for (const cell of decoders) mark('Decoder', 'mechanism', cell, 'Signal shortcut');
        for (const cell of current ? m.blocked : water)
          mark('Boundary', 'terrain', cell, 'Run around');
        if (current) {
          for (const cell of m.fast) mark('Sprint mat', 'terrain', cell, 'Double chevron');
          for (const cell of m.slow) mark('Deep footing', 'terrain', cell, 'Three ridges');
        }
        const event = eventFor(g);
        for (const cell of event.stops[0]) mark(event.name, 'objective', cell, event.description);
        for (const p of g.people) mark('Runner ' + p.id, 'person', p.pos, '16 by 24');
        const label = (current ? 'New' : 'Old') + ' ' + id + ' · ' + m.title + ' · ' + m.crossing;
        const file = id + (current ? '-new.png' : '-old.png'),
          big = canvas(1600, 960);
        big.getContext('2d').drawImage(view, 0, 0, 1600, 960);
        screens[file] = { label, squarePx: 16, zoom: 4, camera: [0, 0], things };
        images[file] = big.toDataURL().split(',')[1];
      }
    }
    pages.forEach((both, i) => {
      images['compare-' + (i + 1) + '.png'] = both.toDataURL().split(',')[1];
    });
    images['atlas.png'] = atlas.toDataURL().split(',')[1];
    return { screens, images };
  });
  for (const [file, data] of Object.entries(images))
    await fs.writeFile(out + '/' + file, Buffer.from(data, 'base64'));
  await fs.writeFile(out + '/things.json', JSON.stringify({ screens }, null, 2));
  console.log(out);
} finally {
  await browser.close();
}
