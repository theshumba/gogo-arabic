// Usage with local Vite on 3131, or GOGO_BASE_URL. The optional '--full'
// exports the phone, laptop and monitor crops as well as both complete maps.
// node scripts/revamp/art/craft/stills.mjs courier-desk provision-square --full
import { firefox } from '../../silent-firefox.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BUILT_PLACES } from '../../../../src/revamp/places.js';
const dir = process.env.GOGO_CRAFT_OUT || '/tmp/gogo-craft';
const inputs = process.argv.slice(2);
const full = inputs.includes('--full');
const native = inputs.includes('--native');
const ids = inputs.filter((x) => !x.startsWith('--'));
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(host).hostname));
fs.mkdirSync(dir, { recursive: true });
const screens = {},
  stats = {};
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
try {
  const page = await browser.newPage();
  await page.addInitScript(() => {
    Object.defineProperty(HTMLMediaElement.prototype, 'muted', { get: () => true, set() {} });
  });
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  for (const id of ids.length ? ids : BUILT_PLACES) {
    assert(BUILT_PLACES.includes(id), id);
    const { images, stats: cost } = await page.evaluate(
      async ({ id, full, native, alternate }) => {
        const { craft } = await import('/src/revamp/art/craft/index.js');
        const { dress, firstPlaces } = await import('/src/revamp/art/firstLight.js');
        const { paint } = await import('/src/revamp/art/craft/pixel.js');
        const { viewCentre, zoomFor } = await import('/src/revamp/camera.js');
        const root = '/revamp/places/' + id + '/';
        const original = await (await fetch(root + 'place.json')).json();
        let before = dress(original);
        const load = async (url) => {
          const im = new Image();
          im.src = url;
          await im.decode();
          return im;
        };
        const ground = await load(root + 'ground.png'),
          atlas = await load(root + 'objects.png'),
          cast = await load('/assets/opening/people.png');
        const clone = JSON.stringify(before);
        const start = performance.now();
        let after = craft(before);
        const elapsed = performance.now() - start;
        if (
          clone !== JSON.stringify(before) ||
          ['people', 'solid', 'looks', 'doors', 'water', 'start'].some(
            (key) => before[key] !== after[key]
          )
        )
          throw Error('Map changed ' + id);
        const extra = after.objects.slice(before.objects.length);
        if (
          firstPlaces.includes(id) !== (before === after) ||
          (!extra.length && !firstPlaces.includes(id))
        )
          throw Error('Unexpected coverage ' + id);
        const warmStart = performance.now();
        const repeat = craft(before);
        const revisit = performance.now() - warmStart;
        for (const [index, item] of extra.entries()) {
          if (
            !item.canvas ||
            repeat.objects[index + before.objects.length].canvas !== item.canvas ||
            item.solid
          )
            throw Error('Unstable layer ' + id + ' ' + item.name);
        }
        // Compare two actual layouts with the same finish, before changing a live place.
        if (alternate) {
          if (
            alternate.id !== id ||
            alternate.width !== original.width ||
            alternate.height !== original.height
          )
            throw Error('Mismatched layout for ' + id);
          before = after;
          after = craft(dress(alternate));
        }
        const compareZoom = native ? 1 : original.outdoor && original.width > 20 ? 1 : 4;
        const pair = document.createElement('canvas');
        pair.width = ground.width * compareZoom * 2 + 12;
        pair.height = ground.height * compareZoom;
        const pg = pair.getContext('2d');
        pg.fillStyle = paint.surround;
        pg.fillRect(0, 0, pair.width, pair.height);
        pg.imageSmoothingEnabled = false;
        const objects = [];
        const bytes = extra.reduce((n, o) => n + o.canvas.width * o.canvas.height * 4, 0);
        const images = {};
        const canvas = (w, h) => {
          const im = document.createElement('canvas');
          im.width = w;
          im.height = h;
          return im;
        };
        for (const [suffix, place] of [
          ['before', before],
          ['after', after],
        ]) {
          const { width, height } = ground;
          const im = canvas(width, height);
          const g = im.getContext('2d');
          g.drawImage(ground, 0, 0);
          const people = place.people.concat({ ...place.start, row: 0, name: 'Amal' }).map((a) => ({
            name: a.name,
            kind: 'person',
            depth: a.y * 16 + 16,
            x: a.x * 16,
            y: a.y * 16 - 8,
            when: a.when,
            frame: [
              Math.max(0, ['down', 'left', 'right', 'up'].indexOf(a.dir)) * 64,
              a.row * 24,
              16,
              24,
            ],
          }));
          const things = [];
          for (const o of [...place.objects, ...people]
            .filter((o) => !o.when || o.when.split('&').every((x) => x.startsWith('!')))
            .sort((a, b) => a.depth - b.depth)) {
            const [sx, sy, w, h] = o.frames?.[0] || o.frame;
            g.drawImage(
              o.canvas || (o.kind === 'person' ? cast : atlas),
              sx,
              sy,
              w,
              h,
              o.x,
              o.y,
              w,
              h
            );
            things.push({
              name: o.name,
              kind: o.kind,
              x: o.x / 16,
              y: o.y / 16,
              w: w / 16,
              h: h / 16,
              note: o.when || '',
            });
          }
          for (const o of place.doors)
            things.push({ name: o.to, kind: 'exit', x: o.x, y: o.y, w: 1, h: 1, note: 'Door' });
          const baseX = suffix === 'before' ? 0 : width * compareZoom + 12;
          pg.drawImage(im, baseX, 0, width * compareZoom, height * compareZoom);
          objects.push(
            ...things.map((o) => ({
              ...o,
              x: o.x + baseX / compareZoom / 16,
              note: suffix + ' ' + o.note,
            }))
          );
          const save = (name, w, h, zoom, left, top) => {
            const out = canvas(w, h),
              t = out.getContext('2d');
            t.imageSmoothingEnabled = false;
            t.fillStyle = paint.surround;
            t.fillRect(0, 0, w, h);
            t.drawImage(im, -left * zoom, -top * zoom, width * zoom, height * zoom);
            images[id + '-' + suffix + name + '.png'] = {
              label: place.label,
              squarePx: 16,
              zoom,
              camera: [left, top],
              things,
              data: out.toDataURL().split(',')[1],
            };
          };
          const zoom = native ? 1 : 4;
          save('', width * zoom, height * zoom, zoom, 0, 0);
          if (full) {
            for (const [label, w, h] of [
              ['phone', 844, 390],
              ['laptop', 1440, 900],
              ['monitor', 2560, 1440],
            ]) {
              const z = zoomFor(w, h);
              const cam = viewCentre(
                { x: place.start.x * 16 + 8, y: place.start.y * 16 },
                { width, height },
                { width: w / z, height: h / z },
                z
              );
              save(
                '-' + label,
                w,
                h,
                z,
                Math.round(cam.x - w / (2 * z)),
                Math.round(cam.y - h / (2 * z))
              );
            }
          }
        }
        images[id + '-compare.png'] = {
          label: before.label + ' · before and after',
          squarePx: 16,
          zoom: compareZoom,
          camera: [0, 0],
          things: objects,
          data: pair.toDataURL().split(',')[1],
        };
        return {
          images,
          stats: {
            elapsed,
            revisit,
            layers: extra.length,
            animated: extra.filter((q) => q.frames.length > 1).length,
            bytes,
          },
        };
      },
      {
        id,
        full,
        native,
        alternate: process.env.GOGO_PLACEMENT
          ? JSON.parse(fs.readFileSync(path.join(process.env.GOGO_PLACEMENT, id + '.json'), 'utf8'))
          : null,
      }
    );
    for (const [file, { data, ...info }] of Object.entries(images)) {
      screens[file] = info;
      fs.writeFileSync(path.join(dir, file), Buffer.from(data, 'base64'));
    }
    stats[id] = cost;
  }
  fs.writeFileSync(path.join(dir, 'things.json'), JSON.stringify({ screens }));
  fs.writeFileSync(path.join(dir, 'costs.json'), JSON.stringify(stats, null, 2));
  const rows = Object.values(stats),
    times = rows.map((r) => r.elapsed).sort((a, b) => a - b);
  console.log({
    mapped: rows.length,
    changed: rows.filter((r) => r.layers).length,
    medianMs: times[Math.floor(times.length / 2)],
    p95Ms: times[Math.floor(times.length * 0.95)],
    maxMs: times.at(-1),
    bytes: rows.reduce((a, b) => a + b.bytes, 0),
  });
} finally {
  await browser.close();
}
