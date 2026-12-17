// The posted value of bought material never exceeds its current cost.
// Stamped and home-grown batches keep their origin until the handoff.
// Nothing changes hands when the player merely puts a packet on the scale.
import { WORDS } from '../../../data/opening/learning.js';
import { byRecipe, seedBank, materialPrices, pantryPrices } from '../../life/catalog.js';
import { counterPrice, groceryPrices } from '../../life/cooking.js';
import { inDemand, routeBoard } from '../../life/stallCalendar.js';
import { gain } from '../../life/workshop.js';
import { prices, wares } from '../../town/town.js';
import {
  drawFromHome,
  pantryBatches,
  frontLot,
  sourceKey,
  sourceText,
  takeFront,
} from '../labels.js';
export const goodsName = (item) => (typeof item === 'number' ? WORDS[wares[item]].en : item);
export const basePrice = (item) =>
  typeof item === 'number'
    ? prices[item]
    : (materialPrices[item] ?? seedBank[item]?.price ?? pantryPrices[item]);
function portionsFor(h, kind, name) {
  const bundle = { kind, name };
  const hot = inDemand(bundle, routeBoard(h.day)),
    recipe = byRecipe[name];
  const price = recipe ? counterPrice(recipe) : basePrice(name);
  const choices = [];
  function offer(lot, slot = -1) {
    if (!lot?.count) return;
    const from = slot >= 0 ? 4 : 3;
    const extra = Number(hot && !lot.bought);
    const value = lot.bought ? Math.min(groceryPrices[name], price) : price + extra;
    choices.push({
      key: JSON.stringify([kind, name, slot, sourceKey(lot)]),
      from,
      name,
      kind,
      slot,
      lot,
      value,
      extra,
      label:
        (slot >= 0 ? 'Tray ' + (slot + 1) : 'Home') +
        ' · ' +
        name +
        (sourceText(lot) ? ' · ' + sourceText(lot) : ''),
    });
  }
  for (const lot of pantryBatches(h.farm, kind, name)) offer(lot);
  h.market.trays.forEach((row, i) => {
    if (row.kind === kind && row.name === name) offer({ ...frontLot(row), count: row.count }, i);
  });
  return choices;
}
export function supplies(h, item) {
  const choices = [{ key: '', value: 0, extra: 0, from: 0, label: 'Use their stock' }];
  const name = goodsName(item),
    value = basePrice(item);
  if (Number.isInteger(item)) {
    if (h.town.inventory[item] > 0)
      choices.push({ key: 'bag-' + item, value, extra: 0, from: 1, item, label: 'Bag · ' + name });
  } else if (Object.hasOwn(materialPrices, item)) {
    if (h.farm.materials[item] > 0)
      choices.push({
        key: 'bench-' + item,
        value,
        extra: 0,
        from: 2,
        item,
        label: 'Workshop · ' + name,
      });
  } else choices.push(...portionsFor(h, 'crops', item));
  return choices;
}
export function lunches(h) {
  const stock = new Set(
    Object.keys(h.farm.dishes).filter((n) => h.farm.dishes[n] > 0 && Object.hasOwn(byRecipe, n))
  );
  for (const item of h.market.trays) if (item.kind === 'dishes') stock.add(item.name);
  return [
    { key: '', value: 0, extra: 0, from: 0, label: 'No meal' },
    ...[...stock].sort().flatMap((name) => portionsFor(h, 'dishes', name)),
  ];
}
export function handOver(next, choice) {
  switch (choice.from) {
    case 0:
      return true;
    case 1:
      if (!next.town.inventory[choice.item]) return false;
      next.town.inventory[choice.item]--;
      return true;
    case 2:
      if (!next.farm.materials[choice.item]) return false;
      gain(next.farm.materials, choice.item, -1);
      return true;
    case 3:
      return drawFromHome(next.farm, choice.kind, choice.name, choice.lot);
    case 4: {
      const tray = next.market.trays[choice.slot];
      if (
        !tray ||
        tray.name !== choice.name ||
        tray.kind !== choice.kind ||
        sourceKey(frontLot(tray)) !== sourceKey(choice.lot)
      )
        return false;
      takeFront(next.market.trays, choice.slot);
      return true;
    }
    default:
      return false;
  }
}
