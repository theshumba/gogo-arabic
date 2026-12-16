import { it, expect } from 'vitest';
import { sites } from './routes.js';
import { advance, directions, here, routeTo, startWalk, step, terrain } from './walk.js';
it('allows walking from the lodge to every landmark on all 1,280 charts', () => {
  let stops = 0;
  for (const site of sites) {
    const board = terrain(site);
    expect(board.blocks.size).toBeGreaterThan(0);
    let walk = startWalk(site, -1);
    for (const pin of board.pins) {
      walk = routeTo(board, walk, pin);
      while (walk.path.length) {
        const next = advance(walk);
        if (
          !board.clear(next.x, next.y) ||
          Math.abs(next.x - walk.x) + Math.abs(next.y - walk.y) !== 1
        )
          throw Error(site.id + ' invalid step');
        walk = next;
      }
      expect(here(board, walk)?.i).toBe(pin.i);
      stops++;
    }
  }
  expect(stops).toBe(6400);
});
it('prevents crossing obstacles and lets keyboard movement interrupt a route', () => {
  const board = terrain(sites[0]);
  const start = startWalk(sites[0], -1);
  const target = board.pins[0];
  const underway = routeTo(board, start, target);
  const up = step(board, underway, directions[0]);
  expect(up).toMatchObject({ x: start.x, y: start.y - 1, path: [], blocked: false });
  const edge = { ...start, x: 2, y: 3 };
  expect(step(board, edge, directions[1])).toEqual({ ...edge, blocked: true });
  const [cell] = board.blocks;
  const tile = { x: cell % 20, y: Math.floor(cell / 20) };
  expect(routeTo(board, start, tile)).toEqual({ ...start, blocked: true });
  expect(here(board, startWalk(sites[0], target.i))?.i).toBe(target.i);
});
