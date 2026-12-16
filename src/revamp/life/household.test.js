import { expect, it } from 'vitest';
import { newFarm, normalizeFarm, step } from './farm.js';
import {
  designs,
  pieceName,
  findPiece,
  recipes,
  byRecipe,
  materialPrices,
  roomNames,
} from './catalog.js';
import { tasks, bill } from './workshop.js';
import { makeSupplies, stationIn, roomAction } from './rooms.js';
import { forageAt, orchardFruit, growth, plant, wildNodes } from './gardens.js';
import {
  kitchenRound,
  tryCard,
  completeRound,
  recipeCost,
  groceryPrices,
  cook,
  servingPlaces,
} from './cooking.js';
import {
  cardTable,
  turnCard,
  kitchenTray,
  pickIngredient,
  pickStation,
  assembled,
  resultFor,
  special,
} from './challenges.js';

function apply(farm, type, args = {}) {
  const [next, msg] = step(farm, { type, ...args });
  if (next === farm) throw Error(type + ' refused · ' + msg);
  return next;
}
const day = (f) => apply(f, 'day');

it('reads an old empty room and quantities as saved, upgrades other rooms and isolates invalid fields', () => {
  const legacy = {
    day: 9,
    coins: 0,
    crops: { Carrot: 0, Wheat: 8 },
    dishes: { 'Carrot roast': 1 },
    found: { 'Carrot roast': true },
    Home: {},
    Village: {},
    Town: {},
    wallpaper: 0,
    floor: 1,
    Garden: { 5: plant('Fig', 4, 3) },
  };
  const before = structuredClone(legacy);
  const f = normalizeFarm(legacy);
  expect(f).toMatchObject(before);
  expect(f.Home).toEqual({});
  expect(f.crops).toEqual(legacy.crops);
  expect(legacy).toEqual(before);
  expect(f.Hearth[14].item).toContain('Dining table');
  expect(normalizeFarm(JSON.parse(JSON.stringify(f)))).toEqual(f);
  const damaged = {
    ...legacy,
    day: -1,
    coins: NaN,
    crops: { Carrot: 'bad', Date: 3 },
    Garden: {
      2: { crop: 'Missing' },
      4: { item: 'Orchard', tree: 'Missing' },
      8: plant('Wheat'),
      66: plant('Apple'),
    },
    Home: { 0: { item: pieceName(0, 0, 0), decor: 'bad' }, 5: null },
    styles: { Studio: { hang: 'bad' } },
    packed: [null, { item: 42 }],
    lastMeal: { name: {} },
    light: 'morning',
  };
  const fresh = normalizeFarm(damaged);
  expect(fresh.day).toBe(1);
  expect(fresh.coins).toBe(24);
  expect(fresh.crops).toEqual({ Date: 3 });
  expect(fresh.Home[0]).not.toHaveProperty('decor');
  expect(fresh.packed).toEqual([]);
  expect(Object.keys(fresh.Garden)).toEqual(['4', '8']);
  expect(day(fresh).Garden[4].output).toBe(1);
});

it('can make, unpack, place supported objects and move each piece across every room', () => {
  const every = new Set();
  for (const spec of designs) {
    every.add(spec.model);
    const item = pieceName(spec.s, 5, 9);
    const initial = newFarm();
    initial.materials = {};
    expect(step(initial, { type: 'craft', name: item })[0]).toBe(initial);
    initial.materials = { ...spec.cost };
    expect(Number.isFinite(bill(spec.cost, materialPrices))).toBe(true);
    let f = apply(initial, 'craft', { name: item });
    expect(f.materials).toEqual({});
    expect(initial.packed).toHaveLength(0);
    expect(f.projects[spec.shape]).toBe(1);
    f = apply(f, 'unpack', { place: 'Home', i: 2, packed: 0 });
    if (spec.rotates) f = apply(f, 'rotate', { place: 'Home', i: 2 });
    for (let k = 0; k < spec.slots; k++)
      f = apply(f, 'decorate', { place: 'Home', i: 2, name: 'Candle', slot: k });
    expect(
      step(f, { type: 'decorate', place: 'Home', i: 2, name: 'Candle', slot: spec.slots })[0]
    ).toBe(f);
    const complete = structuredClone(f.Home[2]);
    let place = 'Home',
      i = 2;
    for (const destination of roomNames.slice(1)) {
      const to = Array.from({ length: 24 }, (_, i) => i).find((n) => !f[destination][n]);
      f = apply(f, 'move', { fromPlace: place, from: i, place: destination, i: to });
      expect(f[place][i]).toBeUndefined();
      expect(f[destination][to]).toEqual(complete);
      place = destination;
      i = to;
    }
    f = apply(f, 'pack', { place, i });
    expect(normalizeFarm(f).packed[0]).toEqual(complete);
    expect(findPiece(complete.item).shape).toBe(spec.shape);
  }
  expect(every.size).toBe(designs.length);
  expect(every.size).toBeGreaterThan(150);
});

