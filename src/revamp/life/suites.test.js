import { it, expect } from 'vitest';
import { step, normalizeFarm, newFarm } from './farm.js';
import { findPiece, pieceName, designFor, roomNames, designs } from './furnishings.js';
import {
  suiteIndex,
  suiteAt,
  suiteId,
  suiteOffset,
  suiteCount,
  roomsOfWork,
  wings,
  fitSlots,
  refit,
} from './suites.js';
import { doorstep, visit } from './walk.js';
import {
  landing,
  route,
  fieldFor,
  atPlot,
  footprint,
  doors,
  unit,
  createRover,
} from './roomMotion.js';
import { bill, materialPrices, tasks } from './workshop.js';
import { stationIn } from './rooms.js';
import { targetInfo } from './plans.js';
import { servingPlaces } from './cooking.js';

const choice = (family = 0, main = 0, left = 0, right = 0) =>
  pieceName(suiteId(family, main, left, right), 0, 9);
function apply(f, action) {
  const [after, message] = step(f, { place: 'Home', i: 2, ...action });
  if (after === f) throw Error(message);
  return after;
}
it('keeps the 156 single pieces independent of 5,120 three-piece room plans', () => {
  expect(designs).toHaveLength(156);
  expect(roomsOfWork.flatMap((g) => g.main)).toHaveLength(80);
  expect(Object.values(wings).flat()).toHaveLength(80);
  expect(suiteCount).toBe(5120);
  const names = new Set(),
    seen = new Set(),
    f = newFarm();
  for (let k = suiteOffset; k < suiteOffset + suiteCount; k++) {
    const d = suiteAt(k),
      name = pieceName(k, k % 10, k % 20),
      item = findPiece(name);
    names.add(d.shape);
    if (suiteIndex(d.shape) !== k || item?.s !== k || item.name !== name)
      throw Error('Lost suite ' + d.shape);
    if (!Number.isFinite(bill(d.cost, materialPrices))) throw Error('Unpriced ' + d.shape);
    f.Home[2] = { item: name };
    for (const slot of fitSlots) {
      const action = visit(f, 'Home', 2, {}, slot);
      if (!action.label || action.edit) throw Error('Inert ' + d[slot].title);
      if (
        action.tab === 'Workshop' &&
        !['Stored', 'Furniture', 'Materials', 'Collections'].includes(action.section)
      ) {
        if (!tasks.some((t) => t.station === action.section))
          throw Error('No matching station ' + action.section);
      }
      seen.add(d[slot].title);
    }
  }
  expect(names.size).toBe(suiteCount);
  expect(seen.size).toBe(160);
  expect(suiteAt(suiteOffset - 1)).toBeUndefined();
  expect(findPiece(choice() + ' / extra')).toBeUndefined();
});
it('can assemble, light, change one side and salvage the old fitting exactly once', () => {
  const first = newFarm(),
    name = choice(),
    spec = designFor(findPiece(name).s);
  expect(targetInfo({ kind: 'piece', name })).toMatchObject({
    need: spec.cost,
    to: ['Workshop', 'Room sets', null, name],
  });
  let f = apply(first, { type: 'put', name });
  expect(f.materials.Beeswax).toBe(first.materials.Beeswax - 1);
  expect(f.projects[spec.shape]).toBe(1);
  f = apply(f, visit(f, 'Home', 2, {}, 'left').action);
  expect(f.Home[2].off).toBe(true);
  const ref = refit(spec, 'left', 1);
  expect(ref.newDesign.main).toBe(spec.main);
  expect(ref.newDesign.right).toBe(spec.right);
  expect(ref.take).toBe('Glass');
  expect(ref.returning).toBe('Beeswax');
  f = apply(f, { type: 'refit', slot: 'left', value: 1 });
  expect(f.materials.Beeswax).toBe(first.materials.Beeswax);
  expect(f.materials.Glass).toBe(first.materials.Glass - 1);
  expect(f.Home[2].off).toBe(true);
  expect(f.Home[2].item).toBe(choice(0, 0, 1));
  for (const [slot, value] of [
    ['left', 1],
    ['bogus', 0],
    ['right', -1],
    ['main', 12],
    ['main', 1.4],
  ]) {
    expect(step(f, { type: 'refit', place: 'Home', i: 2, slot, value })[0]).toBe(f);
  }
  f = apply(f, { type: 'refit', slot: 'left', value: 0 });
  expect(f.materials.Glass).toBe(first.materials.Glass);
  expect(f.materials.Beeswax).toBe(first.materials.Beeswax - 1);
  expect(f.projects).toEqual({ [spec.shape]: 1 });
  expect(visit(f, 'Home', 2, {}, 'right').section).toBe('Stored');
  expect(visit(f, 'Home', 2).action.type).toBe('day');
  expect(first.Home[2]).toBeUndefined();
});
it('preserves decorations, finish, turn and working surfaces through old saves, plans and moves', () => {
  let f = newFarm();
  const name = choice(2, 1);
  f = apply(f, { type: 'craft', name });
  f = apply(f, { type: 'unpack', packed: 0 });
  for (const [slot, object] of ['Letter', 'Book'].entries())
    f = apply(f, { type: 'decorate', slot, name: object });
  f = apply(f, { type: 'rotate' });
  f = apply(f, { type: 'refit', slot: 'main', value: 3 });
  const piece = findPiece(f.Home[2].item);
  expect(piece.s).toBe(suiteId(2, 3, 0, 0));
  expect(servingPlaces(f, { place: 'Home', i: 2 })[0].i).toBe(2);
  const finish = pieceName(piece.s, 3, 16);
  f = apply(f, { type: 'refinish', name: finish });
  f = apply(f, { type: 'pack' });
  f = normalizeFarm(JSON.parse(JSON.stringify(f)));
  expect(f.packed[0]).toMatchObject({
    item: finish,
    turn: 1,
    decor: ['Letter', 'Book'],
    crafted: true,
  });
  f = apply(f, { type: 'unpack', packed: 0 });
  f = apply(f, { type: 'move', fromPlace: 'Home', from: 2, place: 'Hearth', i: 3 });
  expect(f.Hearth[3].item).toBe(finish);
  expect(f.Home[2]).toBeUndefined();
});
it('does not take a replacement, food or a crop twice', () => {
  const f = newFarm();
  f.Home[2] = { item: choice(7, 0, 1, 1), crafted: true };
  const herb = visit(f, 'Home', 2, {}, 'left').action;
  const g = apply(f, herb);
  expect(g.crops.Mint).toBe(1);
  expect(step(g, { ...herb, place: 'Home', i: 2 })[0]).toBe(g);
  expect(apply(g, visit(g, 'Home', 2, {}, 'main').action).crops.Orange).toBe(1);
  expect(visit(g, 'Home', 2, {}, 'right').action.type).toBe('water');
  const s = newFarm();
  for (const room of roomNames) s[room] = {};
  s.Home[2] = { item: choice(6, 7, 3, 1), crafted: true, decor: ['Book', 'Candle'] };
  expect(stationIn(s, 'Loom')?.i).toBe(2);
  expect(step(s, { type: 'refit', slot: 'main', value: 3, place: 'Home', i: 2 })[0]).toBe(s);
  s.materials = {};
  expect(step(s, { type: 'refit', slot: 'right', value: 0, place: 'Home', i: 2 })[0]).toBe(s);
  expect(s.materials).toEqual({});
});
it('keeps all doors and side fittings reachable even when every plot is furnished', () => {
  const room = Object.fromEntries(
    Array.from({ length: 24 }, (_, i) => [i, { item: choice(i % 10, i % 8), turn: i % 4 }])
  );
  const clear = fieldFor(room);
  expect(footprint({ item: pieceName(9, 0, 0) })).toBeNull();
  expect(clear({ x: 32, y: 80 })).toBe(false);
  expect(clear({ x: 64, y: 80 })).toBe(true);
  const start = landing(0);
  for (let i = 0; i < 24; i++) {
    for (const part of fitSlots) {
      const to = landing(i, part, room[i].turn);
      const path = route(start, to, clear);
      expect(atPlot(to)).toBe(i);
      expect(path).not.toBeNull();
      let previous = start;
      for (const step of path) {
        if (!clear(step) || Math.abs(step.x - previous.x) + Math.abs(step.y - previous.y) !== unit)
          throw Error('Not a legal step');
        previous = step;
      }
      expect(previous).toEqual(to);
    }
  }
  for (const place of roomNames)
    for (const door of doors(place)) {
      expect(route(start, door, clear)?.at(-1)).toEqual({ x: door.x, y: door.y });
      if (door.entry) expect(clear(door.entry)).toBe(true);
    }
  expect(doorstep('Home', 0)).toEqual({ x: 24, y: 102 });
});
it('stops at objects, cancels a route for manual steering and honours reduced motion', () => {
  const clear = fieldFor({ 0: { item: choice() } });
  const rover = createRover(landing(0), clear);
  rover.press('up');
  expect(rover.advance(100).y).toBe(landing(0).y);
  rover.press('right');
  const move = rover.advance(40);
  expect(move.x).toBeGreaterThan(32);
  expect(move.x).toBeLessThan(40);
  rover.release('right');
  rover.advance(80);
  expect(rover.position().x).toBe(40);
  rover.travel(landing(20), { at: 20 });
  rover.advance(60);
  rover.press('left', false);
  expect(rover.advance(100).busy).toBe(false);
  rover.travel(landing(23), { at: 23 });
  expect(rover.advance(0, true)).toMatchObject({
    ...landing(23),
    arrived: { at: 23 },
    moving: false,
  });
  expect(rover.advance(100).arrived).toBeNull();
});
it('keeps saved plans independent of craft stock and honours the chosen facing', () => {
  const f = newFarm(),
    name = choice();
  const remembered = apply(f, { type: 'saveSet', name });
  expect(remembered.materials).toEqual(f.materials);
  expect(remembered.projects).toEqual({});
  const restored = normalizeFarm(JSON.parse(JSON.stringify(remembered)));
  expect(restored.savedSets[name]).toBe(true);
  const built = apply(restored, { type: 'craft', name, turn: 3 });
  expect(built.packed[0].turn).toBe(3);
  const used = apply(built, { type: 'put', name, turn: 1 });
  expect(used.Home[2].turn).toBe(1);
  expect(used.materials).toEqual(built.materials);
  expect(used.packed).toHaveLength(0);
  const cleared = apply(used, { type: 'saveSet', name });
  expect(cleared.savedSets).toEqual({});
  expect(cleared.Home[2]).toEqual(used.Home[2]);
  expect(step(f, { type: 'saveSet', name: 'unknown' })[0]).toBe(f);
});
