import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { activeIn } from '../PlaceScene.js';
import { caseAt } from './kept.js';
import { books } from './catalogue.js';
import { stopAt } from '../story/activities.js';
import { episodes as roads } from '../threeRoads/sites.js';
import { ids as episodes } from '../episodes/archive.js';
import { site as district } from '../episodes/locations.js';
import { choicesAt } from '../story/offers.js';
import { panelFor } from '../shell/panels/index.js';
import { storyFor } from '../story/opening.js';
import { resultFor } from './compose.js';
import { canonical } from '../study/text.js';
import { act, restoreLog } from './log.js';

test('a paper can be found at the object in the street, after the opening and between trials', () => {
  const exceptions = [];
  for (const b of books) {
    const { place, id } = b;
    const object = b.invitation || b.object;
    const live = {
      facts: { errand: true, boundManuscript: true, ...(b.need ? { [b.need]: true } : {}) },
    };
    const record = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json'));
    expect(
      record.looks.some((q) => q.name === b.object),
      id
    ).toBe(true);
    const thing = record.looks.find((q) => q.name === object);
    for (const roadOpen of [false, true]) {
      const facts = { ...live.facts, roadOpen };
      const after = record.looks.find((q) => q.name === object && activeIn(q, facts));
      expect(
        after?.squares.some(
          ([x, y]) => !record.doors.some((d) => d.x === x && d.y === y && activeIn(d, facts))
        ),
        id + ' ready to travel ' + roadOpen
      ).toBe(true);
    }
    expect(!!(thing?.text || thing?.word), id).toBe(true);
    const offer = (opening, state) =>
      caseAt(place, object, opening, {
        getItem: () => (state == null ? null : JSON.stringify(state)),
      });
    expect(offer({ facts: {} }, null)).toBeUndefined();
    expect(offer({ ...live, trial: { status: 'active' } }, null)).toBeUndefined();
    expect(offer(live, null)).toMatchObject({ id: 'reading', entry: id });
    expect(offer(live, act(restoreLog(), id, 0, 'open', 0)).label).toContain('Carry on');
    const blank = { getItem: () => null };
    const invites = (o) => choicesAt(place, object, o, panelFor, blank);
    const after = invites(live);
    const side = stopAt(place, object);
    // Inspect the same choices a player sees, including both sides of shared objects.
    if (storyFor('look', place, object)?.length || after[0]?.entry !== id)
      exceptions.push([place, object]);
    expect(after[0]?.id, id).toBe('reading');
    expect(after.length, id).toBeLessThanOrEqual(2);
    expect(invites({ ...live, trial: { status: 'active' } })).toEqual([]);
    if (side?.entry && side.entry !== id) {
      expect(after[1]).toEqual(side);
      const home = place === 'downstairs' && object === 'lamp';
      const story = home
        ? 'home'
        : episodes.find((k) => district[k].place === place && district[k].object === object);
      const road = roads.find((row) => row.place === place && row.object === object);
      // The lamp and district objects have an earlier invitation than
      // the roads. Assert the actual second destination and its two gates.
      expect(side).toMatchObject(
        road ? { id: 'threeRoads', entry: road.id } : { id: 'episodes', entry: story }
      );
      const early = { facts: { ...live.facts, boundManuscript: false, delivered: false } };
      if (offer(early, null)) expect(invites(early)).toEqual([after[0]]);
      const homeAgain = { facts: { ...early.facts, delivered: true } };
      if (offer(homeAgain, null))
        expect(invites(homeAgain)).toEqual(road ? [after[0]] : [after[0], side]);
    }
    for (const l of b.letters) {
      for (const alt of l.forms || []) {
        expect(canonical(l.report.ar)).not.toBe(canonical(alt));
        expect(resultFor(l, alt)).toBe('exact');
        expect(resultFor(l, canonical(alt, false))).toBe('letters');
      }
    }
  }
  expect(exceptions).toEqual([]);
});
