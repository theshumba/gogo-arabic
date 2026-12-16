import { expect, it } from 'vitest';
import { newFarm, step, normalizeFarm } from './farm.js';
import { growth, plant, weather } from './gardens.js';
import { seedBank, allSeeds } from './catalog.js';
import { tagQuestion, batchKey, buyerFor, localFood } from './dayMarket.js';
import { validLots } from './pickings.js';
import { soilBonus, daysGrowth, waterReserve } from './seasonWork.js';
import { WORDS } from '../../data/opening/learning.js';

const run = (f, type, i = 0, place = 'Garden', name = '') => step(f, { type, i, place, name })[0];
const sleep = (f) => run(f, 'day');
const reload = (f) => normalizeFarm(JSON.parse(JSON.stringify(f)));
it('chooses the forecast, pays stored rain once, and uses the second gate for one rest', () => {
  const f = newFarm();
  f.day = 2;
  f.Garden[8] = plant('Apple');
  expect(weather(f.day)).toBe('Rain');
  expect(run(f, 'crossGate', 6)).toBe(f);
  const blanket = run(f, 'glassMode', 18, 'Garden', 'Blanket');
  expect(daysGrowth(growth(blanket, 8))).toBe(3);
  expect(daysGrowth(growth(f, 8))).toBe(2);
  const next = reload(sleep(blanket));
  expect(next.Garden[8].age).toBe(3);
  expect(waterReserve(next)).toBe(1);
  expect(growth(next, 11).irrigated).toBe(false);
  const opened = run(next, 'crossGate', 6);
  expect(growth(opened, 11).irrigated).toBe(true);
  expect(growth(opened, 8).irrigated).toBe(true);
  expect(run(opened, 'crossGate', 6)).toBe(opened);
  expect(waterReserve(opened)).toBe(0);
  expect(growth(sleep(opened), 11).irrigated).toBe(false);
  expect(sleep(opened).Garden[6].cross).toBeUndefined();
  const breeze = run(sleep(opened), 'glassMode', 18, 'Garden', 'Vent');
  expect(daysGrowth(growth(reload(breeze), 8))).toBe(3);
});
it('feeds an irrigated line without spilling into another and keeps a bed bonus once per crop', () => {
  const f = newFarm();
  const dressed = run(f, 'fertigate', 6);
  expect(dressed.compost).toBe(f.compost - 1);
  expect(dressed.Garden[5].soil).toBe(2);
  expect(dressed.Garden[7].soil).toBe(2);
  expect(dressed.Garden[1].soil).toBe(1);
  expect(run(dressed, 'fertigate', 6)).toBe(dressed);
  const bed = ['Lentil', 'Apple', 'Apple', 'Apple'];
  for (const [n, food] of bed.entries()) {
    const a = newFarm();
    a.day = n * 7 + 1;
    a.Garden = { 8: plant(food) };
    if (n === 1) a.Garden[8].mulch = true;
    if (n === 2) a.Garden[9] = { item: 'Compost bin' };
    if (n === 3) a.Garden[18] = { item: 'Greenhouse' };
    expect(soilBonus(a.Garden[8], growth(a, 8), n)).toBe(true);
    const next = reload(sleep(a));
    expect(next.Garden[8].soil).toBe(2);
    expect(soilBonus(next.Garden[8], growth(next, 8), n)).toBe(false);
  }
});
it('lets the player trade flower cuttings for protection and keeps single-origin honey separate', () => {
  const f = newFarm();
  f.day = 5;
  f.Garden = { 10: plant('Apple'), 11: { item: 'Herb border' } };
  expect(sleep(f).Garden[10].pest).toBe(false);
  const cut = run(f, 'snip', 11);
  expect(sleep(cut).Garden[10].pest).toBe(true);
  const a = newFarm();
  const clover = run(a, 'nectar', 1, 'Apiary', 'Clover');
  const mixed = reload(sleep(run(sleep(clover), 'nectar', 1, 'Apiary', 'Rose')));
  expect(mixed.Apiary[1].lots).toEqual({ Clover: 2, Rose: 1 });
  const rose = run(mixed, 'singleLot', 1, 'Apiary', 'Rose');
  expect(rose.pickings[0]).toMatchObject({ bloom: 'Rose', name: 'Honey', count: 1 });
  expect(rose.Apiary[1].lots).toEqual({ Clover: 2 });
  expect(run(rose, 'singleLot', 1, 'Apiary', 'Rose')).toBe(rose);
  const all = run(rose, 'care', 1, 'Apiary');
  expect(all.materials.Beeswax).toBe(mixed.materials.Beeswax + 2);
  expect(all.crops.Honey).toBe(3);
  expect(all.blossoms).toEqual({ Rose: 1, Clover: 2 });
});
it('keeps hay and prepared rations through rest, respects grazing and rewards grooming', () => {
  const f = newFarm();
  const ranch = (f, type, i = 0, name = '') => run(f, type, i, 'Pasture', name);
  const cut = ranch(f, 'dryGrass', 6);
  expect(cut.hay).toBe(2);
  const replanted = ranch(ranch(cut, 'clear', 6), 'put', 6, 'Pasture grass');
  expect(ranch(replanted, 'dryGrass', 6)).toBe(replanted);
  expect(growth(replanted, 1, 'Pasture').graze).toBe(false);
  expect(growth(cut, 1, 'Pasture').graze).toBe(false);
  expect(growth(sleep(cut), 1, 'Pasture').graze).toBe(true);
  expect(ranch(cut, 'feedRation', 10, 'Hay')).toBe(cut);
  const fed = ranch(cut, 'feedRation', 1, 'Hay');
  expect(fed.hay).toBe(1);
  const mixed = reload(ranch(fed, 'millFeed', 0, 'Wheat'));
  expect(mixed.crops.Wheat).toBe(f.crops.Wheat - 1);
  expect(mixed.crops.Carrot).toBe(f.crops.Carrot - 1);
  expect(mixed.mash).toBe(3);
  const groomed = ranch(ranch(mixed, 'feedRation', 10, 'Mix'), 'brushHerd');
  expect(ranch(groomed, 'brushHerd')).toBe(groomed);
  const morning = reload(sleep(groomed));
  expect(morning.Pasture[10].output).toBe(2);
  expect(morning.Pasture[1].bond).toBe(2);
  expect(ranch(morning, 'care', 10).pickings[0].label).toBe('Herd care');
  expect(morning.mash).toBe(2);
});
it('takes a single premium sample to a real door, bounds labels to stock and rejects wrong, missing and duplicate deliveries', () => {
  const f = newFarm();
  const thinned = run(f, 'thin', 0, 'Orchards');
  const ripe = reload(sleep(thinned));
  expect(ripe.Orchards[0].output).toBe(1);
  expect(sleep(ripe).Orchards[0].output).toBe(1);
  const picked = run(ripe, 'care', 0, 'Orchards');
  const v = picked.pickings[0];
  expect(v.label).toBe('Selected fruit');
  const b = buyerFor(picked, v);
  const q = tagQuestion(v, picked.day);
  const deliver = (f, answer) =>
    step(f, { type: 'hostSale', place: b.place, i: b.i, batch: batchKey(v), answer })[0];
  expect(
    deliver(
      picked,
      q.choices.find((id) => id !== q.answer)
    )
  ).toBe(picked);
  const paid = reload(deliver(picked, q.answer));
  expect(paid.coins).toBeGreaterThan(picked.coins + 4);
  expect(paid.crops.Fig || 0).toBe(0);
  expect(localFood(paid, b.id)).toEqual([]);
  expect(deliver(paid, q.answer)).toBe(paid);
  expect(paid.fieldSales[b.id].visits).toBe(1);
  expect(paid.fieldSales[b.id].host).toBe(b.host.id);
  const sold = run(picked, 'sell', 0, 'Garden', 'Fig');
  expect(sold.pickings).toEqual([]);
  expect(deliver(sold, q.answer)).toBe(sold);
  const bad = reload({
    ...picked,
    pickings: [
      { ...v, count: 20000 },
      { ...v, count: -20 },
      { ...v, place: 'Town' },
    ],
  });
  expect(validLots(bad)).toEqual(picked.pickings);
});
it('uses existing word records and makes the label specific to a harvest when one exists', () => {
  for (const name of [...allSeeds.map((s) => s.name), 'Milk', 'Egg', 'Wool', 'Honey']) {
    const v = { i: 7, name };
    const tag = tagQuestion(v, 3);
    expect(new Set(tag.choices).size).toBe(3);
    expect(tag.choices.includes(tag.answer)).toBe(true);
    for (const id of tag.choices)
      expect(WORDS[id]?.ar && WORDS[id]?.tr && WORDS[id]?.en, id).toBeTruthy();
  }
  const f = newFarm();
  const name = 'Early Girl tomato';
  f.Garden[8] = { ...plant(name, seedBank[name].days, 3), bonus: true };
  const pick = run(f, 'care', 8);
  expect(tagQuestion(pick.pickings[0], pick.day).answer).toBe('tamatim');
  expect(pick.pickings[0].name).toBe(name);
});
