import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import timeReducer, { tickTime, advanceTime, setPaused } from '../../store/slices/timeSlice.js';
import worldTimeReducer, { getCurrentTimePeriod } from '../../store/slices/worldTimeSlice.js';
import lifeReducer, { startOasisLife, doOasisWork, importCourtyard, undoCourtyardImport } from '../../store/slices/oasisLifeSlice.js';
import openingReducer, { recordOpeningRequest } from '../../store/slices/openingSlice.js';
import { oasisLifeMiddleware } from '../../store/middleware/oasisLifeMiddleware.js';
import { worldTimeMiddleware } from '../../store/middleware/worldTimeMiddleware.js';
import { createDemoGuard } from '../../store/demoGuard.js';
import { townAtMinute, performOasisWork, previewCourtyardImport } from '../oasis/life.js';
import { advanceTown, newTown } from '../../game/living/simulation.js';
import { getOpeningMap, openingBlocked } from '../opening/placements.js';
import { validateOasisLife } from '../oasis/save.js';
const makeStore = (demo = false) => configureStore({ reducer: { time: timeReducer, worldTime: worldTimeReducer, oasisLife: lifeReducer, opening: openingReducer }, middleware: (defaults) => defaults().concat(createDemoGuard(demo), oasisLifeMiddleware, worldTimeMiddleware) });
const completedOrder = () => {
  let town = townAtMinute(360);
  town = performOasisWork(town, 'water', 'backlanes').state;
  town = performOasisWork(town, 'supply', 'backlanes').state;
  town = advanceTown(town, 12);
  town = performOasisWork(town, 'collect', 'backlanes').state;
  return performOasisWork(town, 'deliver', 'backlanes').state;
};
describe('connected bakehouse work', () => {
  it('consumes each jug, batch and daily order once, repairs only at the sluice and supplies bounded later work', () => {
    let town = completedOrder();
    expect(town).toMatchObject({ deliveries: 1, batches: 1, bag: { water: 0, bread: 0 }, stock: { bread: 0, water: 0, flour: 1 } });
    expect(performOasisWork(town, 'deliver', 'backlanes').state).toEqual(town);
    expect(performOasisWork(town, 'repair', 'backlanes').state.channelRepaired).toBe(false);
    town = performOasisWork(town, 'repair', 'grovechannel').state;
    expect(performOasisWork(town, 'repair', 'grovechannel').state).toEqual(town);
    const next = advanceTown(town, 1440);
    expect(next.minute).toBe(town.minute + 1440); expect(next.stock.bread).toBeLessThanOrEqual(6);
    expect(next.stock.water).toBeLessThanOrEqual(3); expect(next.stock.flour).toBeLessThanOrEqual(3);
    const carried = performOasisWork(next, 'collect', 'backlanes').state;
    expect(performOasisWork(carried, 'deliver', 'backlanes').state.deliveries).toBe(2);
  });
  it('does not collect while holding a jug or draw a jug while carrying bread, and refuses work in another place', () => {
    const town = { ...townAtMinute(360), stock: { water: 0, bread: 3, flour: 2 }, bag: { water: 1, bread: 0 } };
    expect(performOasisWork(town, 'collect', 'backlanes').state).toEqual(town);
    town.bag = { water: 0, bread: 3 };
    expect(performOasisWork(town, 'water', 'backlanes').state).toEqual(town);
    expect(performOasisWork(town, 'deliver', 'grovechannel').state).toEqual(town);
  });
  it('uses one canonical clock for active work, rest and schedule periods, with pause and invalid jumps respected', () => {
    const store = makeStore(); store.dispatch(startOasisLife(360));
    store.dispatch(doOasisWork({ action: 'water', map: 'backlanes' })); store.dispatch(doOasisWork({ action: 'supply', map: 'backlanes' }));
    store.dispatch(tickTime(4));
    expect(store.getState().oasisLife.town).toMatchObject({ minute: 364, phase: 'baking', remaining: 6 });
    store.dispatch(setPaused(true)); store.dispatch(tickTime(9)); expect(store.getState().time.totalGameMinutes).toBe(364);
    store.dispatch(advanceTime(60));
    expect(store.getState().oasisLife.town).toMatchObject({ minute: 424, batches: 1, stock: { bread: 3 } });
    expect(getCurrentTimePeriod(store.getState())).toBe('day');
    store.dispatch(advanceTime(800)); expect(getCurrentTimePeriod(store.getState())).toBe('night');
    for (const invalid of [-1, 1441, Infinity, NaN, 1.5]) store.dispatch(advanceTime(invalid));
    expect(store.getState().time.totalGameMinutes).toBe(1224); expect(store.getState().oasisLife.town.minute).toBe(1224);
    const weather = store.getState().worldTime.weatherByZone;
    store.dispatch({ type: 'persist/REHYDRATE' }); expect(store.getState().worldTime.weatherByZone).toEqual(weather);
  });
  it('shows bread and dough on real supports, opens the water branch and gives Omar one work place', () => {
    const town = completedOrder(), before = getOpeningMap('backlanes', {}, { town, deliveryMinute: town.minute });
    expect(before.sprites.filter((sprite) => sprite.objectId === 'delivered-order')).toHaveLength(3);
    expect(before.people.some((person) => person.id === 'omar')).toBe(false);
    expect(getOpeningMap('grovechannel', {}, { town }).people.some((person) => person.id === 'omar')).toBe(true);
    const after = performOasisWork(town, 'repair', 'grovechannel').state;
    expect(getOpeningMap('backlanes', {}, { town: after }).groundState).toBe('wet');
    expect(getOpeningMap('grovechannel', {}, { town: after }).sprites.find((item) => item.objectId === 'sluice').asset).toBe('sluice-open');
    expect(getOpeningMap('grovechannel', {}, { town: after }).people).toHaveLength(0);
    for (const item of before.sprites.filter((sprite) => sprite.objectId === 'delivered-order')) {
      const support = before.supports.find((entry) => entry.id === item.supportId);
      expect(item.x).toBeGreaterThanOrEqual(support.x); expect(item.x + item.width).toBeLessThanOrEqual(support.x + support.width);
    }
    expect(openingBlocked(before, 27, 22, false)).toBe(true);
  });
});
describe('courtyard reconciliation', () => {
  it('retains deliveries before this clock began without closing the current order or breaking a backup', () => {
    const old = { ...completedOrder(), minute: 1440 * 4 + 360, lastDeliveryDay: 3, channelRepaired: true };
    const store = makeStore();
    store.dispatch(importCourtyard({ text: JSON.stringify(old), minute: 360, at: 1700000000000 }));
    const copied = store.getState().oasisLife;
    expect(copied.town).toMatchObject({ minute: 360, deliveries: 1, lastDeliveryDay: -1, channelRepaired: true });
    expect(validateOasisLife(JSON.parse(JSON.stringify(copied))).town).toEqual(copied.town);
    const carried = { ...copied.town, bag: { water: 0, bread: 3 } };
    expect(performOasisWork(carried, 'deliver', 'backlanes').state.deliveries).toBe(2);
    expect(() => validateOasisLife({ ...copied, importSource: null })).toThrow();
  });
  it('rebases the copied work to the current clock without a catch-up windfall or duplicate daily order', () => {
    const original = completedOrder(), raw = JSON.stringify(original), minute = 1440 * 4 + 360;
    const preview = previewCourtyardImport(raw, minute);
    expect(preview.town.minute).toBe(minute); expect(preview.town.stock).toEqual(original.stock);
    expect(preview.town.lastDeliveryDay).toBe(4); expect(performOasisWork(preview.town, 'deliver', 'backlanes').state.deliveries).toBe(1);
    expect(JSON.stringify(original)).toBe(raw);
  });
  it('keeps one restorable previous workyard and restores it at the current clock', () => {
    const store = makeStore(); store.dispatch(startOasisLife(360)); store.dispatch(doOasisWork({ action: 'water', map: 'backlanes' }));
    store.dispatch(importCourtyard({ text: JSON.stringify(completedOrder()), minute: 360, at: 1700000000000 }));
    expect(store.getState().oasisLife.importBackup.town.bag.water).toBe(1);
    store.dispatch(advanceTime(60)); store.dispatch(undoCourtyardImport(420));
    expect(store.getState().oasisLife.town).toMatchObject({ minute: 420, deliveries: 0, bag: { water: 1 } });
    expect(store.getState().oasisLife.importBackup).toBeUndefined();
  });
  it('rejects malformed, unknown-version and inconsistent source history without changing live work', () => {
    const store = makeStore(); store.dispatch(startOasisLife(360)); const before = store.getState().oasisLife;
    for (const raw of ['not json', JSON.stringify({ ...newTown(), version: 2 }), JSON.stringify({ ...newTown(), channelRepaired: true })]) {
      expect(() => store.dispatch(importCourtyard({ text: raw, minute: 360 }))).toThrow(); expect(store.getState().oasisLife).toEqual(before);
    }
  });
});
describe('complete-request evidence', () => {
  it('records a heard request separately and prevents demo language evidence and duplicate attempt tokens', () => {
    const normal = makeStore(), demo = makeStore(true);
    const baseline = structuredClone(openingReducer(undefined, { type: 'init' })); baseline.words.maa = { taughtAt: 1000, modalities: { listen: { taughtAt: 1000 } } };
    const reducerStore = configureStore({ reducer: { opening: openingReducer }, preloadedState: { opening: baseline } });
    const request = recordOpeningRequest({ phrase: 'wantWater', selectedWord: 'maa', played: true, assisted: false, token: 'request:1', at: 2000, map: 'backlanes' });
    reducerStore.dispatch(request); reducerStore.dispatch(request);
    expect(reducerStore.getState().opening.requests).toHaveLength(1); expect(reducerStore.getState().opening.words).toEqual(baseline.words);
    normal.dispatch(request); demo.dispatch(request);
    expect(normal.getState().opening.requests).toHaveLength(0); expect(demo.getState().opening.requests).toHaveLength(0);
    demo.dispatch(startOasisLife(360)); demo.dispatch(doOasisWork({ action: 'water', map: 'backlanes' }));
    expect(demo.getState().oasisLife.town.bag.water).toBe(1);
  });
});
