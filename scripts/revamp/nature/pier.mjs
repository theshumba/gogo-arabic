import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { atlas } from '../../../src/revamp/nature/assets.js';
import { frame, ripple, shore } from '../../../src/revamp/nature/shore/pier.js';
import { surface, save } from './surface.mjs';
const base = process.env.GOGO_PIER_PROOF || '/tmp/gogo-rod/scenes';
mkdirSync(base, { recursive: true });
const art = Object.fromEntries(
  Object.entries(atlas).map(([id, path]) => [id, PNG.sync.read(readFileSync('public/' + path))])
);
const screens = {};
for (let site = 0; site < 6; site++) {
  const v = {
    site,
    row: 0,
    weather: ['shams', 'sahab', 'shams', 'rih', 'matar', 'shams'][site],
    tide: ['High', 'Rising', 'Low', 'Falling'][site % 4],
    bed: site % 4,
    centre: [27, 63, 74, 26, 46, 66][site],
    pole: site % 4,
    bait: site % 4,
    reeds: 2,
    friend: site % 2 ? 'duck' : 'chicken',
  };
  const things = [];
  const take = ({ label, x, y, width, height }) =>
    things.push({
      name: label,
      kind: 'shore',
      x: x / 16,
      y: y / 16,
      w: width / 16,
      h: height / 16,
    });
  const paper = surface(...frame);
  shore(paper.ctx, art, v, take);
  ripple(paper.ctx, art, v, 500, { bend: 0.25, surface: true }, take);
  save(base, screens, 'pier-' + site, paper, 4, [0, 0], things);
}
writeFileSync(base + '/things.json', JSON.stringify({ screens }, null, 2));