it('does not consume materials twice when placing a crafted item and returns no free timber', () => {
  const f = newFarm();
  const drawer = pieceName(26, 4, 4);
  const paid = apply(f, 'craft', { name: drawer });
  const placed = apply(paid, 'put', { name: drawer, place: 'Home', i: 2 });
  expect(placed.materials).toEqual(paid.materials);
  expect(placed.packed).toHaveLength(0);
  const packed = apply(placed, 'pack', { place: 'Home', i: 2 });
  const scraps = apply(packed, 'discardPack', { packed: 0 });
  expect(scraps.materials.Timber).toBe(f.materials.Timber + 1);
  const free = apply(f, 'pack', { place: 'Home', i: 6 });
  expect(apply(free, 'discardPack', { packed: 0 }).materials).toEqual(f.materials);
});

it('a placed station gives one extra item across all its tasks each morning', () => {
  for (const t of tasks) {
    const f = newFarm();
    const station = designs.find((d) => d.use === t.station);
    expect(station).toBeDefined();
    f.Home[2] = { item: pieceName(station.s, 0, 0) };
    expect(stationIn(f, t.station).place).toBe('Home');
    const [product, amount] = Object.entries({ ...t.makes, ...t.produce })[0];
    const source = t.makes[product] ? 'materials' : 'crops';
    for (let run = 0; run < 2; run++) {
      f.materials = { ...t.uses };
      f.crops = { ...t.food };
      expect(makeSupplies(f, t.name)[0]).toBe(f);
      expect(f[source][product]).toBe(amount + (run === 0 ? 1 : 0));
      expect(makeSupplies(f, t.name)[0]).toBeNull();
    }
    const fresh = day(f);
    fresh.materials = { ...t.uses };
    fresh.crops = { ...t.food };
    expect(apply(fresh, 'refine', { name: t.name })[source][product]).toBe(amount + 1);
  }
});

it('covers every listed ingredient, station sequence and exact consumption, including multi-measure recipes', () => {
  const unique = new Set();
  for (const recipe of recipes) {
    const items = Object.entries(recipe.ingredients);
    if (recipe.source !== 'Simple') unique.add(JSON.stringify(items.sort()));
    const total = bill(recipe.ingredients, groceryPrices);
    if (!Number.isInteger(total) || total <= 0 || !Number.isInteger(recipe.value))
      throw Error(recipe.name);
    if (items.some(([, n]) => !Number.isInteger(n) || n < 1)) throw Error(recipe.name);
    const f = {
      crops: { ...recipe.ingredients },
      dishes: {},
      prepared: {},
      coins: 0,
      mastered: {},
      compost: 0,
      found: {},
    };
    if (recipeCost(f.crops, recipe).charge !== 0) throw Error(recipe.name);
    const round = kitchenRound(recipe);
    const done = round.order.reduce(tryCard, round);
    if (!completeRound(recipe, done) || new Set(done.done).size !== 4) throw Error(recipe.name);
    cook(f, { recipe, round: done, groceries: false });
    if (Object.keys(f.crops).length || f.dishes[recipe.name] !== 1 || f.compost !== 1)
      throw Error(recipe.name);
  }
  expect(unique.size).toBeGreaterThan(1100);
  expect(unique.size).toBe(recipes.filter((r) => r.source !== 'Simple').length);
});

