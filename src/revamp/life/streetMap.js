import { sites, spaces } from './catalog.js';
import { neighbours } from '../town/town.js';
export const streetAreas = ['Village', 'Town'];
export const amenity = ['Reading garden', 'Palm walk', 'Picnic lawn', 'Stone court'];
export const awnings = [
  'Bare stone',
  'Striped awning',
  'Jasmine arch',
  'Lattice',
  'Scalloped canopy',
  'Clay shutters',
];
export const borders = ['Chamomile', 'Roses', 'Lavender', 'Sage', 'Marigolds', 'Raised herbs'];
export const surfaces = [
  'Sunbaked sand',
  'Green court',
  'Shell paving',
  'Glazed tile',
  'Brick walk',
  'Mosaic',
];
export const porchSides = ['Right', 'Left'];
export const plotW = 160,
  plotH = 144,
  canal = 320;
export const landmarks = Object.keys(sites).filter((n) => !['Cow', 'Hen', 'Sheep'].includes(n));
export const streets = (place) => streetAreas.includes(place);
export function mapSize(place) {
  const [cols, rows] = spaces[place];
  return { cols, rows, w: cols * plotW, h: rows * plotH };
}
export function ground(place, i, cell, farm) {
  const { cols } = mapSize(place);
  const left = (i % cols) * plotW,
    top = Math.floor(i / cols) * plotH;
  const facing = cell?.side === 1;
  const id = cell?.item;
  const park = !id;
  const offset = place === 'Town' ? 19 : 0;
  const colour = [9, 2, 8, 12, 0, 7, 17, 13, 10, 1, 14][(i * 7 + offset) % 11];
  const item = sites[id];
  const w = item?.[3] || 48,
    h = item?.[4] || 48;
  const cx = left + (facing ? 96 : 64),
    base = top + 86;
  const pivot = facing ? -1 : 1;
  const porchX = cx + pivot * (Math.abs(cx + pivot * 64 - canal) <= 32 ? 56 : 64);
  const entry =
    cx -
    (['Market', 'Garden hut', 'Tool shed'].includes(id)
      ? 8
      : [
            'House',
            'Farmhouse',
            'Bakery',
            'Date store',
            'Weaving room',
            'Tool shop',
            'Spice shop',
            'Farm kitchen',
          ].includes(id)
        ? 16
        : 0);
  const lampX = cx - 40 * pivot;
  const finish = cell?.trim ?? colour;
  const garden = cell?.border ?? (i + offset) % borders.length;
  const house = h >= 64 && w >= 64 && !park;
  const cover = cell?.awning ?? (i + offset + 1) % awnings.length;
  const walk = cell?.paving ?? (farm.exterior || 0);
  return {
    id,
    i,
    place,
    entry,
    lampX,
    cell,
    item,
    left,
    top,
    w,
    h,
    cx,
    base,
    finish,
    cover,
    garden,
    walk,
    house,
    park,
    porchX,
    pivot,
    facing,
    lat: base + 26,
    west: cx - Math.floor(w / 2),
    north: base - h,
  };
}
export function front(place, i, cell) {
  const b = ground(place, i, cell, {});
  return { x: Math.round(b.entry / 16) * 16, y: b.lat, dir: 'up' };
}
export function blocks(farm, place) {
  const { cols, rows } = mapSize(place);
  return Array.from({ length: cols * rows }, (_, i) => ground(place, i, farm[place][i], farm));
}
export function stopsFor(farm, place) {
  const reserved = new Set(
    streetAreas
      .flatMap((a) => Object.values(farm[a]).map((c) => c.resident))
      .filter(Number.isInteger)
  );
  const schedule = streetAreas.flatMap((a) => blocks(farm, a));
  for (const b of schedule) {
    if (b.park || !landmarks.includes(b.id)) continue;
    let n = b.cell.resident;
    if (!Number.isInteger(n)) {
      n = (b.i * 13 + (b.place === 'Town' ? 217 : 0) + (farm.day - 1) * 17) % neighbours.length;
      while (reserved.has(n)) n = (n + 1) % neighbours.length;
    }
    reserved.add(n);
    b.host = neighbours[n];
  }
  return schedule.filter((b) => b.place === place);
}
export function atBlock(place, point) {
  const { cols, rows } = mapSize(place);
  const x = Math.floor(point.x / plotW),
    y = Math.floor(point.y / plotH);
  return x < 0 || y < 0 || x >= cols || y >= rows ? null : x + y * cols;
}
export function walkingField(farm, place) {
  const grid = blocks(farm, place),
    { w, h } = mapSize(place);
  return ({ x, y }) => {
    if (x < 16 || y < 16 || x > w - 16 || y > h - 16) return false;
    const b = grid[atBlock(place, { x, y })],
      v = y - b.top,
      u = x - b.left;
    if (x === canal && v !== 112 && v !== 128) return false;
    if (v >= 112) return true;
    if (v === 0) return u === 0;
    if (u === 0) return true;
    if (Math.abs(x - b.porchX) < 24 && v >= 48) return false;
    if (v >= 80 && v <= 96 && Math.abs(x - b.cx + b.pivot * 40) < 12) return false;
    if (v === 96 && Math.abs(x - b.cx - b.pivot * 16) < 16) return false;
    if (!b.park && Math.abs(x - b.cx) <= b.w / 2 && v >= Math.max(16, 86 - b.h + 8) && v < 96)
      return false;
    if (b.park && Math.abs(x - b.cx) < 26 && v > 40 && v <= 80) return false;
    return true;
  };
}
