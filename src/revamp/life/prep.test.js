import { WORDS } from '../../data/opening/learning.js';
import { it, expect } from 'vitest';
import { byRecipe, recipes } from './catalog.js';
import { cook, recipeCost } from './cooking.js';
import { drawPrep } from './trayArt.js';
import {
  replayPrep,
  prepFor,
  ready,
  prepHint,
  stamped,
  prepMove,
  solvedPrep,
  trayLimit,
} from './trayWork.js';
import { notePicking } from './pickings.js';
import { batchKey } from './dayMarket.js';
import { plateSummary } from './dishLabels.js';
import { newFarm, step, normalizeFarm } from './farm.js';
import { atAddress } from './annex.js';
import { tastingRooms, replyFor, placeCards } from './tableCall.js';
import { prepProgress } from './prepBook.js';
const bread = 'Onion skillet bread',
  coffee = 'Date and milk coffee';
const solve = (name) => {
  const board = prepFor(byRecipe[name]);
  return { meal: name, moves: prepHint(board, board.initial) };
};
const save = (f) => normalizeFarm(JSON.parse(JSON.stringify(f)));
const apply = (farm, action) => {
  const [next, msg] = step(farm, action);
  if (next === farm) throw Error(msg);
  return next;
};
it('checks every recipe by replay and physically uses its ingredients only once', () => {
  const oven = recipes.filter((r) => r.category === 'Bakery'),
    pours = recipes.filter((r) => r.category === 'Drinks');
  const shapes = new Set(),
    targets = new Set();
  for (const item of [...oven, ...pours]) {
    const board = prepFor(item),
      path = prepHint(board, board.initial);
    let state = board.initial;
    if (!path?.length) throw Error('No solution for ' + item.name);
    for (const m of path) {
      if (board.kind === 'tray') {
        const mask = stamped(board, state, m[1]);
        for (const [x, y] of mask) {
          if (mask.length > 1 && !mask.some(([u, v]) => Math.abs(u - x) + Math.abs(v - y) === 1))
            throw Error('Detached pastry ' + item.name);
        }
      }
      state = prepMove(board, state, m);
      if (
        board.kind === 'pour' &&
        (state.some((n, i) => n < 0 || n > board.cap[i]) ||
          state.reduce((a, b) => a + b, 0) !== board.cap[0])
      )
        throw Error('Spill ' + item.name);
    }
    if (!ready(board, state) || !solvedPrep(item, { meal: item.name, moves: path }))
      throw Error('Incomplete ' + item.name);
    if (board.kind === 'tray') {
      shapes.add(state.slots.join('.'));
      if (state.slots.includes(0)) throw Error('Empty spot ' + item.name);
    } else targets.add([board.cap, board.target].join('/'));
    const farm = {
      day: 1,
      coins: 0,
      crops: { ...item.ingredients },
      dishes: {},
      prepared: {},
      compost: 0,
      found: {},
    };
    const [ok] = cook(farm, { recipe: item, prep: { meal: item.name, moves: path } });
    if (!ok || Object.keys(ok.crops).length || ok.dishes[item.name] !== 1 || ok.compost !== 1)
      throw Error('Bad portion ' + item.name);
  }
  expect(shapes.size).toBeGreaterThan(16);
  expect(targets.size).toBeGreaterThan(15);
  expect(oven.length + pours.length).toBeGreaterThanOrEqual(913);
});
it('keeps hints, mistakes and progress independent for several paused recipes', () => {
  const initial = newFarm();
  let f = initial;
  for (const name of [bread, coffee]) {
    const game = solve(name);
    const moves = game.moves.slice(0, 2);
    f = save(apply(f, { type: 'prep', name, draft: { moves } }));
    const prep = f.prepDrafts[name];
    expect(prep.moves).toEqual(moves);
    expect(prepProgress(byRecipe[name], prep)).toMatch(/^2 /);
    expect(f.coins).toBe(initial.coins);
    expect(f.crops).toEqual(initial.crops);
    const board = prepFor(byRecipe[name]),
      state = replayPrep(board, prep.moves);
    expect([...moves, ...prepHint(board, state)]).toEqual(game.moves);
    for (const invalid of [
      null,
      [[]],
      [[1, -1]],
      [['1', 0]],
      [[0, 3.5]],
      [[7, 9]],
      Array(trayLimit + 1).fill([1, 0]),
    ]) {
      expect(step(f, { type: 'prep', name, draft: { moves: invalid } })[0]).toBe(f);
      expect(solvedPrep(byRecipe[name], { meal: name, moves: invalid })).toBe(false);
    }
    expect(
      step(f, { type: 'cook', recipe: name, groceries: true, prep: { meal: name, moves } })[0]
    ).toBe(f);
    expect(
      step(f, {
        type: 'cook',
        recipe: name,
        groceries: true,
        prep: { ...game, moves: [...game.moves, game.moves[0]] },
      })[0]
    ).toBe(f);
  }
  expect(Object.keys(f.prepDrafts)).toEqual([bread, coffee]);
  const finished = save(
    apply(f, { type: 'cook', recipe: coffee, prep: solve(coffee), groceries: true })
  );
  expect(finished.coins).toEqual(f.coins - recipeCost(f.crops, byRecipe[coffee]).charge);
  expect(finished.prepDrafts).toEqual({ [bread]: f.prepDrafts[bread] });
  expect(finished.prepBests[coffee]).toEqual(solve(coffee).moves.length);
  expect(finished.stoveBests[coffee]).toBeUndefined();
  expect(finished.plates[0].style).toBe('Measured pour');
});
it('draws every moving part in the worktop at native resolution', () => {
  const g = {
    fillRect(x, y, w, h) {
      if (!this.fillStyle || x < 0 || y < 0 || x + w > 160 || y + h > 112)
        throw Error('Out of bounds ' + [x, y, w, h].join('/'));
    },
  };
  const seen = new Set();
  for (const recipe of recipes) {
    const board = prepFor(recipe);
    if (!board) continue;
    const key =
      board.kind === 'tray'
        ? recipe.method + board.stamps.map((t) => t.length).join('-')
        : recipe.method + board.cap.join('-');
    if (seen.has(key)) continue;
    seen.add(key);
    let state = board.initial;
    for (const move of prepHint(board, state)) {
      drawPrep(g, recipe, board, state, { turn: move[1], source: move[0] });
      state = prepMove(board, state, move);
    }
    drawPrep(g, recipe, board, state);
  }
  expect(seen.size).toBeGreaterThan(24);
});
it('survives a restock, rejects stale labels and respects exact harvest choice', () => {
  const f = newFarm(),
    name = 'Tomato flatbread',
    seed = 'Early Girl tomato';
  f.day = 2;
  f.crops[seed] = 3;
  notePicking(f, seed, 1, 'Garden', 6, 'Season pick');
  notePicking(f, seed, 2, 'Garden', 8, 'Rich soil');
  const label = batchKey(f.pickings[1]);
  const make = {
    type: 'cook',
    recipe: name,
    preferred: seed,
    label,
    groceries: true,
    prep: solve(name),
  };
  const prepared = save(apply(f, make));
  expect(prepared.crops[seed]).toBe(2);
  expect(prepared.crops.Tomato).toBe(f.crops.Tomato);
  expect(prepared.pickings).toEqual([f.pickings[0]]);
  expect(prepared.plates[0].picking).toEqual(f.pickings[1]);
  expect(step(prepared, make)[0]).toBe(prepared);
  const different = save(apply(prepared, { ...make, label: batchKey(f.pickings[0]) }));
  expect(different.plates.map((p) => p.picking.i)).toEqual([8, 6]);
  const sold = save(apply(different, { type: 'sell', name, recipe: byRecipe[name] }));
  expect(sold.plates.map((p) => p.picking.i)).toEqual([8]);
  const served = save(apply(sold, { type: 'serve', name }));
  expect(plateSummary(served.lastMeal.plate)).toContain(seed);
  expect(served.plates).toEqual([]);
});
it('records real labels on guest tables and pays for a favourite once per day', () => {
  const f = newFarm();
  notePicking(f, 'Onion', 2, 'Garden', 7, 'Rich soil');
  const make = { type: 'cook', recipe: bread, prep: solve(bread), groceries: true };
  const fresh = save(apply(f, make));
  const room = tastingRooms(fresh, bread).find((r) => r.door.id === 'Bakery');
  const visit = { type: 'inside', place: room.door.place, i: room.door.i };
  const offer = { ...visit, op: { type: 'serve', i: room.spot.i, name: bread } };
  const served = save(apply(fresh, offer));
  expect(fresh.pickings[0].count).toBe(1);
  expect(served.crops.Flour).toBe(fresh.crops.Flour + 2);
  expect(atAddress(served, visit.place, visit.i).view.lastMeal.plate.picking.name).toBe('Onion');
  const id = room.door.host.id;
  expect(served.suppers[id].visits).toBe(1);
  expect(replyFor(served.suppers[id])).toContain('onion');
  expect(served.lastMeal).toBeUndefined();
  const again = save(apply(served, make));
  expect(tastingRooms(again, bread).some((r) => r.door.host.id === id)).toBe(false);
  const clear = apply(again, { ...visit, op: { type: 'clearTable', i: room.spot.i } });
  const second = save(apply(clear, offer));
  expect(second.crops.Flour).toBe(clear.crops.Flour);
  expect(second.suppers[id].visits).toBe(1);
  expect(second.suppers[id].giftDay).toBe(1);
  expect(second.pickings).toEqual([]);
  expect(second.plates).toEqual([]);
});
it('preserves old unlabelled stock, ignores invalid records and keeps the input untouched', () => {
  const raw = {
    dishes: { [bread]: 1 },
    lastMeal: { name: bread, day: 1, plate: 'bad' },
    prepBests: { fake: 1, [coffee]: 1 },
    prepDrafts: { [bread]: { moves: [[30, 0]] }, fake: { moves: [] } },
    suppers: { 3: { plate: 4 }, 999: { day: 1 } },
    plates: [null, { name: coffee, day: 2 }, {}],
  };
  const old = JSON.stringify(raw);
  const cleaned = normalizeFarm(raw);
  expect(JSON.stringify(raw)).toEqual(old);
  expect(cleaned.prepDrafts).toEqual({});
  expect(cleaned.prepBests).toEqual({});
  expect(cleaned.suppers).toEqual({});
  expect(cleaned.plates).toEqual([]);
  expect(cleaned.lastMeal).not.toHaveProperty('plate');
  expect(apply(cleaned, { type: 'serve', name: bread }).lastMeal).not.toHaveProperty('plate');
});

it('gives every dish three distinct place cards with complete existing vocabulary', () => {
  for (const recipe of recipes) {
    const words = placeCards(recipe);
    const valid = words.every((id) => WORDS[id]?.ar && WORDS[id]?.tr && WORDS[id]?.en);
    if (!valid || new Set(words.map((id) => WORDS[id].ar)).size !== 3)
      throw Error('Missing word for ' + recipe.name);
  }
  expect(placeCards(byRecipe[coffee])).toContain('tamr');
});
