import { SPACES, PEOPLE } from '../../../experiments/five/shared/data.js';
import atlas from '../../../experiments/five/v1-pixel/assets/atlas.json' with { type: 'json' };

// Stable planned map IDs. The compact opening remains part of Palm Village, not four districts.
const mapIds = {
  bedroom: 'oasis_village:palm_village:home-bedroom',
  downstairs: 'oasis_village:palm_village:home-downstairs',
  village: 'oasis_village:palm_village:village-square',
  bakery: 'oasis_village:palm_village:fatima-bakery',
};
export const OPENING_PALETTE = {
  sand: '#e4a066', sandDetail: '#d38f58', path: '#ecb47f', pathEdge: '#dca06a',
  boundaryGround: '#c98652', void: '#16121c', wallEdge: '#b0704a',
  woodInk: '#2c1815', woodTop: '#d9a46e', woodLight: '#f0c48e', woodSide: '#8a5236', woodGrain: '#6e3f2a',
  mat: '#a64232', matTrim: '#d4a843', stepTrim: '#c88c60',
};
const directions = { down: 0, left: 1, right: 2, up: 3 };
export const BREAD_GRIPS = Object.fromEntries(Object.keys(directions).map((direction) => [direction,
  [0, 1, 2, 3].map((frame) => ({ x: direction === 'left' ? -1 : direction === 'right' ? 7 : direction === 'up' ? 4 : 3, y: direction === 'up' ? 12 : 14, layer: direction === 'up' ? 'behind' : 'front', frame }))
]));

