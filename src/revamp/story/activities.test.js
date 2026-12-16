import { deskLooks } from '../inquiry/table.js';
import { books as reading } from '../reading/bindings.js';
import { eveningPlaces, extraEveningLooks } from './rooftops.js';
import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { stops, rememberTrip, lastTrip, stopAt, tripAvailable } from './activities.js';
import { panelFor } from '../shell/panels/index.js';
import { storyFor } from './opening.js';
test('side trips start at real objects with a description or a word', () => {
  const conflicts = [];
  for (const [place, name, id] of stops) {
    const p = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json'));
    const object = [
      ...p.looks,
      ...deskLooks(p),
      ...extraEveningLooks(p, { boundManuscript: true }),
    ].find((o) => o.name === name);
    expect(!!(object?.text || object?.word), place + ' ' + name).toBe(true);
    expect(stopAt(place, name).id).toBe(id);
    expect(panelFor(id)?.Panel).toBeTruthy();
    if (storyFor('look', place, name)?.length) conflicts.push([place, name]);
  }
  expect(conflicts).toEqual([['bedroom', 'writing desk']]);
});
test('only resume unlocked trips, behind an active trial and until the player returns home', () => {
  const slots = new Map();
  const storage = {
    setItem: (k, v) => slots.set(k, v),
    getItem: (k) => slots.get(k),
    removeItem: (k) => slots.delete(k),
  };
  const opening = { facts: { errand: true } };
  rememberTrip('nature', storage);
  expect(lastTrip(opening, panelFor, storage)?.id).toBe('nature');
  expect(lastTrip({ facts: {} }, panelFor, storage)).toBe(null);
  expect(lastTrip({ ...opening, trial: { status: 'active' } }, panelFor, storage)).toBe(null);
  expect(lastTrip({ ...opening, trial: { status: 'passed' } }, panelFor, storage)?.id).toBe(
    'nature'
  );
  rememberTrip('menu', storage);
  expect(lastTrip(opening, panelFor, storage)).toBe(null);
});

test('each discovery in the streets opens and resumes its own evening', () => {
  const slots = new Map();
  const storage = {
    setItem: (k, v) => slots.set(k, v),
    getItem: (k) => slots.get(k),
    removeItem: (k) => slots.delete(k),
  };
  const opening = { facts: { errand: true } };
  expect(tripAvailable('evenings', { facts: {} }, panelFor)).toBe(false);
  expect(tripAvailable('evenings', opening, panelFor)).toBe(true);
  expect(Object.keys(eveningPlaces)).toHaveLength(72);
  for (const [entry, { place, object, label }] of Object.entries(eveningPlaces)) {
    expect(stopAt(place, object)).toEqual({ id: 'evenings', label, entry });
    expect(
      reading.some((b) => b.place === place && [b.object, b.invitation].includes(object)),
      entry
    ).toBe(false);
    rememberTrip('evenings', storage, entry);
    expect(lastTrip(opening, panelFor, storage)?.entry).toBe(entry);
  }
});

test('the five Mountain interiors point to actual painted, solid objects without taking over another Look', () => {
  for (const name of [
    'hearth-kitchen',
    'rest-house',
    'weather-hut',
    'shelter-workshop',
    'clinic',
  ]) {
    const place = JSON.parse(readFileSync('public/revamp/places/' + name + '/place.json'));
    const [look] = extraEveningLooks(place);
    expect(look?.text).toBeTruthy();
    expect(place.objects.some((o) => o.name === look.name)).toBe(true);
    expect(look.squares.length).toBeGreaterThan(0);
    for (const square of look.squares) {
      expect(place.solid).toContainEqual(square);
      expect(place.looks.flatMap((o) => o.squares)).not.toContainEqual(square);
    }
    expect(extraEveningLooks({ ...place, looks: [look, ...place.looks] })).toEqual([]);
    expect(extraEveningLooks({ ...place, objects: [] })).toEqual([]);
  }
});

test('the eight Home discoveries share no door or earlier look and require the return', () => {
  for (const [id, { object, place }] of Object.entries(eveningPlaces).filter(([id]) =>
    id.startsWith('EVE-HOM-')
  )) {
    const data = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json'));
    expect(extraEveningLooks(data, { royalMasterPassed: true })).toEqual([]);
    const found = extraEveningLooks(data, { boundManuscript: true });
    expect(found).toEqual(extraEveningLooks(data, { heardMumRoad: true }));
    const target = found.find((o) => o.name === object);
    expect(target?.squares.length, id).toBeGreaterThan(0);
    const other = [...data.looks, ...found.filter((o) => o !== target)].flatMap((o) => o.squares);
    for (const square of target.squares) {
      expect(data.solid).toContainEqual(square);
      expect(other).not.toContainEqual(square);
      expect([...data.doors, ...data.people].map(({ x, y }) => [x, y])).not.toContainEqual(square);
    }
  }
});

test('the tiled herb trough that replaces the downstairs jars still leads to the mouse', () => {
  const place = JSON.parse(readFileSync('public/revamp/places/downstairs/place.json'));
  place.objects = place.objects.filter((o) => o.name !== 'storage jars');
  place.objects.push({ name: 'Herbs in a tiled trough' });
  const look = extraEveningLooks(place, { boundManuscript: true }).find(
    (o) => o.name === 'herb trough'
  );
  expect(look.squares).toEqual([
    [9, 7],
    [10, 7],
  ]);
  expect(stopAt('downstairs', look.name).entry).toBe('EVE-HOM-17');
});
