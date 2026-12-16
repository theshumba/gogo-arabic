import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { BUILT_PLACES } from '../places.js';

// Two worlds once both built a 'council-court': the second silently replaced the first. Every place
// has its own name, and every door leads somewhere that exists.
const root = path.resolve(__dirname, '..', '..', '..');
const read = (id) => JSON.parse(fs.readFileSync(path.join(root, 'public/revamp/places', id, 'place.json'), 'utf8'));

describe('the built places', () => {
  it('each has its own name', () => {
    expect(BUILT_PLACES.filter((id, i) => BUILT_PLACES.indexOf(id) !== i)).toEqual([]);
  });
  it('every door leads to a built place, and back', () => {
    const lost = [];
    for (const id of BUILT_PLACES) {
      const place = read(id);
      expect(place.id).toBe(id);
      expect(place.labelAr, id).toMatch(/[\u064b-\u0652]/u);
      for (const d of place.doors) if (!BUILT_PLACES.includes(d.to) || !read(d.to).doors.some((back) => back.to === id)) lost.push(`${id} -> ${d.to}`);
    }
    expect([...new Set(lost)]).toEqual([]);
  });
});
