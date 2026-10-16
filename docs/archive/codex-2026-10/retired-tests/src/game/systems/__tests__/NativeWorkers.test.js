import { describe, it, expect } from 'vitest';
import { NativeWorkers } from '../NativeWorkers.js';
import { NativeGridWalker } from '../NativeGridWalker.js';
import { getOpeningMap, openingBlocked } from '../../../data/opening/placements.js';
import { oasisWorkerGoals, townAtMinute } from '../../../data/oasis/life.js';
describe('native workers on shared placements', () => {
  it('walks between real stations without overlapping people, player reservations or furniture', () => {
    const map = getOpeningMap('backlanes'), player = new NativeGridWalker({ x: 18, y: 11, dir: 'down' }, () => false);
    const workers = new NativeWorkers(map, map.people, () => player);
    const town = { ...townAtMinute(360), phase: 'baking', channelRepaired: true };
    const goals = oasisWorkerGoals(town, map.workplaces);
    for (let tick = 0; tick < 700; tick++) {
      workers.tick(50, goals); const reserved = new Set();
      for (const walker of workers.walkers.values()) {
        expect(openingBlocked(map, walker.position.x, walker.position.y, false)).toBe(false);
        for (const point of [walker.position, walker.motion?.to].filter(Boolean)) {
          const key = `${point.x},${point.y}`; expect(reserved.has(key)).toBe(false); reserved.add(key);
          expect(point.x !== player.position.x || point.y !== player.position.y).toBe(true);
        }
      }
    }
    for (const [id, walker] of workers.walkers) expect([walker.position.x, walker.position.y, walker.position.dir], id).toEqual(goals[id]);
  });
  it('keeps the next square reserved and finds a safe spawn when a saved worker square is occupied', () => {
    const map = getOpeningMap('backlanes'), player = new NativeGridWalker({ x: 17, y: 11, dir: 'left' }, () => false);
    player.step('left');
    const workers = new NativeWorkers(map, map.people, () => player);
    const yasmin = workers.walkers.get('yasmin');
    expect([yasmin.position.x, yasmin.position.y]).not.toEqual([17, 11]);
    expect(workers.blocked('yasmin', 16, 11)).toBe(true);
    yasmin.step('down'); if (yasmin.motion) expect(workers.occupied(yasmin.motion.to.x, yasmin.motion.to.y)).toBe(true);
  });
});
