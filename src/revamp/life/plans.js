import {
  byRecipe,
  seedBank,
  designFor,
  findPiece,
  plots,
  plotLabels,
  materialPrices,
} from './catalog.js';
import { livestock, flowers, forageAt, goods, ready } from './gardens.js';
import { difference, tasks, covers } from './workshop.js';
import { foodGroup } from './nursery.js';
import { groceryPrices, recipeCost } from './cooking.js';

export function targetInfo(pin) {
  if (!pin || typeof pin.name !== 'string') return null;
  const name = pin.name;
  if (pin.kind === 'dish' && Object.hasOwn(byRecipe, name)) {
    return { name, need: byRecipe[name].ingredients, to: ['Kitchen', 'Cookbook', null, name] };
  }
  if (pin.kind === 'piece') {
    const piece = findPiece(name);
    if (piece)
      return {
        name: piece.shape,
        need: designFor(piece.s).cost,
        to: [
          'Workshop',
          designFor(piece.s).main ? 'Room sets' : designFor(piece.s).plan ? 'Joinery' : 'Furniture',
          null,
          name,
        ],
      };
  }
  return null;
}

function supplier(farm, place, i) {
  const cell = farm[place][i];
  if (place === 'Wilds') {
    const source = forageAt(cell, farm.day);
    if (source && !source.taken)
      return { items: Object.keys(source.reward), action: 'Gather at ' + cell.item };
  } else if (cell.crop)
    return {
      items: [cell.crop],
      action: ready(cell) ? 'Harvest' : cell.pest ? 'Clear pests' : 'Tend crop',
      waiting: !ready(cell),
    };
  else if (cell.item === 'Hive' || cell.item === 'Orchard' || livestock[cell.item]) {
    return {
      items: [goods(cell), ...(cell.item === 'Hive' ? ['Beeswax'] : [])],
      action: cell.output ? 'Collect' : 'Tend ' + cell.item.toLowerCase(),
      waiting: !cell.output,
    };
  } else if (flowers[cell.item] && cell.gathered !== farm.day) {
    return {
      items: [
        'Petals',
        ...({ 'Herb border': ['Mint'], Sunflowers: ['Sunflower seed'] }[cell.item] || []),
      ],
      action: 'Gather',
    };
  }
  return null;
}

// Prefer a ready harvest, a wild food or a workshop job that can be finished
// now. A player can also tend, plant or pay for just the missing quantity.
export function sources(farm, name, amount) {
  const locations = [];
  for (const place of plots)
    for (const i of Object.keys(farm[place])) {
      const found = supplier(farm, place, +i);
      if (found?.items.some((item) => item === name || foodGroup(item) === name))
        locations.push({
          label: found.action + ' · ' + plotLabels[place] + ' ' + (+i + 1),
          to: [place, 'Collect', +i],
          waiting: found.waiting,
        });
    }
  const job = tasks.find((t) => t.makes[name] || t.produce[name]);
  if (job) {
    const enough = covers(farm.crops, job.food) && covers(farm.materials, job.uses);
    locations.push({
      label: job.name + ' · Workshop',
      to: ['Workshop', 'Make supplies', null, job.name],
      waiting: !enough,
    });
  }
  const free = Array.from({ length: 20 }, (_, i) => i).find((i) => !farm.Garden[i]);
  if (seedBank[name] && free !== undefined)
    locations.push({
      label: 'Plant ' + name.toLowerCase(),
      to: ['Garden', 'Plant', free, name],
      waiting: true,
    });
  const available = locations.find((loc) => !loc.waiting);
  const pending = locations.find((loc) => loc.waiting);
  const unit = materialPrices[name] || groceryPrices[name];
  return { available, pending, cost: unit ? unit * amount : 0 };
}

export function projectInfo(farm) {
  const target = targetInfo(farm.project);
  if (!target) return null;
  const cupboard = farm.project.kind === 'dish' ? farm.crops : farm.materials;
  const missing =
    farm.project.kind === 'dish'
      ? recipeCost(cupboard, byRecipe[target.name]).missing
      : difference(cupboard, target.need);
  return { ...target, missing };
}
