// With Vite running locally. Rebuild the comparison from the same native layers used by /play.
import { firefox } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const dir = new URL('./png/', import.meta.url);
mkdirSync(dir, { recursive: true });
const browser = await firefox.launch();
const screens = {};
try {
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:3131/revamp/places/bedroom/ground.png');
  for (const id of [
    'bedroom',
    'downstairs',
    'village-corner',
    'bakery',
    'spring',
    'spring-cave',
    'north-road',
    'palm-groves',
  ]) {
    const result = await page.evaluate(async (id) => {
      const { dress } = await import('/src/revamp/art/firstLight.js');
      const root = '/revamp/places/' + id + '/';
      const base = await (await fetch(root + 'place.json')).json();
      const load = async (url) => {
        const im = new Image();
        im.src = url;
        await im.decode();
        return im;
      };
      const ground = await load(root + 'ground.png'),
        atlas = await load(root + 'objects.png'),
        people = await load('/assets/opening/people.png');
      const p = dress(base);
      const images = {};
      for (const [key, q] of [
        ['before', base],
        ['after', p],
        ...(['village-corner', 'spring', 'palm-groves'].includes(id) ? [['return', p]] : []),
      ]) {
        const poses = {
          bedroom: [4, 5],
          downstairs: [3, 4],
          bakery: [5, 6],
          'village-corner': [2, 6],
          spring: [27, 6],
          'spring-cave': [6, 7],
          'north-road': [16, 23],
          'palm-groves': [27, 10],
        };
        const restored = key === 'return';
        const facts = restored
          ? {
              channelOpen: true,
              bread: true,
              springFlowing: true,
              gaveWater: true,
              delivered: true,
            }
          : {};
        const [x, y] = restored
          ? id === 'spring'
            ? [37, 15]
            : id === 'palm-groves'
              ? [42, 30]
              : [4, 12]
          : poses[id];
        const actors = [...q.people, { name: 'Amal', x, y, row: 0, dir: 'up' }].map((a) => ({
          name: a.name,
          kind: 'person',
          x: a.x * 16,
          y: a.y * 16 - 8,
          depth: a.y * 16 + 16,
          frame: [['down', 'left', 'right', 'up'].indexOf(a.dir) * 64, a.row * 24, 16, 24],
          when: a.when,
        }));
        const items = [...q.objects, ...actors]
          .filter(
            (o) =>
              !o.when ||
              o.when.split('&').every((k) => (k.startsWith('!') ? !facts[k.slice(1)] : facts[k]))
          )
          .sort((a, b) => a.depth - b.depth);
        const c = document.createElement('canvas');
        c.width = ground.width;
        c.height = ground.height;
        const g = c.getContext('2d');
        g.drawImage(ground, 0, 0);
        const things = items.map((o) => {
          const [u, v, w, h] = o.frame || o.frames[restored && o.doorX === 11 ? 4 : 0];
          g.drawImage(
            o.canvas || (o.kind === 'person' ? people : atlas),
            u,
            v,
            w,
            h,
            o.x,
            o.y,
            w,
            h
          );
          return {
            name: o.name,
            kind: o.kind,
            x: o.x / 16,
            y: o.y / 16,
            w: w / 16,
            h: h / 16,
            note: o.when || '',
          };
        });
        for (const a of q.doors)
          things.push({ name: a.to, kind: a.kind, x: a.x, y: a.y, w: 1, h: 1, note: 'Exit' });
        const out = document.createElement('canvas');
        out.width = c.width * 4;
        out.height = c.height * 4;
        const t = out.getContext('2d');
        t.imageSmoothingEnabled = false;
        t.drawImage(c, 0, 0, out.width, out.height);
        images[key] = {
          label: q.label,
          squarePx: 16,
          zoom: 4,
          camera: [0, 0],
          things,
          data: out.toDataURL().split(',')[1],
        };
      }
      return images;
    }, id);
    for (const [key, { data, ...info }] of Object.entries(result)) {
      const name = id + '-' + key + '.png';
      if (key === 'after') {
        const bed = info.things.find((o) => o.name === 'bed');
        if (bed) assert(bed.w * 16 >= 26 && bed.h * 16 >= 40);
        assert(!info.things.some((o) => o.name === 'storage jars'));
      }
      screens[name] = info;
      writeFileSync(new URL(name, dir), Buffer.from(data, 'base64'));
    }
  }
  writeFileSync(new URL('things.json', import.meta.url), JSON.stringify({ screens }, null, 2));
} finally {
  await browser.close();
}
