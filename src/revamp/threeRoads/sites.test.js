import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { worldOf } from '../atlas.js';
import { episodes } from './sites.js';
import { storyFor } from '../story/opening.js';
import { stops } from '../story/activities.js';

it('sets aside one reachable labelled object per episode without sharing another story’s stop', () => {
  const conflicts = [];
  expect(episodes).toHaveLength(18);
  expect(new Set(episodes.map((e) => e.id)).size).toBe(18);
  expect(new Set(episodes.map((e) => e.place + '/' + e.object)).size).toBe(18);
  for (const { id, world, place, object } of episodes) {
    const name =
      { Oasis: 'oasis', Marketplace: 'market', Farmland: 'farm' }[world] || world.toLowerCase();
    expect(worldOf(place).id, id).toBe(name);
    const room = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json', 'utf8'));
    const look = room.looks.find((t) => t.name === object);
    if (
      !(look?.text || look?.word) ||
      stops.some(([p, o, k]) => p === place && o === object && k !== 'threeRoads') ||
      storyFor('look', place, object)?.length
    )
      conflicts.push([id, place, object]);
  }
  expect(conflicts).toEqual([]);
});
