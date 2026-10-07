import { describe, it, expect } from 'vitest';
import { OPENING_PLACEMENTS, getOpeningMap, openingBlocked } from '../opening/placements.js';
import { NativeGridWalker } from '../../game/systems/NativeGridWalker.js';

describe('shared opening placements', () => {
  it('keeps every connected map and its opened doors collision-valid and reachable', () => {
    for (const source of Object.values(OPENING_PLACEMENTS.maps)) {
      const map = getOpeningMap(source.id, { roadOpen: true });
      expect(openingBlocked(map, map.start.x, map.start.y)).toBe(false);
      for (const door of map.interactions.filter((object) => object.warp)) {
        const walker = new NativeGridWalker(map.start, (x, y) => openingBlocked(map, x, y));
        expect(walker.walkTo({ x: door.x, y: door.y }, map.width, map.height), `${map.id}:${door.id}`).toBe(true);
        const destination = getOpeningMap(door.warp.to, { roadOpen: true });
        expect(openingBlocked(destination, door.warp.x, door.warp.y), `${map.id}:${door.id} arrival`).toBe(false);
      }
      for (const person of map.people) expect(openingBlocked(map, person.x, person.y, false), `${map.id}:${person.id}`).toBe(false);
    }
  });
  it('attaches breakfast, jars, water and bread to real supports and keeps Noor visible', () => {
    const maps = OPENING_PLACEMENTS.maps;
    for (const map of Object.values(maps)) for (const sprite of map.sprites.filter((item) => item.supportId)) {
      const support = map.supports.find((item) => item.id === sprite.supportId);
      expect(support, `${map.id}:${sprite.id}`).toBeDefined();
      expect(sprite.x + sprite.width).toBeGreaterThan(support.x);
      expect(sprite.x).toBeLessThan(support.x + support.width);
    }
    expect(maps.downstairs.sprites.find((item) => item.objectId === 'waterjar').supportId).toBe('water-stand');
    const noor = maps.village.people.find((npc) => npc.id === 'noor');
    const stall = maps.village.sprites.find((item) => item.objectId === 'stall');
    expect(noor.xPx >= stall.x + stall.width || noor.xPx + noor.width <= stall.x).toBe(true);
  });
  it('opens a real northern path by moving Tariq and the camel onto safe ground', () => {
    const before = JSON.stringify(OPENING_PLACEMENTS.maps.village);
    const map = getOpeningMap('village', { roadOpen: true });
    expect(openingBlocked(map, 11, 1)).toBe(false); expect(openingBlocked(map, 12, 1)).toBe(false);
    const camel = map.collision.find((item) => item.id === 'camel');
    expect(camel).toMatchObject({ x: 14, y: 2 });
    expect(map.people.find((npc) => npc.id === 'tariq')).toMatchObject({ x: 10, y: 2 });
    expect(JSON.stringify(OPENING_PLACEMENTS.maps.village)).toBe(before);
  });
  it('places delivered world bread on the breakfast table without changing the base room', () => {
    const original = JSON.stringify(OPENING_PLACEMENTS.maps.downstairs);
    const room = getOpeningMap('downstairs', { delivered: true });
    const bread = room.sprites.find((item) => item.objectId === 'table-bread');
    const table = room.supports.find((item) => item.id === bread.supportId);
    expect(bread.asset).toBe('bread'); expect(bread.x).toBeGreaterThanOrEqual(table.x);
    expect(bread.x + bread.width).toBeLessThanOrEqual(table.x + table.width);
    expect(JSON.stringify(OPENING_PLACEMENTS.maps.downstairs)).toBe(original);
  });
});
