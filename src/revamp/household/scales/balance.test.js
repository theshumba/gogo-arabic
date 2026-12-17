import { it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { careers } from '../../careers/guilds.js';
import {
  joinHousehold,
  decodeHousehold,
  reconcile,
  updateHousehold,
  saveHousehold,
  readHousehold,
} from '../ledger.js';
import { groceryPrices, counterPrice } from '../../life/cooking.js';
import { recordPurchase } from '../../life/purchases.js';
import { recipes, materialPrices } from '../../life/catalog.js';
import { stock, companies, share, supply } from '../market.js';
import { wares, trade, nextDay } from '../../town/town.js';
import { householdMilestones } from '../../progress/trades.js';
import {
  mass,
  canWork,
  weightFor,
  guestFor,
  completeCount,
  levelIn,
  readBench,
} from './archive.js';
import { notices } from './notices.js';
import { posting, ticket, recommend, adjust, wageFor } from './shift.js';
import { supplies, lunches, basePrice } from './supply.js';
const open = (h, job = 0, spec = 0) => adjust(h, { type: 'accept', job, spec, day: h.day });
const doIt = (h, type, extra = {}, trade) => {
  const { day, job, spec } = h.market.scales.work;
  return adjust(h, { type, day, job, spec, ...extra }, trade);
};
const solve = (h, trade) => {
  const t = ticket(h, h.market.scales.work, trade);
  h = doIt(h, 'tag', { word: t.answer });
  const bit = Array.from({ length: 32 }, (_, i) => i).find((b) => mass(b) === t.target);
  for (let i = 0; i < 5; i++) if (bit & (1 << i)) h = doIt(h, 'weight', { slot: i });
  h = doIt(h, 'tie');
  h = doIt(h, 'count', { value: t.change });
  return h;
};
const finish = (h, trade) => doIt(solve(h, trade), 'hand', {}, trade);
const next = (h) => updateHousehold(h, 'town', nextDay(h.town));
const again = (h) => decodeHousehold(JSON.parse(JSON.stringify(h)));
it('takes an unpaid beginner from an empty purse to every trade, speciality and mark through real postings', () => {
  let h = reconcile({ ...joinHousehold(), coins: 0 });
  const material = new Set(),
    letters = new Set();
  expect(Object.keys(notices)).toEqual(careers.map((c) => c.title));
  for (let j = 0; j < 126; j++) {
    const pick = recommend(h),
      { job, spec } = pick;
    const t = ticket(h, pick);
    expect(t.can).toBe(true);
    expect(t.mark).toBe(false);
    expect(t.words).toContain(t.answer);
    expect(careers[job].words).toContain(t.answer);
    for (const v of t.words) expect(WORDS[v].ar).toBeTruthy();
    expect(new Set(t.words).size).toBe(3);
    material.add(t.item);
    letters.add(t.ar);
    const cash = h.coins;
    h = again(finish(open(h, job, spec)));
    expect(h.coins - cash).toBe(t.price.wage);
    expect(h.market.scales.total).toBe(j + 1);
    if (j % 3 === 2) h = next(h);
  }
  expect(letters.size).toBe(126);
  expect(material.size).toBe(41);
  expect(completeCount(h.market.scales)).toBe(126);
  expect(h.market.scales.receipts).toHaveLength(42);
  expect(h.coins).toBe(h.market.scales.paid);
  expect(householdMilestones(h).trading).toBe(126);
  for (const c of companies) expect(material.has(c.out)).toBe(true);
  for (let i = 0; i < wares.length; i++) expect(material.has(i)).toBe(true);
});
it('has an exact brass combination for every weight, with every neighbour and lane reachable by every trade', () => {
  const total = new Set(Array.from({ length: 32 }, (_, i) => mass(i)));
  const sizes = new Set();
  for (let job = 0; job < 42; job++) {
    const guests = new Set();
    for (let day = 1; day <= 500; day++) {
      guests.add(guestFor(day, job));
      for (let spec = 0; spec < 3; spec++) sizes.add(weightFor(day, job, spec));
    }
    expect(guests.size).toBe(500);
  }
  expect(sizes.size).toBe(14);
  for (const n of sizes) expect(total.has(n)).toBe(true);
});
it('requires an exact label, balance and payment and never collects a second time on handover', () => {
  const h = open(joinHousehold());
  expect(doIt(h, 'weight', { slot: 0 })).toBe(h);
  expect(doIt(h, 'tag', { word: 'asal' })).toBe(h);
  expect(doIt(h, 'hand')).toBe(h);
  const tag = doIt(h, 'tag', { word: 'daqiq' });
  expect(doIt(tag, 'tie')).toBe(tag);
  expect(doIt(tag, 'weight', { slot: 5 })).toBe(tag);
  const weighed = doIt(tag, 'weight', { slot: 3 });
  const keep = again(doIt(weighed, 'tie'));
  expect(keep.market.scales.work.mask).toBe(8);
  const wrong = doIt(keep, 'count', { value: 6 });
  expect(doIt(wrong, 'hand')).toBe(wrong);
  const done = doIt(doIt(keep, 'count', { value: 7 }), 'hand');
  expect(done.coins).toBe(h.coins + 3);
  expect(done.market.scales.receipts[0].value).toBe(0);
  expect(adjust(done, { type: 'hand', day: 1, job: 0, spec: 0 })).toBe(done);
  expect(open(done, 0, 1)).toBe(done);
  expect(open(done, 25, 0)).toBe(done);
  expect(completeCount(done.market.scales)).toBe(1);
  expect(posting(1, 0, 0).person.id).toBe(0);
});
it('takes up to three jobs on separate lanes per day, applies working upgrades, and pays for work, never elapsed time', () => {
  let h = joinHousehold();
  for (let i = 0; i < 3; i++) {
    const job = (25 - ((18 * i) % 25)) % 25;
    const active = open(h, job, i);
    expect(active.market.scales.work).toBeTruthy();
    h = finish(doIt(active, 'gift'));
    expect(h.market.scales.funds[0]).toBe((i + 1) * 2);
    expect(levelIn(h.market.scales, 0)).toBe(i + 1);
    h = next(h);
  }
  const visitor = posting(4, 0, 0).person.id;
  for (const job of [0, 1, 2]) h = finish(open(h, job));
  expect(canWork(h.market.scales, h.day, 3)).toBe(false);
  expect(h.town.friends[visitor].points).toBe(1);
  expect(h.market.scales.given).toBe(3);
  expect(h.coins).toBe(h.market.scales.paid + 32 - 3);
  const t = next(h);
  expect(t.coins).toBe(h.coins);
  expect(t.market.scales.work).toBe(null);
  const wage = wageFor(t.market.scales, t.day, 0, 0, null);
  const skilled = wageFor(t.market.scales, t.day, 0, 0, { job: 0, spec: 0, rank: 3 });
  expect(skilled.wage - wage.wage).toBe(2);
  expect(wage.wage).toBeLessThanOrEqual(4);
});
const offers = Object.values(notices).flatMap((list, job) =>
  list.map(([item], spec) => ({ job, spec, item }))
);
it('honours all sources of goods, even bought packets, without resale profit or a second withdrawal', () => {
  const tested = new Set();
  for (const { job, spec, item } of offers) {
    if (tested.has(item)) continue;
    tested.add(item);
    let h = joinHousehold();
    let count;
    if (typeof item === 'number') {
      h = updateHousehold(h, 'town', trade(h.town, item, true));
      count = (s) => s.town.inventory[item];
    } else if (Object.hasOwn(materialPrices, item)) {
      h.farm.materials[item] = 1;
      count = (s) => s.farm.materials[item] || 0;
    } else {
      h.farm.crops[item] = 1;
      recordPurchase(h.farm, item, 1);
      count = (s) => s.farm.crops[item] || 0;
    }
    const lot = supplies(h, item)[1];
    expect(lot.value).toBeGreaterThan(0);
    expect(lot.value).toBeLessThanOrEqual(basePrice(item));
    if (lot.from === 3) expect(lot.value).toBeLessThanOrEqual(groceryPrices[item]);
    const active = doIt(open(h, job, spec), 'source', { key: lot.key });
    const done = again(finish(again(active)));
    expect(done.market.scales.receipts[0].from).toBe(lot.from);
    expect(done.market.scales.goods).toBe(lot.value);
    expect(count(done)).toBe(count(h) - 1);
    expect(done.coins).toBe(h.coins + done.market.scales.paid + lot.value);
    expect(count(doIt(active, 'leave'))).toBe(count(h));
  }
  expect(tested.size).toBe(41);
});
it('gives every prepared recipe a customer and takes two trays in either order', () => {
  let h = joinHousehold();
  for (const recipe of recipes) h.farm.dishes[recipe.name] = 1;
  const choices = new Map(
    lunches(h)
      .slice(1)
      .map((o) => [o.name, o])
  );
  expect(choices.size).toBe(recipes.length);
  for (const r of recipes) {
    const c = choices.get(r.name);
    expect(c.value).toBe(counterPrice(r) + c.extra);
    expect([0, 1]).toContain(c.extra);
  }
  for (const order of [true, false]) {
    const dish = recipes.at(-1).name;
    let s = joinHousehold();
    s.farm.dishes[dish] = 1;
    const trays = [
      ['crops', 'Flour'],
      ['dishes', dish],
    ];
    for (const [kind, name] of order ? trays : trays.reverse()) s = stock(s, kind, name);
    const a = supplies(s, 'Flour').find((v) => v.from === 4),
      b = lunches(s)[1];
    expect(b.from).toBe(4);
    s = doIt(doIt(open(s), 'source', { key: a.key }), 'meal', { key: b.key });
    const done = again(finish(again(s)));
    expect(done.market.trays).toHaveLength(0);
    expect(done.market.scales.goods).toBe(a.value + b.value);
    expect(s.market.trays).toHaveLength(2);
    expect(done.farm.crops.Flour).toBe(s.farm.crops.Flour);
  }
});
it('allows each co-operative to supply a real trade and returns exactly the original deposit', () => {
  for (const c of companies) {
    let h = joinHousehold();
    h.farm.crops[c.in] = 1;
    h.farm.crops[c.out] = 0;
    h = reconcile(share(h, c.id, 1));
    expect(h.coins).toBeLessThan(32);
    h = supply(h, c.id, c.word);
    expect(share(h, c.id, -1)).toBe(h);
    h = again(next(h));
    expect(h.farm.crops[c.out]).toBe(2);
    h = reconcile(share(h, c.id, -1));
    expect(h.coins).toBe(32);
    const { job, spec } = offers.find((v) => v.item === c.out);
    const lot = supplies(h, c.out)[1];
    const done = finish(doIt(open(h, job, spec), 'source', { key: lot.key }));
    expect(done.farm.crops[c.out]).toBe(1);
    expect(done.coins).toBe(32 + done.market.scales.paid + lot.value);
  }
});
it('loses no goods to a stale slip, a changed tray or a change of day', () => {
  let h = stock(joinHousehold(), 'crops', 'Flour');
  const good = supplies(h, 'Flour').find((s) => s.from === 4);
  h = solve(doIt(open(h), 'source', { key: good.key }));
  expect(doIt(h, 'count', { value: 11 })).toBe(h);
  expect(doIt(h, 'source', { key: 'stale' })).toBe(h);
  const moved = stock(h, 'crops', 'Flour', -1);
  expect(ticket(moved, moved.market.scales.work).missing).toBe(true);
  expect(doIt(moved, 'hand')).toBe(moved);
  const shifted = next(h);
  expect(shifted.market.scales.work).toBeNull();
  expect(shifted.market.trays[0].name).toBe('Flour');
  expect(adjust(shifted, { day: 1, job: 0, spec: 0, type: 'hand' })).toBe(shifted);
  expect(shifted.coins).toBe(h.coins);
  expect(doIt(h, 'source', { key: '' }).market.scales.work.change).toBe(0);
});
it("checks a returned packet again, bounds untrusted history and refuses a second window's payment", () => {
  const store = new Map(),
    db = { getItem: (k) => store.get(k), setItem: (k, v) => store.set(k, v) };
  const h = readHousehold(db);
  const before = saveHousehold(h, solve(open(h)), db);
  expect(readHousehold(db).market.scales.work).toEqual(before.market.scales.work);
  const paid = saveHousehold(before, doIt(before, 'hand'), db);
  expect(() => saveHousehold(before, doIt(before, 'hand'), db)).toThrow(/Another visit/);
  expect(readHousehold(db).coins).toBe(paid.coins);
  const bad = {
    ...before.market.scales,
    paid: -2,
    work: { ...before.market.scales.work, mask: 16, source: 99 },
    funds: [8],
    marks: [9],
    receipts: [null, { job: 888, spec: 0, day: 1 }],
  };
  const clean = readBench(bad, 1);
  expect(clean.paid).toBe(0);
  expect(clean.work.tied).toBe(false);
  expect(clean.work.change).toBe(0);
  expect(clean.work.source).toBe('');
  expect(clean.funds[0]).toBe(0);
  expect(clean.marks[0]).toBe(0);
  expect(clean.receipts).toHaveLength(0);
  expect(readBench(bad, 2).work).toBeNull();
  expect(readBench({ ...bad, work: { ...bad.work, day: 0 } }, 1).work).toBeNull();
});
