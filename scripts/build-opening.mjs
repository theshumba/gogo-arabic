import fs from 'node:fs/promises';
import { OPENING_PLACEMENTS, getOpeningMap } from '../src/data/opening/placements.js';
const root = new URL('../public/assets/opening/', import.meta.url);
await fs.mkdir(root, { recursive: true });
const required = new Set(['people', 'wall', 'wall-trim', 'floor-wood', 'floor-tile', 'pond9', 'tuft', 'tuft2', 'bread']);
for (const map of Object.values(OPENING_PLACEMENTS.maps)) for (const sprite of map.sprites) required.add(sprite.asset);
const generated = new Set(['counter', 'stairs-up', 'stairs-down', 'doormat']);
for (const asset of [...required].sort()) {
  if (!generated.has(asset)) await fs.copyFile(new URL(`../experiments/five/v1-pixel/assets/${asset}.png`, import.meta.url), new URL(`${asset}.png`, root));
}
await fs.copyFile(new URL('../experiments/five/v1-pixel/assets/CREDITS.txt', import.meta.url), new URL('CREDITS.txt', root));
const manifest = { ...OPENING_PLACEMENTS, assets: Object.fromEntries([...required].sort().map((id) => [id, { ...OPENING_PLACEMENTS.assets[id], path: `assets/opening/${id}.png` }])) };
await fs.writeFile(new URL('placements.json', root), JSON.stringify(manifest, null, 2) + '\n');
const stillStates = {
  'downstairs-delivered': { map: getOpeningMap('downstairs', { delivered: true }), player: { x: 7, y: 5, dir: 'up' } },
  'village-road-open': { map: getOpeningMap('village', { roadOpen: true }), player: { x: 11, y: 3, dir: 'up' } },
  ...Object.fromEntries(Object.keys(OPENING_PLACEMENTS.breadGrips).map((dir) => [`bakery-carry-${dir}`, { map: getOpeningMap('bakery'), player: { x: 6, y: 6, dir }, carrying: true }])),
};
const stillRoot = new URL('../docs/stills-complete-opening/', import.meta.url);
await fs.mkdir(stillRoot, { recursive: true });
await fs.writeFile(new URL('states.json', stillRoot), JSON.stringify(stillStates, null, 2) + '\n');
console.log(`Built opening placement contracts: ${Object.keys(manifest.maps).length} maps, ${required.size} native art entries.`);
