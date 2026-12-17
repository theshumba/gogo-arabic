import { it, expect } from 'vitest';
import { recipes, byRecipe } from './catalog.js';
import { newFarm, normalizeFarm, step } from './farm.js';
import { foodGroup } from './nursery.js';
import { recipeCost, servingPlaces } from './cooking.js';
import {
  readService,
  makeService,
  serviceScore,
  instruction,
  nextMove,
  tryMove,
  moveLimit,
  cookVersion,
} from './windowCook.js';
import { drawWindow, kitchenSize, stations } from './windowArt.js';
import { pixels } from '../../../scripts/revamp/life/pixels.mjs';

function solve(board, from = []) {
  const moves = from.slice();
  for (;;) {
    const now = readService(board, moves);
    if (!now) throw Error('Unreachable step in ' + board.recipe.name);
    if (now.done) return moves;
    moves.push(nextMove(now.task, now.value));
  }
}
const play = (f, recipe, moves) =>
  step(f, { type: 'windowCook', name: recipe.name, draft: { v: cookVersion, moves } })[0];
const serve = (f, recipe, moves, more = {}) =>
  step(f, {
    type: 'cook',
    recipe,
    supper: { meal: recipe.name, moves },
    groceries: true,
    ...more,
  })[0];

it('collects every listed portion, finishes every movement and pays for one dish across the whole book', () => {
  const plans = new Set(),
    families = new Set(),
    methods = new Set();
  const starter = newFarm();
  for (const recipe of recipes) {
    const board = makeService(recipe),
      moves = solve(board);
    const { plan } = board;
    const list = plan[0].choices
      .flatMap((name, i) => (plan[0].goal[i] ? [[name, plan[0].goal[i]]] : []))
      .sort();
    expect(list).toEqual(Object.entries(recipe.ingredients).sort());
    plans.add(JSON.stringify(list));
    methods.add(recipe.method);
    families.add(recipe.category);
    if (moves.length !== serviceScore(board) || moves.length >= moveLimit) throw Error(recipe.name);
    const world = { ...starter, crops: { ...recipe.ingredients }, coins: 0 };
    const prepared = play(world, recipe, moves),
      dish = serve(prepared, recipe, moves);
    const spot = servingPlaces(prepared)[0];
    const toTable = serve(prepared, recipe, moves, {
      supper: { meal: recipe.name, moves, atTable: spot },
    });
    if (
      toTable.lastMeal?.name !== recipe.name ||
      toTable.lastMeal.plate?.style !== 'Window kitchen' ||
      toTable.served[recipe.name] !== 1 ||
      toTable.dishes[recipe.name] ||
      toTable.lastMeal.i !== spot.i ||
      toTable.lastMeal.place !== spot.place ||
      toTable.windowDrafts?.[recipe.name]
    )
      throw Error('No plate at the table for ' + recipe.name);
    if (
      dish.windowBests?.[recipe.name] !== moves.length ||
      dish.windowDrafts?.[recipe.name] ||
      dish.dishes[recipe.name] !== 1 ||
      dish.coins ||
      Object.values(dish.crops).some((n) => n > 0)
    )
      throw Error('Could not serve ' + recipe.name);
  }
  expect(plans.size).toBe(recipes.length);
  expect(plans.size).toBeGreaterThanOrEqual(1000);
  expect(methods.size).toBe(35);
  expect(families.size).toBe(7);
}, 30000);

it('buys real supplies from an empty pantry and brings a thousand distinct combinations home', () => {
  const dishes = new Set();
  const shopper = { ...newFarm(), coins: 100, crops: {} };
  for (const recipe of recipes) {
    const name = recipe.ingredient;
    const quantity = recipe.ingredients[name];
    const [stocked] = step(shopper, { type: 'buy', name, quantity });
    const cost = recipeCost(stocked.crops, recipe);
    if (stocked.coins >= shopper.coins || stocked.crops[name] !== quantity || cost.short)
      throw Error('Missing groceries for ' + recipe.name);
    const moves = solve(makeService(recipe));
    const prepared = play(stocked, recipe, moves);
    const dinner = serve(prepared, recipe, moves, {
      supper: { meal: recipe.name, moves, atTable: servingPlaces(prepared)[0] },
    });
    if (
      dinner.lastMeal?.name !== recipe.name ||
      dinner.coins !== stocked.coins - cost.charge ||
      dinner.coins < 0 ||
      Object.values(dinner.crops).some((n) => n > 0)
    )
      throw Error('Unpaid dinner for ' + recipe.name);
    // Ignore single-produce variations, quantity, method and crop cultivar.
    if (recipe.source !== 'Simple')
      dishes.add(
        [...new Set(Object.keys(recipe.ingredients).map((n) => foodGroup(n) || n))].sort().join('+')
      );
  }
  expect(dishes.size).toBeGreaterThanOrEqual(1000);
}, 30000);

it('turns a detour into a shorter route or a clear refusal at each kind of worktop', () => {
  const tried = new Set();
  for (const recipe of recipes) {
    if (tried.has(recipe.method)) continue;
    tried.add(recipe.method);
    const board = makeService(recipe),
      moves = solve(board);
    for (let j = 0; j < moves.length; j++) {
      const before = moves.slice(0, j);
      const { task, value } = readService(board, before);
      const copy = instruction(task, value);
      expect(copy.ar).toMatch(/[\u0621-\u064a]/u);
      expect(copy.en && copy.action && copy.state).toBeTruthy();
      for (let i = 0; i < task.choices.length; i++) {
        const p = tryMove(task, value, i),
          replay = readService(board, before.concat(i));
        if (p === null) {
          expect(replay).toBeNull();
          expect(copy.miss).toBeTruthy();
        } else expect(solve(board, before.concat(i)).length).toBeLessThan(moveLimit);
      }
    }
  }
}, 15000);

