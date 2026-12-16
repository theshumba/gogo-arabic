// The counter is an optional trading game. The household only records
// completed sales. Hints, retries and matching words never affect lessons.
import { validLots } from './pickings.js';
import { counterPlate, cleanPlate } from './dishLabels.js';
import { homeCount } from './purchases.js';
import { byRecipe, recipes, seedBank } from './catalog.js';
import { counterPrice, recipeCost } from './cooking.js';
import { equivalents, foodGroup } from './nursery.js';
import { gain } from './workshop.js';

const stands = {
  Lunch: {
    categories: ['Hearth', 'Breakfast', 'Cold table'],
    requests: [
      'Carrot',
      'Fava bean',
      'Rice',
      'Tomato',
      'Lentil',
      'Potato',
      'Onion',
      'Wheat',
      'Bread',
      'Date',
      'Apple',
      'Honey',
      'Oil',
      'Flour',
      'Salt',
    ],
    fee: 6,
  },
  Bakery: {
    categories: ['Bakery', 'Dessert'],
    requests: [
      'Flour',
      'Apple',
      'Honey',
      'Wheat',
      'Onion',
      'Date',
      'Sugar',
      'Carrot',
      'Tomato',
      'Potato',
      'Lentil',
      'Rice',
      'Coffee',
      'Oil',
    ],
    fee: 7,
  },
  Drinks: {
    categories: ['Drinks'],
    requests: ['Date', 'Tea', 'Coffee', 'Apple', 'Honey', 'Sugar', 'Carrot', 'Salt'],
    fee: 5,
  },
};
export const standsToday = Object.keys(stands);

const uses = (recipe, word) =>
  Object.keys(recipe.ingredients).some((name) => foodGroup(name) === word);
export function dailyTicket(day, stand) {
  if (!standsToday.includes(stand) || !Number.isSafeInteger(day) || day < 1) return null;
  const { requests, categories, fee } = stands[stand];
  const index = (day - 1) % requests.length;
  const answer = requests[index];
  const options = [0, 1, 3, 5].map((j) => requests[(j + index) % requests.length]);
  const cut = (day + standsToday.indexOf(stand) * 3) % 4;
  const choices = [...options.slice(cut), ...options.slice(0, cut)];
  const eligible = (recipe) =>
    !!recipe && categories.includes(recipe.category) && uses(recipe, answer);
  return { stand, day, answer, choices, eligible, fee };
}
export function ticketMenu(farm, ticket) {
  const variants = equivalents(farm.crops);
  return recipes
    .filter(ticket.eligible)
    .map((recipe) => {
      const { short, charge } = recipeCost(farm.crops, recipe, '', variants);
      const shelf = Boolean(farm.dishes[recipe.name]);
      const rank = shelf ? 0 : short ? 4 : !charge ? 1 : charge <= farm.coins ? 2 : 3;
      return { recipe, charge, short, shelf, rank };
    })
    .sort(
      (a, b) =>
        a.rank - b.rank ||
        a.charge - b.charge ||
        Number(b.recipe.source === 'House') - Number(a.recipe.source === 'House') ||
        a.recipe.name.localeCompare(b.recipe.name)
    );
}
export function sideOptions(farm) {
  return Object.keys(farm.fresh || {}).filter(
    (name) => homeFood(name) && farm.fresh[name] > 0 && farm.crops[name] > 0
  );
}
const homeFood = (name) => Object.hasOwn(seedBank, name) || ['Honey', 'Egg', 'Milk'].includes(name);
export function markFresh(farm, name, amount) {
  if (!homeFood(name)) return;
  farm.fresh ||= {};
  gain(farm.fresh, name, amount);
}
export function settleHarvest(farm) {
  farm.fresh = Object.fromEntries(
    Object.entries(farm.fresh || {}).flatMap(([name, count]) => {
      const held = homeCount(farm, name),
        n = Math.min(count, held);
      return homeFood(name) && Number.isSafeInteger(n) && n > 0 ? [[name, n]] : [];
    })
  );
}
export function counterTotal(ticket, recipe, side, sidePrice = 0) {
  return (
    counterPrice(recipe) +
    ticket.fee +
    (side ? sidePrice + (foodGroup(side) === ticket.answer ? 5 : 2) : 0)
  );
}
export function extraSide(farm, side) {
  return side && farm.fresh?.[side]
    ? farm.pickings?.find((p) => p.name === side && p.day === farm.day && p.count > 0)
    : undefined;
}
export function tradeMeal(farm, act, price) {
  const { stand, day, answer, name, side } = act;
  const ticket = dailyTicket(day, stand);
  if (!ticket || day !== farm.day) return [null, 'Check today’s order.'];
  if (farm.receipts?.[stand]?.day === day)
    return [null, 'Already delivered. A new order arrives tomorrow.'];
  if (answer !== ticket.answer) return [null, 'Read the label again.'];
  if (!Object.hasOwn(byRecipe, name) || !ticket.eligible(byRecipe[name]))
    return [null, 'Find a dish that uses the requested ingredient.'];
  if (!(farm.dishes[name] > 0)) return [null, 'Cook this dish first.'];
  if (side && !sideOptions(farm).includes(side))
    return [null, 'Add a portion of today’s harvest or remove the side.'];
  const paid = counterTotal(ticket, byRecipe[name], side, side ? price(farm, side) : 0);
  const plate = counterPlate(farm, name);
  const portion = extraSide(farm, side);
  gain(farm.dishes, name, -1);
  if (side) {
    gain(farm.crops, side, -1);
    gain(farm.fresh, side, -1);
  }
  farm.receipts ||= {};
  farm.receipts[stand] = {
    day,
    name,
    paid,
    side: side || '',
    ...(plate ? { plate } : {}),
    ...(portion ? { picking: { ...portion, count: 1 } } : {}),
  };
  if (portion) portion.count--;
  farm.counterServed = (farm.counterServed || 0) + 1;
  farm.coins += paid;
  farm.sold++;
  return [farm, 'Delivered ' + name + (side ? ' with ' + side : '') + ' for ' + paid + ' coins.'];
}
export function restoreCounter(farm) {
  const tickets = {};
  for (const stand of standsToday) {
    const order = farm.receipts?.[stand];
    if (
      order?.day !== farm.day ||
      !Object.hasOwn(byRecipe, order.name) ||
      !Number.isSafeInteger(order.paid) ||
      order.paid < 1
    )
      continue;
    tickets[stand] = {
      day: order.day,
      name: order.name,
      paid: order.paid,
      side: homeFood(order.side) ? order.side : '',
    };
    const plate = cleanPlate(order.plate, order.day);
    if (plate?.name === order.name) tickets[stand].plate = plate;
    if (
      tickets[stand].side &&
      order.picking?.name === order.side &&
      order.picking?.day === order.day
    ) {
      const picking = validLots({
        crops: { [order.side]: 1 },
        day: order.day,
        pickings: [order.picking],
      })[0];
      if (picking) tickets[stand].picking = picking;
    }
  }
  farm.receipts = tickets;
  settleHarvest(farm);
}
