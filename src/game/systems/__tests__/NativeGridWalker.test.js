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
  it('can route a tap around an unrelated doorway while direct steps still enter that square', () => {
    const walker=new NativeGridWalker({x:0,y:1,dir:'right'},()=>false);
    expect(walker.walkTo({x:2,y:1},3,3,(x,y)=>x===1&&y===1)).toBe(true);
    expect(walker.path).not.toContainEqual({x:1,y:1});tickUntilRest(walker);expect(walker.position).toMatchObject({x:2,y:1});
    expect(walker.step('left')).toBe(true);tickUntilRest(walker);expect(walker.position).toMatchObject({x:1,y:1});
  });
  it('latches walk or run duration at departure and saves only a landed square', () => {
    const arrived = vi.fn(), walker = new NativeGridWalker({ x: 1, y: 1, dir: 'right' }, () => false, arrived);
    walker.step('right', true); walker.tick(50, null, false);
    expect(walker.motion.duration).toBe(GRID_FEEL.runMs); expect(walker.position.x).toBe(1);
    expect(walker.display.x).toBeGreaterThan(1);
    tickUntilRest(walker); expect(arrived).toHaveBeenLastCalledWith({ x: 2, y: 1, dir: 'right' }, { running: true, kind: 'step' });
    walker.step('right', false); walker.tick(50, null, true);
    expect(walker.motion.duration).toBe(GRID_FEEL.stepMs);
    expect(GRID_FEEL.stepMs / GRID_FEEL.runMs).toBe(2);
  });
  it('routes a directed two-square hop, rejects an occupied landing and cannot jump backwards', () => {
    const transition = (from, direction) => from.x === 1 && from.y === 0 && direction === 'down' ? { x: 1, y: 2, kind: 'jump' } : null;
    const blocked = (x, y) => x !== 1 || y === 1 || y < 0 || y > 2;
    const walker = new NativeGridWalker({ x: 1, y: 0, dir: 'down' }, blocked, () => {}, transition);
    expect(walker.walkTo({ x: 1, y: 2 }, 3, 3)).toBe(true); walker.tick(16);
    expect(walker.motion.kind).toBe('jump'); expect(walker.motion.duration).toBe(GRID_FEEL.jumpMs);
    for (let index = 0; index < 5; index++) walker.tick(50);
    expect(walker.display.lift).toBeGreaterThan(0); expect(walker.position.y).toBe(0);
    tickUntilRest(walker); expect(walker.position.y).toBe(2);
    expect(walker.step('up')).toBe(false); expect(walker.walkTo({ x: 1, y: 0 }, 3, 3)).toBe(false);
    const occupied = new NativeGridWalker({ x: 1, y: 0, dir: 'down' }, (x, y) => blocked(x, y) || y === 2, () => {}, transition);
    expect(occupied.step('down')).toBe(false); expect(occupied.position.y).toBe(0);
  });
});

describe('NativeGridWalker walk frames (pokeemerald)', () => {
  const frame = 1000 / 60;
  it('shows one stride per square and alternates feet', () => {
    const walker = new NativeGridWalker({ x: 0, y: 0, dir: 'right' }, () => false);
    const seen = [];
    for (let i = 0; i < 32; i += 1) { walker.tick(frame, 'right'); seen.push(walker.display.frame); }
    const strides = seen.filter((f) => f === 1 || f === 3);
    expect(new Set(strides).size).toBe(2);
    expect(seen.filter((f, i) => f !== seen[i - 1] && f !== 0).length).toBeLessThanOrEqual(3);
  });
  it('walks on the spot against a wall, slowly, and counts the bump once', () => {
    const walker = new NativeGridWalker({ x: 0, y: 0, dir: 'right' }, () => true);
    const seen = [];
    for (let i = 0; i < 31; i += 1) { walker.tick(frame, 'right'); seen.push(walker.display.frame); }
    expect(walker.bumped).toBe(1);
    expect(seen).toContain(1); expect(seen).toContain(3);
    expect(walker.position).toMatchObject({ x: 0, y: 0 });
  });
});
