import { it, expect } from 'vitest';
import { newFarm, step, normalizeFarm } from './farm.js';
import { byRecipe, recipes, kitchenWords } from './catalog.js';
import { kitchenRound } from './cooking.js';
import { WORDS } from '../../data/opening/learning.js';
import { coldStart, stationFor, nextKnobs, replayKnobs, turnKnob, solvedKnobs } from './hearth.js';

it('has unique ingredient bills, unique names and existing ingredient words', () => {
  const bills = new Set(),
    titles = new Set();
  for (const r of recipes) {
    const values = Object.entries(r.ingredients).sort();
    const key = JSON.stringify(values);
    if (bills.has(key) || titles.has(r.name) || values.length < (r.source === 'House' ? 2 : 3))
      throw Error(r.name);
    bills.add(key);
    titles.add(r.name);
  }
  expect(titles.size).toBeGreaterThan(2500);
  for (const id of Object.values(kitchenWords)) expect(WORDS[id]?.ar, id).toBeTruthy();
});
it('solves all station profiles even after a misstep and gives playable hints', () => {
  const stations = recipes.filter((r) => stationFor(r));
  expect(stations.length).toBeGreaterThan(900);
  const profiles = new Map(stations.map((r) => [r.method, r]));
  expect(profiles.size).toBe(11);
  const routes = new Set();
  for (const r of profiles.values()) {
    const station = stationFor(r),
      start = coldStart(),
      moves = nextKnobs(station);
    expect(solvedKnobs(r, { meal: r.name, moves }), r.name).toBe(true);
    routes.add(station.steps.map((s) => s.mark).join());
    let at = start;
    for (const m of moves) {
      const hint = turnKnob(station, at, m);
      expect(hint).not.toEqual(at);
      for (const deviation of [-1, 0, 1]) {
        const slip = turnKnob(station, at, deviation),
          path = nextKnobs(station, slip);
        const end = path.reduce((s, v) => turnKnob(station, s, v), slip);
        expect(end.stage).toEqual(station.steps.length);
      }
      at = hint;
    }
    expect(replayKnobs(station, [...moves, 0])).toBeNull();
  }
  expect(routes.size).toBe(profiles.size);
});
it('charges once on a finished round and keeps the best count through a reload', () => {
  const f = newFarm(),
    recipe = byRecipe['Wheat loaf'],
    station = stationFor(recipe),
    moves = nextKnobs(station);
  const make = (farm, m, extra = {}) =>
    step(farm, {
      type: 'cook',
      recipe,
      stove: { meal: recipe.name, moves: m },
      groceries: true,
      ...extra,
    })[0];
  for (const m of [
    null,
    [],
    moves.slice(0, -1),
    [...moves, 0],
    [2, ...moves],
    [...Array(41).fill(0), ...moves],
  ])
    expect(make(f, m)).toBe(f);
  const round = kitchenRound(recipe);
  round.done = round.order;
  expect(make(f, moves, { round })).toBe(f);
  expect(make(f, moves, { recipe: byRecipe['Shakshuka'] })).toBe(f);
  const winner = make(f, moves);
  expect(winner.compost).toBe(f.compost + 1);
  expect(winner.crops.Wheat).toBe(f.crops.Wheat - 1);
  expect(winner.dishes[recipe.name]).toBe(1);
  expect(winner.stoveBests[recipe.name]).toBe(moves.length);
  const slower = make(normalizeFarm(JSON.parse(JSON.stringify(winner))), [0, ...moves]);
  expect(slower.dishes[recipe.name]).toBe(2);
  expect(slower.stoveBests[recipe.name]).toBe(moves.length);
  expect(normalizeFarm({ stoveBests: { fake: 3, [recipe.name]: -1 } }).stoveBests).toEqual({});
});