it('only pays for approved missing sides, rejects partial rounds and serves without losing table decorations', () => {
  const f = newFarm();
  const recipe = byRecipe.Limonana;
  const command = { type: 'cook', recipe, groceries: true };
  expect(step(f, command)[0]).toBe(f);
  f.crops.Lemon = 1;
  expect(step(f, { ...command, groceries: false })[0]).toBe(f);
  const round = kitchenRound(recipe);
  const mistake = tryCard(round, round.order[2]);
  expect(mistake.done).toHaveLength(0);
  expect(step(f, { ...command, round: mistake })[0]).toBe(f);
  const served = apply(f, 'cook', { ...command, round: round.order.reduce(tryCard, mistake) });
  expect(served.coins).toBe(f.coins - groceryPrices.Mint - groceryPrices.Sugar);
  const table = servingPlaces(f, { place: 'Home', i: 15 })[0];
  const next = apply(served, 'serve', { name: recipe.name, table });
  expect(next.lastMeal).toMatchObject({ place: 'Home', i: 15, name: 'Limonana' });
  expect(next.dishes.Limonana).toBeUndefined();
  expect(next.served.Limonana).toBe(1);
  const shifted = apply(next, 'move', { place: 'Home', from: 15, i: 2 });
  expect(shifted.lastMeal.i).toBe(2);
  expect(shifted.Home[2].decor).toEqual(f.Home[15].decor);
  expect(apply(shifted, 'clearTable', { place: 'Home', i: 2 }).lastMeal.place).toBeUndefined();
  expect(
    roomAction(shifted, { type: 'refinish', place: 'Home', i: 2, name: pieceName(1, 0, 0) })[0]
  ).toBeNull();
});

it('keeps every kind of wild produce seasonal and replenishes rather than granting twice', () => {
  let f = newFarm();
  for (const [i, c] of Object.entries(f.Wilds)) {
    const cmd = { type: 'forage', place: 'Wilds', i: +i };
    const expected = forageAt(c, 1);
    f = apply(f, 'forage', cmd);
    expect(step(f, cmd)[0]).toBe(f);
    expect(f.gathered[c.item]).toBe(1);
    expect(forageAt(f.Wilds[i], 1).taken).toBe(true);
    expect(forageAt(f.Wilds[i], 2).taken).toBe(false);
    if (expected.bag === 'crops') expect(forageAt(c, 8).reward).not.toEqual(expected.reward);
  }
  expect(Object.keys(f.gathered).length).toBe(Object.keys(wildNodes).length);
  const first = JSON.stringify(f);
  expect(day(f).day).toBe(2);
  expect(JSON.stringify(f)).toBe(first);
});

it('grafts real orchard fruits, records nectar, produces beeswax and rewards animal care', () => {
  const f = newFarm();
  for (const name of orchardFruit) {
    const graft = apply(f, 'graft', { place: 'Orchards', i: 0, name });
    const picked = apply(day(graft), 'care', { place: 'Orchards', i: 0 });
    expect(picked.harvested[name]).toBe(1);
  }
  const bees = apply(f, 'brush', { place: 'Apiary', i: 1 });
  const milk = apply(bees, 'brush', { place: 'Pasture', i: 1 });
  const hen = apply(milk, 'care', { place: 'Pasture', i: 10, name: 'Wheat' });
  const first = day(hen);
  expect(first.Pasture[10].output).toBe(1);
  expect(first.Pasture[1].bond).toBe(2);
  expect(first.Pasture[3].bond).toBe(1);
  const honey = apply(first, 'care', { place: 'Apiary', i: 1 });
  expect(honey.materials.Beeswax).toBe(f.materials.Beeswax + 1);
  expect(honey.blossoms.Rose).toBe(2);
  const groom = apply(honey, 'brush', { place: 'Pasture', i: 1 });
  const second = day(groom);
  expect(second.Pasture[1].output).toBe(3);
  const wool = apply(second, 'care', { place: 'Pasture', i: 3 });
  expect(wool.crops.Wool).toBe(2);
  expect(apply(wool, 'refine', { name: 'Spin wool' }).materials.Cloth).toBe(f.materials.Cloth + 4);
});

