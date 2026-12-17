// Native 16-pixel stills using the project's existing art sheets only.
// The PNG codec comes from Playwright. No browser process is involved.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { atlas } from '../../../src/revamp/nature/assets.js';
import { yards, xy, start } from '../../../src/revamp/nature/yards.js';
import {
  yardSize,
  roomSize,
  renderYard,
  renderShelter,
} from '../../../src/revamp/nature/scenery.js';
const base = process.env.GOGO_YARD_PROOF || '/tmp/gogo-keeper-dec/studies';
mkdirSync(base, { recursive: true });
const art = Object.fromEntries(
  Object.entries(atlas).map(([name, url]) => [name, PNG.sync.read(readFileSync('public/' + url))])
);
const screens = {};
import { surface, save as publish } from './surface.mjs';
const save = (...args) => publish(base, screens, ...args);
for (const [i, id] of Object.keys(yards).entries()) {
  const scene = {
    id,
    level: Math.max(1, i % 4),
    season: i % 4,
    period: i % 3,
    position: start,
    frame: 0,
  };
  const image = surface(...yardSize);
  renderYard(image.ctx, art, scene);
  const objects = yards[id].cover.map((o) => ({
    name: o.id,
    kind: 'fixture',
    x: o.x,
    y: o.y - o.h + 1,
    w: o.w,
    h: o.h,
  }));
  objects.push({
    name: 'Visitor',
    kind: 'player',
    x: xy(start)[0],
    y: xy(start)[1] - 0.5,
    w: 1,
    h: 1.5,
  });
  save(id, image, 3, [0, 0], objects);
  const room = surface(...roomSize);
  renderShelter(room.ctx, art, { ...scene, complete: ['home', 'wash', 'food'] });
  save(
    id + '-room',
    room,
    3,
    [0, 0],
    [
      { name: 'Keeper', kind: 'person', x: 7.5, y: 8.2, w: 1, h: 1.5 },
      { name: 'Player', kind: 'person', x: 11.2, y: 8.2, w: 1, h: 1.5 },
      { name: id, kind: 'animal', x: 9, y: 4.73, w: 2, h: 2 },
      { name: 'Work table', kind: 'table', x: 0.45, y: 8, w: 4.25, h: 1.2 },
      { name: 'Notices', kind: 'table', x: 15, y: 8, w: 4.25, h: 1.2 },
    ]
  );
}
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
