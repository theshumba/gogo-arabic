import { mix } from '../routes.js';
import { directions } from '../walk.js';
import { memories } from './memories.js';
export const width = 60,
  height = 40;
export const heading = ['shamal', 'sharq', 'janub', 'gharb'];
export const compass = ['North', 'East', 'South', 'West'];
export const cell = (x, y) => x + y * width;
const xy = (n) => ({ x: n % width, y: Math.floor(n / width) });
const inside = (x, y) =>
  Number.isInteger(x) && Number.isInteger(y) && x > 0 && y > 0 && x < width - 1 && y < height - 1;
const offsets = [-width, 1, width, -1];
// Roads from an older quarter, keeping its original waterway, escarpment or
// platform intact. Each entry has four inflection points for the outer walk,
// an offset for the hall, and the workshops in clockwise building order.
const plans = [
  [[16, 9, 44, 6, 44, 30, 16, 34], [-3, 0], 'Apple store|Greenhouse|Cart porch|Fruit press'],
  [[8, 6, 49, 8, 49, 32, 8, 33], [3, 1], 'Mist house|Basket shed|Boat porch|Root nursery'],
  [[18, 7, 49, 12, 38, 32, 7, 27], [-2, -1], 'Canal house|Camel yard|Glass works|Shade tent'],
  [[22, 11, 41, 10, 44, 27, 17, 30], [0, 0], 'Watch hut|Sledge shed|Steam porch|Felt house'],
  [[7, 8, 41, 13, 51, 34, 20, 28], [2, -1], 'Signal hut|Diving school|Ferry office|Rope house'],
  [[11, 13, 47, 8, 45, 32, 9, 30], [-3, 2], 'Brick kiln|Clay pit|Drying room|Glaze house'],
  [[10, 8, 45, 8, 47, 34, 12, 34], [0, 1], 'Granary|Field kitchen|Seed store|Hay barn'],
  [[20, 11, 39, 7, 45, 31, 13, 28], [3, 0], 'Crystal shop|Trolley shed|Cave archive|Lamp room'],
  [[8, 11, 45, 11, 40, 28, 8, 34], [-2, 1], 'Flight school|Wind house|Glider shed|Roof garden'],
  [[11, 6, 51, 6, 50, 35, 11, 35], [2, 0], 'Letter desk|Lift house|Fabric stall|Print shop'],
  [[16, 10, 53, 8, 51, 27, 8, 34], [0, -1], 'Rail office|Machine shed|Dry dock|Goods hall'],
  [[22, 9, 40, 8, 38, 31, 22, 30], [0, 0], 'Orbit desk|Seed lab|Relay tower|Sample shed'],
].map(([corners, offset, names]) => ({ corners, offset, names: names.split('|') }));
export function location(world) {
  const { seed, id, c } = world,
    { offset, names } = plans[c];
  const pick = (k, n) => mix(seed + k * 181) % n;
  const cx = 30 + offset[0] + pick(1, 5) - 2,
    cy = 20 + offset[1] + pick(2, 3) - 1;
  const anchors = [
    [cx + pick(3, 13) - 6, 7 + pick(4, 2)],
    [48 + pick(5, 5), 15 + pick(6, 11)],
    [cx + pick(7, 15) - 7, 33 + pick(8, 3)],
    [8 + pick(9, 5), 15 + pick(10, 11)],
    [cx, cy],
  ];
  const twist = pick(11, 4);
  return anchors.map(([x, y], k) => ({
    x,
    y,
    id: k,
    kind: k === 4 ? 'hall' : 'studio',
    name: k === 4 ? memories[id].name : names[(k + twist) % 4],
    wide: k === 4 ? 7 : 5,
    high: k === 4 ? 6 : 4,
    design: (k + twist) % 4,
  }));
}
// Flood-fill both the street-builder's empty site and the final map. Walks,
// taps and keyboard steps always use the final board's clear() predicate.
function route(from, to, ok, cost) {
  const start = cell(from.x, from.y),
    end = cell(to.x, to.y);
  if (start === end) return [];
  const prev = new Int16Array(width * height);
  prev.fill(-1);
  prev[start] = start;
  const queue = [start];
  for (let i = 0; i < queue.length; i++) {
    const n = queue[i],
      { x, y } = xy(n);
    // Change direction at a bend rather than running along a grid line for
    // the whole walk. Autowalk uses stable cardinal order for reproducibility.
    const v = Math.abs(x - to.x) > Math.abs(y - to.y);
    const dirs = cost ? (v ? [1, 3, 0, 2] : [0, 2, 1, 3]) : [0, 1, 2, 3];
    for (const j of dirs) {
      const k = n + offsets[j];
      if (prev[k] !== -1 || !ok(k)) continue;
      prev[k] = n;
      if (k === end) {
        const path = [];
        for (let u = k; u !== start; u = prev[u]) path.push(xy(u));
        return path.reverse();
      }
      queue.push(k);
    }
  }
  return null;
}
export const path = (board, from, to) =>
  board.clear(from.x, from.y) && board.clear(to.x, to.y)
    ? route(from, to, (n) => board.walkable[n], false)
    : null;
