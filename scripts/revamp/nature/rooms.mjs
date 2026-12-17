import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { atlas } from '../../../src/revamp/nature/assets.js';
import { roomSize, paintRoom } from '../../../src/revamp/nature/shelter/room.js';
import { surface, save } from './surface.mjs';
const base = process.env.GOGO_SHELTER_PROOF || '/tmp/gogo-shelter/studies';
mkdirSync(base, { recursive: true });
const art = Object.fromEntries(
  Object.entries(atlas).map(([id, path]) => [id, PNG.sync.read(readFileSync('public/' + path))])
);
const screens = {};
function scene(name, size, draw) {
  const things = [];
  const take = ({ label, x, y, width, height }) =>
    things.push({
      name: label,
      kind: 'shelter',
      x: x / 16,
      y: y / 16,
      w: width / 16,
      h: height / 16,
    });
  const paper = surface(...size);
  draw(paper.ctx, take);
  save(base, screens, name, paper, 4, [0, 0], things);
}

for (let kind = 0; kind < 7; kind++)
  for (let n = 0; n < 3; n++) {
    const items = Array.from({ length: [4, 5, 8][n] }, (_, id) => ({
      id,
      coat: 0,
      young: id > 3 && id < 6,
      feature: n === 0 ? null : (id + kind) % 4,
      bed: n > 0,
      fed: n > 0,
      rested: n === 2,
      weave: n === 2 ? (id + kind) % 4 : kind % 4,
    }));
    const data = {
      kind,
      items,
      style: kind % 4,
      light: n,
      season: (kind + n) % 4,
      focus: n,
      frame: 18,
    };
    scene('pen' + kind + '-' + n, roomSize, (ctx, take) => paintRoom(ctx, art, data, take));
  }
writeFileSync(base + '/things.json', JSON.stringify({ screens }, null, 2) + '\n');
