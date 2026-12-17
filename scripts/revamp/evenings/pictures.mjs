// A local comparison of the exported street and its evening gathering.
import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3187';
assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(host).hostname));
const route = process.env.GOGO_STUDY || 'oasis';
const out = '/tmp/gogo-evenings' + (route === 'oasis' ? '' : '/' + route);

const studies = {
  mural: [
    [
      'gallery-court',
      'palace-gate',
      'writing-room',
      'petition-register',
      'palace-gardens',
      'gallery-court',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  deputy: [
    [
      'chancery-court',
      'petition-register',
      'chancery-court',
      'palace-gate',
      'council-court',
      'writing-room',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  arbour: [
    [
      'palace-gardens',
      'seed-room',
      'garden-office',
      'palace-gardens',
      'writing-room',
      'palace-gardens',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  courtesy: [
    [
      'audience-court',
      'palace-gardens',
      'council-court',
      'petition-register',
      'palace-gate',
      'audience-court',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  tongues: [
    [
      'writing-room',
      'chancery-court',
      'council-court',
      'palace-gardens',
      'consultation-court',
      'audience-court',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  reserved: [
    [
      'manuscript-room',
      'palace-scholar-room',
      'gallery-court',
      'audience-court',
      'writing-room',
      'manuscript-room',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  helm: [
    ['departure-quay', 'boatyard', 'sail-loft', 'harbour-quay', 'islets', 'departure-quay'],
    [1, 5, 9, 13, 17, 24],
  ],
  shore: [
    ['dispatch-office', 'delivery-quay', 'quay-store', 'islets', 'logbook-room', 'travel-lane'],
    [1, 5, 9, 13, 17, 24],
  ],
  diver: [
    ['harbour-quay', 'islets', 'boatyard', 'sail-loft', 'islets', 'record-room'],
    [1, 5, 9, 13, 17, 24],
  ],
  voyages: [
    [
      'departure-quay',
      'harbour-quay',
      'travel-office',
      'repair-shed',
      'logbook-room',
      'departure-office',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  witness: [
    ['logbook-room', 'islets', 'harbour-quay', 'boatyard', 'departure-quay', 'logbook-room'],
    [1, 5, 9, 13, 17, 24],
  ],
  island: [
    ['islets', 'travel-lane', 'quay-store', 'repair-shed', 'delivery-quay', 'islets'],
    [1, 5, 9, 13, 17, 24],
  ],
  mist: [
    [
      'mountain-arrival',
      'hearth-lane',
      'weather-station',
      'shelter-yard',
      'pass-gate',
      'scholar-house',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  winters: [
    [
      'rest-house',
      'mountain-arrival',
      'hearth-lane',
      'weather-station',
      'hearth-kitchen',
      'hearth-lane',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  guide: [
    ['pass-gate', 'rest-house', 'hearth-lane', 'weather-station', 'shelter-yard', 'pass-gate'],
    [1, 5, 9, 13, 17, 24],
  ],
  apprentice: [
    ['healer-court', 'clinic', 'hearth-kitchen', 'weather-station', 'shelter-yard', 'healer-court'],
    [1, 5, 9, 13, 17, 24],
  ],
  promise: [
    ['shelter-workshop', 'pass-gate', 'scholar-house', 'weather-hut', 'shelter-yard', 'pass-gate'],
    [1, 5, 9, 13, 17, 24],
  ],
  soup: [
    [
      'hearth-kitchen',
      'hearth-lane',
      'shelter-yard',
      'rest-house',
      'hearth-kitchen',
      'scholar-house',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  receipts: [
    ['council-court', 'souk-bakery', 'palm-groves', 'textile-room', 'order-desk', 'contract-room'],
    [1, 5, 9, 13, 17, 24],
  ],
  counter: [
    ['grocer', 'grain-store', 'provision-square', 'shared-kitchen', 'market-arrival', 'grocer'],
    [1, 5, 9, 13, 17, 24],
  ],
  pledge: [
    [
      'contract-room',
      'market-arrival',
      'textile-room',
      'cargo-store',
      'weigh-house',
      'council-court',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  kiln: [
    ['pottery', 'makers-court', 'order-desk', 'market-arrival', 'shared-kitchen', 'pottery'],
    [1, 5, 9, 13, 17, 24],
  ],
  inn: [
    [
      'market-arrival',
      'travellers-inn',
      'shared-kitchen',
      'order-desk',
      'caravan-road',
      'travellers-inn',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  barter: [
    [
      'story-room',
      'council-court',
      'market-arrival',
      'provision-square',
      'makers-court',
      'story-room',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  river: [
    [
      'canal-junction',
      'sorting-yard',
      'sluice-house',
      'farm-square',
      'farm-kitchen',
      'canal-junction',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  stable: [
    ['keepers-yard', 'keepers-yard', 'joinery', 'farm-square', 'tool-shed', 'keepers-yard'],
    [1, 5, 9, 13, 17, 24],
  ],
  harvest: [
    [
      'farm-kitchen',
      'farm-square',
      'preserving-kitchen',
      'harvest-green',
      'seed-library',
      'farm-kitchen',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  mill: [
    [
      'workshop-court',
      'workshop-court',
      'joinery',
      'sorting-yard',
      'harvest-kitchen',
      'workshop-court',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  flowers: [
    [
      'seed-library',
      'sorting-yard',
      'canal-junction',
      'farm-square',
      'preserving-kitchen',
      'seed-library',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  fence: [
    ['sorting-yard', 'joinery', 'farm-square', 'sorting-yard', 'keepers-yard', 'harvest-green'],
    [1, 5, 9, 13, 17, 24],
  ],
  crossing: [
    [
      'departure-circle',
      'camp-arrival',
      'watch-ground',
      'herd-gate',
      'departure-quay',
      'departure-quay',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  names: [
    ['host-tent', 'camp-arrival', 'loom-tent', 'story-circle', 'watch-ground', 'council-tent'],
    [1, 5, 9, 13, 17, 24],
  ],
  saddle: [
    ['herd-gate', 'loom-tent', 'camp-arrival', 'watch-ground', 'departure-circle', 'herd-gate'],
    [1, 5, 9, 13, 17, 24],
  ],
  cousin: [
    ['story-circle', 'herd-gate', 'watch-ground', 'departure-circle', 'loom-tent', 'council-tent'],
    [1, 5, 9, 13, 17, 24],
  ],
  drifts: [
    [
      'watch-ground',
      'story-circle',
      'departure-circle',
      'herd-gate',
      'camp-arrival',
      'watch-ground',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  embers: [
    ['council-tent', 'host-tent', 'herd-gate', 'loom-tent', 'departure-circle', 'council-tent'],
    [1, 5, 9, 13, 17, 24],
  ],
  letters: [
    [
      'observatory-roof',
      'observation-records',
      'observatory-court',
      'observatory-roof',
      'observation-records',
      'observatory-court',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  readers: [
    ['bookstall', 'timber-shop', 'harbour-quay', 'weavers-court', 'tea-room', 'binding-workshop'],
    [1, 5, 9, 13, 17, 24],
  ],
  gate: [
    ['archive-hall', 'archive-gate', 'caravan-road', 'chart-tent', 'pass-gate', 'scholar-house'],
    [1, 5, 9, 13, 17, 24],
  ],
  village: [
    ['spring', 'spice-shop', 'palm-groves', 'weaver-room', 'travellers-inn', 'script-class'],
    [1, 5, 9, 13, 17, 24],
  ],
  missingDay: [
    ['archive-gate', 'binders-yard', 'souk-bakery', 'canal-junction', 'pottery', 'archive-hall'],
    [1, 5, 9, 13, 17, 24],
  ],
  carts: [
    [
      'archive-gate',
      'library-court',
      'pass-gate',
      'binders-yard',
      'travellers-inn',
      'catalogue-hall',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  doorstep: [
    [
      'caravan-road',
      'travellers-inn',
      'palm-groves',
      'weaver-room',
      'harbour-quay',
      'weavers-court',
    ],
    [1, 5, 9, 13, 17, 24],
  ],
  hours: [
    ['village-corner', 'bakery', 'library-court', 'spring', 'repair-shed', 'farm-square'],
    [1, 5, 9, 13, 17, 24],
  ],
  doors: [
    [
      'date-store',
      'weaver-room',
      'grain-store',
      'timber-shop',
      'palace-gardens',
      'spice-shop',
      'coffee-room',
      'downstairs',
    ],
    [1, 4, 7, 10, 13, 16, 19, 24],
  ],
  slate: [
    [
      'village-corner',
      'weavers-court',
      'observatory-roof',
      'souk-bakery',
      'archive-hall',
      'library-court',
    ],
    [1, 6, 11, 16, 18, 24],
  ],
  caravan: [
    ['caravan-road', 'camp-arrival', 'spring', 'mountain-arrival', 'departure-quay', 'souk'],
    [1, 5, 9, 13, 17, 24],
  ],
  well: [
    ['village-corner', 'weaver-room', 'bakery', 'spring', 'souk', 'palm-groves'],
    [1, 3, 4, 10, 14, 24],
  ],
  home: [
    ['bedroom', 'village-corner', 'bakery', 'downstairs', 'palm-groves', 'courier-desk'],
    [1, 20, 12, 24, 6, 18],
  ],
  palace: [
    [
      'palace-gate',
      'writing-room',
      'gallery-court',
      'palace-gardens',
      'consultation-court',
      'manuscript-room',
    ],
    [17, 8, 4, 7, 12, 20],
  ],
  coast: [
    ['harbour-quay', 'departure-quay', 'hani-home', 'islets', 'sail-loft', 'repair-shed'],
    [1, 16, 3, 17, 20, 18],
  ],
  mountain: [
    ['hearth-lane', 'hearth-kitchen', 'rest-house', 'weather-station', 'pass-gate', 'shelter-yard'],
    [1, 2, 3, 5, 19, 22],
  ],
  camp: [
    ['herd-gate', 'camp-arrival', 'host-tent', 'loom-tent', 'watch-ground', 'departure-circle'],
    [2, 3, 4, 12, 17, 24],
  ],
  farm: [
    [
      'sorting-yard',
      'farm-square',
      'canal-junction',
      'workshop-court',
      'seed-library',
      'farm-kitchen',
    ],
    [1, 2, 6, 23, 19, 4],
  ],
  market: [
    ['story-room', 'weigh-house', 'market-arrival', 'pottery', 'shared-kitchen', 'textile-room'],
    [1, 16, 4, 18, 5, 21],
  ],
  library: [
    [
      'catalogue-hall',
      'tea-room',
      'binders-yard',
      'script-class',
      'observatory-roof',
      'archive-gate',
    ],
    [1, 2, 12, 4, 19, 15],
  ],
  oasis: [
    ['village-corner', 'spring', 'weaver-room', 'bakery', 'north-road', 'palm-groves'],
    [1, 3, 5, 12, 7, 20],
  ],
};
assert(Object.hasOwn(studies, route), 'Unknown evening route');
fs.mkdirSync(out, { recursive: true });
const [ids, books] = studies[route];
const places = ids.map((id) =>
  JSON.parse(fs.readFileSync('public/revamp/places/' + id + '/place.json', 'utf8'))
);
const browser = await firefox.launch();
try {
  const page = await browser.newPage();
  await page.goto(host + '/revamp/places/bedroom/ground.png');
  const { screens, images } = await page.evaluate(
    async ({ places, route, books }) => {
      const base = await import('/src/revamp/evenings/art/twilight.js');
      const { castArt, paint } = base;
      // Single evenings use a region-wide backdrop file. Each serial has
      // its own six locations in the module that shares its short name.
      const regionArt = {
        oasis: 'twilight',
        library: 'gallery',
        market: 'yard',
        farm: 'green',
        camp: 'canvas',
        mountain: 'peaks',
        coast: 'harbour',
        palace: 'court',
        home: 'return',
      };
      const { composition, scene } = await import(
        '/src/revamp/evenings/art/' + (regionArt[route] ?? route) + '.js'
      );
      const people = await castArt(),
        screens = {},
        images = {};
      const make = (w = 352, h = 144) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d').imageSmoothingEnabled = false;
        return c;
      };
      function save(c, name, label, things, zoom = 4, camera = [0, 0]) {
        const full = make(c.width * zoom, c.height * zoom);
        full.getContext('2d').drawImage(c, 0, 0, full.width, full.height);
        images[name] = full.toDataURL().split(',')[1];
        screens[name] = { label, things, zoom, squarePx: 16, camera };
      }
      const night = make(716, places.length * 152 - 8),
        compare = make(716, places.length * 152 - 8);
      for (const [k, place] of places.entries()) {
        const book = books[k];
        for (const day of [false, true]) {
          const info = composition(book, day),
            art = scene(info),
            sheet = make();
          paint(sheet, art, people, info.seats);
          const things = info.seats.map((p) => ({
            name: p.role,
            kind: 'person',
            x: (p.x - 8) / 16,
            y: (p.y - 24) / 16,
            w: 1,
            h: 1.5,
            note: 'Cast row ' + p.row,
          }));
          things.push({
            name: 'Low table',
            kind: 'table',
            x: 158 / 16,
            y: 101 / 16,
            w: 36 / 16,
            h: 21 / 16,
            note: 'Shared by the two speakers',
          });
          if (info.landmarks) things.push(...info.landmarks);
          save(
            sheet,
            (day ? 'morning-' : 'evening-') + book + '.png',
            place.label + ' · ' + (day ? 'Morning' : 'Evening'),
            things
          );
          night.getContext('2d').drawImage(sheet, day ? 364 : 0, k * 152);
          if (!day) compare.getContext('2d').drawImage(sheet, 364, k * 152);
        }
        const load = async (name) => {
          const im = new Image();
          im.src = '/revamp/places/' + place.id + '/' + name + '.png';
          await im.decode();
          return im;
        };
        const field = await load('ground'),
          atlas = await load('objects');
        const world = make(place.width * 16, place.height * 16),
          g = world.getContext('2d');
        g.drawImage(field, 0, 0);
        const things = [];
        for (const o of [...place.objects].sort((a, b) => a.depth - b.depth)) {
          const [x, y, w, h] = o.frame;
          g.drawImage(atlas, x, y, w, h, o.x, o.y, w, h);
          things.push({
            name: o.name,
            kind: o.kind,
            x: o.x / 16,
            y: o.y / 16,
            w: w / 16,
            h: h / 16,
            note: 'Exported frame',
          });
        }
        const focal = place.people[0] || place.start;
        const crop = (n, w, v) =>
          n < w
            ? Math.floor((n - w) / 2)
            : Math.max(0, Math.min(n - w, v * 16 - Math.floor(w / 2)));
        const x = crop(world.width, 352, focal.x),
          y = crop(world.height, 144, focal.y);
        const c = make(),
          ctx = c.getContext('2d');
        ctx.drawImage(world, -x, -y);
        compare.getContext('2d').drawImage(c, 0, k * 152);
        save(c, 'before-' + book + '.png', place.label + ' · exported map', things, 2, [x, y]);
      }
      for (const [name, sheet] of Object.entries({ night, compare }))
        images[name + '.png'] = sheet.toDataURL().split(',')[1];
      return { screens, images };
    },
    { places, route, books }
  );
  for (const [name, base64] of Object.entries(images))
    fs.writeFileSync(out + '/' + name, Buffer.from(base64, 'base64'));
  fs.writeFileSync(out + '/things.json', JSON.stringify({ screens }, null, 2));
  console.log('Saved ' + Object.keys(images).length + ' pictures to ' + out);
} finally {
  await browser.close();
}
