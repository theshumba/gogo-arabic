import { it, expect, vi } from 'vitest';
import { indexedDB } from 'fake-indexeddb';
import { webcrypto } from 'node:crypto';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { snapshot, encode, decode, restore, details } from './archive.js';
import { slots, keep, take } from './shelf.js';
import reducer, { restoreJourney } from '../../store/slices/openingSlice.js';
vi.stubGlobal('indexedDB', indexedDB);
vi.stubGlobal('crypto', webcrypto);
const key = (k) => 'gogo-revamp:' + k;
function fixture() {
  const o = freshOpeningLearning();
  o.facts.errand = true;
  o.words.maa = { heardAt: 200 };
  const f = new Map([
    [key('look'), 'kufi'],
    [key('place'), JSON.stringify({ id: 'bakery', position: { x: 3, y: 4, dir: 'left' } })],
    [key('post-v1'), '{"village":1}'],
    [key('practice-v1'), '{"units":{"care":7},"seen":{"care":5}}'],
    [key('pages-seen'), '["market"]'],
    ['different-game', 'private'],
    [key('settings'), '{"largeText":true}'],
    [key('sound-off'), '1'],
  ]);
  const storage = {
    getItem: (name) => f.get(name) ?? null,
    setItem: (n, v) => f.set(n, v),
    removeItem: (name) => f.delete(name),
  };
  return { o, storage, f };
}
it('keeps three named copies and restores a different browser without changing its preferences or other games', async () => {
  const { o, storage } = fixture();
  // IndexedDB completes on a macrotask. The shared test clock freezes those by default.
  vi.useRealTimers();
  o.importBackup = { private: 'another journey' };
  const j = snapshot(o, storage);
  const body = await encode(j);
  expect(body).not.toContain('private');
  expect(body).not.toContain('largeText');
  expect(body).not.toContain('another journey');
  const save = await decode(body);
  expect(details(save)).toMatchObject({ place: 'bakery', words: 1 });
  await keep('one', save);
  expect((await slots()).filter((x) => x.card)).toHaveLength(1);
  const next = fixture();
  next.f.set(key('post-v1'), '{"village":0}');
  next.f.set(key('look'), 'bare');
  next.f.delete(key('practice-v1'));
  next.f.set(key('journey-pinned'), 'spring');
  const old = snapshot(freshOpeningLearning(), next.storage);
  let loaded;
  restore(
    await take('one'),
    old,
    (value) => {
      loaded = reducer(undefined, restoreJourney(value));
    },
    next.storage
  );
  expect(loaded.facts.errand).toBe(true);
  expect(next.f.get(key('post-v1'))).toContain('1');
  expect(next.f.get(key('look'))).toBe('kufi');
  expect(JSON.parse(next.f.get(key('practice-v1'))).units.care).toBe(7);
  expect(next.f.has(key('journey-pinned'))).toBe(false);
  expect(next.f.get(key('sound-off'))).toBe('1');
  expect(next.f.get('different-game')).toBe('private');
});
it('refuses invalid files, unrelated keys, damaged data and unknown locations', async () => {
  const { o, storage } = fixture();
  const j = snapshot(o, storage);
  await expect(decode('{')).rejects.toThrow();
  await expect(decode((await encode(j)).replace('kufi', 'bare'))).rejects.toThrow(/damaged/);
  await expect(encode({ ...j, fields: { settings: '{}' } })).rejects.toThrow();
  await expect(encode({ ...j, fields: { place: '{"id":"not-found"}' } })).rejects.toThrow();
  await expect(
    encode({ ...j, fields: { 'post-v1': '{"__proto__":{"value":0}}' } })
  ).rejects.toThrow();
  await expect(
    encode({ ...j, opening: { ...j.opening, trial: { status: 'active', words: [] } } })
  ).rejects.toThrow();
});
it('recovers earlier fields if a storage quota is reached half way through loading', () => {
  const { o, storage, f } = fixture();
  const before = snapshot(o, storage);
  const expected = new Map(f);
  const write = storage.setItem;
  storage.setItem = (name, v) => {
    if (v === 'new') throw new Error('Quota');
    write(name, v);
  };
  const change = { ...before, fields: { look: 'new' } };
  const dispatch = vi.fn();
  expect(() => restore(change, before, dispatch, storage)).toThrow(/could not fit/);
  expect(dispatch).not.toHaveBeenCalled();
  expect(f).toEqual(expected);
});
it('brings a Lantern Coast crew home on the same beat and spots damaged crossing records', async () => {
  const { register, join, launch } = await import('../beacons/straits/council.js');
  const { advanceRun } = await import('../beacons/straits/contest.js');
  const { saveCoast, readCoast, key: log } = await import('../beacons/straits/logbook.js');
  const { o, storage } = fixture();
  const state = launch(join(register(9, 3), 0, true), 'aid');
  state.active = advanceRun(state.active, { guide: true });
  expect(state.active.tick).toBeGreaterThan(0);
  expect(saveCoast(state, storage)).toBe(true);
  const original = snapshot(o, storage);
  const next = fixture();
  const before = snapshot(next.o, next.storage);
  const archive = await decode(await encode(original));
  restore(archive, before, () => {}, next.storage);
  expect(readCoast(2, 1, next.storage)).toEqual({ state, failed: false });
  restore(before, archive, () => {}, next.storage);
  expect(next.f.has(log)).toBe(false);
  state.active.crew[0].pos = -1;
  storage.setItem(log, JSON.stringify(state));
  await expect(encode(snapshot(o, storage))).rejects.toThrow(/Lantern Coast/);
});
