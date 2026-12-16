import { mix } from '../routes.js';
import { col, pathTo } from '../country.js';

// On the field the five numbered stops and the placement of every solid
// square predate these streets. Reuse existing groups of solid scenery.
// No old position, landing, secret footpath or entrance moves.
export const stops = ['weather', 'yard', 'market', 'kitchen'];
const hosts = [
  ['Almanac porch', 'Orchard walk', 'Fruit exchange', 'School oven'],
  ['Rain barrel', 'Reed walk', 'Bundle quay', 'Boathouse stove'],
  ['Shade keeper', 'Salt terrace', 'Camel stop', 'Courtyard oven'],
  ['Snow gauge', 'Warm bench', 'Wool counter', 'Cabin stove'],
  ['Tide office', 'Nursery jetty', 'Ferry hall', 'Harbour oven'],
  ['Ash desk', 'Trial garden', 'Potters’ stall', 'Kiln kitchen'],
  ['Season lodge', 'Field edge', 'Seed exchange', 'Bread oven'],
  ['Drip clock', 'Sampler’s post', 'Lift counter', 'Miners’ kitchen'],
  ['Wind station', 'Kite platform', 'Glider office', 'Pilot canteen'],
  ['Roof gauge', 'Yard gate', 'Night stall', 'Noodle counter'],
  ['Shift board', 'Inspection bay', 'Parts desk', 'Platform cafe'],
  ['Sun recorder', 'Observation tray', 'Transit shop', 'Watch kitchen'],
];
export const streetNames = (c) => hosts[c];
const near = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const overlaps = (a, b) => Math.abs(a.x - b.x) <= 2 && Math.abs(a.y - b.y) <= 2;
const plant = (item) => ['rock', 'crown', 'shrub'].includes(item.type);
function otherBank(a, b, y, board) {
  const [west, east] = board.seam[y];
  return !(b < west - 1 || a > east + 1);
}
function options(board) {
  const { art, pins, cache, clear, road, seed } = board;
  const avoid = [...pins, cache],
    patch = new Set();
  for (const obj of art) if (plant(obj)) patch.add(col(obj.x, obj.y));
  const spots = [];
  for (const { x, y } of art) {
    if (x < 1 || x > 36 || y < 3 || y > 20 || !patch.has(col(x, y)) || !clear(x, y + 1)) continue;
    const pin = { x, y: y + 1 };
    if (avoid.some((other) => near(pin, other) < 3 || overlaps(pin, other))) continue;
    let a = x,
      b = x;
    while (a > 1 && x - a < 2 && patch.has(col(a - 1, y))) a--;
    while (b < 36 && b - x < 2 && patch.has(col(b + 1, y))) b++;
    const closeToDoor = avoid.some(
      (other) =>
        other.x >= a - 2 &&
        other.x <= b + 2 &&
        other.y >= y - 3 &&
        other.y <= y + (other.id === 2 ? 6 : 4)
    );
    if (closeToDoor || otherBank(a, b, y, board)) continue;
    const width = b - a + 1;
    const frontage = road.has(col(x, y + 1)) ? 7 : road.has(col(x, y + 2)) ? 4 : 0;
    const crowd = art.some((o) => o.y === y + 2 && o.x === x && o.type === 'crown') ? 7 : 0;
    const rear = road.has(col(x, y - 1)) ? 8 : 0;
    const dist = Math.min(...pins.slice(0, 5).map((o) => near(o, pin)));
    const weight =
      frontage +
      Math.min(4, width) * 4 -
      rear -
      crowd -
      Math.abs(6 - dist) +
      (mix(seed + col(x, y)) % 7);
    spots.push({ x, y, a, b, width, pin, weight });
  }
  return spots.sort((a, b) => b.weight - a.weight);
}

export function lanes(original) {
  const { world, site, reflect, inn } = original;
  const all = options(original);
  const buildings = [],
    remove = new Set(),
    pins = [...original.pins];
  const allowed = (o, pad) =>
    !buildings.some(
      (b) => near(b, o) < pad || (Math.abs(o.y - b.y) < 4 && o.a <= b.b + 1 && b.a <= o.b + 1)
    );
  for (let i = 0; i < 4; i++) {
    const left = (i === 0 || i === 3) !== reflect;
    const top = i < 2;
    const choice = (o, strict) =>
      allowed(o, strict ? 6 : 4) &&
      (!strict || left === o.x < 18) &&
      (!strict || top === o.y <= 11) &&
      pathTo(original, inn, o.pin);
    const spot = all.find((o) => choice(o, true)) || all.find((o) => choice(o, false));
    if (!spot) throw Error('No walkable neighbourhood entrance in ' + site.id);
    const pin = { ...spot.pin, id: stops[i], name: hosts[world.c][i], round: i };
    const path = pathTo(original, inn, pin);
    let first = path.length - 1;
    while (first > 0 && !original.road.has(col(path[first].x, path[first].y))) first--;
    buildings.push({ ...spot, pin, spur: path.slice(first), index: i });
    pins.push(pin);
    for (let x = spot.a; x <= spot.b; x++) remove.add(col(x, spot.y));
  }
  const art = original.art.filter((o) => !remove.has(col(o.x, o.y)));
  return { ...original, buildings, art, pins };
}
