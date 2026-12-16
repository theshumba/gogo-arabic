import { it, expect } from 'vitest';
import { newFarm, normalizeFarm, step } from './farm.js';
import { pieceName, designs, designFor, findPiece } from './furnishings.js';
import { suiteOffset, suiteCount } from './suites.js';
import { orderModels, orderId, orderAt, orderIndex, joineryCount, plansFor } from './joinery.js';
import { selectPlans, inLocker } from './joineryStore.js';
import { fieldFor, landing, route, doors } from './roomMotion.js';
import { materialPrices } from './workshop.js';
import { visit } from './walk.js';
import { targetInfo } from './plans.js';

const nameOf = (m = 1, f = 3, b = 4) => pieceName(orderId(m, f, b), 1, 9);
const at = (farm, type, body = {}) => step(farm, { place: 'Home', i: 2, type, ...body })[0];
const project = (farm, name = nameOf()) => at(farm, 'put', { name, turn: 1 });

it('preserves every plan identity and keeps past sets and patterns outside the count', () => {
  const ids = orderModels.flatMap((m) => plansFor(m.id)),
    seen = new Set(designs.map((item) => item.shape));
  for (let i = 0; i < suiteCount; i++) seen.add(designFor(suiteOffset + i).shape);
  const legacy = seen.size;
  expect(legacy).toBe(designs.length + suiteCount);
  const missing = new Set(),
    errors = [];
  for (const s of ids) {
    const d = orderAt(s),
      name = pieceName(s, 3, 5);
    seen.add(d.shape);
    if (orderIndex(d.shape) !== s || findPiece(name)?.s !== s || designFor(s).plan.id !== d.plan.id)
      errors.push(name);
    for (const key of Object.keys(d.cost))
      if (!Object.hasOwn(materialPrices, key)) missing.add(key);
  }
  expect(errors).toEqual([]);
  expect([...missing]).toEqual([]);
  expect(ids.length).toBe(5184);
  expect(seen.size - legacy).toBe(joineryCount);
  expect(findPiece(pieceName(suiteOffset, 7, 4)).s).toBe(suiteOffset);
  expect(normalizeFarm({ ...newFarm(), sketchbook: undefined }).sketchbook).toEqual({});
});

it('searches by style, model and hardware and restores the selected drawing', () => {
  const query = 'medallion library chair drawer chest';
  const farm = newFarm(),
    name = nameOf();
  const search = {
    query,
    filters: new Set(['Storage', 'Small', 'Ready']),
    base: null,
    models: orderModels,
    materials: farm.materials,
  };
  expect(selectPlans(search)).toEqual([orderId(1, 3, 4)]);
  expect(selectPlans({ ...search, materials: {} })).toEqual([]);
  const saved = at(farm, 'saveOrder', { name, turn: 0 });
  expect(farm.sketchbook).toEqual({});
  const again = normalizeFarm({ ...saved, sketchbook: { ...saved.sketchbook, stale: 2 } });
  expect(again.sketchbook).toEqual({ [name]: 0 });
  expect(at(again, 'saveOrder', { name, turn: 0 }).sketchbook).toEqual({});
  expect(targetInfo({ name, kind: 'piece' }).to).toEqual(['Workshop', 'Joinery', null, name]);
});

it('keeps the material balance when changing a support and taking it apart again', () => {
  const initial = newFarm();
  const built = project(initial);
  expect(built.Home[2]).toMatchObject({ item: nameOf(), turn: 1 });
  expect(visit(built, 'Home', 2).label).toMatch(/read/i);
  expect(built.materials.Boards).toBe(initial.materials.Boards - 1);
  const loaded = at(built, 'fitMaterial', { name: 'Timber', amount: 5 });
  expect(inLocker(loaded.Home[2])).toBe(5);
  expect(loaded.materials.Timber).toBe(initial.materials.Timber - 5);
  expect(at(loaded, 'fitMaterial', { name: 'Timber', amount: 4 })).toBe(loaded);
  expect(at(loaded, 'fitMaterial', { name: 'Reed', amount: -1 })).toBe(loaded);
  expect(at(loaded, 'alterFrame', { name: nameOf(1, 1, 0), turn: 0 })).toBe(loaded);
  expect(at(loaded, 'alterFrame', { name: nameOf(2, 1, 4), turn: 0 })).toBe(loaded);
  const changed = at(loaded, 'alterFrame', { name: nameOf(1, 1, 8), turn: 3 });
  expect(changed.Home[2]).toMatchObject({ turn: 3, locker: { Timber: 5 } });
  expect(changed.materials.Reed).toBe(initial.materials.Reed);
  const moved = at(changed, 'move', { place: 'Loft', fromPlace: 'Home', from: 2, i: 2 });
  expect(moved.Loft[2]).toEqual(changed.Home[2]);
  const packed = at(moved, 'pack', { place: 'Loft' });
  const unpacked = at(normalizeFarm(JSON.parse(JSON.stringify(packed))), 'unpack', { packed: 0 });
  expect(unpacked.Home[2]).toEqual(changed.Home[2]);
  const partial = at(unpacked, 'fitMaterial', { name: 'Timber', amount: -2 });
  expect(at(partial, 'unloadLocker').materials.Timber).toBe(initial.materials.Timber);
  const recovered = at(at(partial, 'pack'), 'discardPack', { packed: 0 });
  expect(recovered.materials.Timber).toBe(initial.materials.Timber + 1);
  expect(recovered.packed).toEqual([]);
});

it('survives malformed storage without inventing supplies or losing a valid frame', () => {
  const f = project(newFarm());
  Object.assign(f.Home[2], {
    locker: { Reed: 2, Clay: 99, Invalid: 400, Timber: -2 },
    turn: 4,
    open: 'yes',
  });
  const cell = normalizeFarm(f).Home[2];
  expect(cell.locker).toEqual({ Reed: 2, Clay: 6 });
  expect(cell.turn).toBe(0);
  expect(cell.open).toBeUndefined();
  expect(at(f, 'fitMaterial', { name: 'constructor', amount: 1 })).toBe(f);
});

it('holds a braced frame until released, preserves its surface and leaves every landing accessible', () => {
  const name = nameOf(11, 0, 0);
  const f = at(project(newFarm(), name), 'decorate', { slot: 0, name: 'Teapot' });
  const locked = at(f, 'changeBase');
  for (const type of ['pack', 'clear', 'rotate']) expect(at(locked, type)).toBe(locked);
  expect(at(locked, 'move', { from: 2, i: 4 })).toBe(locked);
  const released = at(locked, 'changeBase');
  const next = at(released, 'alterFrame', { name: nameOf(11, 1, 2), turn: 0 });
  expect(next.Home[2].decor).toEqual(['Teapot', '', '']);
  expect(at(next, 'rotate').Home[2].turn).toBe(1);
  const room = Object.fromEntries(
    Array.from({ length: 24 }, (_, i) => [i, { item: name, turn: i % 4 }])
  );
  const clear = fieldFor(room);
  for (let i = 0; i < 24; i++) expect(route(doors('Home')[1], landing(i), clear)).not.toBeNull();
});
