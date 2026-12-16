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
import { frontLot, portions, pantryBatches, sourceKey, sourceText } from './labels.js';
import {
  serveDirect,
  receiptFor,
  faceLot,
  dispatch,
  unpack,
  followRoute,
  deliver,
  supplierPurchase,
  parcelBill,
  fitMarket,
  queue,
  inviteNext,
  redemption,
  withdrawBatch,
} from './market.js';
import { routeWord, localVendors, routeBoard } from '../life/stallCalendar.js';
import { notePicking } from '../life/pickings.js';
import { groceryPrices } from '../life/cooking.js';
import { byRecipe, seedBank } from '../life/catalog.js';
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
const resume = (s) => decodeHousehold(JSON.parse(JSON.stringify(s)));
const farmMove = (s, type, opts = {}) => {
  const [next, msg] = step(s.farm, { type, ...opts });
  if (next === s.farm) throw Error(msg);
  return updateHousehold(s, 'farm', next);
};
const rest = (s) => farmMove(s, 'day');
const visitStock = () => farmMove(joinHousehold(), 'care', { i: 1 });
it('separates purchases, pantry and each labelled harvest through a partial return and sale', () => {
  const base = farmMove(visitStock(), 'buy', { name: 'Carrot' });
  const initial = pantryBatches(base.farm, 'crops', 'Carrot');
  expect(initial.map((p) => p.count)).toEqual([3, 2, 1]);
  const paid = sourceKey(initial[2]),
    garden = sourceKey(initial[0]);
  let s = resume(stock(base, 'crops', 'Carrot', 1, paid));
  expect(s.farm.pickings[0].count).toBe(3);
  expect(s.farm.fresh.Carrot).toBe(3);
  s = resume(stock(stock(s, 'crops', 'Carrot', 1, garden), 'crops', 'Carrot', 1, garden));
  expect(s.farm.fresh.Carrot).toBe(1);
  expect(portions(s.market.trays[0]).map((v) => v.count)).toEqual([2, 1]);
  expect(s.farm.pickings[0].count).toBe(1);
  expect(sourceText(frontLot(s.market.trays[0]))).toContain('Garden 2');
  s = resume(stock(s, 'crops', 'Carrot', -1));
  expect(s.farm.fresh.Carrot).toBe(2);
  expect(s.farm.pickings[0].count).toBe(2);
  expect(s.market.trays[0].count).toBe(2);
  const choice = faceLot(s, 0, paid);
  expect(frontLot(choice.market.trays[0]).bought).toBe(true);
  expect(dispatch(choice, 0, 0)).toBe(choice);
  const original = resume(stock(choice, 'crops', 'Carrot', -1));
  expect(original.farm.bought.Carrot).toBe(1);
  expect(original.farm.pickings[0].count).toBe(2);
  expect(ringUp(original, 0, 'qamh')).toBe(original);
  const bill = receiptFor(original.market.trays[0], 0, customer(original));
  const sold = resume(ringUp(original, 0, 'jazar'));
  expect(sold.coins).toEqual(original.coins + bill.earned);
  expect(sold.market.records[0].origin.picking).toEqual({ ...base.farm.pickings[0], count: 1 });
  expect(sold.market.trays).toEqual([]);
  expect(sold.farm.crops.Carrot).toBe(5);
  expect(sold.market.service).toBe(1);
  expect(sold.market.signs).toEqual(['jazar']);
  expect(base.farm.pickings[0].count).toBe(3);
  const direct = resume(serveDirect(original, 0));
  expect(direct.coins).toEqual(sold.coins);
  expect(direct.market.signs).toEqual([]);
});
it('keeps selected ingredients on a cooked plate through the shop and both kinds of table', () => {
  const name = 'Carrot and tomato soup';
  let h = farmMove(visitStock(), 'cook', { recipe: name });
  const plate = h.farm.plates[0];
  expect(plate.picking.i).toBe(1);
  h = resume(stock(h, 'dishes', name));
  expect(h.farm.plates).toEqual([]);
  expect(h.farm.dishes[name]).toBeUndefined();
  expect(frontLot(h.market.trays[0]).plate).toEqual(plate);
  const returned = resume(stock(h, 'dishes', name, -1));
  expect(returned.farm.plates[0]).toEqual(plate);
  const home = farmMove(returned, 'serve', { name });
  expect(resume(home).farm.lastMeal.plate).toEqual(plate);
  const guest = farmMove(returned, 'inside', {
    place: 'Village',
    i: 0,
    op: { type: 'serve', i: 13, name },
  });
  expect(resume(guest).farm.suppers[0].plate).toEqual(plate);
  expect(customer(resume(guest)).request.name).toBe(name);
  const sale = resume(serveDirect(h, 0));
  expect(sale.market.records[0].origin.plate).toEqual(plate);
  expect(sale.farm.dishes[name]).toBeUndefined();
  expect(sale.market.trays).toEqual([]);
});
it('moves a labelled portion into cooking only once, then accounts for a side and a direct sale', () => {
  const name = 'Carrot and tomato soup';
  const kitchen = resume(farmMove(visitStock(), 'cook', { recipe: name }));
  expect(kitchen.farm.fresh.Carrot).toBe(2);
  expect(kitchen.farm.pickings[0].count).toBe(2);
  const served = resume(
    farmMove(kitchen, 'tradeMeal', {
      stand: 'Lunch',
      day: 1,
      name,
      side: 'Carrot',
      answer: 'Carrot',
    })
  );
  expect(served.farm.receipts.Lunch.plate.picking).toEqual(kitchen.farm.plates[0].picking);
  expect(served.farm.receipts.Lunch.picking.count).toBe(1);
  expect(served.farm.pickings[0].count).toBe(1);
  expect(served.farm.fresh.Carrot).toBe(1);
  expect(served.farm.plates).toEqual([]);
  const sale = resume(farmMove(kitchen, 'sell', { name, recipe: true }));
  expect(sale.farm.recentSale.lot.plate).toEqual(kitchen.farm.plates[0]);
  let cleared = served;
  for (let i = 0; i < 2; i++) {
    cleared = resume(farmMove(cleared, 'sell', { name: 'Carrot' }));
    expect(cleared.farm.recentSale.lot).toEqual({});
  }
  const order = resume(farmMove(cleared, 'order', { name: 'Carrot' }));
  expect(order.farm.recentSale.lot.picking.name).toBe('Carrot');
  expect(order.farm.crops.Carrot).toBeUndefined();
  expect(order.farm.fresh.Carrot).toBeUndefined();
  expect(order.farm.pickings).toEqual([]);
});
it('keeps the goods on trays, expires freshness and returns unfinished deliveries exactly once', () => {
  let s = visitStock();
  for (let n = 0; n < 2; n++) s = stock(s, 'crops', 'Carrot');
  const packed = resume(dispatch(s, 0, 0));
  expect(packed.market.shipments.length).toEqual(1);
  const fullyReturned = stock(unpack(packed, 0), 'crops', 'Carrot', -1);
  expect(fullyReturned.farm.pickings[0].count).toBe(3);
  expect(fullyReturned.farm.fresh.Carrot).toBe(3);
  expect(fullyReturned.coins).toBe(s.coins);
  const morning = resume(rest(packed));
  expect(morning.market.returns).toEqual(['Carrot']);
  expect(morning.market.trays[0].count).toBe(1);
  expect(morning.farm.pickings[0].count).toBe(2);
  expect(morning.farm.fresh.Carrot).toBeUndefined();
  expect(morning.market.shipments).toEqual([]);
  expect(morning.coins).toBe(s.coins);
  const bill = receiptFor(morning.market.trays[0], 0, customer(morning));
  expect(bill.parts.fresh).toBe(0);
  const fridge = fitMarket({ ...morning, market: { ...morning.market, service: 2 } }, 'cool');
  expect(receiptFor(fridge.market.trays[0], 0, customer(fridge)).parts.fresh).toBe(1);
  s = morning;
  while (s.day < 9) s = resume(rest(s));
  expect(s.market.returns).toEqual([]);
  const home = resume(stock(s, 'crops', 'Carrot', -1));
  expect(home.farm.pickings[0].count).toBe(3);
  expect(home.farm.crops.Carrot).toBe(5);
  expect(home.farm.fresh.Carrot).toBeUndefined();
});
it('pays one itemised trip, survives a wrong road or reload and refuses repeated delivery', () => {
  const s = dispatch(stock(visitStock(), 'crops', 'Carrot'), 0, 0);
  const v = localVendors(s.day)[0],
    parcel = s.market.shipments[0];
  const bill = parcelBill(s, parcel, v, 0);
  expect(bill.parts.delivery).toBe(v.walk);
  expect(deliver(s, 0, v.id, 'jazar')).toBe(s);
  expect(followRoute(s, 0, 'bad')).toBe(s);
  let moving = s;
  for (let n = 0; n < v.walk; n++) {
    moving = resume(followRoute(moving, 0, routeWord(v, 1, n).answer));
    expect(moving.market.shipments[0].stop).toBe(n + 1);
  }
  expect(deliver(moving, 0, v.id + 1, 'jazar')).toBe(moving);
  expect(deliver(moving, 0, v.id, 'qamh')).toBe(moving);
  const finish = resume(deliver(moving, 0, v.id, 'jazar'));
  expect(finish.market.sent).toBe(1);
  expect(finish.market.served).toBe(0);
  expect(finish.market.service).toBe(1);
  expect(finish.market.records[0].origin.picking.name).toBe('Carrot');
  expect(finish.coins).toBe(s.coins + bill.earned);
  expect(deliver(finish, 0, v.id, 'jazar')).toBe(finish);
  const second = stock(finish, 'crops', 'Carrot');
  expect(dispatch(second, 0, 0)).toBe(second);
  expect(rest(second).market.delivered).toEqual([]);
});
it('welcomes every neighbour over the rota and recognises yesterday’s first customer', () => {
  const base = joinHousehold();
  const ids = new Set();
  for (let day = 1; day <= 100; day++) {
    const line = queue({ ...base, day });
    expect(new Set(line.map((v) => v.id)).size).toBe(6);
    for (const v of line.slice(0, 5)) {
      ids.add(v.id);
      expect(v.request.name).toBeTruthy();
    }
  }
  expect(ids.size).toBe(500);
  const opened = serveDirect(stock(visitStock(), 'crops', 'Carrot'), 0);
  const last = customer(resume(rest(opened)), 5);
  expect(last.id).toBe(customer(base).id);
  expect(last.request).toMatchObject({ name: 'Carrot', line: 'Like last time, on day 1' });
});
it('provides complete location words, two vendors and stable responsive seasonal menus', () => {
  const routes = new Set();
  for (let day = 1; day <= 28; day++) {
    const row = routeBoard(day);
    routes.add(row.season);
    const vendors = localVendors(day);
    for (const v of vendors) {
      expect(v.name).toBeTruthy();
      expect(v.offers.every((name) => groceryPrices[name] > 0)).toBe(true);
      for (let stop = 0; stop < v.walk; stop++) {
        const q = routeWord(v, day, stop);
        expect(q.choices).toContain(q.answer);
        expect(new Set(q.choices).size).toBe(3);
        for (const id of q.choices)
          expect(WORDS[id]?.ar && WORDS[id]?.tr && WORDS[id]?.en).toBeTruthy();
      }
    }
  }
  expect(routes.size).toBe(4);
});
it('completes both available orders each day of a full seasonal cycle', () => {
  let s = joinHousehold();
  for (let day = 1; day <= 28; day++) {
    for (const v of localVendors(day)) {
      const product =
        v.index === 0
          ? Object.values(seedBank).find((c) => c.family === v.need)
          : Object.values(byRecipe).find((c) => c.category === v.need);
      expect(product?.name).toBeTruthy();
      const name = product.name;
      s.farm[v.kind][name] = 1;
      const before = s.coins;
      s = resume(dispatch(stock(s, v.kind, name), 0, v.index));
      for (let i = 0; i < v.walk; i++) s = followRoute(s, 0, routeWord(v, day, i).answer);
      const pack = s.market.shipments[0],
        tag = signFor(pack);
      expect((WORDS[tag] || marketDrafts[tag]).ar).toBeTruthy();
      s = resume(deliver(s, 0, v.id, tag));
      expect(s.market.sent).toBe(2 * (day - 1) + 1 + v.index);
      expect(s.market.records[0].name).toBe(name);
      expect(s.coins - before).toBe(s.market.records[0].earned);
      expect(s.farm[v.kind][name]).toBeUndefined();
      expect(s.market.trays.length + s.market.shipments.length).toBe(0);
    }
    s = resume(rest(s));
  }
  expect(s.market.sent).toBe(56);
  expect(s.market.records).toHaveLength(18);
});
it('prevents flipping bought ingredients and preserves a grower whose old label rolled off', () => {
  const base = joinHousehold();
  base.farm.crops = {};
  for (const name of ['Carrot', 'Wheat', 'Oil', 'Salt', 'Honey', 'Cheese', 'Milk']) {
    const stocked = resume(farmMove(base, 'buy', { name }));
    expect(step(stocked.farm, { type: 'order', name })[0]).toBe(stocked.farm);
    let tray = resume(stock(stocked, 'crops', name));
    for (const rate of [0, 1, 2]) {
      tray = reprice(tray, 0, rate);
      expect(receiptFor(tray.market.trays[0], 8, customer(tray)).earned).toBeLessThanOrEqual(
        groceryPrices[name]
      );
      const sold = serveDirect(tray, 0, 8);
      expect(sold.coins).toBeLessThanOrEqual(base.coins);
      expect(sold.market.service).toBe(0);
      expect(sold.town.friends).toEqual({});
    }
  }
  let basket = base;
  for (let n = 0; n < 3; n++) basket = resume(supplierPurchase(basket, 0, 'Oil'));
  expect(supplierPurchase(basket, 0, 'Oil')).toBe(basket);
  expect(basket.farm.bought.Oil).toBe(3);
  const farm = visitStock();
  for (let i = 0; i < 122; i++) notePicking(farm.farm, 'Tomato', 1, 'Garden', 4);
  const older = stock(resume(farm), 'crops', 'Carrot');
  expect(frontLot(older.market.trays[0]).bought).toBeUndefined();
  expect(priceTag({ ...older.market.trays[0], rate: 2 })).toBeGreaterThan(groceryPrices.Carrot);
});
it('earns fittings from actual service and supports lot weighing, two deliveries and a fair queue', () => {
  let s = visitStock();
  expect(fitMarket(s, 'cart')).toBe(s);
  for (let n = 0; n < 2; n++) {
    s = resume(serveDirect(stock(s, 'crops', 'Carrot'), 0));
  }
  expect(s.market.service).toBe(2);
  s = resume(fitMarket(s, 'bench'));
  expect(s.market.fixtures).toEqual(['bench']);
  expect(fitMarket(s, 'cart')).toBe(s);
  const people = queue(s).map((v) => v.id);
  s = resume(inviteNext(s, people[2]));
  expect(customer(s).id).toBe(people[2]);
  expect(new Set(queue(s).map((v) => v.id))).toEqual(new Set(people));
  s = serveDirect(stock(s, 'crops', 'Date'), 0);
  expect(inviteNext(s, people[2])).toBe(s);
  s.market.service = 9;
  s = resume(fitMarket(fitMarket(s, 'weigh'), 'cart'));
  s = stock(s, 'crops', 'Wheat', 1, '', 3);
  expect(s.market.trays[0].count).toBe(3);
  s = stock(s, 'crops', 'Wheat', -1, '', 3);
  expect(s.market.trays).toEqual([]);
  const name = 'Onion skillet bread';
  s = stock(farmMove(s, 'cook', { recipe: name }), 'dishes', name);
  s = stock(s, 'crops', 'Carrot');
  const round = resume(dispatch(dispatch(s, 1, 0), 0, 1));
  expect(round.market.shipments).toHaveLength(2);
  const home = resume(rest(round));
  expect(home.farm.dishes[name]).toBe(1);
  expect(home.market.shipments).toEqual([]);
});
it('refunds exact contributions after a price change and keeps a real pending input label', () => {
  let s = joinHousehold();
  const old = s.coins,
    initialCost = quote(s, 'mill');
  s = share(s, 'mill', 1);
  const tagged = s.farm;
  notePicking(tagged, 'Wheat', 1, 'Garden', 4, 'Rich soil');
  const saved = resume(supply(s, 'mill', 'qamh'));
  expect(saved.farm.pickings).toEqual([]);
  const cancelled = resume(withdrawBatch(saved, 'mill'));
  expect(cancelled.farm.pickings[0].label).toBe('Rich soil');
  expect(cancelled.farm.crops.Wheat).toBe(3);
  s = resume(rest(saved));
  expect(s.farm.crops.Flour).toBe(5);
  expect(s.market.kept[0].sources[0].picking.name).toBe('Wheat');
  while (quote(s, 'mill') === initialCost && s.day < 16) s = rest(s);
  expect(quote(s, 'mill')).not.toBe(initialCost);
  expect(redemption(s, 'mill')).toEqual(initialCost);
  const secondCost = quote(s, 'mill');
  s = resume(share(s, 'mill', 1));
  s = resume(rest(s));
  expect(redemption(s, 'mill')).toBe(secondCost);
  const once = share(s, 'mill', -1);
  expect(redemption(once, 'mill')).toBe(initialCost);
  expect(share(once, 'mill', -1).coins).toBe(old);
  const legacy = joinHousehold();
  delete legacy.market.deposits;
  legacy.market.shares = { mill: 1 };
  const upgraded = resume(legacy);
  expect(redemption(upgraded, 'mill')).toBe(quote(upgraded, 'mill'));
});
it('does not invent a portion when restoring oversized or invalid divisions', () => {
  const raw = joinHousehold();
  raw.market.trays = [
    {
      kind: 'crops',
      name: 'Carrot',
      count: 2,
      rate: 1,
      lots: [{ count: 999, picking: { name: 'Tomato', day: 1, count: 999 } }],
    },
    {
      kind: 'dishes',
      name: 'Onion skillet bread',
      count: 1,
      rate: 1,
      lots: [{ count: 1, plate: { name: 'made up' } }],
    },
  ];
  raw.market.kept = [{ day: 1, item: 'Flour', count: 2, sources: 'bad' }];
  const clean = resume(raw);
  expect(portions(clean.market.trays[0])).toEqual([{ count: 2 }]);
  expect(portions(clean.market.trays[1])).toEqual([{ count: 1 }]);
  expect(clean.market.kept[0].sources).toBeUndefined();
  expect(frontLot(stock(clean, 'crops', 'Carrot', -1).market.trays[0]).count).toBe(1);
});
