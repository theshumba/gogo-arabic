import { it, expect } from 'vitest';
import { matching, size, stillEvidence } from './tableArt.js';
import { docket } from './docket.js';
import { turns, longLimits, isHearing } from './progress.js';
import { deskLooks, fieldNote, trailFor, fieldStops } from './table.js';
import { readFileSync } from 'node:fs';
import { WORLDS } from '../atlas.js';
import { stations, keptPhase } from './fields/stations.js';
import { choicesAt } from '../story/offers.js';
import { drawRoom } from './scene.js';
import { exhibit } from './models.js';
it('lets the player distinguish the evidence by its description and its painted state', () => {
  const prints = new Set();
  let count = 0;
  for (const { id } of docket) {
    for (let part = 0; part < longLimits[id] / turns(id); part++) {
      count += 3;
      const task = exhibit(id, part);
      expect(task.start).not.toBe(task.answer);
      expect(task.moves).toHaveLength(3);
      expect(new Set(task.captions).size).toBe(3);
      for (const pos of [0, 1, 2]) {
        const frame = new Uint32Array(size[0] * size[1]);
        const clip = (x, y, w, h, c) => {
          if (!c || x < 0 || y < 0 || x + w > size[0] || y + h > size[1])
            throw Error(id + ' outside table');
          const color = parseInt(c.slice(1), 16);
          for (let k = y; k < y + h; k++) frame.fill(color, k * size[0] + x, k * size[0] + x + w);
        };
        stillEvidence(clip, id, part, pos);
        expect(frame.includes(0), id).toBe(false);
        let hash = 1;
        for (const value of frame) hash = Math.imul(hash ^ value, 16777619);
        prints.add(hash);
      }
    }
  }
  expect(prints.size).toBe(count);
  expect([0, 1, 2].map(matching)).toEqual([2, 3, 1]);
  expect(matching(exhibit('HRG-02', 1).answer)).toBe(3);
});
it('keeps every edge of the hearing table off the door, seats and existing invitations', () => {
  const palace = JSON.parse(readFileSync('public/revamp/places/small-council/place.json', 'utf8'));
  const [offer] = deskLooks(palace);
  expect(offer.squares).toEqual([
    [3, 5],
    [4, 5],
    [5, 5],
  ]);
  expect(deskLooks(palace, [offer])).toEqual([]);
  expect(deskLooks({ ...palace, objects: [] })).toEqual([]);
  expect(deskLooks({ ...palace, id: 'consultation-court' })).toEqual([]);
});

it('leaves a clue on an existing object only once the last reply is kept', () => {
  const names = [
    'Oasis',
    'Library',
    'Marketplace',
    'Farmland',
    'Camp',
    'Mountain',
    'Coast',
    'Palace',
  ];
  for (const [id, place] of fieldStops) {
    const index = WORLDS.findIndex((w) => w.districts.some((d) => d.places.includes(place)));
    expect(index, id).toBeGreaterThanOrEqual(0);
    expect(trailFor(id), id).toContain(names[index]);
  }
  const notes = new Set();
  expect(fieldStops.map(([id]) => id).sort()).toEqual(docket.map(({ id }) => id).sort());
  for (const [id, place, name] of fieldStops) {
    const obj = JSON.parse(
      readFileSync('public/revamp/places/' + place + '/place.json')
    ).looks.find((l) => l.name === name);
    expect(obj.squares.length).toBeGreaterThan(0);
    expect(trailFor(id)).toContain(name);
    const size = longLimits[id];
    const past = '1'.repeat(size / turns(id) - 1);
    const note = (choices, length = size) =>
      fieldNote(place, name, {
        getItem: () =>
          JSON.stringify({ v: 1, files: { [id]: { marks: '0'.repeat(length), choices, now: 0 } } }),
      });
    expect(note(past, size - 1)).toBeUndefined();
    expect(note(past + '2')).toBeUndefined();
    for (const pick of ['0', '1']) {
      const clue = note('0'.repeat(past.length) + pick);
      expect(clue.length).toBeGreaterThan(30);
      expect(note(past + pick)).toBe(clue);
      expect(notes.has(clue)).toBe(false);
      notes.add(clue);
    }
  }
});
it('puts each field file on its own object without taking a case away', () => {
  const opening = { facts: { boundManuscript: true, heardMumRoad: true, errand: true } };
  const panels = () => ({ unlocked: () => true });
  for (const [id, place, name] of fieldStops.filter(([id]) => !isHearing(id))) {
    const station = stations[id];
    expect(docket.find((card) => card.id === id).world, id).toBe(station.world);
    const options = choicesAt(place, name, opening, panels);
    expect(options, id).toContainEqual({ id: 'inquiry', entry: id, label: station.invite });
    expect(choicesAt(place, name, { ...opening, trial: { status: 'active' } }, panels)).toEqual([]);
    if (place === 'date-store')
      expect(options[0]).toMatchObject({ id: 'reading', entry: 'ladder' });
  }
});
it('keeps a different picture for each choice on a return visit, including a saved file', () => {
  for (const [id, { scene }] of Object.entries(stations)) {
    const visits = longLimits[id] / turns(id);
    const paints = (phase) => {
      const pixels = new Uint32Array(size[0] * size[1]);
      const draw = (x, y, w, h, c) => {
        if (!c || x < 0 || y < 0 || x + w > size[0] || y + h > size[1])
          throw Error('Clipped ' + id);
        for (let n = y; n < y + h; n++)
          pixels.fill(parseInt(c.slice(1), 16), n * size[0] + x, n * size[0] + x + w);
      };
      drawRoom(draw, scene, phase, () => {});
      return pixels;
    };
    const a = paints(keptPhase(visits, '1'.repeat(visits - 1) + '0'));
    const b = paints(keptPhase(visits, '0'.repeat(visits - 1) + '1'));
    expect(a.filter((c, i) => c !== b[i]).length, id).toBeGreaterThan(120);
    const reload = paints(keptPhase(visits, '0'.repeat(visits)));
    expect(
      reload.every((c, i) => c === a[i]),
      id
    ).toBe(true);
  }
});
