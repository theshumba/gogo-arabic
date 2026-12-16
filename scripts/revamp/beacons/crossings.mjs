import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs/promises';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131',
  out = '/tmp/gogo-crossings';
if (!['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname))
  throw new Error('Local development only');
await fs.mkdir(out, { recursive: true });
const browser = await firefox.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const { images, screens } = await page.evaluate(async () => {
    const { loadArt } = await import('/src/revamp/beacons/courtArt.js');
    const { drawCourse } = await import('/src/revamp/beacons/straits/signals.js');
    const { course, xy } = await import('/src/revamp/beacons/straits/coast.js');
    const { crossing } = await import('/src/revamp/beacons/straits/crossings.js');
    const { startRun } = await import('/src/revamp/beacons/straits/contest.js');
    const { drawRail } = await import('/src/revamp/beacons/straits/railArt.js');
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
    const both = canvas(812, 744),
      all = both.getContext('2d');
    const thing = (name, kind, n, note) => {
      const [x, y] = xy(n);
      return { name, kind, x, y, w: 1, h: 1, note };
    };
    for (let i = 0; i < 3; i++) {
      const id = [4, 9, 16][i],
        b = course(id),
        line = crossing(id);
      const g = startRun({
        district: id,
        mode: 'relay',
        week: 1,
        size: 3,
        season: 0,
        club: 0,
        rival: 1,
        picks: [id],
        seed: 3,
      });
      const things = [
        { name: b.d.landmark, kind: 'building', x: 11, y: 0, w: 3, h: 2, note: b.d.job },
        ...b.banks.map(({ x, y, w, h, type }) => ({
          name: ['Garden', 'Reef', 'Cliff'][i] + ' ' + type,
          kind: 'bank',
          x,
          y,
          w,
          h,
          note: 'Solid',
        })),
        ...b.marks.map((n, k) => thing('Post ' + (k + 1), 'marker', n, 'Race to the mark')),
        ...b.home.map((h, k) => thing(k ? 'Away' : 'Home', 'base', h[0], 'Safe return')),
        ...Array.from(b.fast, (n) => thing('Quick strip', 'route', n, 'Follow the chevrons')),
        ...Array.from(b.soft, (n) => thing('Slow strip', 'route', n, 'Timed terrain')),
        ...g.crew.map((p) =>
          thing(
            'Captain ' + p.id,
            ['person', 'cutter', 'glider'][i],
            p.pos,
            p.side ? 'Blue' : 'Gold'
          )
        ),
      ];
      for (const k of [0, 1]) {
        const pic = canvas(),
          big = canvas(1600, 960);
        drawCourse(pic, art, g, 1, 0, [], false);
        if (k) drawRail(pic.getContext('2d'), g);
        all.drawImage(pic, k * 412, i * 252);
        big.getContext('2d').drawImage(pic, 0, 0, 1600, 960);
        for (const z of [1, 4]) {
          const name =
            ['tram', 'ferry', 'lift'][i] +
            (k ? '-new' : '-old') +
            (z === 1 ? '-native' : '') +
            '.png';
          images[name] = (z === 1 ? pic : big).toDataURL().split(',')[1];
          const [x, y] = xy(line.pads[0]);
          const rail = {
            name: line.name,
            kind: 'conveyance',
            x,
            y,
            w: line.up ? 1 : line.length + 1,
            h: line.up ? line.length + 1 : 1,
            note: 'The violet pads mark both stops.',
          };
          screens[name] = {
            label: b.d.name,
            squarePx: 16,
            zoom: z,
            camera: [0, 0],
            things: k
              ? [
                  ...things,
                  rail,
                  ...line.pads.map((n, j) =>
                    thing(line.name + ' stop ' + (j + 1), 'station', n, 'Board here')
                  ),
                ]
              : things,
          };
        }
      }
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
