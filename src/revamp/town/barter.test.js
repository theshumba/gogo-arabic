import { describe, expect, it } from 'vitest';
import { greeting, planFor } from './conversation.js';
import { initial, wares, prices, lanes, neighbours, visit, nextDay } from './town.js';
import { supply, request, takeOrder, deliver, receipt } from './barter.js';
import { townMap, path } from './lane.js';

const value = (s) => s.inventory.reduce((v, n, i) => v + prices[i] * n, s.coins);
describe('Neighbour orders', () => {
  it('every resident places an order in reach of the entry tile and accepts either form of payment', () => {
    const ids = new Set();
    for (const index of lanes.keys()) {
      for (let day = 0; day < 20; day++) {
        const s = { ...initial(), id: 20 * index, day, coins: 22, period: 0 };
        const q = request(s),
          id = q.person.id;
        ids.add(id);
        expect(q.offer).toBeGreaterThanOrEqual(0);
        expect(q.items).not.toContain(q.offer);
        expect(q.items.every((i) => wares[i])).toBe(true);
        const bought = supply(s, s.period);
        expect(value(bought)).toBe(value(s));
        expect(supply(bought, s.period)).toBe(bought);
        const start = takeOrder(bought, s.period);
        const map = townMap(start);
        const route = path(map, start.civic.last.pos, map.byKey[start.civic.target]);
        expect(route, q.person.name).not.toBeNull();
        const spot = route.at(-1) ?? start.civic.last.pos;
        for (const goods of [true, false]) {
          const paid = deliver(
            start,
            id,
            spot,
            q.items.map((i) => wares[i]),
            goods
          );
          expect(value(paid)).toBe(value(s) + 3);
          expect(paid.friends[id].points).toBe(goods ? 2 : 1);
          expect(greeting(nextDay(visit(paid)), id)).toBe(q.thanks);
          expect([0, 1, 2].map((t) => planFor(paid, id, t))).toContain(
            'Unpacking the delivery you brought'
          );
          expect(receipt(paid).id).toBe(id);
          expect(takeOrder({ ...paid, id: (id + 20) % 500 }, 0).civic.basket).toBeNull();
        }
      }
    }
    expect(ids.size).toBe(neighbours.length);
  });
  it('checks two different labels, inventory and physical location and never charges for parcels twice', () => {
    const s = initial(),
      q = request(s),
      guide = takeOrder(s, 0),
      map = townMap(guide);
    const stop = path(map, guide.civic.last.pos, map.byKey[guide.civic.target]).at(-1);
    const labels = q.items.map((i) => wares[i]);
    expect(deliver(guide, 0, -1, labels, false)).toBe(guide);
    expect(deliver(guide, 0, stop, [labels[0], labels[0]], false)).toBe(guide);
    const empty = { ...guide, inventory: wares.map(() => 0) };
    expect(deliver(empty, 0, stop, labels, false)).toBe(empty);
    const paid = deliver(guide, 0, stop, labels.reverse(), false);
    expect(paid.inventory[0]).toBe(0);
    expect(deliver(paid, 0, stop, labels, true)).toBe(paid);
    const resumed = JSON.parse(JSON.stringify(paid));
    expect(takeOrder(resumed, 0)).toBe(resumed);
    expect(receipt(resumed, 1)).toBeNull();
    expect(receipt({ ...resumed, day: 1 })).toBeNull();
  });
});
