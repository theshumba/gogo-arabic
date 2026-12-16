import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { stops, rememberTrip, lastTrip, stopAt } from './activities.js';
import { panelFor } from '../shell/panels/index.js';
import { storyFor } from './opening.js';
test('side trips start at real objects with a description or a word', () => {
  const conflicts = [];
  for (const [place, name, id] of stops) {
    const p = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json'));
    const object = p.looks.find((o) => o.name === name);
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
