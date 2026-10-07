import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import reducer, { beginPondWalk, hearVillagePrompt, observePond, placeNoorStock, answerVillageHost, finishVillageHost, skipVillageActivity } from '../../store/slices/villageLifeSlice.js';
import { freshVillageLife, validateVillageLife, villageObjective } from '../oasis/villageLife.js';
import { getOpeningMap, openingBlocked } from '../opening/placements.js';
import { townAtMinute, performOasisWork } from '../oasis/life.js';
const store = () => configureStore({ reducer });
const attempt = (selected, token = selected) => ({ selected, token, at: 1700000000000, map: 'pondedge' });
const hear = (s, activity, prompt) => s.dispatch(hearVillagePrompt({ activity, prompt }));
describe('remembered village visits', () => {
  it('needs a heard pond prompt, leaves a wrong look unfinished, and completes the actual three discoveries', () => {
    const s = store(); s.dispatch(beginPondWalk(['birka', 'nakhla', 'sakhra']));
    s.dispatch(observePond(attempt('birka'))); expect(s.getState().pond.index).toBe(0);
    hear(s, 'pond', 'birka'); s.dispatch(observePond(attempt('nakhla', 'wrong')));
    expect(s.getState().pond).toMatchObject({ index: 0, assisted: true, complete: false });
    for (const word of ['birka', 'nakhla', 'sakhra']) { hear(s, 'pond', word); s.dispatch(observePond(attempt(word))); }
    expect(s.getState().pond.complete).toBe(true); expect(s.getState().attempts).toHaveLength(4);
    expect(s.getState().attempts[1].assisted).toBe(true);
    const before = s.getState(); s.dispatch(observePond(attempt('sakhra'))); expect(s.getState()).toEqual(before);
    const world = getOpeningMap('pondedge', {}, null, s.getState());
    expect(world.sprites.some((item) => item.objectId === 'picnic-rug')).toBe(true);
  });
  it('moves each of Noor’s goods to a separate support and keeps wrong choices on the bench', () => {
    const s = store(); hear(s, 'stock', 'jarra'); s.dispatch(placeNoorStock(attempt('tamr')));
    expect(s.getState().stock.placed).toEqual([]);
    for (const word of ['jarra', 'zabib']) { hear(s, 'stock', word); s.dispatch(placeNoorStock(attempt(word))); }
    expect(s.getState().stock.complete).toBe(true);
    const world = getOpeningMap('noorhome', {}, null, s.getState());
    expect(world.sprites.find((item) => item.objectId === 'stock-jar').supportId).toBe('jar-shelf');
    expect(world.sprites.find((item) => item.objectId === 'stock-raisins').supportId).toBe('raisin-shelf');
  });
  it('keeps four exchange turns, serves water only after the offering and leaves normal skips unavailable', () => {
    const s = store();
    s.dispatch(skipVillageActivity('host')); expect(s.getState().host.stage).toBe(0);
    for (const [prompt, selected] of [['salam', 'salamReply'], ['wantWater', 'maa']]) { hear(s, 'host', prompt); s.dispatch(answerVillageHost(attempt(selected))); }
    expect(s.getState().host.waterServed).toBe(false);
    hear(s, 'host', 'tafaddali'); s.dispatch(answerVillageHost(attempt('tafaddali')));
    expect(s.getState().host).toMatchObject({ stage: 3, waterServed: true, complete: false });
    s.dispatch(finishVillageHost()); expect(s.getState().host.complete).toBe(false);
    hear(s, 'host', 'shukran'); s.dispatch(finishVillageHost());
    expect(s.getState().host.complete).toBe(true);
    expect(s.getState().attempts[2].assisted).toBe(true);
    expect(getOpeningMap('salmahome', {}, null, s.getState()).sprites.find((item) => item.objectId === 'water-jar').supportId).toBe('visitors-table');
    expect(validateVillageLife(JSON.parse(JSON.stringify(s.getState())))).toEqual(s.getState());
  });
  it('shows Hassan’s household bread only for the current day without making another delivery', () => {
    let town = { ...townAtMinute(360), bag: { water: 0, bread: 3 } };
    town = performOasisWork(town, 'deliver', 'backlanes').state;
    const bread = (minute) => getOpeningMap('hassanhome', {}, { town: { ...town, minute } }).sprites.filter((item) => item.objectId.startsWith('bread-')).length;
    expect(bread(360)).toBe(3); expect(bread(1800)).toBe(0); expect(town.deliveries).toBe(1);
    expect(getOpeningMap('hassanhome', {}, { town }).people).toHaveLength(0);
    expect(getOpeningMap('hassanhome', {}, { town: { ...town, minute: 1200 } }).people[0].id).toBe('hassan');
    const order = (id, minute) => getOpeningMap(id, {}, { town: { ...town, minute }, deliveryMinute: 360 }).sprites.filter((item) => item.asset === 'bread').length;
    expect([order('backlanes', 360), order('hassanhome', 360)]).toEqual([3, 0]);
    expect([order('backlanes', 365), order('hassanhome', 365)]).toEqual([0, 3]);
    expect(villageObjective('hassanhome', freshVillageLife(), town, 360)).toContain('on its way');
    expect(villageObjective('hassanhome', freshVillageLife(), { ...town, minute: 365 }, 360)).toContain('reached the family table');
  });
  it('rejects replayed or invalid input before changing the next visit step', () => {
    const s = store(); hear(s, 'stock', 'jarra'); s.dispatch(placeNoorStock(attempt('jarra', 'one')));
    hear(s, 'stock', 'zabib'); const before = s.getState();
    s.dispatch(placeNoorStock(attempt('zabib', 'one'))); expect(s.getState()).toEqual(before);
    s.dispatch(placeNoorStock({ selected: 'zabib' })); expect(s.getState()).toEqual(before);
    s.dispatch(placeNoorStock(attempt('zabib', 'two'))); expect(s.getState().stock.complete).toBe(true);
    const finished = s.getState(); hear(s, 'stock', null); expect(s.getState()).toEqual(finished);
    const copied = JSON.parse(JSON.stringify(finished)); copied.stock.unrelated = 'discard';
    expect(validateVillageLife(copied)).toEqual(finished);
    copied.attempts[0].correct = false; expect(() => validateVillageLife(copied)).toThrow();
  });
  it('rejects malformed visits, impossible completion and a forged import before changing live work', () => {
    for (const value of [null, {}, { ...freshVillageLife(), version: 2 }, { ...freshVillageLife(), pond: { ...freshVillageLife().pond, complete: true } }, { ...freshVillageLife(), host: { ...freshVillageLife().host, stage: 4 } }, { ...freshVillageLife(), stock: { ...freshVillageLife().stock, placed: ['unknown'] } }]) expect(() => validateVillageLife(value)).toThrow();
  });
  it('has reachable real doors and safe arrivals for the four new places', () => {
    for (const id of ['pondedge', 'salmahome', 'noorhome', 'hassanhome', 'backlanes', 'village']) {
      const world = getOpeningMap(id, { delivered: true });
      const queue = [world.start], seen = new Set();
      for (let index = 0; index < queue.length; index++) {
        const p = queue[index], key = `${p.x},${p.y}`;
        if (seen.has(key) || openingBlocked(world, p.x, p.y, false)) continue;
        seen.add(key); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) queue.push({ x: p.x + dx, y: p.y + dy });
      }
      for (const portal of world.interactions.filter((item) => item.warp)) {
        expect(seen.has(`${portal.x},${portal.y}`), `${id}:${portal.id}`).toBe(true);
        expect(openingBlocked(getOpeningMap(portal.warp.to), portal.warp.x, portal.warp.y), `${id} arrival at ${portal.warp.to}`).toBe(false);
      }
    }
  });
});
