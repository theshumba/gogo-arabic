import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { atlas } from '../../../src/revamp/nature/assets.js';
import { maps } from '../../../src/revamp/nature/grounds.js';
import { frame } from '../../../src/revamp/nature/rangers/spans.js';
import { paintCrossing } from '../../../src/revamp/nature/rangers/water.js';
import { surface, save } from './surface.mjs';
const base = process.env.GOGO_RANGER_PROOF || '/tmp/gogo-rangers/studies';
mkdirSync(base, { recursive: true });
const art = Object.fromEntries(
  Object.entries(atlas).map(([id, path]) => [id, PNG.sync.read(readFileSync('public/' + path))])
);
const screens = {};
for (let site = 0; site < maps.length; site++)
  for (let n = 0; n < 4; n++) {
    const things = [];
    const paper = surface(...frame);
    const take = ({ label, x, y, width, height }) =>
      things.push({
        name: label,
        kind: 'ranger',
        x: x / 16,
        y: y / 16,
        w: width / 16,
        h: height / 16,
      });
    const odd = n % 2;
    const data = {
      site,
      marked: n === 1 ? [1, 5] : [],
      built: n > 1,
      guest: n > 1 ? maps[site].guests[odd] : null,
      returnTo: odd ? 2 : 3,
      clean: true,
      restored: n > 1,
      frame: 42 + site * 4 + n * 7,
    };
    if (n > 0) data.bits = odd ? 5 : 2;
    paintCrossing(paper.ctx, art, data, take);
    save(base, screens, 'station' + site + '-' + n, paper, 4, [0, 0], things);
  }
writeFileSync(base + '/things.json', JSON.stringify({ screens }, null, 2) + '\n');
