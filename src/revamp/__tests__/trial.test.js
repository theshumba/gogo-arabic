import { describe, it, expect, vi } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, hearOpeningWord, teachOpeningWord, answerOpeningWord, answerOpeningTrial } from '../../store/slices/openingSlice.js';
import { DISTRICT, openingProgress } from '../../data/opening/learning.js';
import { storyFor } from '../story/opening.js';

describe('the Oasis trial with Shaykh Tariq', () => {
  it('waits for the bread, counts words, then opens the road on a perfect trial', () => {
    expect(storyFor('talk', 'village-corner', 'tariq')[0].en).toMatch(/bread/);
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    // Nothing found yet: Tariq hints where to look.
    expect(storyFor('talk', 'village-corner', 'tariq')[0].en).toMatch(/16 words in the village you have not found yet/);
    // Words found by looking are taught by Tariq, three at a time.
    for (const id of ['bir', 'nakhla', 'zahra', 'jamal']) store.dispatch(hearOpeningWord({ id, at: Date.now() }));
    const lessons = storyFor('talk', 'village-corner', 'tariq').filter((s) => s.kind === 'lesson');
    expect(lessons.map((s) => s.word)).toEqual(['bir', 'nakhla', 'zahra']);

    const t0 = Date.now() - 3600_000;
    for (const id of DISTRICT.words) {
      store.dispatch(hearOpeningWord({ id, at: t0 }));
      store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
      store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `a-${id}`, context: 'test' }));
    }
    vi.useFakeTimers({ now: t0 + 61_000 });
    expect(openingProgress(store.getState().opening, t0 + 61_000).ready).toBe(true);
    const ask = storyFor('talk', 'village-corner', 'tariq').find((s) => s.kind === 'ask');
    const start = ask.options.find((o) => o.key === 'calm').then();
    const steps = start[0].run();
    const trial = store.getState().opening.trial;
    expect(trial.status).toBe('active');
    expect(steps.filter((s) => s.kind === 'quiz')).toHaveLength(16);
    for (const id of trial.words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: t0 + 62_000, token: `t-${id}`, context: 'trial' }));
    expect(store.getState().opening.trial.status).toBe('passed');
    expect(store.getState().opening.facts.roadOpen).toBe(true);
    expect(steps.at(-1).run()[1].en).toMatch(/road north is open/);
    vi.useRealTimers();
  });
});

describe('the road north', () => {
  it('Omar teaches the road once, then remembers you', () => {
    expect(store.getState().opening.facts.roadOpen).toBe(true);
    const first = storyFor('talk', 'north-road', 'omar');
    expect(first.find((s) => s.kind === 'lesson').word).toBe('tariq');
    first.filter((s) => s.kind === 'run').forEach((s) => s.run());
    expect(store.getState().opening.facts.metOmarOnRoad).toBe(true);
    expect(storyFor('talk', 'north-road', 'omar')).toHaveLength(1);
  });
});

describe("Hassan's bag", () => {
  it('is found by the road and given back once, teaching traveller', () => {
    expect(storyFor('talk', 'north-road', 'hassan')).toBeNull();
    storyFor('look', 'north-road', 'dropped bag').filter((s) => s.kind === 'run').forEach((s) => s.run());
    expect(store.getState().opening.facts.foundBag).toBe(true);
    expect(storyFor('look', 'north-road', 'dropped bag')).toBeNull();
    const back = storyFor('talk', 'north-road', 'hassan');
    expect(back.find((s) => s.kind === 'lesson').word).toBe('musafir');
    back.filter((s) => s.kind === 'run').forEach((s) => s.run());
    expect(storyFor('talk', 'north-road', 'hassan')).toBeNull();
  });
});
