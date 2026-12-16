// Rules for the four seven-day game seasons. All effects are expressed in
// game growth, yield or supplies, and take effect only on a household rest.
import { plots, seedBank } from './catalog.js';
import { adjacent, directionOf, nectarKinds } from './fieldwork.js';
import { gain } from './workshop.js';
import { markFresh } from './counter.js';
import { jarLabel, notePicking } from './pickings.js';
export const activeFields = plots.filter((p) => p !== 'Wilds');
export const pastureStock = ['Cow', 'Sheep', 'Hen'];
export const soilNotes = [
  'Spring · Give pulses a watered rest.',
  'Summer · Water a mulched bed.',
  'Autumn · Grow next to a compost bin or worm bed.',
  'Winter · Keep a growing crop under glass.',
];
export const honeySeason = ['Clover', 'Lavender', 'Sunflower', 'Herb'];
export const glassModes = ['Steady', 'Vent', 'Blanket'];
export function fasterGlass(sky, phase) {
  if (sky === 'Heat' || sky === 'Breeze') return 'Vent';
  if (phase === 3 || sky === 'Rain' || sky === 'Mist') return 'Blanket';
  return 'Steady';
}
const serves = (b, k, i) =>
  directionOf(b) === 'row' ? Math.floor(k / 5) === Math.floor(i / 5) : k % 5 === i % 5;
