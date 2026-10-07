import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { freshSpring, validateSpring } from '../oasis/spring.js';
import { freshOasisJourney, validateOasisJourney } from '../oasis/journey.js';
import { SPRING_MAP_IDS } from '../oasis/springPlaces.js';
import { getOpeningMap, openingBlocked } from '../opening/placements.js';
import { NativeGridWalker } from '../../game/systems/NativeGridWalker.js';
import { freshOpeningLearning } from '../opening/learning.js';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer, { requestSpringSupply, hearSpringRequest, selectSpringSupply, deliverSpringSupply, discoverSpringPlace, visitSpringEcho, recordSpringEcho, skipDemoSpring, resetDemoSpring } from '../../store/slices/oasisJourneySlice.js';
import { readBackup, buildBackup } from '../../services/saveManager.js';

describe('connected Spring work and discoveries', () => {
  it('preserves old journey progress and rejects malformed Spring backups atomically', () => {
    const old = freshOasisJourney(); delete old.spring; old.road.introduced = true; old.road.runSteps = 4; old.groves.ring = 'carried';
    const updated = validateOasisJourney(old); expect(updated).toEqual({ ...old, spring: freshSpring() });
    for (const patch of [{ supply: 'complete' }, { requestHeard: true }, { discoveries: ['cave','cave'] }, { recorded: { maa: -1 } }, { recorded: { madeUp: 10 } }, { attempts: [{ token: 'x', selected: 'nabta', correct: true, at: 1000, supported: false }] }]) expect(() => validateSpring({ ...freshSpring(), ...patch })).toThrow(/Spring record is invalid/);
    expect(validateSpring({ ...freshSpring(), fakeMastery: true }).fakeMastery).toBeUndefined();
    const partial = { ...updated, spring: { ...freshSpring(), supply: 'requested', requestHeard: true, discoveries: ['ledge'] } };
    expect(readBackup(buildBackup({ player: { name: 'Spring learner' }, oasisJourney: partial })).data.oasisJourney).toEqual(partial);
  });
  it('requires the heard request, taught water and actual reed-bank visit, and prevents duplicated work', () => {
    const opening = freshOpeningLearning(); opening.map = 'reedbanks';
    const store = configureStore({ reducer: { oasisJourney: journeyReducer, opening: openingReducer }, preloadedState: { opening } });
    const choose = (selected, token) => store.dispatch(selectSpringSupply({ selected, token, at: 1000 }));
    store.dispatch(requestSpringSupply()); choose('maa','too-early'); expect(store.getState().oasisJourney.spring.attempts).toEqual([]);
    store.dispatch(hearSpringRequest()); choose('maa','not-taught'); expect(store.getState().oasisJourney.spring.supply).toBe('requested');
    const taught = { ...store.getState().opening, words: { maa: { heardAt: 10, taughtAt: 11, primary: 'listen', modalities: { listen: { independent: 0 } } } } };
    const active = configureStore({ reducer: { oasisJourney: journeyReducer, opening: openingReducer }, preloadedState: { oasisJourney: store.getState().oasisJourney, opening: taught } });
    const before = structuredClone(active.getState().opening);
    const wrong = { selected: 'nabta', token: 'plant', at: 1000 };
    active.dispatch(selectSpringSupply(wrong)); active.dispatch(selectSpringSupply(wrong));
    expect(active.getState().oasisJourney.spring).toMatchObject({ supply: 'requested', supported: true, attempts: [{ correct: false }] });
    active.dispatch(selectSpringSupply({ selected: 'maa', token: 'jar', at: 1001 })); active.dispatch(selectSpringSupply({ selected: 'maa', token: 'another', at: 1002 }));
    expect(active.getState().oasisJourney.spring.attempts).toHaveLength(2); expect(active.getState().oasisJourney.spring.attempts[0].supported).toBe(true); expect(active.getState().oasisJourney.spring.supply).toBe('carrying');
    active.dispatch(deliverSpringSupply()); active.dispatch(deliverSpringSupply()); expect(active.getState().oasisJourney.spring.supply).toBe('delivered');
    expect(active.getState().opening).toEqual(before);
    const elsewhere = configureStore({ reducer: { oasisJourney: journeyReducer, opening: openingReducer }, preloadedState: { oasisJourney: store.getState().oasisJourney, opening: { ...taught, map: 'springpool' } } });
    elsewhere.dispatch(selectSpringSupply({ selected: 'maa', token: 'wrong-map', at: 1001 })); expect(elsewhere.getState().oasisJourney.spring.supply).toBe('requested');
  });
  it('uses the exact planned IDs, valid return routes and the village gate rather than a Groves gate', () => {
    const springGate = getOpeningMap('grovechannel').interactions.find((p) => p.id === 'spring-path'); expect(springGate).toMatchObject({ gate: 'roadOpen', warp: { to: 'springpool' } });
    for (const [id, mapId] of Object.entries(SPRING_MAP_IDS)) {
      const map = getOpeningMap(id); expect(map.mapId).toBe(mapId); expect(openingBlocked(map, map.start.x, map.start.y)).toBe(false);
      for (const portal of map.interactions.filter((p) => p.warp)) { const walk = new NativeGridWalker(map.start, (x, y) => openingBlocked(map, x, y)); expect(walk.walkTo(portal, map.width, map.height), `${id}:${portal.id}`).toBe(true); const dest = getOpeningMap(portal.warp.to); expect(openingBlocked(dest, portal.warp.x, portal.warp.y)).toBe(false); }
    }
    const pool = getOpeningMap('springpool'); expect(openingBlocked(pool, 30, 12)).toBe(true); expect(openingBlocked(pool, 38, 12)).toBe(false);
    expect(pool.sprites.find((p) => p.objectId === 'double-waterfall')).toMatchObject({ frames: 3, width: 96, height: 80, animated: true });
  });
  it('moves one supported jar between shelf, held prop and table without mutating base placements', () => {
    const journey = freshOasisJourney();
    expect(getOpeningMap('reedbanks', {}, null, undefined, journey).sprites.some((p) => p.objectId === 'spring-water-jar')).toBe(true);
    expect(getOpeningMap('springpool', {}, null, undefined, journey).sprites.some((p) => p.objectId === 'spring-delivered-jar')).toBe(false);
    journey.spring.supply = 'carrying'; expect(getOpeningMap('reedbanks', {}, null, undefined, journey).sprites.some((p) => p.objectId === 'spring-water-jar')).toBe(false);
    journey.spring.supply = 'delivered'; const placed = getOpeningMap('springpool', {}, null, undefined, journey).sprites.find((p) => p.objectId === 'spring-delivered-jar'); expect(placed.supportId).toBe('khadija-table');
    expect(getOpeningMap('reedbanks').sprites.some((p) => p.objectId === 'spring-water-jar')).toBe(true);
  });
  it('remembers finite discoveries and optional metadata without speech assessment or normal demo bypasses', () => {
    let s = journeyReducer(undefined, discoverSpringPlace('cave')); s = journeyReducer(s, discoverSpringPlace('cave')); s = journeyReducer(s, discoverSpringPlace('ledge'));
    s = journeyReducer(s, recordSpringEcho({ id: 'maa', at: 1000 })); expect(s.spring.echoVisited).toBe(false);
    s = journeyReducer(s, visitSpringEcho()); expect(s.spring.discoveries).toEqual(['cave','ledge']); expect(s.spring.recorded).toEqual({ maa: 1000 });
    expect(journeyReducer(s, recordSpringEcho({ id: 'fake', at: 1001 }))).toEqual(s); expect(journeyReducer(s, skipDemoSpring('deliver'))).toEqual(s); expect(journeyReducer(s, resetDemoSpring())).toEqual(s); expect(validateSpring(s.spring)).toEqual(s.spring);
  });
});