it('protects greenhouse columns, waters rows, pollinates neighbours and makes mulch', () => {
  const f = newFarm();
  f.day = 5;
  f.Garden = {
    0: { item: 'Greenhouse' },
    1: { item: 'Worm bed' },
    5: plant('Carrot'),
    6: { item: 'Irrigation' },
    7: plant('Apple'),
    8: { item: 'Hive' },
    12: plant('Pear'),
    18: { item: 'Rain barrel' },
  };
  f.Garden[5].wet = false;
  expect(growth(f, 5)).toMatchObject({ protectedBed: true, watered: true });
  expect(growth(f, 7)).toMatchObject({ shaded: false, watered: true, pollinated: true });
  expect(growth(f, 17).watered).toBe(true);
  expect(growth(f, 11).watered).toBe(false);
  const mulched = apply(f, 'mulch', { i: 1, name: 'Wheat' });
  const grown = day(mulched);
  expect(grown.compost).toBe(f.compost + 3);
  expect(grown.Garden[5].age).toBe(2);
  expect(grown.Garden[7]).toMatchObject({ pollinated: true, pest: true });
  expect(apply(grown, 'care', { i: 7 }).Garden[7].pest).toBe(false);
});

it('allows all pair counts, records the best turns and never touches household funds', () => {
  for (const count of [3, 6, 9]) {
    const f = newFarm();
    let table = cardTable(1, count);
    for (const name of new Set(table.cards.map((c) => c.name))) {
      for (const lang of ['ar', 'en'])
        table = turnCard(
          table,
          table.cards.findIndex((c) => c.lang === lang && c.name === name)
        );
    }
    const best = apply(f, 'pairs', { table });
    expect(best.pairBests[count]).toBe(count);
    expect(best.coins).toBe(f.coins);
    expect(step(best, { type: 'pairs', table })[0]).toBe(best);
    expect(step(f, { type: 'pairs', table: cardTable(1, count) })[0]).toBe(f);
  }
});

it('awards one actual dish a day through all four festival weeks and keeps the best ribbon', () => {
  let f = newFarm();
  for (let d = 1; d <= 28; d++) {
    const tray = kitchenTray(d),
      r = special(d);
    const basket = Object.keys(r.ingredients).reduce(pickIngredient, tray);
    expect(assembled(basket)).toBe(true);
    const cooked = tray.kitchen.order.reduce(pickStation, basket);
    expect(resultFor(cooked)).toBe(3);
    const once = apply(f, 'challenge', { tray: cooked });
    const twice = apply(once, 'challenge', { tray: { ...cooked, misses: 1, clue: true } });
    expect(twice.ribbons[r.name]).toBe(3);
    expect(twice.dishes[r.name]).toBe(1);
    expect(twice.crops).toEqual(f.crops);
    expect(twice.coins).toBe(f.coins);
    f = day(twice);
    expect(step(f, { type: 'challenge', tray: cooked })[0]).toBe(f);
  }
  expect(Object.keys(f.ribbons).length).toBe(28);
  expect(special(29)).toBe(special(1));
});
it('tracks live shortages across rooms, points to foraging and stops when the matching project is ready', async () => {
  const { projectInfo, sources } = await import('./plans.js');
  const pin = { kind: 'dish', name: 'Limonana' };
  const start = apply(newFarm(), 'plan', { pin });
  expect(normalizeFarm(start).project).toEqual(pin);
  expect(projectInfo(start).missing).toEqual({ Lemon: 1, Mint: 1, Sugar: 1 });
  const mint = sources(start, 'Mint', 1).available.to;
  const foraged = apply(start, 'snip', { place: mint[0], i: mint[2] });
  expect(projectInfo(foraged).missing).toEqual({ Lemon: 1, Sugar: 1 });
  const paid = apply(apply(foraged, 'buy', { name: 'Lemon' }), 'buy', { name: 'Sugar' });
  expect(projectInfo(paid).missing).toEqual({});
  const cooked = apply(paid, 'cook', { recipe: pin.name });
  expect(projectInfo(cooked)).toBeNull();
  const bed = pieceName(29, 7, 3);
  const furniture = apply(cooked, 'plan', { pin: { kind: 'piece', name: bed } });
  expect(sources(furniture, 'Varnish', 1).available.to[3]).toBe('Mix varnish');
  const ready = apply(furniture, 'refine', { name: 'Mix varnish' });
  expect(projectInfo(ready).missing).toEqual({});
  expect(apply(ready, 'craft', { name: bed }).project).toBeUndefined();
});
