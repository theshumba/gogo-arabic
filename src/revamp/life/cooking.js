import { finishWindow, servedWindow } from './windowLedger.js';
import { solvedPrep } from './trayWork.js';
import { finishPrep } from './prepBook.js';
import { plateDish, servePlate, pickLot } from './dishLabels.js';
import { batchKey } from './dayMarket.js';
import { solvedKnobs } from './hearth.js';
import { equivalents, portion } from './nursery.js';
import { bonus } from '../progress/trades.js';
import {
  recipes,
  seedBank,
  byRecipe,
  pantryPrices,
  roomNames,
  findPiece,
  designFor,
  roomLabels,
} from './catalog.js';
import { sequence } from './cuisine.js';
import { bill, difference, gain, transfer } from './workshop.js';

// The farm counter pays less than the grocery cart charges. A cook brings
// the main ingredient and can ask the shop for just the missing side items.
export const groceryPrices = {
  ...pantryPrices,
  ...Object.fromEntries(Object.values(seedBank).map((c) => [c.name, c.price + 3])),
};
export function recipeCost(crops, recipe, preferred = '', available = equivalents(crops)) {
  const { need, swaps } = portion(
    crops,
    recipe.ingredients,
    preferred,
    preferred === 'Exact stock' ? new Map() : available
  );
  const missing = difference(crops, need);
  const short = missing[recipe.ingredient] || 0;
  return { need, swaps, missing, short, charge: bill(missing, groceryPrices) };
}

export const houseMenu = recipes.filter((r) => r.source === 'House');
export const cookbookList = [
  ...houseMenu,
  ...recipes.filter((r) => r.source === 'Seasonal'),
  ...recipes.filter((r) => r.source === 'Simple'),
];
export const recipeTitle = (recipe) => (typeof recipe === 'string' ? recipe : recipe?.name);
export const counterPrice = (recipe) => recipe.value + 3;
export const isAvailable = (farm, r) => !recipeCost(farm.crops, r).short;

// Each cook gets the real sequence, presented as unordered cards. A missed
// step can be corrected without taking food from the cupboard. Nothing is
// consumed until the finished dish is served.
export function kitchenRound(recipe) {
  const order = sequence(recipe.method);
  const seed = Array.from(recipe.name).reduce((sum, s) => sum + s.charCodeAt(0), 0);
  const options = [
    [2, 0, 3, 1],
    [1, 3, 2, 0],
    [3, 1, 0, 2],
    [1, 2, 3, 0],
    [3, 2, 1, 0],
    [2, 3, 0, 1],
  ][seed % 6].map((k) => order[k]);
  return { meal: recipe.name, order, options, done: [], hint: '', corrected: 0 };
}
export function tryCard(round, card) {
  if (!round.options.includes(card) || round.done.includes(card)) return round;
  const expected = round.order[round.done.length];
  if (card !== expected)
    return {
      ...round,
      hint: 'Before that, ' + expected.toLowerCase() + '.',
      corrected: round.corrected + 1,
    };
  return { ...round, done: [...round.done, card], hint: '' };
}
export function completeRound(recipe, round) {
  const order = sequence(recipe.method);
  return (
    round?.meal === recipe.name &&
    round.done?.length === order.length &&
    order.every((name, k) => name === round.done[k])
  );
}
export function cook(next, act) {
  const recipe = byRecipe[recipeTitle(act.recipe)];
  if (!recipe?.ingredients) return [null, 'Choose a recipe.'];
  const { need, missing, short, charge } = recipeCost(next.crops, recipe, act.preferred);
  if (short) return [null, 'Bring ' + short + ' more ' + recipe.ingredient + ' first.'];
  if (charge && (act.groceries === false || (!act.groceries && recipe.source !== 'Simple')))
    return [null, 'Some side ingredients are missing.'];
  if (charge > next.coins) return [null, 'Sell a harvest for pantry supplies.'];
  if (act.round && !completeRound(recipe, act.round))
    return [null, 'Complete all four kitchen steps.'];
  if (act.stove && (act.round || !solvedKnobs(recipe, act.stove)))
    return [null, 'Finish the three station steps.'];
  if (act.prep && (act.stove || act.round || !solvedPrep(recipe, act.prep)))
    return [null, 'Finish the whole board first.'];
  if (
    act.supper !== undefined &&
    (act.stove || act.round || act.prep || !servedWindow(next, recipe, act.supper))
  )
    return [null, 'Finish supper by the window first.'];
  if (act.label) {
    const p = pickLot(next, recipe, need, act.label, act.preferred);
    if (!p || batchKey(p) !== act.label) return [null, 'Choose a harvest still on the shelf.'];
  }
  plateDish(next, recipe, need, act);
  transfer(next.crops, missing);
  transfer(next.crops, need, -1);
  next.coins -= charge;
  gain(next.dishes, recipe.name);
  next.found[recipe.name] = true;
  gain(next.prepared, recipe.name);
  if (act.stove || act.round || act.prep || act.supper) {
    if (act.supper) finishWindow(next, recipe);
    else if (act.prep) finishPrep(next, recipe, act.prep.moves);
    else if (act.stove) {
      next.stoveBests ||= {};
      next.stoveBests[recipe.name] = Math.min(
        next.stoveBests[recipe.name] || Infinity,
        act.stove.moves.length
      );
    } else gain(next.mastered, recipe.name);
    const scraps = 1 + bonus(act.perks?.kitchenScraps);
    next.compost += scraps;
    return [
      next,
      'Finished ' +
        recipe.name +
        '. The scraps made ' +
        (scraps === 1 ? 'one' : scraps) +
        ' compost.',
    ];
  }
  return [next, recipe.name + ' is ready to serve or sell.'];
}
export function servingPlaces(farm, preferred) {
  const available = [];
  for (const place of ['Hearth', ...roomNames.filter((n) => n !== 'Hearth')]) {
    for (const [i, cell] of Object.entries(farm[place])) {
      const piece = findPiece(cell.item);
      if (!piece) continue;
      const spec = designFor(piece.s);
      if (!spec.slots || !['tea', 'serve'].includes(spec.use)) continue;
      const target = {
        place,
        i: +i,
        label: roomLabels[place] + ' · ' + spec.shape + ' · ' + (+i + 1),
      };
      if (preferred?.place === place && preferred.i === +i) available.unshift(target);
      else available.push(target);
    }
  }
  return available;
}
export function offer(next, name, preferred) {
  if (!next.dishes[name] || !byRecipe[name]) return [null, 'Choose a dish from your pantry.'];
  gain(next.dishes, name, -1);
  gain(next.served, name);
  const spot = servingPlaces(next, preferred)[0];
  next.lastMeal = { name, day: next.day, ...(spot ? { place: spot.place, i: spot.i } : {}) };
  servePlate(next, name);
  return [next, 'Set the table for ' + name + '.'];
}
