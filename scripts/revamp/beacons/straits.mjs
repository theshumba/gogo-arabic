// Visual comparison only. No save reads, live campaign starts or controls.
import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs/promises';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131',
  out = '/tmp/gogo-straits';
if (!['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname))
  throw new Error('Use the local Vite host.');
await fs.mkdir(out, { recursive: true });
const browser = await firefox.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const { images, screens } = await page.evaluate(async () => {
    const { loadArt, paint } = await import('/src/revamp/beacons/courtArt.js');
    const { openCourt } = await import('/src/revamp/beacons/arena.js');
    const { settings } = await import('/src/revamp/beacons/athletes.js');
    const { standardise, venues } = await import('/src/revamp/beacons/circuit/rules.js');
    const { lanes, camps } = await import('/src/revamp/beacons/court.js');
    const { drawCourse, chart } = await import('/src/revamp/beacons/straits/signals.js');
    const { course, districts, clubs, xy, cell } =
      await import('/src/revamp/beacons/straits/coast.js');
    const art = await loadArt(),
      screens = {},
      images = {};
    function canvas(width = 400, height = 240) {
      const c = document.createElement('canvas');
      c.width = width;
      c.height = height;
      c.getContext('2d').imageSmoothingEnabled = false;
      return c;
    }
    const both = canvas(812, 996),
      all = both.getContext('2d');
    function record(key, label, img, things) {
      const file = key + '.png',
        big = canvas(1600, 960);
      big.getContext('2d').drawImage(img, 0, 0, 1600, 960);
      images[file] = big.toDataURL().split(',')[1];
      images[key + '-native.png'] = img.toDataURL().split(',')[1];
      screens[file] = { label, squarePx: 16, zoom: 4, camera: [0, 0], things };
      screens[key + '-native.png'] = { label, squarePx: 16, zoom: 1, camera: [0, 0], things };
    }
    const thing = (name, kind, n, note) => {
      const [x, y] = xy(n);
      return { name, kind, x, y, w: 1, h: 1, note };
    };
    for (let i = 0; i < 4; i++) {
      const c = { ...settings(0, i), course: i * 25, season: 0 };
      const g = openCourt(standardise(c)),
        old = canvas(),
        now = canvas();
      g.tick = [0, 31, 61, 92][i];
      paint(old, art, g, 0, 1, 0);
      record('court-' + i, venues[i][0], old, [
        { name: 'Grandstand', kind: 'building', x: 0, y: 0, w: 25, h: 2, note: venues[i][1] },
        ...lanes.map((l) => thing(l.name, 'beacon', l.cell, 'Two-sided tower')),
        ...camps.map((l) => thing(l.name, 'camp', l.cell, 'Supply')),
        ...g.people.map((p) => thing('Runner ' + p.id, 'person', p.pos, '16 by 24')),
      ]);
      if (!i) {
        const areas = districts.map((d) => ({
          owner: clubs.findIndex((c) => c[3] === d.id),
          level: d.id === 6 ? 2 : 0,
          peace: d.id === 13 ? 1 : 0,
        }));
        chart(now, { areas, news: 4 }, 6);
        record(
          'lantern',
          'Lantern Coast',
          now,
          districts.map((d) => ({
            name: d.name,
            kind: d.landmark,
            x: d.x - 1,
            y: d.y - 1,
            w: 3,
            h: 2,
            note: d.job,
          }))
        );
      } else {
        const id = [-1, 0, 7, 15][i],
          b = course(id),
          places = [
            [3, 7],
            [5, 3],
            [3, 11],
            [19, 8],
            [21, 4],
            [21, 12],
          ];
        const crew = places.map(([x, y], j) => {
          const pos = cell(x, y),
            side = Number(j >= 3);
          return {
            id: g.people[j].id,
            pos: b.open.has(pos) && !b.marks.includes(pos) ? pos : b.home[side][j % 3],
            dir: side ? 2 : 0,
            side,
            cargo: j === 2 ? 0 : -1,
          };
        });
        drawCourse(
          now,
          art,
          {
            district: id,
            wind: i === 2 ? 2 : 0,
            pilot: 0,
            crew,
            claim: [0, -1, 1],
            call: 1,
            target: b.marks[0],
          },
          1,
          0,
          [],
          false
        );
        record(['', 'field', 'sea', 'air'][i], b.d.name, now, [
          { name: b.d.landmark, kind: 'building', x: 11, y: 0, w: 3, h: 2, note: b.d.job },
          ...b.banks.map(({ x, y, w, h, type }) => ({
            name: ['Garden', 'Reef', 'Cliff'][i - 1] + ' ' + type,
            kind: 'bank',
            x,
            y,
            w,
            h,
            note: 'Solid',
          })),
          ...b.marks.map((n, k) =>
            thing('Post ' + (k + 1), 'marker', n, 'Walk or sail onto the mark')
          ),
          ...b.home.map((h, k) => thing(k ? 'Away' : 'Home', 'base', h[0], 'Safe return')),
          ...Array.from(b.fast, (n) => thing('Quick strip', 'route', n, 'Follow the chevrons')),
          ...Array.from(b.soft, (n) => thing('Slow strip', 'route', n, 'Timed terrain')),
          ...crew.map((p) =>
            thing(
              'Captain ' + p.id,
              ['person', 'cutter', 'glider'][i - 1],
              p.pos,
              p.side ? 'Indigo' : 'Gold'
            )
          ),
        ]);
      }
      all.drawImage(old, 0, i * 252);
      all.drawImage(now, 412, i * 252);
    }
    images['compare.png'] = both.toDataURL().split(',')[1];
    return { images, screens };
  });
  for (const [file, url] of Object.entries(images))
    await fs.writeFile(out + '/' + file, Buffer.from(url, 'base64'));
  await fs.writeFile(out + '/things.json', JSON.stringify({ screens }, null, 2));
  console.log(out + '/compare.png');
} finally {
  await browser.close();
}
