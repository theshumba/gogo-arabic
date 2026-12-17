import { it, expect } from 'vitest';
import { matching, size, stillEvidence } from './tableArt.js';
import { docket } from './docket.js';
import { turns, longLimits, isHearing } from './progress.js';
import { deskLooks, fieldNote, trailFor, fieldStops } from './table.js';
import { readFileSync } from 'node:fs';
import { WORLDS } from '../atlas.js';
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
  for (const [id, place, name] of fieldStops.filter(([id]) => isHearing(id))) {
    const obj = JSON.parse(
      readFileSync('public/revamp/places/' + place + '/place.json')
    ).looks.find((l) => l.name === name);
    expect(obj.squares.length).toBeGreaterThan(0);
    expect(trailFor(id)).toContain(name);
    const note = (choices, length = 56) =>
      fieldNote(place, name, {
        getItem: () =>
          JSON.stringify({ v: 1, files: { [id]: { marks: '0'.repeat(length), choices, now: 0 } } }),
      });
    expect(note('1', 55)).toBeUndefined();
    expect(note('2', 55)).toBeUndefined();
    for (const pick of ['0', '1']) {
      const clue = note('0' + pick);
      expect(clue.length).toBeGreaterThan(30);
      expect(note('1' + pick)).toBe(clue);
      expect(notes.has(clue)).toBe(false);
      notes.add(clue);
    }
  }
});