it('keeps every unfinished dish and its receipt through rest, a changed pantry and a save', () => {
  const f = newFarm(),
    recipe = byRecipe['Wheat loaf'],
    board = makeService(recipe),
    moves = solve(board);
  f.crops = { Wheat: recipe.ingredients.Wheat };
  const { charge } = recipeCost(f.crops, recipe);
  expect(charge).toBeGreaterThan(0);
  f.coins = charge;
  let now = f;
  for (let i = 0; i < moves.length; i++) {
    now = normalizeFarm(play(now, recipe, moves.slice(0, i + 1)));
    expect(now.crops).toEqual(f.crops);
    expect(now.coins).toBe(charge);
    if (i < moves.length - 1) expect(serve(now, recipe, moves)).toBe(now);
  }
  now = normalizeFarm(step(now, { type: 'day' })[0]);
  expect(now.windowDrafts[recipe.name].moves).toEqual(moves);
  for (const more of [
    { groceries: false },
    { prep: {} },
    { round: {} },
    { stove: {} },
    { label: 'Missing harvest' },
  ])
    expect(serve(now, recipe, moves, more)).toBe(now);
  for (const patch of [{ crops: {} }, { coins: 0 }]) {
    const poor = { ...now, ...patch };
    expect(serve(poor, recipe, moves)).toBe(poor);
  }
  const paid = normalizeFarm(serve(now, recipe, moves));
  expect(paid.coins).toBe(now.coins - charge);
  expect(paid.windowBests[recipe.name]).toBe(moves.length);
  expect(paid.dishes[recipe.name]).toBe(1);
  expect(paid.compost).toBe(now.compost + 1);
  expect(paid.windowDrafts).toEqual({});
  const renewed = { ...paid, coins: charge, crops: f.crops };
  expect(serve(renewed, recipe, moves)).toBe(renewed);
});
it('does not pay out on broken receipts, extra moves or unknown saves', () => {
  const f = newFarm(),
    recipe = byRecipe['Wheat loaf'],
    board = makeService(recipe),
    moves = solve(board);
  for (const bad of [
    null,
    {},
    [null],
    ['0'],
    [NaN],
    [-1],
    [0.5],
    [32],
    moves.concat(0),
    Array(moveLimit + 1).fill(1),
  ]) {
    expect(readService(board, bad)).toBeNull();
    expect(play(f, recipe, bad)).toBe(f);
  }
  const crushed = normalizeFarm({
    ...f,
    windowDrafts: { Broken: {}, [recipe.name]: { v: cookVersion + 1, moves } },
    windowBests: { Broken: 12, [recipe.name]: 1 },
  });
  expect(crushed.windowDrafts).toEqual({});
  expect(crushed.windowBests).toEqual({});
  const edited = play(play(f, recipe, moves), recipe, []);
  expect(edited.windowDrafts).toEqual({});
  expect(edited.coins).toBe(f.coins);
});
it('keeps actions and guides within the woodcut, including all final dishes', () => {
  const found = new Set();
  for (const recipe of recipes) {
    const board = makeService(recipe);
    for (const task of board.plan) {
      const marks = stations(task);
      if (marks.length !== task.choices.length)
        throw Error('Missing clickable mark at ' + recipe.name);
      const [w, h] = kitchenSize;
      for (const [x, y, dx, dy] of marks) {
        if (x - dx < 0 || x + dx >= w || y - dy < 0 || y + dy >= h)
          throw Error('Clipped marker at ' + recipe.name);
      }
    }
    if (found.has(recipe.method)) continue;
    found.add(recipe.method);
    const moves = solve(board),
      frame = pixels(...kitchenSize);
    for (let i = 0; i <= moves.length; i++) {
      const state = readService(board, moves.slice(0, i));
      drawWindow(frame, board, state, i % 5, moves[i]);
      if (frame.clips) throw Error('Clip at ' + recipe.name + ' ' + state.step);
    }
  }
}, 20000);
it('brings the actual plate to the room without replacing a meal or reusing the receipt', () => {
  const f = newFarm(),
    recipe = byRecipe['Carrot and tomato soup'],
    moves = solve(makeService(recipe));
  const saved = play(f, recipe, moves),
    spot = servingPlaces(f)[0];
  const deliver = (farm, atTable) =>
    serve(farm, recipe, moves, { supper: { meal: recipe.name, moves, atTable } });
  expect(deliver(saved, { place: 'Other', i: spot.i })).toBe(saved);
  const served = normalizeFarm(deliver(saved, spot));
  expect(served.lastMeal.plate.style).toBe('Window kitchen');
  expect(served.windowBests[recipe.name]).toBe(moves.length);
  expect(served.served[recipe.name]).toBe(1);
  expect(served.crops.Carrot).toBe(f.crops.Carrot - 1);
  const occupied = play(served, recipe, moves);
  expect(deliver(occupied, spot)).toBe(occupied);
  expect(serve(occupied, recipe, moves).plates[0].style).toBe('Window kitchen');
});