function random(seed) { let value = seed >>> 0; return () => ((value = (value * 1664525 + 1013904223) >>> 0) / 4294967296); }
export function buildOpeningPlacements() {
  const assets = { ...atlas, counter: { w: 144, h: 18 }, 'stairs-up': { w: 16, h: 16 }, 'stairs-down': { w: 16, h: 16 }, doormat: { w: 32, h: 6 } };
  const maps = {};
  const spaces = {
    ...SPACES,
    downstairs: { ...SPACES.downstairs, objects: [
      ...SPACES.downstairs.objects.map((object) => ['waterjar', 'sack'].includes(object.id) ? { ...object, on: 'water-stand' } : object),
      { id: 'water-stand', kind: 'storage-shelf', x: 10, y: 2, w: 2, look: 'Water and grain kept together on the kitchen shelf.' },
    ] },
    village: { ...SPACES.village, people: SPACES.village.people.map((person) => person.id === 'noor' ? { ...person, x: 10, y: 5, dir: 'left' } : person) },
  };
  for (const [id, definition] of Object.entries(spaces)) {
    const map = { id, mapId: mapIds[id], districtId: 'oasis_village:palm_village', name: definition.name, width: definition.w, height: definition.h,
      squarePx: 16, floor: definition.floor || 'sand', interior: definition.interior, ground: definition.ground,
      sprites: [], collision: [], interactions: [], supports: [], people: [], start: definition.start || { x: id === 'village' ? 3 : 6, y: id === 'village' ? 8 : 6, dir: 'down' },
      review: { composition: 'derived-from-approved-opening; routine-corrections-inspected', language: 'pending-native-review', audio: 'provisional-device-speech' } };
    map.variants = id === 'village' ? { roadOpen: [{ id: 'camel', x: 14, y: 2 }, { id: 'tariq', x: 10, y: 2, dir: 'right' }] }
      : id === 'downstairs' ? { delivered: [{ addSprite: { id: 'delivered-bread', objectId: 'table-bread', asset: 'bread', x: 84, y: 61, width: assets.bread.w, height: assets.bread.h, depth: 81, frames: 1, supportId: 'table' } }] } : {};
    const place = (object, asset, x, y, depth, extra = {}) => {
      if (!assets[asset]) throw new Error(`Missing opening art: ${asset}`);
      const frames = extra.frames || 1;
      map.sprites.push({ id: `${object.id}:${map.sprites.length}`, objectId: object.id, asset, x, y, width: assets[asset].w / frames, height: assets[asset].h, depth, frames, ...extra });
    };
    const bottom = (object, asset) => {
      const width = (object.w || 1) * 16, base = (object.y + (object.h || 1)) * 16;
      place(object, asset, object.x * 16 + Math.round((width - assets[asset].w) / 2), base - assets[asset].h, base);
    };
    for (const object of definition.objects) {
      const X = object.x * 16, Y = object.y * 16, base = Y + (object.h || 1) * 16, width = (object.w || 1) * 16;
      map.interactions.push({ ...object, bounds: { x: object.x, y: object.y, width: object.w || 1, height: object.h || 1 } });
      if (object.solid !== false && !object.on && !object.ground && !object.wall) map.collision.push({ id: object.id, x: object.x, y: object.y, width: object.w || 1, height: object.h || 1 });
      if (object.doors) for (const door of object.doors) map.interactions.push({ id: `${object.id}:door:${door.x}`, kind: 'door', word: 'bab', ...door, warp: door.to ? { to: door.to, x: door.ax, y: door.ay, dir: door.dir } : null, bounds: { x: door.x, y: door.y, width: 1, height: 1 } });
      switch (object.kind) {
        case 'window': place(object, 'window', X - 8, 2, 0); break;
        case 'mumsign': place(object, 'mumsign', X - 7, 9, 0); break;
        case 'rug': place(object, `rug-${object.colour}`, X + Math.round((width - assets[`rug-${object.colour}`].w) / 2), Y, 0); break;
        case 'stairs-down': case 'stairs-up': place(object, object.kind, X, Y, 0); break;
        case 'doormat': place(object, 'doormat', X - 8, Y + 9, 0); break;
        case 'flowers': place(object, object.x % 2 ? 'flower' : 'flower2', X, Y, 0); break;
        case 'pond': break; // Nine-sliced in the shared ground layer.
        case 'exit': break;
        case 'bookshelf': case 'lamp': case 'plant': case 'bed': case 'wardrobe': case 'well': case 'signpost': case 'palm': case 'rock': bottom(object, object.kind); break;
        case 'table': bottom(object, 'table'); map.supports.push({ id: object.id, kind: 'table', x: X, y: base - assets.table.h, width, height: 8 }); break;
        case 'stall': bottom(object, 'stall-orange'); map.supports.push({ id: object.id, kind: 'stall', x: X, y: base - 21, width, height: 8 }); break;
        case 'raisins': place(object, 'raisins', X + Math.round((width - assets.raisins.w) / 2), base - 21, base + 1, { supportId: object.on }); break;
        case 'dates': place(object, 'dates', X + 2, Y - 5, base + 1, { supportId: object.on }); break;
        case 'jars': {
          place(object, 'dresser', X, base - assets.dresser.h, base);
          map.supports.push({ id: `${object.id}:dresser`, kind: 'shelf', x: X, y: base - 16, width: 32, height: 8 });
          place(object, 'jar', X + 4, base - 25, base + 1, { supportId: `${object.id}:dresser` });
          place(object, 'pot', X + 16, base - 25, base + 1, { supportId: `${object.id}:dresser` }); break;
        }
        case 'storage-shelf': bottom(object, 'dresser'); map.supports.push({ id: object.id, kind: 'shelf', x: X, y: base - 16, width, height: 8 }); break;
        case 'waterjar': if (object.on) place(object, 'jar', X + 2, base - 25, base + 1, { supportId: object.on }); else bottom(object, 'jar'); break;
        case 'sacks': for (let index = 0; index < (object.w || 1); index++) place(object, 'sack', X + index * 16, base - (object.on ? 25 : 16) - index % 2, object.on ? base + 1 : base, { ...(object.on ? { supportId: object.on } : {}) }); break;
        case 'counter': place(object, 'counter', X, base - 18, base); map.supports.push({ id: object.id, kind: 'counter', x: X, y: base - 18, width, height: 8 }); break;
        case 'bread': for (const [dx, dy] of [[-2, 0], [6, 1], [14, 0]]) place(object, 'bread', X + dx, base - 25 + dy, base + 1, { supportId: object.on }); break;
        case 'breadrack': place(object, 'rack', X, base - 32, base); for (const [dx, dy] of [[1, 6], [7, 6], [3, 14], [8, 14]]) place(object, 'bread', X + dx - 2, base - 32 + dy, base + 1, { supportId: object.id }); map.supports.push({ id: object.id, kind: 'rack', x: X, y: base - 32, width: 16, height: 24 }); break;
        case 'oven': case 'oven-out': place(object, 'oven', X + Math.round((width - 32) / 2), base - 48, base, { frames: 16 }); break;
        case 'house-home': place(object, 'house-blue', X - 12, Y - 12, base); break;
        case 'house-neighbour': place(object, 'house-tall', X - 8, Y - 12, base); break;
        case 'house-bakery': place(object, 'house-arch', X - 4, Y - 12, base); break;
        case 'jars-out': place(object, 'jar', X - 2, base - 16, base); place(object, 'pot', X + 6, base - 15, base); break;
        case 'camel': place(object, 'camel-rest', X + Math.round((width - 48) / 2), base - 30, base); break;
        default: throw new Error(`Unplaced opening object: ${object.kind}`);
      }
    }
    if (!definition.interior) {
      const rng = random(19);
      const fence = (asset, x, base) => place({ id: 'boundary' }, asset, x, base - assets[asset].h, base, { boundary: true });
      for (let x = -1; x < definition.w + 1; x += 2) { if (x >= 10 && x <= 13) continue; fence(rng() < 0.75 ? 'palm' : 'acacia', x * 16 - 16 + Math.floor(rng() * 6), 30); fence('palm-small', x * 16 + 8, 18); }
      for (let y = 3; y < definition.h - 2; y += 2) { fence(rng() < 0.7 ? 'palm' : 'palm-small', -10 + Math.floor(rng() * 6), y * 16 + 14); fence(rng() < 0.7 ? 'palm' : 'palm-small', (definition.w - 2) * 16 - 6 + Math.floor(rng() * 6), y * 16 + 14); }
      for (let x = 0; x < definition.w; x += 2) { const value = rng(); fence(value < 0.5 ? 'palm' : value < 0.75 ? 'palm-small' : 'rock-big', x * 16 - 8 + Math.floor(rng() * 8), (definition.h - 1) * 16 + 6); }
    }
    for (const person of definition.people) map.people.push({ ...person, name: PEOPLE[person.id].name, look: PEOPLE[person.id].look, frame: atlas.people.rows.indexOf(PEOPLE[person.id].look) * 16 + directions[person.dir] * 4, width: 16, height: 24, xPx: person.x * 16, yPx: person.y * 16 - 8, depth: person.y * 16 + 16 });
    maps[id] = map;
  }
  return { version: 1, source: 'experiments/five/shared/data.js', palette: OPENING_PALETTE, assets, maps, breadGrips: BREAD_GRIPS, peopleRows: atlas.people.rows };
}
export const OPENING_PLACEMENTS = buildOpeningPlacements();

