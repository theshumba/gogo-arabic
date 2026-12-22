import { it, expect } from 'vitest';
import { readThread, isThread, threadKey, sew, packetSizes } from './blueThread.js';
import { listen, cut } from './strip.js';
import { rehearsals } from './seventh/sakinaStrips.js';
import { parseBooks } from './catalogue.js';
import manuscript, {
  replies as boundReplies,
  rehearsals as boundStrips,
} from './seventh/sakina.js';
import { replies } from './seventh/sakinaPost.js';
import { checkHarakat, checkMechanical } from '../../../scripts/revamp/check-arabic.mjs';

it('moves a thread with the chapter, keeping a second reader’s changes intact', () => {
  const entries = new Map(),
    disk = {
      getItem: (k) => entries.get(k) ?? null,
      setItem: (k, v) => entries.set(k, v),
    };
  const base = readThread(disk);
  expect(base).toEqual(Array(28).fill(0));
  expect(sew(base, 0, -2, disk)[0]).toBe(-2);
  const second = sew(base, 27, 5, disk);
  expect(second[0]).toBe(-2);
  expect(sew(base, 0, 2, disk)).toBe(null);
  for (const [n, v] of [
    [-1, 1],
    [28, 0],
    [0, -9],
    [0, -17],
    [27, '2'],
    [0, 1.5],
    [0, true],
    [0, NaN],
  ]) {
    expect(sew(second, n, v, disk)).toBe(null);
  }
  expect(sew(second, 0, 2, disk)[0]).toBe(2);
  expect(sew(readThread(disk), 27, 0, disk)[27]).toBe(0);
  expect(readThread(disk).filter(Boolean)).toEqual([2]);
  expect(isThread(Array(28))).toBe(false);
  entries.set(threadKey, '[');
  expect(readThread(disk)).toEqual(base);
  expect(sew(base, 0, -3, disk)).toBe(null);
  expect(entries.get(threadKey)).toBe('[');
  entries.clear();
  disk.setItem = () => {
    throw Error('full');
  };
  expect(sew(base, 1, 1, disk)).toBe(null);
});

it('keeps a different reply to both marks at every stop', () => {
  const [book] = parseBooks(manuscript);
  expect(book.id).toBe('SHE-7-16');
  expect(boundReplies).toBe(replies);
  expect(boundStrips).toBe(rehearsals);
  expect(replies).toHaveLength(book.chapters.length);
  expect(Object.keys(rehearsals).map(Number)).toEqual([9, 11, 16, 21, 24, 28]);
  for (const [i, chapter] of book.chapters.entries()) {
    expect(packetSizes[i]).toBe(chapter.lines.length);
    expect(replies[i]).toHaveLength(2);
  }
  const notes = replies.flat();
  expect(notes.length).toBe(replies.length * 2);
  for (const field of ['ar', 'en']) {
    expect(new Set(notes.map((n) => n[field])).size).toBe(notes.length);
  }
  const examples = notes.map((v, i) => ({ text: v.ar, id: i }));
  expect([...Object.values(checkHarakat(examples)).flat(), ...checkMechanical(examples)]).toEqual(
    []
  );
});

for (const [number, story] of Object.entries(rehearsals)) {
  it('hears the two routes to ' + story.title + ' in every order on strip ' + number, () => {
    const all = [...story.slips, ...story.questions, story.after, story.slips[3].after];
    const samples = all.map((v, i) => ({ text: v.ar, id: i }));
    expect([...Object.values(checkHarakat(samples)).flat(), ...checkMechanical(samples)]).toEqual(
      []
    );
    expect(new Set(all.map((l) => l.ar)).size).toBe(all.length);
    const range = story.slips.map((s, i) => i);
    expect(range).toHaveLength(6);
    const heard = [];
    for (const a of range)
      for (const b of range)
        for (const c of range) {
          const hand = [a, b, c];
          const verdict = listen(story, hand);
          if (new Set(hand).size < 3) {
            expect(verdict).toBe(null);
            continue;
          }
          const built = hand.reduce((state, k) => cut(story, state, k), []);
          expect(built).toEqual(hand);
          expect(cut(story, built, b)).toEqual([a, c]);
          expect(
            cut(
              story,
              built,
              range.find((k) => !hand.includes(k))
            )
          ).toBe(built);
          expect(verdict.en.length).toBeGreaterThan(8);
          if (verdict.delivered) heard.push(verdict.ar);
        }
    expect(heard).toHaveLength(12);
    expect(new Set(heard).size).toBe(2);
    expect(listen(story, [0, 1])).toBe(null);
    expect(listen(story, [5, 12, 2])).toBe(null);
  });
}
