import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { letters, delivered, memory, savePost, readPost } from './post.js';

it('pairs every district with its own reviewed word choices and two distinct replies', () => {
  expect(letters.length).toBe(48);
  expect(new Set(letters.map((l) => l.fact)).size).toBe(48);
  expect(new Set(letters.map((l) => l.title)).size).toBe(48);
  expect(new Set(letters.flatMap((l) => l.options.map((o) => o.result))).size).toBe(96);
  for (const letter of letters) {
    expect(letter.picks).toContain(letter.target);
    expect(new Set(letter.picks.map((id) => WORDS[id].ar)).size).toBe(3);
    for (const id of letter.picks) {
      expect(NATIVE_TRIALS[letter.id].words).toContain(id);
      expect(WORDS[id]).toMatchObject({
        ar: expect.any(String),
        en: expect.any(String),
        tr: expect.any(String),
      });
    }
  }
});
it('does not reveal later titles or cross-references until the relevant trials have passed', () => {
  expect(delivered({ facts: { errand: true } })).toEqual([]);
  const facts = {};
  for (const [i, letter] of letters.entries()) {
    facts[letter.fact] = true;
    expect(delivered({ facts })).toEqual(letters.slice(0, i + 1));
  }
  const farm = letters.find((l) => l.id === 'farmVillage');
  expect(memory(farm, [farm], { council: 1 })).toBeUndefined();
  expect(memory(farm, letters, {})).toBeUndefined();
  expect(memory(farm, letters, { council: 1 })).toContain('sacks');
  expect(memory(farm, letters, { council: 0 })).toContain('carts');
});
it('retains replies, rejects invalid options and recovers from malformed saves', () => {
  expect(savePost({ village: 0, souk: 1, coastalArrival: 9, unknown: 0 })).toBe(true);
  expect(readPost()).toEqual({ village: 0, souk: 1 });
  localStorage.setItem('gogo-revamp:post-v1', '{');
  expect(readPost()).toEqual({});
});
