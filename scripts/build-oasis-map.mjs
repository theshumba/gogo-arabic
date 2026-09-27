#!/usr/bin/env node
/**
 * build-oasis-map.mjs — write public/assets/maps/oasis-village.json from the layout in
 * src/data/oasisComposition.js, so ground, water and collision always match the
 * buildings and props the game places at runtime.
 *
 * Usage: node scripts/build-oasis-map.mjs
 * (also run by `node scripts/generate-map-from-design.mjs oasis_village`)
 *
 * Tilesets (16px, scaled 4x at runtime; names must match loaded texture keys):
 *   desert-beach-tiles-1  frame 6 = plain sand
 *   desert-water-tiles-1  right 3x3 blob (3,4,5 / 9,10,11 / 15,16,17) = pool in sand
 *   desert-grass          frames 9,10,12,13 = a complete 2x2 grass patch
 *   cobble-road-2         frames 0-8 = cobble blob on sand (edges blend into the sand)
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ZONES } from '../src/data/zones.js';
import { getGatheringSpotsForZone } from '../src/data/gatheringSpots.js';
import { OASIS_W as W, OASIS_H as H, OASIS_EXIT_NORTH, oasisTerrain } from '../src/data/oasisComposition.js';

const OUT = fileURLToPath(new URL('../public/assets/maps/oasis-village.json', import.meta.url));

export function buildOasisTiledMap() {
  const zone = ZONES.oasis_village;
  const { ground, collision, grass } = oasisTerrain();
  const tilesets = [];
  const addTileset = (name, image, width, height) => {
    const firstgid = tilesets.reduce((n, t) => n + t.tilecount, 1);
    const columns = width / 16;
    tilesets.push({ firstgid, name, image, imagewidth: width, imageheight: height, tilewidth: 16, tileheight: 16,
      columns, tilecount: columns * (height / 16), margin: 0, spacing: 0 });
    return firstgid;
  };
  const SAND = addTileset('kenmi-desert-tiles-desert-beach-tiles-1', '../kenmi/desert/tiles/desert-beach-tiles-1.png', 80, 48);
  const WATER = addTileset('kenmi-desert-tiles-desert-water-tiles-1', '../kenmi/desert/tiles/desert-water-tiles-1.png', 96, 48);
  const GRASS = addTileset('kenmi-desert-tiles-desert-grass', '../kenmi/desert/tiles/desert-grass.png', 48, 80);
  const COBBLE = addTileset('kenmi-base-tiles-cobble-road-cobble-road-2', '../kenmi/base/tiles/cobble-road/cobble-road-2.png', 48, 80);

  const code = (x, y, fallback) => (x < 0 || y < 0 || x >= W || y >= H ? fallback : ground[y * W + x]);
  // Pick the blob frame from the four neighbours (outside the map counts as the same ground).
  const blob = (x, y, c, frames) => {
    const n = code(x, y - 1, c) !== c, s = code(x, y + 1, c) !== c, w = code(x - 1, y, c) !== c, e = code(x + 1, y, c) !== c;
    const row = n ? 0 : s ? 2 : 1, col = w ? 0 : e ? 2 : 1;
    return frames[row * 3 + col];
  };
  const groundData = new Array(W * H), detail = new Array(W * H).fill(0);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const c = ground[y * W + x];
      groundData[y * W + x] = c === 2 ? WATER + blob(x, y, 2, [3, 4, 5, 9, 10, 11, 15, 16, 17])
        : c === 1 ? COBBLE + blob(x, y, 1, [0, 1, 2, 3, 4, 5, 6, 7, 8])
        : SAND + 6;
    }
  }
  for (const [x, y] of grass) {
    for (const [dx, dy, f] of [[0, 0, 9], [1, 0, 10], [0, 1, 12], [1, 1, 13]]) detail[(y + dy) * W + x + dx] = GRASS + f;
  }
  const collisionData = Array.from(collision, (v) => (v ? SAND + 6 : 0));

  let id = 1;
  const obj = (name, type, x, y, width = 16, height = 16, properties) => ({
    id: id++, name, type, x: x * 16, y: y * 16, width, height, rotation: 0, visible: true,
    ...(properties ? { properties } : {}),
  });
  const str = (name, value) => ({ name, type: 'string', value });
  const exit = zone.exits[0];
  const layers = [
    { name: 'Ground', data: groundData }, { name: 'GroundDetail', data: detail }, { name: 'Collision', data: collisionData, visible: false },
  ].map((l, i) => ({ id: i + 1, name: l.name, type: 'tilelayer', x: 0, y: 0, width: W, height: H, opacity: 1, visible: l.visible ?? true, data: l.data }));
  const group = (name, objects) => ({ id: layers.length + 1, name, type: 'objectgroup', draworder: 'topdown', opacity: 1, visible: true, x: 0, y: 0, objects });
  layers.push(group('Exits', [obj(exit.id, 'exit', OASIS_EXIT_NORTH[0], 0, (OASIS_EXIT_NORTH[1] - OASIS_EXIT_NORTH[0] + 1) * 16, 16,
    [str('targetZone', exit.targetZone), str('targetEntry', exit.targetEntry), str('edge', exit.edge)])]));
  layers.push(group('Entries', [
    ...Object.entries(zone.entries).map(([key, p]) => obj(key, 'entry', p.x, p.y, 16, 16, [str('entryKey', key)])),
    obj('spawnPoint', 'spawn', zone.spawnPoint.x, zone.spawnPoint.y),
  ]));
  layers.push(group('NPCs', zone.npcs.map((n) => obj(n.id, 'npc', n.x, n.y))));
  layers.push(group('Interactables', zone.interactables.map((i) => obj(i.id, i.type, i.x, i.y))));
  layers.push(group('GatheringSpots', getGatheringSpotsForZone(zone.id).map((g) => obj(g.id, 'gathering', g.x, g.y))));
  layers.push(group('StepTriggers', zone.stepTriggers.map((t) => obj(t.id, 'step_trigger', t.x, t.y, t.width * 16, t.height * 16))));
  layers.push(group('SubAreas', zone.subAreas.map((a) => obj(a.id, 'sub_area', a.x, a.y, a.width * 16, a.height * 16))));

  return {
    compressionlevel: -1, width: W, height: H, tilewidth: 16, tileheight: 16, infinite: false,
    orientation: 'orthogonal', renderorder: 'right-down', type: 'map', version: '1.10', tiledversion: '1.11.0',
    nextlayerid: layers.length + 1, nextobjectid: id, tilesets, layers,
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  fs.writeFileSync(OUT, JSON.stringify(buildOasisTiledMap(), null, 2) + '\n', 'utf8');
  console.log(`wrote ${OUT} (${W}x${H})`);
}
