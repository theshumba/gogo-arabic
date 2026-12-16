import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { newFarm, step, key as farmKey } from '../life/farm.js';
import { initial, nextDay, visit, trade, key as townKey } from '../town/town.js';
import {
  bookKey,
  decodeHousehold,
  readHousehold,
  joinHousehold,
  saveHousehold,
  updateHousehold,
} from './ledger.js';
import {
  stock,
  reprice,
  signFor,
  ringUp,
  customer,
  priceTag,
  companies,
  quote,
  supply,
  share,
  marketDrafts,
  readMarket,
} from './market.js';
import { supperProgress } from '../story/supper.js';
import { byRecipe } from '../life/catalog.js';
function storage() {
  const slots = new Map();
  return { getItem: (k) => slots.get(k) ?? null, setItem: (k, v) => slots.set(k, v) };
}
it('combines balances only once and keeps prior saves intact with their calendar', () => {
  const d = storage();
  const f = { ...newFarm(), coins: 0, day: 17 };
  const t = { ...visit(initial(), true), coins: 7 };
  d.setItem(farmKey, JSON.stringify(f));
  d.setItem(townKey, JSON.stringify(t));
  const s = readHousehold(d);
  expect(s).toMatchObject({ day: 17, coins: 7, town: { day: 16, coins: 7 }, farm: { coins: 7 } });
  expect(visit(s.town, true)).toBe(s.town);
  const next = saveHousehold(s, updateHousehold(s, 'town', trade(s.town, 0, true)), d);
  expect(readHousehold(d)).toEqual(next);
  expect(next.farm.coins).toBe(5);
  expect(JSON.parse(d.getItem(farmKey))).toEqual(f);
  expect(JSON.parse(d.getItem(townKey))).toEqual(t);
  expect(() => saveHousehold(s, s, d)).toThrow(/Another visit/);
  expect(readHousehold(d).coins).toBe(5);
});
it('advances the household exactly once from either door and rejects time travel', () => {
  const s = joinHousehold();
  const byTown = updateHousehold(s, 'town', nextDay(s.town));
  const byFarm = updateHousehold(s, 'farm', step(s.farm, { type: 'day' })[0]);
  expect(byTown).toEqual(byFarm);
  expect(byTown.farm.Garden[5].age).toBeGreaterThan(s.farm.Garden[5].age);
  expect(byFarm.day).toBe(2);
  expect(byFarm.town.day).toBe(1);
  expect(updateHousehold(byFarm, 'town', s.town)).toBe(byFarm);
  expect(updateHousehold(s, 'farm', { ...s.farm, coins: -1 })).toBe(s);
});
it('serves six actual buyers or returns the same physical goods to the shelf', () => {
  let s = joinHousehold();
  s.farm.crops.Carrot = 8;
  expect(stock(s, 'crops', 'Carrot', -1)).toBe(s);
  expect(stock(s, 'dishes', 'made up')).toBe(s);
  expect(stock(stock(s, 'crops', 'Carrot'), 'crops', 'Carrot', -1)).toEqual(s);
  const old = s.coins;
  for (let i = 0; i < 7; i++) s = stock(s, 'crops', 'Carrot');
  const visitors = new Set();
  let change = 0;
  for (let i = 0; i < 6; i++) {
    const person = customer(s);
    visitors.add(person.id);
    const before = s;
    expect(ringUp(s, 0, 'tamr')).toBe(s);
    s = reprice(s, 0, i ? 1 : 0);
    change += priceTag(s.market.trays[0]);
    s = ringUp(s, 0, 'jazar');
    expect(s.market.served).toBe(i + 1);
    expect(s.coins).toBe(old + change);
    expect(s.farm.crops.Carrot).toBe(1);
    expect(s.market.trays[0].count).toBe(6 - i);
    if (!i) expect(s.town.friends[person.id].points).toBe(1);
    expect(before.market.served).toBe(i);
  }
  expect(visitors.size).toBe(6);
  expect(ringUp(s, 0, 'jazar')).toBe(s);
  expect(customer(s)).toBe(null);
  expect(customer(updateHousehold(s, 'town', nextDay(s.town)))).toBeTruthy();
  const recipe = Object.keys(byRecipe)[4];
  s.farm.dishes[recipe] = 1;
  s = stock(s, 'dishes', recipe);
  expect(s.market.trays[1].name).toBe(recipe);
  expect(WORDS[signFor(s.market.trays[1])]).toBeTruthy();
  expect(readMarket(s.market)).toEqual(s.market);
});
it('prevents short sales, debt, interest and double collection at every co-op', () => {
  for (const firm of companies) {
    expect(WORDS[firm.word] || marketDrafts[firm.word]).toBeTruthy();
    let s = joinHousehold();
    const id = firm.id;
    const initialCoins = s.coins;
    s.farm.crops[firm.in] = 4;
    const original = s.farm.crops[firm.out] || 0;
    const q = quote(s, id);
    expect(share(s, id, -1)).toBe(s);
    expect(share(share(s, id, 1), id, -1)).toEqual(s);
    expect(supply(s, id, firm.word)).toBe(s);
    s = share(s, id, 1);
    expect(s.coins).toBe(initialCoins - q);
    expect(supply(s, id, 'wrong')).toBe(s);
    s = supply(s, id, firm.word);
    expect(s.farm.crops[firm.in]).toBe(3);
    expect(supply(s, id, firm.word)).toBe(s);
    expect(share(s, id, -1)).toBe(s);
    s = updateHousehold({ ...s, town: { ...s.town, coins: s.coins } }, 'town', {
      ...nextDay(s.town),
      coins: s.coins,
    });
    expect(s.farm.crops[firm.out]).toBe(original + 2);
    expect(s.market.closes[0][id]).toBe(q);
    expect(s.coins).toBe(initialCoins - q);
    s = updateHousehold(s, 'town', nextDay(s.town));
    expect(s.farm.crops[firm.out]).toBe(original + 2);
    expect(s.coins).toBe(initialCoins - q);
  }
});
it('preserves all balances when storage is full', () => {
  const d = storage();
  const s = readHousehold(d);
  const ok = saveHousehold(s, s, d);
  const old = d.getItem(bookKey);
  d.setItem = () => {
    throw new Error('full');
  };
  expect(() => saveHousehold(ok, share(ok, 'mill', 1), d)).toThrow('full');
  expect(d.getItem(bookKey)).toBe(old);
  expect(() => decodeHousehold({ v: 2 })).toThrow();
});
it('lets Mum know about gifts and dishes in the combined save', () => {
  const d = storage();
  const s = joinHousehold();
  const t = updateHousehold(s, 'town', visit(s.town, true));
  t.farm.found.Soup = true;
  saveHousehold(s, t, d);
  expect(supperProgress({}, d).next.i).toBe(0);
  expect(supperProgress({ supper0: true }, d).next.i).toBe(2);
});