export function climate(f, place, i, sky, phase) {
  let guard = '',
    compost = false,
    fast = false;
  const choice = fasterGlass(sky, phase);
  for (const [k, b] of Object.entries(f[place])) {
    if (b.item === 'Greenhouse' && serves(b, +k, i) && b.mode === choice && choice !== 'Steady')
      fast = true;
    if (+k === i || !adjacent(+k, i)) continue;
    if (['Worm bed', 'Compost bin'].includes(b.item)) compost = true;
    if (['Herb border', 'Lavender border'].includes(b.item) && b.gathered !== f.day) guard = b.item;
  }
  return { guard, compost, fast };
}
export function soilBonus(c, state, phase) {
  if (c.topsoil || !c.crop || c.soil >= 3) return false;
  return !![seedBank[c.crop].family === 'Pulses', c.mulch, state.compost, state.protectedBed][
    phase
  ];
}
export const daysGrowth = (state) => (state.protectedBed ? (state.fast ? 3 : 2) : 1);
export function rainStores(f) {
  const list = [];
  for (const place of activeFields)
    for (const [i, c] of Object.entries(f[place]))
      if (c.item === 'Rain barrel' && c.charge > 0) list.push({ place, i: +i, c });
  return list;
}
export const waterReserve = (f) => rainStores(f).reduce((n, r) => n + r.c.charge, 0);
export function wateringBeds(grid, i) {
  return Object.entries(grid)
    .filter(([k, b]) => b.crop && serves(grid[i], +k, i) && b.soil < 3)
    .map(([, b]) => b);
}
export function collectLot(next, cell, place, i, origin) {
  const old = cell.output,
    amount = cell.lots?.[origin];
  if (cell.item !== 'Hive' || !nectarKinds.includes(origin) || !(amount > 0) || amount > old)
    return [null, 'Choose a filled comb.'];
  cell.output -= amount;
  const wax = Math.ceil(old / 2) - Math.ceil(cell.output / 2);
  gain(next.crops, 'Honey', amount);
  gain(next.harvested, 'Honey', amount);
  markFresh(next, 'Honey', amount);
  gain(next.blossoms, origin, amount);
  if (wax) gain(next.materials, 'Beeswax', wax);
  notePicking(next, 'Honey', amount, place, i, jarLabel(origin), origin);
  delete cell.lots[origin];
  if (!cell.output) delete cell.lots;
  return [
    next,
    'Jarred ' +
      amount +
      ' ' +
      origin.toLowerCase() +
      ' honey.' +
      (wax ? ' Also collected ' + wax + ' beeswax.' : ''),
  ];
}
export function alreadyCut(f, place, i) {
  return f[place]?.[i]?.rested === f.day || !!(f.mown?.day === f.day && f.mown?.[place] & (1 << i));
}
export function restoreSeason(f) {
  const count = (k, max) => Number.isSafeInteger(k) && k > 0 && k <= max;
  if (f.mown?.day !== f.day) delete f.mown;
  else
    f.mown = {
      day: f.day,
      ...Object.fromEntries(
        activeFields.flatMap((p) => (count(f.mown[p], (1 << 20) - 1) ? [[p, f.mown[p]]] : []))
      ),
    };
  for (const key of ['hay', 'mash']) if (!count(f[key], 999)) delete f[key];
  for (const place of activeFields)
    for (const b of Object.values(f[place])) {
      if (!count(b.charge, 3) || b.item !== 'Rain barrel') delete b.charge;
      if (!glassModes.includes(b.mode) || b.item !== 'Greenhouse') delete b.mode;
      if (b.vent !== true || b.mode !== 'Vent') delete b.vent;
      for (const k of ['rested', 'dressed']) if (!count(b[k], f.day)) delete b[k];
      for (const k of ['boost', 'paired', 'selected', 'thin', 'topsoil', 'careLot', 'cross'])
        if (b[k] !== true) delete b[k];
      if (b.item !== 'Irrigation') delete b.cross;
      if (b.item !== 'Orchard') {
        delete b.selected;
        delete b.paired;
        delete b.thin;
      }
    }
}
export const seasonActions = [
  'glassMode',
  'crossGate',
  'fertigate',
  'singleLot',
  'thin',
  'dryGrass',
  'millFeed',
  'feedRation',
  'brushHerd',
];
export function seasonAction(next, { place, i, type, name }) {
  const grid = next[place],
    b = grid?.[i],
    day = next.day;
  const no = (msg) => [null, msg],
    ok = (msg) => [next, msg];
  if (!activeFields.includes(place) || !b) return no('Choose a working plot.');
  if (type === 'glassMode' && b.item === 'Greenhouse' && glassModes.includes(name)) {
    if ((b.mode || 'Steady') === name) return no('Already set.');
    b.mode = name;
    if (name === 'Vent') b.vent = true;
    else delete b.vent;
    return ok(
      name === 'Vent'
        ? 'Vents open.'
        : name === 'Blanket'
          ? 'Night blanket fitted.'
          : 'Glasshouse closed.'
    );
  }
  if (type === 'crossGate' && b.item === 'Irrigation' && !b.cross) {
    const barrel = rainStores(next)[0];
    if (!barrel) return no('Save rain in a barrel first.');
    barrel.c.charge--;
    b.cross = true;
    return ok('Opened the second sluice for one rest.');
  }
  if (type === 'fertigate' && b.item === 'Irrigation' && b.dressed !== day) {
    const beds = wateringBeds(grid, i).filter((c) => c.dressed !== day);
    if (!beds.length) return no('Aim at a row or column with growing room in the soil.');
    if (!next.compost) return no('Bring compost first.');

    for (const c of beds) {
      c.dressed = day;
      c.soil++;
    }
    b.dressed = day;
    next.compost--;
    return ok('Enriched ' + beds.length + ' beds with one compost.');
  }
  if (type === 'singleLot') return collectLot(next, b, place, i, name);
  if (type === 'thin' && b.item === 'Orchard' && !b.output && !b.thin) {
    b.thin = true;
    return ok('Saving one selected fruit on the next rest. The rest will make compost.');
  }
  if (type === 'dryGrass' && b.item === 'Pasture grass' && !alreadyCut(next, place, i)) {
    if ((next.hay || 0) > 997) return no('Use the stored hay first.');
    b.rested = day;
    if (next.mown?.day !== day) next.mown = { day };
    next.mown[place] = (next.mown[place] || 0) | (1 << i);
    next.hay = (next.hay || 0) + 2;
    return ok('Cut 2 hay. This patch regrows tomorrow.');
  }
  if (type === 'millFeed' && ['Shelter', 'Hen', 'Cow', 'Sheep'].includes(b.item)) {
    if ((next.mash || 0) > 996) return no('Use the stored mix first.');
    if (!['Wheat', 'Barley', 'Oat'].includes(name) || !(next.crops[name] && next.crops.Carrot))
      return no('Bring one carrot and one grain.');
    gain(next.crops, name, -1);
    gain(next.crops, 'Carrot', -1);
    next.mash = (next.mash || 0) + 3;
    return ok('Prepared 3 feed portions.');
  }
  if (type === 'feedRation' && pastureStock.includes(b.item)) {
    if (b.fed) return no('Already fed.');
    const hay = name === 'Hay';
    if (hay && b.item === 'Hen') return no('Choose grain or mixed feed for the hen.');
    if (!['Hay', 'Mix'].includes(name)) return no('Choose a feed.');
    const key = hay ? 'hay' : 'mash';
    if (!next[key]) return no('Prepare feed at a shelter or cut grass.');
    next[key]--;
    b.fed = true;
    if (!hay) b.boost = true;
    return ok(
      'Fed ' +
        b.item.toLowerCase() +
        ' from storage.' +
        (hay ? '' : ' A groomed animal with a trough and shelter earns an extra portion.')
    );
  }
  if (type === 'brushHerd' && b.item === 'Shelter') {
    const herd = Object.values(grid).filter(
      (c) => pastureStock.includes(c.item) && c.brushed !== day
    );
    if (!herd.length) return no('Brushing is done here.');
    for (const c of herd) c.brushed = day;
    return ok('Groomed ' + herd.length + ' at the shelter.');
  }
  return no('Choose an available job.');
}
