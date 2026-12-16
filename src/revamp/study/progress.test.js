import { expect, test } from 'vitest';
import { rows, voiced } from './shelf.js';
import {
  chooseSitting,
  blank,
  record,
  meter,
  accounting,
  loadStudy,
  saveStudy,
  dueList,
  advanceSitting,
  newSitting,
  sittingCard,
  taskKey,
} from './progress.js';
test('the clock excludes the menu, hidden tab, retries, playback repeats and disconnected typing', () => {
  let t = 0;
  const c = meter(() => t);
  t = 25000;
  c.read(true);
  t += 200;
  c.audio(true);
  t += 500;
  c.read(false);
  t += 500;
  c.audio(false);
  t += 300;
  c.audio(true);
  t += 1500;
  c.pause();
  t += 50000;
  c.key();
  t += 710;
  c.key();
  t += 3000;
  c.key();
  t += 300;
  c.pause();
  expect(c.finish()).toEqual([200, 1000, 710]);
  t += 150;
  c.key();
  t += 200;
  c.key();
  expect(c.finish()).toEqual([200, 1000, 710]);
  let s = record(blank(), 'listen', voiced[0], 2, c.finish(), 100);
  const first = s.seen;
  s = record(s, 'listen', voiced[0], 0, [100, 1000, 0], 500);
  expect(s.seen).toEqual(first);
  expect(accounting(s).all).toBe(1910);
  const d = {
    getItem() {
      return this.value;
    },
    setItem(k, v) {
      this.value = v;
    },
  };
  saveStudy(s, d);
  expect(loadStudy(d)).toEqual(s);
  expect(dueList(s, 100)).toEqual([]);
  const key = taskKey('listen', voiced[0]);
  const due = s.seen[key][2];
  expect(dueList(s, due)[0].card.uid).toEqual(voiced[0].uid);
  s = record(s, 'listen', voiced[0], 2, [0, 900, 0], due + 1);
  expect(s.seen[key][3]).toBe(2);
  expect(accounting(s).all).toBe(1910);
});
test('unknown recordings and unobserved speaking cannot be marked as independent matches', () => {
  const s = blank();
  expect(
    record(
      s,
      'listen',
      rows.find((c) => !c.voice),
      2,
      [0, 0, 0]
    )
  ).toBe(s);
  expect(record(s, 'speak', voiced[0], 2, [0, 0, 0])).toBe(s);
});
test('two misses earn a gentler finish. Every skill can be sampled independently.', () => {
  for (const mode of ['listen', 'read', 'write', 'speak']) {
    let s = { ...blank(), attempt: newSitting(mode, 200) };
    for (const m of [0, 0, 1]) s = advanceSitting(s, sittingCard(s.attempt), m);
    expect(s.attempt).toBe(null);
    expect(s.results[mode][0]).toMatchObject({
      missed: 2,
      rounds: 3,
      independent: 0,
      supported: 1,
    });
    s = { ...s, attempt: newSitting(mode, 500) };
    for (let i = 0; i < 10; i++) {
      const card = sittingCard(s.attempt);
      if (mode === 'listen') expect(card.voice).toBeTruthy();
      s = advanceSitting(s, card, mode === 'speak' ? 3 : 2);
    }
    expect(s.attempt).toBe(null);
    expect(s.results[mode][0].independent).toBe(mode === 'speak' ? 0 : 10);
  }
});
test('four separate samples can be put down, saved and resumed at the next question', () => {
  let s = blank();
  const nextCards = {};
  for (const mode of ['read', 'listen', 'write', 'speak']) {
    s = chooseSitting(s, newSitting(mode, 20));
    s = advanceSitting(s, sittingCard(s.attempt), mode === 'speak' ? 3 : 2);
    nextCards[mode] = sittingCard(s.attempt);
  }
  const storage = {
    getItem() {
      return this.value;
    },
    setItem(k, v) {
      this.value = v;
    },
  };
  for (const mode of ['listen', 'read', 'speak', 'write']) {
    expect(saveStudy(s, storage)).toBe(true);
    s = loadStudy(storage);
    expect(Object.keys(s.waiting)).toHaveLength(3);
    s = chooseSitting(s, s.waiting[mode]);
    expect(s.attempt.history).toHaveLength(1);
    expect(sittingCard(s.attempt)).toEqual(nextCards[mode]);
  }
});
