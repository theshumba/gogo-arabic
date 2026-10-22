import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { OPENING_PLACEMENTS } from '../data/opening/placements.js';
import { NATIVE_WORDS } from '../data/oasis/roadCurriculum.js';

const folder = path.resolve('src/content');
const worlds = fs.readdirSync(folder, { withFileTypes: true }).filter(entry => entry.isDirectory())
  .map(entry => JSON.parse(fs.readFileSync(path.join(folder, entry.name, 'world.json'), 'utf8')));
const places = new Map(worlds.flatMap(world => world.places).map(place => [place.id, place]));

describe('the extracted catalogue stays beside the existing game', () => {
  it('retains every compiled place and its real outgoing doorways', () => {
    expect([...places.keys()].sort()).toEqual(Object.keys(OPENING_PLACEMENTS.maps).sort());
    for (const map of Object.values(OPENING_PLACEMENTS.maps)) {
      const expected = map.interactions.filter(item => item.warp?.to).map(item => [item.id, item.warp.to]);
      expect(places.get(map.id).connections.map(door => [door.id, door.to]), map.id).toEqual(expected);
    }
  });
  it('retains canonical Arabic without presenting it as native-approved', () => {
    const words = worlds.flatMap(world => [...world.unassignedWords, ...world.places.flatMap(place => place.words)]);
    for (const [id, source] of Object.entries(NATIVE_WORDS)) {
      expect(words.some(word => word.id === id && word.arabic === source.ar), id).toBe(true);
    }
    expect(words.every(word => word.review === 'native-pending')).toBe(true);
  });
  it('keeps the opening greeting, errand and return in the right order', () => {
    const home = places.get('downstairs');
    expect(home.story.slice(0, 3).map(beat => beat.id)).toEqual(['greet-mum', 'bread-errand', 'deliver-bread']);
    expect(home.people.find(person => person.id === 'umm').lines.some(line => line.id === 'sabah')).toBe(true);
    expect(places.get('bakery').people.find(person => person.id === 'fatima').lines.some(line => line.id === 'hadhaKhubz')).toBe(true);
  });
  it('keeps incomplete extraction visible to its consumers', () => {
    expect(worlds.every(world => world.status === 'partial' && world.gaps.length > 0)).toBe(true);
    expect(worlds.some(world => world.unassignedLines.length > 0)).toBe(true);
  });
});
