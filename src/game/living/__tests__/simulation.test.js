import { describe, it, expect } from 'vitest';
import { newTown, advanceTown, act, restoreTown, dayOf } from '../simulation.js';
import { makeGrid, pathTo, walkable, nearestFreeTile } from '../navigation.js';
import { loadTown, saveTown, SAVE_KEY } from '../persistence.js';
const action = (s, a) => act(s, a).state;
const supplied = () => action(action(newTown(), 'water'), 'supply');
describe('a working bakery', () => {
  it('does not conjure bread without water, or multiply a full jug', () => {
    expect(advanceTown(newTown(), 120).stock.bread).toBe(0);
    let s = action(newTown(), 'water');
    s = action(s, 'water');
    expect(s.bag.water).toBe(1);
    s = action(s, 'supply');
    s = action(s, 'supply');
    expect(s.stock.water).toBe(1);
  });
  it('consumes once, resumes an interrupted batch and produces exactly three loaves', () => {
    const s = advanceTown(supplied(), 5);
    expect(s.phase).toBe('baking');
    expect(s.stock).toEqual({ flour: 1, water: 0, bread: 0 });
    const resumed = restoreTown(JSON.stringify(s));
    expect(advanceTown(resumed, 7)).toEqual(advanceTown(supplied(), 12));
    expect(advanceTown(resumed, 100).stock.bread).toBe(3);
  });
  it('requires a real delivery and prevents repeat rewards across reload', () => {
    let s = action(newTown(), 'deliver');
    expect(s.deliveries).toBe(0);
    s = action(advanceTown(supplied(), 12), 'collect');
    expect(s.bag.bread).toBe(3);
    s = action(s, 'collect');
    expect(s.bag.bread).toBe(3);
    s = action(s, 'deliver');
    expect(s.bag.bread).toBe(0);
    expect(s.deliveries).toBe(1);
    s = action(restoreTown(JSON.stringify(s)), 'deliver');
    expect(s.deliveries).toBe(1);
  });
  it('unlocks a visible supply chain only after helping, preserves it through a new day', () => {
    expect(action(newTown(), 'repair').channelRepaired).toBe(false);
    let s = action(action(advanceTown(supplied(), 12), 'collect'), 'deliver');
    s = action(s, 'repair');
    expect(s.channelRepaired).toBe(true);
    const firstStock = { ...s.stock };
    s = action(s, 'repair');
    expect(s.stock).toEqual(firstStock);
    const tomorrow = action(s, 'rest-dawn');
    expect(dayOf(tomorrow)).toBe(dayOf(s) + 1);
    expect(tomorrow.deliveries).toBe(1);
    expect(tomorrow.stock.bread).toBeLessThanOrEqual(6);
    expect(action(action(tomorrow, 'collect'), 'deliver').deliveries).toBe(2);
  });
  it('does not start work at night, but finishes bread already in the oven', () => {
    const s = supplied();
    s.minute = 1200;
    expect(advanceTown(s, 5).phase).toBe('waiting');
    const baking = advanceTown(supplied(), 5);
    baking.minute = 1199;
    expect(advanceTown(baking, 10).stock.bread).toBe(3);
  });
  it('is independent of frame chunking and never mutates input', () => {
    const start = supplied(),
      before = JSON.stringify(start);
    expect(advanceTown(advanceTown(start, 7), 13)).toEqual(advanceTown(start, 20));
    expect(JSON.stringify(start)).toBe(before);
  });
  it('rejects malformed or incompatible saves', () => {
    for (const s of [
      'bad',
      null,
      { ...newTown(), version: 9 },
      { ...newTown(), remaining: -1 },
      { ...newTown(), phase: 'baking', remaining: 0 },
      { ...newTown(), bag: { water: 99, bread: 3 } },
    ])
      expect(restoreTown(s)).toBeNull();
  });
});
describe('world boundaries', () => {
  it('restores characters beside an occupied spawn without hiding the player', () => {
    const grid = makeGrid({ width: 48, height: 48, tile: 16, blocked: [[0, 0]] });
    const tile = nearestFreeTile(grid, [1, 1], new Set(['1,1', '2,1']));
    expect(tile).not.toEqual([1, 1]);
    expect(tile).not.toEqual([2, 1]);
    expect(walkable(grid, tile)).toBe(true);
  });
  it('routes around solid squares and refuses unreachable targets', () => {
    const grid = makeGrid({
      width: 64,
      height: 64,
      tile: 16,
      blocked: [
        [1, 0],
        [1, 1],
        [1, 2],
      ],
    });
    const path = pathTo(grid, [0, 0], [2, 0]);
    expect(path).toContainEqual([1, 3]);
    expect(path.every((p) => walkable(grid, p))).toBe(true);
    expect(pathTo(grid, [0, 0], [1, 1])).toEqual([]);
  });
  it('preserves an unreadable save and handles storage failures', () => {
    const storage = {
      getItem: () => '{broken',
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(loadTown(storage).writable).toBe(false);
    expect(saveTown(storage, newTown())).toBe(false);
    const valid = { getItem: (k) => (k === SAVE_KEY ? JSON.stringify(supplied()) : null) };
    expect(loadTown(valid).state.helpedYasmin).toBe(true);
  });
});
