import { it, expect } from 'vitest';
import { newFarm, step, normalizeFarm, growth, ready } from './farm.js';
import { allSeeds, recipes, nursery, seedBank } from './catalog.js';
import { recipeCost } from './cooking.js';
import { foodGroup, portion } from './nursery.js';
import { fieldSummary, orchardFruit, plant } from './gardens.js';
import { partnerAt } from './fieldwork.js';

const action = (f, type, i = 8, name = '', place = 'Garden') =>
  step(f, { type, i, name, place })[0];
const rest = (f) => action(f, 'day');
it('grows every named nursery selection and records its actual use in the pantry', () => {
  expect(new Set(allSeeds.map((r) => r.name)).size).toBe(allSeeds.length);
  expect(nursery.length).toBe(224);
  expect(new Set(nursery.map((r) => r.base)).size).toBe(33);
  for (const seed of nursery) {
    let f = action(newFarm(), 'put', 8, seed.name);
    f.coins = 100;
    f.crops = {};
    expect(foodGroup(seed.name)).toBe(seed.base);
    expect(growth(f, 8).protectedBed).toBe(true);
    for (let i = 0; i < Math.ceil(seed.days / 2); i++) f = rest(f);
    expect(ready(f.Garden[8]), seed.name).toBe(true);
    f = action(f, 'care');
    const r = recipes.find((r) => r.ingredient === seed.base);
    const need = recipeCost(f.crops, r);
    expect(need.short, seed.name).toBe(0);
    expect(need.swaps[seed.name]).toBe(r.ingredients[seed.base]);
    expect(recipeCost(f.crops, r, 'Exact stock').short).toBeGreaterThan(0);
    const next = step(f, { type: 'cook', recipe: r, groceries: true })[0];
    expect(next.crops[seed.name]).toBe(f.crops[seed.name] - r.ingredients[seed.base]);
    expect(next.dishes[r.name]).toBe(1);
  }
});
it('reserves specific ingredients before substitution and preserves stock on rejection', () => {
  const ask = { Tomato: 2, 'Roma tomato': 1 },
    held = { 'Roma tomato': 1, 'Early Girl tomato': 1 };
  expect(portion(held, ask, 'Roma tomato').need).toEqual({ ...held, Tomato: 1 });
  expect(portion({ ...held, Tomato: 2 }, ask, 'Early Girl tomato').need).toEqual({
    ...held,
    Tomato: 1,
  });
  const f = newFarm();
  f.orders = 1;
  f.crops = { ...held };
  expect(action(f, 'order', 0, 'Carrot')).toBe(f);
  expect(action(f, 'order', 0, 'Early Girl tomato').crops).toEqual({ 'Roma tomato': 1 });
});
it('moves greenhouse and water coverage between rows and columns, with no diagonal spill', () => {
  const f = newFarm();
  expect(growth(f, 8)).toMatchObject({ irrigated: true, protectedBed: true });
  const next = action(action(f, 'axis', 6, 'column'), 'axis', 18, 'row');
  expect(growth(next, 8)).toMatchObject({ irrigated: false, protectedBed: false });
  expect(growth(next, 16)).toMatchObject({ irrigated: true, protectedBed: true });
  expect(growth(next, 12).irrigated).toBe(false);
  expect(action(next, 'axis', 6, 'invalid')).toBe(next);
  expect(action(next, 'axis', 6, 'column')).toBe(next);
  expect(f.Garden[6].axis).toBeUndefined();
  expect(rest(action(f, 'put', 8, 'Early Girl tomato')).Garden[8]).toMatchObject({
    age: 2,
    bonus: true,
  });
});
it('holds exactly one extra watering and prevents an expected pest day', () => {
  const f = newFarm();
  f.day = 3;
  f.Garden = { 13: plant('Apple') };
  const padded = action(f, 'wrap', 13, 'mulch');
  const first = rest(padded),
    second = rest(first),
    third = rest(second);
  expect([first, second, third].map((f) => f.Garden[13].age)).toEqual([1, 2, 2]);
  expect(padded.materials.Fibre).toBe(f.materials.Fibre - 1);
  f.day = 5;
  f.Garden = { 10: plant('Apple') };
  expect(fieldSummary(f, 'Garden', 'Pests').danger).toEqual([10]);
  const pests = rest(f);
  expect(pests.Garden[10].pest).toBe(true);
  expect(action(pests, 'clearPests').Garden[10]).toMatchObject({ pest: false, wet: true });
  const protectedFarm = action(f, 'wrap', 10, 'screen');
  expect(rest(protectedFarm).Garden[10].pest).toBe(false);
  expect(action(protectedFarm, 'wrap', 10, 'screen')).toBe(protectedFarm);
});
it('gives different soil to repeated, rotated and nitrogen-fixing beds', () => {
  const f = newFarm();
  f.Garden = { 8: plant('Lentil', seedBank.Lentil.days), 9: plant('Tomato', seedBank.Tomato.days) };
  const bulk = action(f, 'gatherField');
  expect(bulk).toEqual(action(action(f, 'care', 8), 'care', 9));
  expect(action(bulk, 'put', 8, 'Lentil').Garden[8].soil).toBe(1);
  expect(action(bulk, 'put', 8, 'Carrot').Garden[8].soil).toBe(3);
  expect(action(bulk, 'put', 9, 'Carrot').Garden[9].soil).toBe(2);
  expect(action(bulk, 'gatherField')).toBe(bulk);
});
it('rewards a trellised orchard with water and a different adjacent cultivar', () => {
  const f = newFarm();
  f.Garden = {
    0: { item: 'Orchard' },
    1: { item: 'Orchard', tree: 'Medjool date' },
    2: { item: 'Irrigation' },
  };
  expect(partnerAt(f.Garden, 1)).toBe('Date');
  const next = action(f, 'train', 1);
  expect(next.materials.Reed).toBe(f.materials.Reed - 2);
  expect(rest(next).Garden[1].output).toBe(3);
  expect(rest(action(next, 'axis', 2, 'column')).Garden[1].output).toBe(1);
  expect(action(rest(next), 'graft', 1, 'Apple').Garden[1].tree).toBe('Medjool date');
  expect(orchardFruit.length).toBeGreaterThan(100);
  for (const name of orchardFruit) expect(action(next, 'graft', 1, name).Garden[1].tree).toBe(name);
});
it('tracks origins in a mixed hive and skips flowers cut today', () => {
  const apiary = (f, type, i = 1, name = '') => action(f, type, i, name, 'Apiary');
  const f = apiary(apiary(newFarm(), 'nectar', 1, 'Lavender'), 'brush');
  const first = rest(f);
  expect(first.Apiary[1].lots).toEqual({ Lavender: 2 });
  const second = rest(apiary(first, 'snip', 2));
  expect(second.Apiary[1].lots).toEqual({ Lavender: 2, Rose: 1 });
  const reloaded = normalizeFarm(JSON.parse(JSON.stringify(second)));
  expect(reloaded.Apiary[1].lots).toEqual(second.Apiary[1].lots);
  const gathered = apiary(reloaded, 'care');
  expect(gathered.blossoms).toEqual({ Lavender: 2, Rose: 1 });
  expect(gathered.crops.Honey).toBe(3);
  expect(gathered.materials.Beeswax).toBe(f.materials.Beeswax + 2);
  expect(apiary(gathered, 'care')).toBe(gathered);
});
