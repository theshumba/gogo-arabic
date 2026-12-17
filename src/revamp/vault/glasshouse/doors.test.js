import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { worldOf } from '../../atlas.js';
import { storyFor } from '../../story/opening.js';
import { choicesAt } from '../../story/offers.js';
import { stops } from '../../story/activities.js';
import { gardens } from './calls.js';
import { glassAt, gardensAt, afterGlass, doorFor } from './doors.js';

it('leaves earlier scenes alone and offers the corresponding route at a real landmark in each district', () => {
  const conflicts = [];
  for (const [id, [place, object]] of gardensAt.entries()) {
    const site =
      { Oasis: 'oasis', Marketplace: 'market', Farmland: 'farm' }[gardens[id].district] ||
      gardens[id].district.toLowerCase();
    expect(worldOf(place).id, place).toBe(site);
    const map = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json'));
    const look = map.looks.find((o) => o.name === object);
    if (
      !look ||
      (!look.word && !look.text) ||
      look.when ||
      storyFor('look', place, object)?.length ||
      stops.some(([p, n]) => p === place && n === object)
    ) {
      const free = map.looks.filter(
        (q) =>
          !q.when &&
          (q.text || q.word) &&
          !storyFor('look', place, q.name)?.length &&
          !stops.some(([p, n]) => p === place && n === q.name)
      );
      conflicts.push([place, object, free.map((q) => q.name)]);
    }
    const shelf = {
      getItem: () => JSON.stringify({ glasshouse: { records: { [id + '/0/0']: { turns: 42 } } } }),
    };
    expect(afterGlass(place, object, shelf)).toBe(gardensAt[id][3]);
    expect(afterGlass(place, object, { getItem: () => null })).toBeNull();
    expect(doorFor(glassAt(place, object, shelf).entry)).toBe(id);
  }
  expect(conflicts).toEqual([]);
});

it('keeps the invitation behind the first errand and protects an unfinished round in another district', () => {
  const panel = (id) => ({ unlocked: (o) => id === 'cisterns' && !!o.facts?.errand });
  const ready = { facts: { errand: true } };
  const open = (site, record, player = ready) =>
    choicesAt(...gardensAt[site].slice(0, 2), player, panel, {
      getItem: () => (record ? JSON.stringify(record) : null),
    });
  expect(open(0, null, {})).toEqual([]);
  expect(open(0, null, { ...ready, trial: { status: 'active' } })).toEqual([]);
  for (const [id] of gardensAt.entries()) {
    expect(open(id, null).at(-1).entry).toBe('glass-' + id);
  }
  expect(open(1, { glasshouse: { active: [], config: { garden: 0 } } })).toEqual([]);
  expect(
    open(1, { glasshouse: { active: [], settled: true, config: { garden: 0 } } }).at(-1).entry
  ).toBe('glass-1');
  expect(open(0, { run: { stage: 1 } })).toHaveLength(0);
  expect(doorFor('glass-34')).toBe(null);
});
