// A plate is a note attached to an existing serving, never extra food.
// Serving by name takes the newest one. A counter sale uses older portions
// first, so trimming to current stock is sufficient in every other shop.
import { byRecipe } from './catalog.js';
import { foodGroup } from './nursery.js';
import { validLots, fromCrop } from './pickings.js';
import { batchKey } from './dayMarket.js';
const limit = 100;
const styles = [
  'Kitchen',
  'Kitchen round',
  'Hearth',
  'Pastry board',
  'Measured pour',
  'Window kitchen',
];
const validDay = (n, last) => Number.isSafeInteger(n) && n > 0 && n <= last;
export function pantryLots(farm, need) {
  const seen = new Set();
  return (farm.pickings || []).filter((p) => {
    if (!need[p.name] || !p.count || !farm.crops[p.name] || seen.has(batchKey(p))) return false;
    seen.add(batchKey(p));
    return true;
  });
}
export function pickLot(farm, recipe, need, label, preferred) {
  const candidates = pantryLots(farm, need);
  return (
    candidates.find((p) => batchKey(p) === label) ||
    candidates.find((p) => p.name === preferred) ||
    candidates.find(
      (p) => p.name === recipe.ingredient || foodGroup(p.name) === recipe.ingredient
    ) ||
    candidates[0]
  );
}
export function plateDish(farm, recipe, need, act) {
  const source = pickLot(farm, recipe, need, act.label, act.preferred);
  const style = act.supper
    ? styles[5]
    : act.prep
      ? recipe.category === 'Bakery'
        ? styles[3]
        : styles[4]
      : act.stove
        ? styles[2]
        : act.round
          ? styles[1]
          : styles[0];
  const plate = { name: recipe.name, day: farm.day, style };
  if (source) {
    plate.picking = { ...source, count: 1 };
    // The ordinary recipe transfer below still removes the actual quantity.
    source.count--;
    // This fresh portion now belongs to the plate, even when the same
    // ingredient is also in the cupboard from an earlier day.
    if (source.day === farm.day && farm.fresh?.[source.name]) farm.fresh[source.name]--;
  }
  farm.plates ||= [];
  farm.plates.unshift(plate);
  if (farm.plates.length > limit) farm.plates.length = limit;
}
export function counterPlate(farm, name) {
  const labels = (farm.plates || []).filter((p) => p.name === name);
  return farm.dishes[name] && labels.length === farm.dishes[name] ? labels.at(-1) : undefined;
}
export function latestPlate(farm, name) {
  return farm.dishes[name] ? farm.plates?.find((p) => p.name === name) : undefined;
}
export function servePlate(farm, name) {
  const index = farm.plates?.findIndex((p) => p.name === name) ?? -1;
  if (index >= 0) farm.lastMeal.plate = farm.plates.splice(index, 1)[0];
}
export function plateSummary(plate) {
  if (!plate) return '';
  const p = plate.picking;
  return (
    plate.style +
    ' · Day ' +
    plate.day +
    (p
      ? ' · ' +
        fromCrop(p) +
        ' · ' +
        p.label +
        ' · ' +
        p.place +
        ' ' +
        (p.i + 1) +
        ' · Picked day ' +
        p.day
      : '')
  );
}
export function cleanPlate(plate, day) {
  if (
    !plate ||
    typeof plate.name !== 'string' ||
    !Object.hasOwn(byRecipe, plate.name) ||
    !validDay(plate.day, day) ||
    !styles.includes(plate.style)
  )
    return null;
  const { name, style } = plate,
    recipe = byRecipe[name];
  if (
    (style === styles[3] && recipe.category !== 'Bakery') ||
    (style === styles[4] && recipe.category !== 'Drinks')
  )
    return null;
  const result = { name, day: plate.day, style },
    p = plate.picking;
  if (
    p &&
    typeof p.name === 'string' &&
    (Object.hasOwn(recipe.ingredients, p.name) ||
      Object.hasOwn(recipe.ingredients, foodGroup(p.name)))
  ) {
    const source = validLots({ crops: { [p.name]: 1 }, day: plate.day, pickings: [p] })[0];
    if (source) result.picking = source;
  }
  return result;
}
export function attachedPlate(meal) {
  const plate = cleanPlate(meal?.plate, meal?.day);
  return plate && plate.name === meal.name ? { plate } : {};
}
export function settlePlates(farm, restore = false) {
  if (farm.plates === undefined) return;
  const left = { ...farm.dishes };
  const list = Array.isArray(farm.plates) ? farm.plates.slice(0, limit) : [];
  farm.plates = (restore ? list.map((p) => cleanPlate(p, farm.day)) : list).filter((p) => {
    if (!p || !(left[p.name] > 0)) return false;
    left[p.name]--;
    return true;
  });
}
