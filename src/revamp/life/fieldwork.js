import { seedBank, outdoors, plots } from './catalog.js';
import { gain } from './workshop.js';
import { foodGroup } from './nursery.js';

export const adjacent = (a, b) =>
  Math.abs((a % 5) - (b % 5)) + Math.abs(Math.floor(a / 5) - Math.floor(b / 5)) <= 1;
const line = (a, b, axis) =>
  axis === 'column' ? a % 5 === b % 5 : Math.floor(a / 5) === Math.floor(b / 5);

export function watering(grid, i) {
  let row = false,
    column = false,
    protectedBed = false,
    shade = false,
    barrel = false;
  for (const [k, b] of Object.entries(grid)) {
    if (b.item === 'Irrigation' && b.cross) {
      if (line(+k, i, 'column')) column = true;
      if (line(+k, i, 'row')) row = true;
    }
    if (b.item === 'Irrigation' && line(+k, i, b.axis)) {
      if (b.axis === 'column') column = true;
      else row = true;
    }
    if (b.item === 'Rain barrel' && adjacent(+k, i)) barrel = true;
    if (b.item === 'Greenhouse' && line(+k, i, b.axis || 'column')) protectedBed = true;
    if (b.item === 'Shade net' && line(+k, i, b.axis)) shade = true;
  }
  return {
    row,
    column,
    protectedBed,
    covered: shade || protectedBed,
    irrigated: row || column || barrel,
  };
}

export const nextSoil = (farm, place, i, name) => {
  const last = farm.rotation?.[place]?.[i],
    family = seedBank[name]?.family;
  if (!last || !family || family === last) return 1;
  return last === 'Pulses' ? 3 : 2;
};
export const rotationAt = (farm, place, i) => farm.rotation?.[place]?.[i];
export function rememberBed(farm, place, i, crop) {
  if (!farm.rotation) farm.rotation = {};
  if (!farm.rotation[place]) farm.rotation[place] = {};
  farm.rotation[place][i] = seedBank[crop].family;
}
export const nectarKinds = [
  'Rose',
  'Clover',
  'Wildflower',
  'Herb',
  'Lavender',
  'Sunflower',
  'Orchard',
];
export function blooms(grid, i, flowers, day) {
  const local = [],
    far = [];
  for (const [k, b] of Object.entries(grid)) {
    const source = flowers[b.item];
    if (!source || b.gathered === day) continue;
    const options = adjacent(+k, i) ? local : far;
    if (!options.includes(source)) options.push(source);
  }
  const sources = [...local, ...far];
  if (Object.values(grid).some((b) => b.crop || b.item === 'Orchard')) sources.push('Orchard');
  return [...new Set(sources)];
}
export function addHoney(c, origin, amount) {
  if (!c.lots) c.lots = c.output ? { [c.nectar || 'Wildflower']: c.output } : {};
  const n = Math.max(0, Math.min(amount, 4 - (c.output || 0)));
  if (!n) return 0;
  c.nectar = origin;
  gain(c.lots, origin, n);
  c.output = (c.output || 0) + n;
  return n;
}
export function pestRisk(b, i, day, state) {
  if (state.protectedBed || b.screen || state.guard) return false;
  return (day + i) % 9 === 0 || (!state.shaded && (day + i) % 3 === 0);
}
// One fruiting branch can be trained across the frame. A different variety
// of the same fruit on an adjoining tree rewards a mixed row.
export function partnerAt(grid, i) {
  const c = grid[i];
  if (c?.item !== 'Orchard') return null;
  const name = c.tree || 'Date';
  const match = Object.entries(grid).find(
    ([k, cell]) =>
      cell.item === 'Orchard' &&
      adjacent(i, +k) &&
      (cell.tree || 'Date') !== name &&
      foodGroup(cell.tree || 'Date') === foodGroup(name)
  );
  return match ? match[1].tree || 'Date' : null;
}
export function orchardYield(cell, state, fruit, season, partner, rain) {
  const inSeason = fruit.season === season;
  const supported = cell.trellis && (state.irrigated || rain);
  return (
    1 +
    (inSeason && state.pollinated ? 1 : 0) +
    (supported || state.carried ? 1 : 0) +
    (supported && partner ? 1 : 0)
  );
}
export const axisType = (item) => ['Greenhouse', 'Irrigation', 'Shade net'].includes(item);
export const directionOf = (cell) => cell.axis || (cell.item === 'Greenhouse' ? 'column' : 'row');
export function restoreFields(farm) {
  const rotation = {};
  const families = new Set(Object.values(seedBank).map((seed) => seed.family));
  for (const place of plots) {
    if (!outdoors(place) || place === 'Wilds') continue;
    for (let i = 0; i < 20; i++) {
      const name = farm.rotation?.[place]?.[i];
      if (families.has(name)) (rotation[place] ||= {})[i] = name;
      const c = farm[place][i];
      if (!c) continue;
      if (!['row', 'column'].includes(c.axis) || !axisType(c.item)) delete c.axis;
      if (!nectarKinds.includes(c.flower)) delete c.flower;
      if (!nectarKinds.includes(c.nectar)) delete c.nectar;
      if (!c.mulch || c.storedWater !== true) delete c.storedWater;
      if (c.lots) {
        let total = 0;
        for (const [name, count] of Object.entries(c.lots)) {
          if (!nectarKinds.includes(name) || !Number.isInteger(count) || count < 1) {
            total = -1;
            break;
          }
          total += count;
        }
        if (c.item !== 'Hive' || !total || total !== c.output || total > 4) delete c.lots;
      }
      for (const key of ['bonus', 'screen', 'mulch', 'trellis']) if (c[key] !== true) delete c[key];
    }
  }
  farm.rotation = rotation;
}
export function fieldAction(next, c, act, state) {
  const { type, name } = act;
  if (type === 'axis' && axisType(c.item) && ['row', 'column'].includes(name)) {
    if (directionOf(c) === name) return [null, 'Already facing that way.'];
    c.axis = name;
    return [next, c.item + ' now serves this ' + name + '.'];
  }
  if (
    type === 'nectar' &&
    c.item === 'Hive' &&
    (name === 'Nearest' || state.bloom.includes(name))
  ) {
    if (name === 'Nearest') delete c.flower;
    else c.flower = name;
    return [next, 'Next honey · ' + (c.flower || 'nearest flowers') + '.'];
  }
  if (type === 'train' && c.item === 'Orchard' && !c.trellis) {
    if (!(next.materials.Reed >= 2)) return [null, 'Gather two reeds first.'];
    gain(next.materials, 'Reed', -2);
    c.trellis = true;
    return [next, 'The frame is up. Run a water channel here for more fruit.'];
  }
  if (type === 'wrap' && c.crop && ['screen', 'mulch'].includes(name) && !c[name]) {
    const material = name === 'screen' ? 'Reed' : 'Fibre';
    if (!(next.materials[material] >= 1)) return [null, 'Gather one ' + material + '.'];
    gain(next.materials, material, -1);
    c[name] = true;
    if (name === 'screen') c.pest = false;
    return [
      next,
      name === 'screen'
        ? 'Pests cleared and a screen fitted.'
        : 'Mulch stores water for the next dry day.',
    ];
  }
  return [null, 'Choose a bed or a station.'];
}
