import { it, expect } from 'vitest';
import {
  standsToday,
  dailyTicket,
  ticketMenu,
  tradeMeal,
  restoreCounter,
  settleHarvest,
  markFresh,
  sideOptions,
  counterTotal,
} from './counter.js';
import { newFarm, price, step } from './farm.js';
import { byRecipe, kitchenWords, recipes } from './catalog.js';
import { counterPrice } from './cooking.js';

it('uses four different word book choices and makes each day’s label achievable', () => {
  for (const stand of standsToday)
    for (let day = 1; day <= 28; day++) {
      const ticket = dailyTicket(day, stand);
      expect(ticket.choices).toContain(ticket.answer);
      expect(new Set(ticket.choices.map((name) => kitchenWords[name])).size).toBe(4);
      for (const name of ticket.choices) expect(kitchenWords[name]).toBeTruthy();
      expect(recipes.some(ticket.eligible), ticket.answer).toBe(true);
    }
});
it('lets a starter cook for the first ticket with no required shopping', () => {
  const ticket = dailyTicket(1, 'Lunch');
  const f = newFarm();
  const { recipe, charge, short } = ticketMenu(f, ticket)[0];
  expect(recipe.name).toBe('Carrot and tomato soup');
  expect(charge + short).toEqual(0);
  const [cooked] = step(f, { type: 'cook', recipe });
  expect(ticketMenu(cooked, ticket)[0].shelf).toBe(true);
  const act = { type: 'tradeMeal', stand: 'Lunch', name: recipe.name, day: 1, answer: 'Carrot' };
  const check = structuredClone(cooked);
  for (const bad of [
    { ...act, day: 2 },
    { ...act, stand: 'none' },
    { ...act, answer: 'Potato' },
    { ...act, side: 'Carrot' },
    { ...act, name: 'Wheat loaf' },
  ]) {
    expect(tradeMeal(cooked, bad, price)[0]).toBeNull();
    expect(cooked).toEqual(check);
  }
  markFresh(cooked, 'Carrot', 1);
  expect(counterTotal(ticket, recipe, 'Carrot', price(cooked, 'Carrot'))).toBe(
    counterPrice(recipe) + ticket.fee + price(cooked, 'Carrot') + 5
  );
  const payout = counterTotal(ticket, recipe, 'Carrot', price(cooked, 'Carrot'));
  const [sold] = tradeMeal(cooked, { ...act, side: 'Carrot' }, price);
  expect(sold.coins).toBe(check.coins + payout);
  expect(sold.orders).toBe(0);
  expect(sold.sold).toBe(1);
  expect(sold.counterServed).toBe(1);
  expect(sold.dishes[recipe.name]).toBeUndefined();
  expect(sold.fresh.Carrot).toBeUndefined();
  sold.dishes[recipe.name] = 1;
  expect(tradeMeal(sold, act, price)[0]).toBeNull();
  expect(sold.dishes[recipe.name]).toBe(1);
});
it('only offers edible portions still in stock and removes invalid receipts', () => {
  const farm = newFarm();
  markFresh(farm, 'Wool', 1);
  markFresh(farm, 'Date', 8);
  farm.fresh.invalid = 1;
  settleHarvest(farm);
  expect(farm.fresh).toEqual({ Date: 2 });
  expect(sideOptions(farm)).toEqual(['Date']);
  delete farm.crops.Date;
  farm.receipts = {
    Lunch: { day: 1, name: 'x', paid: 8 },
    Drinks: { day: 1, name: byRecipe['Date cooler'].name, paid: 12 },
    Bakery: { day: 2, name: 'Wheat loaf', paid: 11 },
  };
  restoreCounter(farm);
  expect(farm.fresh).toEqual({});
  expect(Object.keys(farm.receipts)).toEqual(['Drinks']);
});