export function getOpeningMap(id, facts = {}) {
  const source = OPENING_PLACEMENTS.maps[id];
  if (!source) return null;
  const map = structuredClone(source);
  for (const [fact, shifts] of Object.entries(source.variants)) {
    if (!facts[fact]) continue;
    for (const shift of shifts) {
      if (shift.addSprite) { map.sprites.push(structuredClone(shift.addSprite)); continue; }
      const person = map.people.find((entry) => entry.id === shift.id);
      if (person) {
        person.x = shift.x; person.y = shift.y; person.dir = shift.dir || person.dir;
        person.xPx = person.x * 16; person.yPx = person.y * 16 - 8; person.depth = (person.y + 1) * 16;
        person.frame = atlas.people.rows.indexOf(person.look) * 16 + directions[person.dir] * 4;
        continue;
      }
      const object = map.interactions.find((entry) => entry.id === shift.id);
      const dx = shift.x - object.x, dy = shift.y - object.y;
      object.x = shift.x; object.y = shift.y; object.bounds.x = shift.x; object.bounds.y = shift.y;
      for (const entry of map.collision.filter((item) => item.id === shift.id)) { entry.x += dx; entry.y += dy; }
      for (const sprite of map.sprites.filter((item) => item.objectId === shift.id)) { sprite.x += dx * 16; sprite.y += dy * 16; sprite.depth += dy * 16; }
    }
  }
  return map;
}

export function openingBlocked(map, x, y, includePeople = true) {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= map.width || y >= map.height || ['#', 'B', '~'].includes(map.ground[y][x])) return true;
  if (map.interactions.some((object) => object.kind === 'door' && object.warp && object.x === x && object.y === y)) return false;
  if (map.collision.some((object) => x >= object.x && y >= object.y && x < object.x + object.width && y < object.y + object.height)) return true;
  return includePeople && map.people.some((person) => person.x === x && person.y === y);
}
