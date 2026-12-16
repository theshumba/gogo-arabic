import { it, expect } from 'vitest';
import { crops, recipes, furniture, sites, shapes, patterns, finishes, spaces } from './catalog.js';
import { newFarm, step, growth, ready, saveFarm, loadFarm, season, key } from './farm.js';
import { readFileSync } from 'node:fs';

it('keeps named collections and furniture combinations distinct', () => {
  for (const [items, min] of [
    [crops, 400],
    [recipes, 1000],
    [furniture, 5000],
  ]) {
    expect(items.length).toBeGreaterThanOrEqual(min);
    expect(new Set(items.map((it) => it.name)).size).toBe(items.length);
  }
  expect(furniture.length).toBe(shapes.length * patterns.length * finishes.length);
  for (const [id, x, y, w, h] of Object.values(sites)) {
    const png = readFileSync('public/revamp/places/' + id + '/objects.png');
    expect(x + w).toBeLessThanOrEqual(png.readUInt32BE(16));
    expect(y + h).toBeLessThanOrEqual(png.readUInt32BE(20));
  }
});
it('plants each crop, harvests and cooks three dishes without touching the story', () => {
  for (const [i, crop] of crops.entries()) {
    let f = newFarm();
    f.coins = 100;
    f.crops = {};
    const act = (type, args = {}) => {
      [f] = step(f, { type, i: 8, ...args });
    };
    act('put', { name: crop.name });
    for (let j = 0; j < crop.days; j++) {
      if (ready(f.Garden[8])) break;
      act('water');
      act('day');
    }
    if (!ready(f.Garden[8])) throw Error(crop.name);
    act('care');
    for (const r of recipes.slice(i * 3, i * 3 + 3)) {
      act('cook', { recipe: r });
      act('sell', { recipe: r, name: r.name });
    }
    expect(f.sold).toBe(3);
    expect(Object.keys(f.found)).toHaveLength(3);
  }
});
it('keeps plots in their locations, moves, refuses occupied cells and persists separately', () => {
  let f = newFarm();
  for (const [place, [cols, rows]] of Object.entries(spaces)) {
    const i = +Object.keys(f[place])[0],
      to = Array.from({ length: rows * cols }, (_, j) => j).find((j) => !f[place][j]);
    const original = f[place][i];
    expect(step(f, { type: 'put', place, i, name: 'House' })[0]).toBe(f);
    [f] = step(f, { type: 'move', place, i: to, from: i });
    expect(f[place][to]).toEqual(original);
  }
  expect(key.startsWith('gogo-revamp:')).toBe(true);
  expect(saveFarm(f)).toBe(true);
  expect(loadFarm()).toEqual(f);
});
it('handles animal care, irrigation, compost, seasonal changes and incorrect deliveries', () => {
  let f = newFarm();
  const act = (type, args = {}) => {
    [f] = step(f, { type, ...args });
  };
  expect(step(f, { type: 'order', name: 'Tomato' })[0]).toBe(f);
  act('order', { name: 'Carrot' });
  expect(f.orders).toBe(1);
  act('care', { i: 9 });
  act('compost', { i: 5 });
  act('day');
  expect(f.Garden[5].soil).toBe(2);
  expect(growth(f, 8).protectedBed).toBe(true);
  act('care', { i: 9 });
  act('care', { i: 3 });
  expect(f.crops.Egg).toBe(1);
  expect(f.crops.Honey).toBe(1);
  for (let i = 2; i < 8; i++) act('day');
  expect(growth(f, 5).watered).toBe(true);
  expect(season(f.day)).toBe(1);
  expect(f.compost).toBe(8);
});
