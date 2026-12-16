import { it, expect } from 'vitest';
import { calendar } from '../town/festival.js';
import { neighbours } from '../town/town.js';
import { WORDS } from '../../data/opening/learning.js';
import { landmarksFor, quays, quayAt, chart } from './canalArt.js';
import { fairStory } from './fairRuns.js';

it('puts every fair landmark with its own host, a word and a reachable landing', () => {
  const all = new Set(),
    hosts = new Set();
  for (let week = 0; week < 4; week++)
    for (let day = 0; day < 7; day++) {
      const v = calendar[week * 7 + day];
      expect(WORDS[v.word]?.ar).toBeTruthy();
      const spots = landmarksFor(week).slice(day * 2, day * 2 + 2);
      expect(spots[0].name).toBe(v.title);
      expect(spots[1].name).toBe(neighbours[v.host].name);
      const [x, y] = quays[day];
      for (const [u, w] of [
        [x + 2, y - 10],
        [x + 92, y + 12],
        [x + 32, y],
        [spots[1].x * 16, y],
      ]) {
        expect(u).toBeGreaterThanOrEqual(0);
        expect(w).toBeGreaterThanOrEqual(0);
        expect(u).toBeLessThan(chart[0]);
        expect(w).toBeLessThan(chart[1]);
        expect(quayAt(u, w)).toBe(day);
      }
      all.add(fairStory(week, day)[2]);
      hosts.add(v.title);
    }
  expect(all.size).toBe(28);
  expect(hosts.size).toBe(28);
  expect(quayAt(210, 118)).toBe(-1);
});
