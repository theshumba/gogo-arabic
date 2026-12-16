import { it, expect, vi } from 'vitest';
import { NativeGridWalker } from '../../game/systems/NativeGridWalker.js';

import { PlaceScene } from '../PlaceScene.js';

// Render-free scene with real route planning, reservations and update order.
function courtyard() {
  const scene = new PlaceScene();
  const look = { name: 'flowers', walkable: true, squares: [[2, 2]] };
  const person = { id: 'mariam', sprite: {}, row: 1 };
  Object.assign(scene, {
    doors: new Map(),
    solid: new Set(),
    people: [person],
    place: { width: 6, height: 5, objects: [] },
    placeId: 'court',
    looks: [look],
    keys: { SHIFT: { isDown: false } },
    shutters: [],
    reducedMotion: true,
    emit: vi.fn(),
    drawWalker: vi.fn(),
    drawMarker: vi.fn(),
    applyLight: vi.fn(),
    follow: vi.fn(),
    heldDirection: () => null,
    input: { keyboard: { disableGlobalCapture: vi.fn() } },
  });
  scene.walker = new NativeGridWalker({ x: 1, y: 2, dir: 'right' }, (x, y) =>
    scene.blocked(x, y, 'player')
  );
  person.walker = new NativeGridWalker({ x: 3, y: 2, dir: 'up' }, (x, y) =>
    scene.blocked(x, y, person)
  );
  const advance = (steps = 20) => {
    for (let i = 0; i < steps; i++) scene.update(i * 40, 40);
  };
  return { scene, advance, look, person };
}

it('tapping a walkable object takes precedence over somebody on its far side', () => {
  const { scene, advance, look } = courtyard();
  scene.tap(2, 2);
  advance();
  expect(scene.emit.mock.calls).toEqual([['look', look]]);
  scene.interact();
  expect(scene.emit).toHaveBeenLastCalledWith('talk', expect.objectContaining({ id: 'mariam' }));
});
it('begins a conversation once the neighbour has finished walking up', () => {
  const { scene, person, advance } = courtyard();
  person.walker.position = { x: 2, y: 1, dir: 'down' };
  expect(person.walker.step('down')).toBe(true);
  scene.tap(2, 1);
  advance(3);
  expect(scene.emit).not.toHaveBeenCalled();
  advance(10);
  expect(scene.emit).toHaveBeenCalledOnce();
  expect(scene.emit).toHaveBeenCalledWith('talk', expect.objectContaining({ id: 'mariam' }));
  expect(person.walker.position).toMatchObject({ x: 2, y: 2, dir: 'left' });
});
it('a pause cancels a queued tap and does not open a surprise box on resume', () => {
  const { scene, advance } = courtyard();
  scene.tap(2, 2);
  advance(2);
  scene.tap(3, 2);
  expect(scene.queuedTap).toBeTruthy();
  scene.freeze();
  advance();
  scene.frozen = false;
  advance();
  expect(scene.emit).not.toHaveBeenCalled();
});
it('a disappearing object cannot still be read after the last step', () => {
  const { scene, advance } = courtyard();
  scene.tap(2, 2);
  advance(2);
  scene.looks = [];
  advance();
  expect(scene.emit).not.toHaveBeenCalled();
});
