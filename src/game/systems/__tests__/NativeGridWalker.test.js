import { describe, it, expect, vi } from 'vitest';
import { NativeGridWalker, GRID_FEEL } from '../NativeGridWalker.js';

function tickUntilRest(walker) { for (let tick = 0; tick < 300 && (walker.motion || walker.path.length); tick++) walker.tick(1000 / 60); }
describe('native grid movement', () => {
  it('turns for eight frames and completes each started step exactly on its next square', () => {
    const arrived = vi.fn();
    const walker = new NativeGridWalker({ x: 1, y: 1, dir: 'down' }, () => false, arrived);
    for (let frame = 0; frame < 7; frame++) walker.tick(1000 / 60, 'right');
    expect(walker.motion).toBeNull(); expect(walker.position).toEqual({ x: 1, y: 1, dir: 'right' });
    walker.tick(1000 / 60, 'right');
    expect(walker.motion).not.toBeNull();
    tickUntilRest(walker);
    expect(walker.position).toEqual({ x: 2, y: 1, dir: 'right' }); expect(arrived).toHaveBeenCalledTimes(1);
    expect(walker.display).toMatchObject({ x: 2, y: 1, frame: 0 });
  });
  it('bumps against a wall without changing the saved square or accepting another step', () => {
    const walker = new NativeGridWalker({ x: 1, y: 1, dir: 'right' }, (x) => x === 2);
    walker.tick(1000 / 60, 'right');
    expect(walker.bumpMs).toBe(GRID_FEEL.bumpMs); expect(walker.position.x).toBe(1);
    walker.tick(50, 'right'); expect(walker.position.x).toBe(1);
  });
  it('walks around a reserved work square and refuses an enclosed tap target', () => {
    const walker = new NativeGridWalker({ x: 0, y: 1, dir: 'right' }, (x, y) => x === 1 && y === 1);
    expect(walker.walkTo({ x: 2, y: 1 }, 3, 3)).toBe(true);
    expect(walker.path).not.toContainEqual({ x: 1, y: 1 });
    expect(walker.path).toHaveLength(4);
    tickUntilRest(walker); expect(walker.position).toMatchObject({ x: 2, y: 1 });
    expect(walker.walkTo({ x: 1, y: 1 }, 3, 3)).toBe(false);
  });
});
