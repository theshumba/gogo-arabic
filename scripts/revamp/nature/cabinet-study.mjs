import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { atlas } from '../../../src/revamp/nature/assets.js';
import { cabinetSize } from '../../../src/revamp/nature/museum/window.js';
import { fresh, sandClues, sandCandidates } from '../../../src/revamp/nature/field.js';
import { drawDrawer, drawerSize } from '../../../src/revamp/nature/museum/drawer.js';
import { paintHall } from '../../../src/revamp/nature/museum/glass.js';
import { surface, save } from './surface.mjs';
const base = process.env.GOGO_GALLERY_PROOF || '/tmp/gogo-cabinet/studies';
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
      kind: 'gallery',
      x: x / 16,
      y: y / 16,
      w: width / 16,
      h: height / 16,
    });
  const paper = surface(...size);
  draw(paper.ctx, take);
  save(base, screens, name, paper, 4, [0, 0], things);
}
for (let i = 0; i < 7; i++) {
  const site = i % 6,
    empty = i === 6;
  const order = Array.from({ length: 5 }, (_, j) => (j + site) % 5);
  const id = [site, site * 50, [0, 7, 32, 21, 4, 11][site], site, site % 4];
  const items = order.map((kind) => ({
    kind,
    id: empty ? null : id[kind],
    selected: kind === site % 5,
  }));
  scene(empty ? 'entry' : 'room' + site, cabinetSize, (ctx, take) =>
    paintHall(
      ctx,
      art,
      { site, light: [0, 1, 0, 2, 1, 2][site], frame: 12, items, visit: !empty },
      take
    )
  );
}
for (let i of [0, 1, 3, 6]) {
  const s = {
    ...fresh(),
    excavated: Array.from({ length: i }, (_, k) => k),
    dig: i > 0 && i < 6 ? [0, 15] : [],
  };
  scene('drawer' + i, drawerSize, (ctx, take) =>
    drawDrawer(ctx, i, sandClues(s), i === 3 ? sandCandidates(s) : null, take)
  );
}
writeFileSync(base + '/things.json', JSON.stringify({ screens }, null, 2) + '\n');
