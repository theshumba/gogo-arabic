// Draw a close study of the same world before and after either decision.
import { firefox } from '../silent-firefox.mjs';
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import { books } from '../../../src/revamp/reading/bindings.js';
import { alterations } from '../../../src/revamp/art/memories/index.js';
const study = process.env.GOGO_STUDY || '';
if (study && !/^[a-z0-9]+$/i.test(study)) throw Error('Expected the name of a local study');
const available = study
  ? (await import('../../../src/revamp/art/memories/' + study + '.js')).default
  : alterations;
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world/decisions';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
const index = resolve(out, 'things.json');
const { screens } = existsSync(index) ? JSON.parse(readFileSync(index, 'utf8')) : { screens: {} };
const ids = process.argv.slice(2);
try {
  const page = await browser.newPage();
  await page.goto(root + '/revamp/places/bedroom/ground.png');
  for (const b of books.filter(
    (b) => available[b.id] && (!ids.length || ids.includes(b.id) || ids.includes(b.world))
  )) {
    const scenes = await page.evaluate(
      async ({ id, place, study }) => {
        const { dress } = await import('/src/revamp/art/firstLight.js');
        const { craft } = await import('/src/revamp/art/craft/index.js');
        const view = await import('/src/revamp/art/memories/index.js');
        const { dressedWithMemories } = study
          ? view.makePainter((await import('/src/revamp/art/memories/' + study + '.js')).default)
          : view;
        const prefix = '/revamp/places/' + place + '/';
        const p = dressedWithMemories(
          craft(dress(await (await fetch(prefix + 'place.json')).json()))
        );
        const image = async (url) => {
          const a = new Image();
          a.src = url;
          await a.decode();
          return a;
        };
        const ground = await image(prefix + 'ground.png'),
          atlas = await image(prefix + 'objects.png'),
          cast = await image('/assets/opening/people.png');
        const anchors = p.objects.filter((o) => o.caseId === id);
        const pos = (key, w) =>
          anchors.reduce((n, o) => n + o[key] + o.frames[0][w] / 2, 0) / anchors.length;
        const w = Math.min(170, ground.width),
          h = Math.min(115, ground.height);
        const a = Math.round(Math.max(0, Math.min(pos('x', 2) - w / 2, ground.width - w)));
        const z = Math.round(Math.max(0, Math.min(pos('y', 3) - h / 2, ground.height - h)));
        const facts = {
          grovesPassed: true,
          errand: true,
          roadOpen: true,
          delivered: true,
          bread: true,
          channelOpen: true,
          gaveWater: true,
          springFlowing: true,
          boundManuscript: true,
        };
        const actors = p.people.map((k) => ({
          ...k,
          kind: 'person',
          sprite: cast,
          x: k.x * 16,
          y: k.y * 16 - 8,
          depth: k.y * 16 + 16,
          frame: [['down', 'left', 'right', 'up'].indexOf(k.dir) * 64, k.row * 24, 16, 24],
        }));
        const scenes = [];
        for (const i of [-1, 0, 1]) {
          const c = document.createElement('canvas');
          c.width = w * 4;
          c.height = h * 4;
          const ctx = c.getContext('2d');
          ctx.imageSmoothingEnabled = false;
          ctx.scale(4, 4);
          ctx.translate(-a, -z);
          ctx.drawImage(ground, 0, 0);
          const things = [];
          for (const o of [...p.objects, ...actors].sort((m, n) => m.depth - n.depth)) {
            if (o.caseId && (o.caseId !== id || o.chosen !== i)) continue;
            if (
              o.when &&
              !o.when.split('&').every((k) => (k[0] === '!' ? !facts[k.slice(1)] : facts[k]))
            )
              continue;
            const [sx, sy, u, v] = o.frame || o.frames[0];
            ctx.drawImage(o.sprite || o.canvas || atlas, sx, sy, u, v, o.x, o.y, u, v);
            if (o.x + u >= a && o.y + v >= z && o.x < a + w && o.y < z + h)
              things.push({
                name: o.name,
                kind: o.kind,
                x: o.x / 16,
                y: o.y / 16,
                w: u / 16,
                h: v / 16,
                note: o.caseId || o.when || '',
              });
          }
          for (const d of p.doors)
            things.push({ name: d.to, kind: d.kind, x: d.x, y: d.y, w: 1, h: 1, note: 'Exit' });
          scenes.push({
            label: p.label,
            squarePx: 16,
            camera: [a, z],
            zoom: 4,
            things,
            data: c.toDataURL().split(',')[1],
          });
        }
        return scenes;
      },
      { id: b.id, place: b.place, study }
    );
    assert.equal(new Set(scenes.map((o) => o.data)).size, 3, b.id + ' does not change');
    for (const [n, { data, ...meta }] of scenes.entries()) {
      const file = b.id + '-' + ['before', 'first', 'second'][n] + '.png';
      screens[file] = meta;
      writeFileSync(resolve(out, file), Buffer.from(data, 'base64'));
    }
    console.log(b.id, '·', ...b.options.map((o) => o[0]));
  }
  writeFileSync(index, JSON.stringify({ screens }, null, 2) + '\n');
} finally {
  await browser.close();
}