export function parcel(world) {
  const { seed, c } = world,
    pins = location(world),
    home = pins[4],
    { corners } = plans[c];
  const random = (k, n) => mix(seed + k * 673) % n;
  const land = new Uint8Array(width * height),
    blocked = land.slice(),
    road = land.slice(),
    reserve = land.slice(),
    garden = land.slice();
  const things = [];
  function room(name, x, y, w, h, kind, id, design = 0) {
    for (let v = y; v < y + h; v++) {
      for (let u = x; u < x + w; u++) {
        if (!inside(u, v) || reserve[cell(u, v)]) return false;
      }
    }
    things.push({ name, x, y, w, h, kind, id, design });
    for (let v = y; v < y + h; v++) {
      for (let u = x; u < x + w; u++) {
        const n = cell(u, v);
        land[n] = blocked[n] = 1;
        for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) reserve[n + i + j * width] = 1;
      }
    }
    return true;
  }
  // The raised plinth is solid. Its pavement, porch and the resident's
  // working bay are reserved together so a neighbouring roof cannot hide them.
  for (const pin of pins) {
    const { x, y, wide, high, id } = pin;
    if (!room(pin.name, x - (wide >> 1), y - high, wide, high, pin.kind, id, pin.design))
      throw Error('Parcel ' + world.id);
    const rx = wide + 2 + random(20 + id, 3),
      ry = high + 1 + random(30 + id, 2);
    for (let j = -ry; j <= ry; j++)
      for (let i = -rx; i <= rx; i++) {
        const u = x + i,
          v = y - 1 + j,
          n = cell(u, v);
        if (!inside(u, v)) continue;
        const d = (i / rx) ** 2 + (j / ry) ** 2;
        if (d < 0.91 + random(1200 + n, 5) * 0.05) land[n] = 1;
        if (Math.abs(i) <= wide / 2 + 1 && Math.abs(j - 1) <= 1) {
          reserve[n] = land[n] = 1;
        }
      }
    blocked[cell(x + 1, y)] = 1;
    things.push({ name: pin.name + ' keeper', kind: 'resident', x: x + 1, y, w: 1, h: 1, id });
  }
  // Secondary houses sit beside the hub. The dwellings switch sides or shift
  // up the slope to leave the actual doorway free.
  for (const pin of pins) {
    const sign = random(70 + pin.id, 2) ? 1 : -1;
    for (const side of pin.id === 4 ? [sign, -sign] : [sign]) {
      const x = pin.x + side * (pin.id === 4 ? 7 : 5);
      const y = pin.y - 2 - random(80 + pin.id + side * 49, 4);
      if (!inside(x - 1, y) || !inside(x + 1, y + 2)) continue;
      const which =
        pin.id === 4 && side !== sign
          ? 4 + random(178, 3)
          : random(43 + pin.id, pin.id === 4 ? 4 : 7);
      if (
        room(
          which >= 4 ? ['Drying beds', 'Awning', 'Glass shed'][which - 4] : 'Side house',
          x - 1,
          y,
          3,
          3,
          'cottage',
          null,
          which
        )
      ) {
        for (let j = 0; j <= 3; j++) for (let i = -1; i <= 1; i++) land[cell(x + i, y + j)] = 1;
      }
    }
  }
  const ok = (n) => !blocked[n] && inside(n % width, Math.floor(n / width));
  function corner(i) {
    const reach = [0, 3, -2, 5, -3][world.id % 5];
    const x = Math.max(
      4,
      Math.min(
        width - 5,
        corners[i * 2] + random(100 + i, 9) - 4 + reach * (i === 0 || i === 3 ? -1 : 1)
      )
    );
    const y = Math.max(
      5,
      Math.min(height - 4, corners[i * 2 + 1] + random(110 + i, 7) - 3 + reach * (i < 2 ? -1 : 1))
    );
    for (let d = 0; d < 10; d++)
      for (let j = -d; j <= d; j++)
        for (let k = -d; k <= d; k++) {
          const n = cell(x + k, y + j);
          if (ok(n) && !reserve[n]) return xy(n);
        }
    return pins[i];
  }
  const radial = random(251, 4),
    bends = [];
  // Bit 1 = old roads. Bit 2 = weather crossing. Bit 4 = recovery walk.
  // Build all three at once so the same plots survive a change of weather.
  function pave(a, b, kind) {
    const via = route(a, b, ok, true);
    if (!via) throw Error('Severed street at ' + world.id);
    let old = a;
    for (const step of [a, ...via]) {
      const n = cell(step.x, step.y);
      road[n] |= kind;
      const edge = old.y === step.y ? width : 1;
      if (ok(n + edge)) road[n + edge] |= kind;
      old = step;
    }
  }
  for (let i = 0; i < 4; i++) {
    const bend = corner(i),
      from = pins[(i + 3) % 4],
      to = pins[i];
    bends.push(bend);
    pave(from, bend, 1);
    pave(bend, to, 1);
    const spoke = (i + radial) % 4;
    pave(home, to, [1, 2, 4, 1][spoke]);
    to.link = [1, 2, 4, 1][spoke];
    // A little forecourt spans the width of each entrance.
    for (let x = to.x - 2; x <= to.x + 2; x++) road[cell(x, to.y + 1)] |= 1;
  }
  for (let x = home.x - 3; x <= home.x + 3; x++) road[cell(x, home.y + 1)] |= 1;
  // The four corner jobs are on the old circuit, never a temporary road.
  // An outside stall is also an anchor for an extra balcony or little pier.

  for (let i = 0; i < 4; i++) {
    const a = bends[i],
      places = [];
    for (let y = 4; y < height - 2; y++)
      for (let x = 3; x < width - 3; x++) {
        const n = cell(x, y);
        if (
          blocked[n] ||
          reserve[n] ||
          x < width / 2 !== (i === 0 || i === 3) ||
          y < height / 2 !== i < 2
        )
          continue;

        let free = true;
        for (let u = -1; u <= 1; u++)
          for (let v = -2; v < 0; v++) {
            const q = cell(x + u, y + v);
            if (road[q] || reserve[q]) free = false;
          }
        if (!free) continue;
        const dist = Math.abs(a.x - x) + Math.abs(a.y - y);
        places.push({ x, y, weight: dist * 8 + random(n, 8) + (road[n] & 1 ? 0 : 27) });
      }
    places.sort((a, b) => a.weight - b.weight);
    const { x, y } = places[0],
      id = 5 + i;
    const design = (world.id + i) % 4;
    const name = ['Tool bench', 'Plan desk', 'Seed shelf', 'Cloth rack'][design];
    pins.push({ x, y, id, name, kind: 'porch', design });
    room(name, x - 1, y - 2, 3, 2, 'porch', id, design);
    reserve[cell(x, y)] = 1;
    for (let dx = -1; dx <= 1; dx++) land[cell(x + dx, y)] = 1;
    if (!(road[cell(x, y)] & 1)) pave(a, { x, y }, 1);
  }
  // Raised terraces keep the long roads attached to their neighbourhoods.
  // Wetland piers remain narrow. The grasslands and the towns spread out.
  const span = [4, 1, 4, 3, 1, 3, 5, 2, 2, 5, 3, 2][c];
  for (let y = 1; y < height - 1; y++)
    for (let x = 1; x < width - 1; x++) {
      const n = cell(x, y);
      if (!(road[n] & 1)) continue;
      const reach = span + random(430 + n, 2);
      for (let j = -reach; j <= reach; j++)
        for (let i = -reach; i <= reach; i++) {
          if (inside(x + i, y + j) && i * i + j * j <= reach * reach && !road[n + i + j * width])
            land[n + i + j * width] = 1;
        }
      if (span > 2) land[n] = 1;
    }
  // Leave every possible route intact, even those currently closed.
  for (let y = 1; y < height - 1; y++)
    for (let x = 1; x < width - 1; x++) {
      const n = cell(x, y);
      if (!land[n] || reserve[n] || blocked[n] || road[n]) continue;
      if (
        random(n + 4100, 100) < 39 &&
        ![n - width, n - width * 2].some((j) => road[j] || reserve[j])
      ) {
        const tall = random(n + 5300, 5) > 0;
        const kind = tall ? 'grove' : 'border';
        blocked[n] = 1;
        reserve[n + 1] = reserve[n + width] = 1;
        things.push({
          name: tall ? world.flora : 'Verge',
          kind,
          x,
          y,
          w: 1,
          h: 1,
          id: null,
          design: random(n + 8100, 4),
        });
      } else if (!random(n + 4900, 4)) garden[n] = 1;
    }
  const side = things.filter((t) => t.kind === 'cottage');
  return { world, home, pins, land, garden, road, blocked, things, side };
}
export function openLanes(layout, air, care) {
  const mask = 1 + (air ? 2 : 0) + (care ? 4 : 0);
  const { land, road, blocked, pins, home } = layout;
  const walkable = land.slice();
  for (let n = 0; n < land.length; n++)
    walkable[n] = Number(Boolean(!blocked[n] && (road[n] ? road[n] & mask : land[n])));
  const clear = (x, y) => inside(x, y) && !!walkable[cell(x, y)];
  // A closed crossing must never swallow a permanent forecourt or isolate
  // the two ends of the outer circuit.
  return { ...layout, air, care, mask, walkable, clear, home, pins };
}
export function direction(from, to) {
  return (
    ['up', 'left', 'right', 'down'][
      directions.findIndex(
        (d) => d.dx === Math.sign(to.x - from.x) && d.dy === Math.sign(to.y - from.y)
      )
    ] || 'down'
  );
}
