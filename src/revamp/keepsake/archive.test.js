import { it, expect, vi } from 'vitest';
import { indexedDB } from 'fake-indexeddb';
import { webcrypto } from 'node:crypto';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { snapshot, encode, decode, restore, details } from './archive.js';
import { lastBookPage } from '../bookshelf/progress.js';
import { wipeSave } from '../shell/save.js';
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
    get length() {
      return f.size;
    },
    key: (i) => Array.from(f.keys())[i],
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
it('travels with sent replies only and clears later replies on an older journey', async () => {
  const { o, storage, f } = fixture();
  const older = snapshot(o, storage);
  const suffix = 'correspondence-v1',
    address = key(suffix);
  const sent = {
    last: 'LET-KHA-01',
    threads: { 'LET-KHA-01': [0, 1], 'LET-SAM-02': [1, 0, 0, 1] },
  };
  storage.setItem(address, JSON.stringify(sent));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(older, saved, () => {}, storage);
  expect(f.has(address)).toBe(false);
  expect(JSON.parse(f.get(key('post-v1')))).toEqual({ village: 1 });
  restore(saved, older, () => {}, storage);
  expect(JSON.parse(f.get(address))).toEqual(sent);
  expect(f.get(key('sound-off'))).toBe('1');
  wipeSave(vi.fn(), storage);
  expect(f.has(address)).toBe(false);
  expect(f.get(key('sound-off'))).toBe('1');
  expect(f.get('different-game')).toBe('private');
  for (const invalid of [
    { ...sent, draft: 'working on it' },
    { ...sent, last: 'LET-KHA-09' },
    ...['LET-KHA-16', 'LET-ANY-01', '__proto__'].map((k) => ({
      last: null,
      threads: { [k]: [1] },
    })),
    ...[[], [1, 1, 1, 1, 1], [2], [false], ['draft']].map((v) => ({
      last: null,
      threads: { 'LET-KHA-01': v },
    })),
  ]) {
    storage.setItem(address, JSON.stringify(invalid));
    expect(() => snapshot(o, storage)).toThrow();
  }
  storage.setItem(address, ' '.repeat(8192) + JSON.stringify(sent));
  expect(() => snapshot(o, storage)).toThrow();
});
it('resumes an evening retelling with the same slate without exporting private writing', async () => {
  const { o, storage, f } = fixture();
  const older = snapshot(o, storage);
  const id = 'EVE-OAS-18';
  const k = key('evenings-v1');
  const record = { page: 8, turn: 2, slate: '30', help: 1, repair: 1, typed: 2, ending: null };
  const book = (e) => ({ v: 1, rev: 3, current: id, files: { [id]: e } });
  storage.setItem(k, JSON.stringify(book(record)));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(older, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, older, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(book(record));
  expect(f.get(key('sound-off'))).toBe('1');
  for (const bad of [
    { page: 9 },
    { page: 0 },
    { slate: 'my draft' },
    { slate: '33' },
    { turn: 7 },
    { draft: 'real words' },
    { typed: 32 },
    { ending: 0 },
  ]) {
    storage.setItem(k, JSON.stringify(book({ ...record, ...bad })));
    expect(() => snapshot(o, storage)).toThrow();
  }
});

it('keeps the sides of a conversation but never an argument in the player’s own words', async () => {
  const { o, storage, f } = fixture();
  const before = snapshot(o, storage);
  const k = key('conversations-v1');
  const book = {
    last: 'DEB-100',
    seats: { 'TAL-OAS-1': [0], 'DEB-100': [1, 7], 'TEA-48': [3], 'MED-36': [7, 0] },
  };
  storage.setItem(k, JSON.stringify(book));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(before, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(book);
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  expect(f.get(key('sound-off'))).toBe('1');
  for (const bad of [
    { ...book, draft: 'private notes' },
    { ...book, last: 'DEB-005' },
    ...['MED-37', 'TEA-00', 'DEB-101', 'DEB-01', 'TAL-FRM-9', 'TAL-FRM-1\n', '__proto__'].map(
      (id) => ({ last: null, seats: { [id]: [0] } })
    ),
    ...[[], [1, 1, 0], [-1, 2], [1, 8], ['personal answer'], [true], [1.2]].map((answer) => ({
      last: null,
      seats: { 'TAL-LIB-8': answer },
    })),
  ]) {
    storage.setItem(k, JSON.stringify(bad));
    expect(() => snapshot(o, storage)).toThrow();
  }
  storage.setItem(k, ' '.repeat(8192) + JSON.stringify(book));
  expect(() => snapshot(o, storage)).toThrow();
});

it('carries only longer reading ribbons and preserves copies made before the new chapters', async () => {
  const { o, storage, f } = fixture();
  const before = snapshot(o, storage);
  const k = key('long-readings-v1'),
    mark = { v: 1, latest: 'SHE-6-01/1', pages: { 'SHE-6-01/1': 34, 'SHE-4-05/1': 8 } };
  storage.setItem(k, JSON.stringify(mark));
  const copy = await decode(await encode(snapshot(o, storage)));
  restore(before, copy, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(copy, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(mark);
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  for (const bad of [
    { ...mark, answer: 'my note' },
    { ...mark, pages: { 'SHE-6-01/1': 'text' } },
    { ...mark, latest: 'SHE-7-01/1' },
    { v: 1, pages: { 'SHE-6-01/21': 1 }, latest: 'SHE-6-01/21' },
  ]) {
    storage.setItem(k, JSON.stringify(bad));
    expect(() => snapshot(o, storage)).toThrow();
  }
});

it('can move the full shelf and the circle between devices without private notes', async () => {
  const { o, storage, f } = fixture();
  const before = snapshot(o, storage);
  const k = key('bookshelf-v1');
  const marks = {};
  for (let i = 1; i <= 164; i++) {
    const id =
      i <= 140
        ? 'SHE-' + Math.ceil(i / 20) + '-' + String(((i - 1) % 20) + 1).padStart(2, '0')
        : 'CIR-' + String(i - 140).padStart(2, '0');
    marks[id] = [i % 2 ? i : lastBookPage, 1, i % 2, 1];
  }
  const shelf = { last: 'CIR-24', marks };
  storage.setItem(k, JSON.stringify(shelf));
  const copy = await decode(await encode(snapshot(o, storage)));
  restore(before, copy, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(copy, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(shelf);
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  for (const bad of [
    { ...shelf, draft: 'private' },
    { last: 'SHE-1-01', marks: {} },
    { last: null, marks: { 'CIR-25': [1, 1, 0, 1] } },
    ...[[1, 1, 0, 1, 'words'], [lastBookPage + 1, 1, 1, 1], [1, 0, 1, 0], [2, 3, 1, 0], true].map(
      (m) => ({
        last: null,
        marks: { 'SHE-2-02': m },
      })
    ),
  ]) {
    storage.setItem(k, JSON.stringify(bad));
    expect(() => snapshot(o, storage)).toThrow();
  }
  storage.setItem(k, ' '.repeat(8192) + JSON.stringify(shelf));
  expect(() => snapshot(o, storage)).toThrow();
});

it('resumes the bound page in the writing room without retaining any personal prose', async () => {
  const { o, storage, f } = fixture();
  const before = snapshot(o, storage),
    k = key('writers-v1');
  const file = { bound: [[0, 1]] };
  const valid = { v: 1, work: 'BOK-01', mode: 'read', cursor: 0, files: { 'BOK-01': file } };
  storage.setItem(k, JSON.stringify(valid));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(before, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(valid);
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  const altered = (data) => ({ ...valid, files: { 'BOK-01': data } });
  for (const bad of [
    { ...valid, work: 'BOK-99' },
    { ...valid, mode: 'outside' },
    { ...valid, cursor: 7 },
    { ...valid, ownText: 'personal text' },
    altered({ bound: [['answer', 0]] }),
    altered({ ...file, draft: { at: 0, text: 'my words' } }),
    altered({ ...file, words: 'private' }),
  ]) {
    storage.setItem(k, JSON.stringify(bad));
    expect(() => snapshot(o, storage)).toThrow();
  }
});

it('takes the saved decisions along each road but leaves personal writing behind', async () => {
  const { o, storage, f } = fixture();
  const k = key('three-roads-v1');
  const before = snapshot(o, storage);
  const id = 'ROA-TRD-1';
  const valid = { v: 1, active: id, records: { [id]: { at: 8, picks: '0001', trail: [] } } };
  storage.setItem(k, JSON.stringify(valid));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(before, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(valid);
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  for (const data of [
    { ...valid, active: 'ROA-TRD-7' },
    { ...valid, records: { [id]: { ...valid.records[id], picks: '1001' } } },
    { ...valid, records: { [id]: { ...valid.records[id], trail: [1] } } },
    { ...valid, records: { [id]: { ...valid.records[id], draft: 'private' } } },
  ]) {
    storage.setItem(k, JSON.stringify(data));
    expect(() => snapshot(o, storage)).toThrow();
  }
});

it('keeps just the District stories route and current handling puzzle', async () => {
  const { o, storage, f } = fixture();
  const k = key('episodes-v1');
  const before = snapshot(o, storage);
  const id = 'STO-OAS-2';
  const valid = { v: 1, active: id, records: { [id]: { route: '100', stage: 11 } } };
  storage.setItem(k, JSON.stringify(valid));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(before, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, before, () => {}, storage);
  expect(JSON.parse(storage.getItem(k))).toEqual(valid);
  for (const data of [
    { ...valid, active: 'STO-OAS-99' },
    { ...valid, records: { [id]: { route: '110', stage: 0 } } },
    { ...valid, records: { [id]: { route: '100', stage: 256 } } },
    { ...valid, records: { [id]: { route: '100', stage: 11, note: 'draft' } } },
  ]) {
    storage.setItem(k, JSON.stringify(data));
    expect(() => snapshot(o, storage)).toThrow();
  }
});

it('carries only the pupils’ desk and stamps on the exercise sheets', async () => {
  const { o, storage, f } = fixture();
  const k = key('hands-v1');
  const before = snapshot(o, storage);
  const valid = { v: 1, id: 'HAN-29', desk: 1, work: { 'HAN-01': 63, 'HAN-29': 7 } };
  storage.setItem(k, JSON.stringify(valid));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(before, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(valid);
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  for (const bad of [
    { ...valid, id: 'HAN-37' },
    { ...valid, desk: 4 },
    { ...valid, writing: 'personal words' },
    { ...valid, work: { 'HAN-30': 'private' } },
    { ...valid, work: { 'HAN-31': 64 } },
    { ...valid, work: { 'HAN-32': [] } },
    { ...valid, work: { 'HAN-37': 5 } },
  ]) {
    storage.setItem(k, JSON.stringify(bad));
    expect(() => snapshot(o, storage)).toThrow();
  }
});

it('keeps the school slip and first attempts but refuses private notes or impossible positions', async () => {
  const { o, storage, f } = fixture();
  const k = key('inquiry-v1');
  const before = snapshot(o, storage);
  const slip = { marks: '1230', now: 1 };
  const hearing = { marks: '0'.repeat(28) + '13', choices: '1', now: 2 };
  const data = { v: 1, files: { 'PAT-001': slip, 'HRG-01': hearing } };
  storage.setItem(k, JSON.stringify(data));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(before, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(data);
  for (const files of [
    { 'HRG-01': { ...hearing, choices: '12' } },
    { 'HRG-01': { ...hearing, words: 'a private report' } },
    { 'PAT-999': slip },
    { 'PAT-001': { ...slip, ownText: 'home' } },
    { 'PAT-001': { ...slip, marks: '4' } },
    { 'PAT-001': { ...slip, marks: '1'.repeat(25) } },
    { 'PAT-001': { ...slip, now: 8 } },
  ]) {
    storage.setItem(k, JSON.stringify({ ...data, files }));
    expect(() => snapshot(o, storage)).toThrow();
  }
});
it('carries the two places at Mum’s table and leaves unpublished writing out', async () => {
  const { o, storage, f } = fixture();
  const k = key('mums-road-v1');
  const before = snapshot(o, storage);
  const id = 'MUM-OAS-1';
  const record = { at: 2, answers: [1, 0], written: 1 };
  const data = { v: 1, active: id, records: { [id]: record } };
  storage.setItem(k, JSON.stringify(data));
  const saved = await decode(await encode(snapshot(o, storage)));
  restore(before, saved, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(saved, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(data);
  for (const bad of [
    { ...data, active: 'MUM-OAS-7' },
    { ...data, hand: 1 },
    ...[{ at: 3 }, { written: 2 }, { answers: [0, 3] }, { note: 'private words' }].map((patch) => ({
      ...data,
      records: { [id]: { ...record, ...patch } },
    })),
  ]) {
    storage.setItem(k, JSON.stringify(bad));
    expect(() => snapshot(o, storage)).toThrow();
  }
});
it('brings both balcony bookmarks and sealed letters along without written drafts', async () => {
  const { o, storage, f } = fixture(),
    k = key('balcony-v1'),
    before = snapshot(o, storage);
  const rows = Object.fromEntries(Array.from({ length: 7 }, (_, i) => [i, [4, 1, 2]]));
  const good = {
    v: 1,
    lane: 1,
    at: [5, 2],
    inside: true,
    rows: { ...rows, 58: [2, 2, 0] },
    mail: { 0: 0 },
  };
  storage.setItem(k, JSON.stringify(good));
  const save = await decode(await encode(snapshot(o, storage)));
  restore(before, save, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(save, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(good);
  for (const bad of [
    { at: [3, 56] },
    { rows: { 112: [4, 0, 0] } },
    { mail: { 8: 1 } },
    { rows: { 0: [4, 0, 0] } },
    { rows: { ...rows, 58: [2, 7, 0] } },
    { draft: 'mine' },
  ]) {
    storage.setItem(k, JSON.stringify({ ...good, ...bad }));
    expect(() => snapshot(o, storage)).toThrow();
  }
  storage.setItem(k, JSON.stringify(good));
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
});

it('takes Sakina’s threads to a second device and leaves the pages in the book', async () => {
  const { o, storage, f } = fixture();
  const before = snapshot(o, storage),
    k = key('blue-thread-v1');
  const leaves = Array(28).fill(0);
  leaves[0] = -3;
  leaves[27] = 7;
  storage.setItem(k, JSON.stringify(leaves));
  const copy = await decode(await encode(snapshot(o, storage)));
  restore(before, copy, () => {}, storage);
  expect(f.has(k)).toBe(false);
  restore(copy, before, () => {}, storage);
  expect(JSON.parse(f.get(k))).toEqual(leaves);
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  for (const bad of [
    leaves.slice(1),
    [...leaves, 0],
    ...['my note', true, {}, 17, -17, 3.5].map((x) => [x, ...leaves.slice(1)]),
  ]) {
    storage.setItem(k, JSON.stringify(bad));
    expect(() => snapshot(o, storage)).toThrow();
  }
});

it('keeps the reader’s invitation at the Camp through a move, including a deliberately blank card', async () => {
  const { o, storage, f } = fixture();
  const before = snapshot(o, storage),
    k = key('camp-seat-v1');
  for (const n of ['1', '2', '3', '4']) {
    storage.setItem(k, n);
    const copy = await decode(await encode(snapshot(o, storage)));
    restore(before, copy, () => {}, storage);
    expect(f.has(k)).toBe(false);
    restore(copy, before, () => {}, storage);
    expect(f.get(k)).toBe(n);
  }
  wipeSave(vi.fn(), storage);
  expect(f.has(k)).toBe(false);
  for (const bad of ['0', '5', ' 1', '1.0', 'true', '[1]', '"name"']) {
    storage.setItem(k, bad);
    expect(() => snapshot(o, storage)).toThrow();
  }
});
