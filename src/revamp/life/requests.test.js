import { it, expect } from 'vitest';
import { visits, visiting, around, readyRoom, exampleFor, suggestion } from './requests.js';
import { step, normalizeFarm, newFarm } from './farm.js';
import { arabic, materialPrices, pieceName } from './catalog.js';
import { WORDS } from '../../data/opening/learning.js';
import { groceryPrices } from './cooking.js';
import { suiteId } from './suites.js';
function apply(f, action) {
  const [next, msg] = step(f, action);
  if (next === f) throw Error(msg);
  return next;
}
it('welcomes a first guest using the desk and stool at home, with no cost for a mismatch', () => {
  const day = newFarm(),
    plan = suggestion(day);
  expect(readyRoom(day, plan)).toMatchObject({ centre: 3, side: 9, ready: true });
  const invited = apply(day, { type: 'invite', id: plan.id });
  const action = { type: 'host', place: 'Home', i: 3, id: plan.id, name: plan.food };
  expect(step(invited, { ...action, name: 'Carrot' })[0]).toBe(invited);
  expect(step(invited, { ...action, i: 9 })[0]).toBe(invited);
  expect(step(invited, { ...action, place: 'Loft' })[0]).toBe(invited);
  expect(step(invited, { ...action, id: 4 })[0]).toBe(invited);
  const ready = normalizeFarm(JSON.parse(JSON.stringify(invited)));
  const done = apply(ready, action);
  expect(done.crops.Date).toBe(day.crops.Date - 1);
  expect(done.materials.Paper).toBe(2);
  expect(done.orders).toBe(0);
  expect(done.guestBook[plan.id].at).toBe(3);
  expect(visiting(done, 'Home').guest.name).toBe(plan.guest.name);
  expect(visiting(done, 'Hearth')).toBeNull();
  expect(step(done, action)[0]).toBe(done);
  expect(step(done, { type: 'invite', id: plan.id })[0]).toBe(done);
  const next = apply(done, { type: 'day' });
  expect(visiting(next, 'Home')).toBeNull();
  expect(normalizeFarm(next).guestBook).toEqual(done.guestBook);
});
it('brings the visitor to a served table and back, without consuming a second portion', () => {
  const first = newFarm();
  first.dishes.Limonana = 1;
  const invite = apply(first, { type: 'invite', id: 0 });
  const host = apply(invite, { type: 'host', id: 0, place: 'Home', i: 3, name: 'Date' });
  const served = apply(host, { type: 'serve', name: 'Limonana', table: { place: 'Home', i: 15 } });
  expect(visiting(served, 'Home')).toMatchObject({ at: 15, table: 15, memory: { at: 3 } });
  expect(served.dishes.Limonana).toBeUndefined();
  const cleared = apply(served, { type: 'clearTable', place: 'Home', i: 15 });
  expect(visiting(cleared, 'Home')).toMatchObject({ at: 3, table: null });
  expect(cleared.served.Limonana).toBe(1);
  const restored = normalizeFarm(JSON.parse(JSON.stringify(cleared)));
  expect(restored.guestBook[0].dish).toBe('Limonana');
  restored.guestBook[0].dish = 'Unknown';
  expect(normalizeFarm(restored).guestBook[0].dish).toBeUndefined();
  host.dishes.Limonana = 1;
  const elsewhere = apply(host, {
    type: 'serve',
    name: 'Limonana',
    table: { place: 'Hearth', i: 14 },
  });
  expect(elsewhere.guestBook[0].dish).toBeUndefined();
  expect(visiting(elsewhere, 'Home').at).toBe(3);
});
it('suggests an open neighbour by the dough bench even when the oven is boxed in', () => {
  const f = newFarm(),
    plan = visits[1];
  expect(readyRoom(f, plan)).toMatchObject({ centre: 1, target: 7, pair: false });
  f.Hearth = { 8: { item: pieceName(exampleFor(plan.near).s, 0, 0) } };
  expect(readyRoom(f, plan).target).toBe(2);
});
it('keeps invitations across days and chooses actual adjacent, usable pieces', () => {
  let f = newFarm();
  expect(around(5)).not.toContain(6);
  expect(around(6)).not.toContain(5);
  f = apply(f, { type: 'invite', id: 21 });
  f = apply(f, { type: 'day' });
  expect(suggestion(f).id).toBe(21);
  const plan = visits[21];
  f.Loft = {
    5: { item: pieceName(exampleFor(plan.use).s, 0, 1) },
    6: { item: pieceName(exampleFor(plan.near).s, 1, 2) },
  };
  expect(readyRoom(f, plan).pair).toBe(false);
  f.Loft[4] = { ...f.Loft[6], off: true };
  expect(readyRoom(f, plan).pair).toBe(false);
  f.Loft[4].off = false;
  expect(readyRoom(f, plan).pair).toBe(true);
  f.Loft = { 2: { item: pieceName(suiteId(3, 2, 5, 1), 4, 5) } };
  expect(readyRoom(f, plan)).toMatchObject({ pair: true, centre: 2, side: 2 });
  f = apply(f, { type: 'delayVisit' });
  expect(suggestion(f).id).toBe(1);
});
it('completes 28 named requests and records each supplied gift only once', () => {
  expect(new Set(visits.map((v) => v.guest.id)).size).toBe(28);
  expect(new Set(visits.map((v) => v.title)).size).toBe(28);
  let f = newFarm();
  for (const plan of visits) {
    expect(plan.names).toContain(plan.food);
    expect(new Set(plan.names).size).toBe(4);
    expect(plan.names.every((n) => WORDS[arabic[n]]?.ar && groceryPrices[n])).toBe(true);
    const { id, place, use, near, finish, food, gift } = plan;
    expect(materialPrices[gift]).toBeGreaterThan(0);
    f[place] = {
      12: { item: pieceName(exampleFor(use).s, 2, 3) },
      13: { item: pieceName(exampleFor(near).s, 1, 2) },
    };
    f.crops[food] = 1;
    f = apply(f, { type: 'invite', id });
    f = apply(f, { ...finish, place, i: 12, slot: 0 });
    expect(readyRoom(f, plan).ready).toBe(true);
    const before = f.materials[gift] || 0;
    f = apply(f, { type: 'host', name: food, i: 12, id, place });
    expect(f.materials[gift]).toBe(before + 2);
    expect(visiting(f, place).id).toBe(id);
    expect(f.crops[food] || 0).toBe(0);
    f = normalizeFarm(JSON.parse(JSON.stringify(f)));
  }
  expect(Object.keys(f.guestBook)).toHaveLength(28);
  expect(
    normalizeFarm({ ...f, invitation: 99, company: 300, guestBook: { 4: { at: 32 }, 6: null } })
      .guestBook
  ).toEqual({});
});
