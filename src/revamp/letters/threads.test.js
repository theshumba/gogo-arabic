import { it, expect } from 'vitest';
import {
  writers,
  available,
  enclosureVisible,
  nextStory,
  incoming,
  meanings,
  tiles,
  spell,
} from './threads.js';
import {
  correspondenceKey,
  isCorrespondence,
  readCorrespondence,
  sendChoice,
} from './correspondence.js';

const stories = writers.flatMap((w) => w.stories);
const active = writers.filter((w) => w.stories.length);
const empty = { last: null, threads: {} };
const store = () => {
  const map = new Map();
  return { getItem: (k) => map.get(k), setItem: (k, v) => map.set(k, v) };
};
it('gates each writer by the corresponding short-letter district and keeps a saved path open', () => {
  expect(available([], empty)).toEqual([]);
  expect(available([{ index: 3 }], empty)).toEqual(active.filter((w) => w.region === 0));
  for (const w of active) {
    const story = w.stories[12];
    const saved = { last: story.id, threads: { [story.id]: [1, 0] } };
    expect(available([], saved)).toEqual([w]);
    expect(nextStory(w, saved)).toBe(story);
    expect(nextStory(w, { ...saved, threads: { [story.id]: [1, 0, 1, 0] } })).toBe(w.stories[0]);
  }
});
it('has 15 letters per released writer with vowelled text, captions and distinct replies', () => {
  expect(writers).toHaveLength(12);
  expect(active).toHaveLength(12);
  expect(new Set(stories.map((t) => t.id)).size).toBe(stories.length);
  for (const w of active) {
    expect(w.stories, w.code).toHaveLength(15);
    expect(new Set(w.stories.map((t) => t.title)).size).toBe(15);
  }
  for (const t of stories) {
    expect(t.question, t.id).toBeTruthy();
    expect(t.reason, t.id).toBeTruthy();
    expect(
      incoming(t, [])
        .ar.replace(/[\p{P}]/gu, '')
        .split(/\s+/u),
      t.id
    ).toContain(t.target);
    const check = (lines) => {
      if (
        lines.some(
          (l) =>
            !/[\u064b-\u0652]/u.test(l.ar) ||
            !/[a-z]/i.test(l.en) ||
            /[|~a-z]/i.test(l.ar) ||
            /[|~\u0600-\u06ff]/u.test(l.en)
        )
      )
        throw new Error(t.id + ' malformed line ' + JSON.stringify(lines));
      if (
        new Set(lines.map((l) => l.en)).size !== lines.length ||
        new Set(lines.map((l) => l.ar)).size !== lines.length
      )
        throw new Error(t.id + ' duplicate variants');
    };
    expect(
      t.turns.map((turn) => turn.lines.length),
      t.id
    ).toEqual([1, 2, 2, 2]);
    check(t.ending);
    check(t.bonus);
    for (const turn of t.turns) {
      check(turn.lines);
      check(turn.options);
      for (const pick of [0, 1]) {
        const line = turn.options[pick];
        const bank = tiles(turn.options, pick);
        const built = bank
          .filter((t) => t.i < line.ar.split(' ').length)
          .sort((a, b) => a.i - b.i)
          .map((t) => t.word)
          .join(' ');
        if (!built || built !== line.ar || spell(built) === spell(turn.options[1 - pick].ar))
          throw new Error(t.id + ' unbuildable ' + line.ar);
      }
    }
  }
});
it('reads the incoming note selected by the previous reply on all sixteen paths', () => {
  for (const t of stories)
    for (let n = 0; n < 16; n++) {
      const trail = [];
      for (let i = 0; i < 4; i++) {
        const next = incoming(t, trail);
        const options = meanings(t, trail);
        if (
          !next ||
          options.filter((x) => x === next.en).length !== 1 ||
          next !== t.turns[i].lines[trail[i - 1] || 0]
        )
          throw new Error(t.id + ' ambiguous turn ' + i);
        trail.push((n >> i) & 1);
      }
      if (incoming(t, trail) !== t.ending[trail[3]]) throw new Error(t.id + ' wrong final note');
    }
});
it('accepts unvowelled script, retaining distinct letters and word order', () => {
  expect(spell('أَكْتُبُ   الْيَوْمَ؟')).toBe('أكتب اليوم');
  expect(spell('أَكْتُبُ')).not.toBe('اكتب');
});
it('persists no text, merges across writers, refuses duplicate sends, storage faults and invalid data', () => {
  const s = store(),
    id = stories[0].id,
    id2 = stories[1].id;
  let b = sendChoice(empty, id, 1, s);
  expect(sendChoice(empty, id, 1, s)).toBeNull();
  expect(sendChoice(b, id, 'private', s)).toBeNull();
  expect(sendChoice(b, id, 0, {})).toBeNull();
  expect(sendChoice(empty, id2, 0, s).threads).toEqual({ [id]: [1], [id2]: [0] });
  for (const choice of [1, 0, 1]) b = sendChoice(b, id, choice, s);
  expect(sendChoice(b, id, 0, s)).toBeNull();
  expect(readCorrespondence(s)).toEqual({ last: id, threads: { [id]: [1, 1, 0, 1], [id2]: [0] } });
  expect(s.getItem(correspondenceKey)).not.toContain('private');
  s.setItem(correspondenceKey, '{');
  expect(sendChoice(empty, id, 1, s)).toBeNull();
});
it('supports every source ID within the archive limit', () => {
  const threads = {};
  for (const { code } of writers)
    for (let i = 1; i <= 15; i++)
      threads['LET-' + code.toUpperCase() + '-' + String(i).padStart(2, '0')] = [0, 1, 1, 0];
  const full = { last: 'LET-SAK-15', threads };
  expect(isCorrespondence(full)).toBe(true);
  expect(JSON.stringify(full).length).toBeLessThan(8192);
});

it('includes every distinct story, turn, branch, reply, grammar clue and extra sheet', () => {
  const turns = stories.flatMap((t) => t.turns);
  const letters = turns.flatMap((t) => t.lines).concat(stories.flatMap((t) => t.ending));
  const replies = turns.flatMap((t) => t.options);
  const extras = stories.flatMap((t) => t.bonus);
  expect(stories).toHaveLength(180);
  expect(new Set(stories.map((t) => t.question)).size).toBe(180);
  expect(turns).toHaveLength(720);
  expect(letters).toHaveLength(1620);
  expect(replies).toHaveLength(1440);
  expect(extras).toHaveLength(46);
  const all = [...letters, ...replies, ...extras];
  expect(new Set(all.map((l) => l.ar)).size).toBe(all.length);
});
it('keeps only the last postscript for after the Palace return', () => {
  const last = stories.at(-1);
  expect(last.id).toBe('LET-SAK-15');
  expect(last.bonus).toHaveLength(2);
  expect(
    stories.flatMap((t) => t.bonus.filter((_, i) => enclosureVisible(t, i, false)))
  ).toHaveLength(45);
  expect(enclosureVisible(last, 0, false)).toBe(true);
  expect(enclosureVisible(last, 1, false)).toBe(false);
  expect(enclosureVisible(last, 1, true)).toBe(true);
});
