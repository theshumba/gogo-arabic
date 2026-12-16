import { it, expect } from 'vitest';
import { rows } from '../study/shelf.js';
import { canonical } from '../study/text.js';
import { fresh, step } from './progress.js';
import { lessons, index } from './catalogue.js';
import { invite, links } from './invitations.js';
const visit = (source, record) => ({ words: { [source]: { modalities: { read: record } } } });
const card = (name) => rows.find((c) => c.source === name);
it('keeps every invitation linked to a real word, line and pattern', () => {
  for (const [name, pairs] of links) {
    expect(card(name), name).toBeDefined();
    for (const entry of pairs) expect(index[entry.id], name).toBeDefined();
  }
  expect(links.size).toBeGreaterThan(60);
});
it('pins a nearby pattern only after a recent difficulty, without diagnosing it or changing mastery', () => {
  const log = fresh(),
    saved = visit('alam', { lastIndependentAt: 22, lastCorrect: false });
  const copy = JSON.stringify(saved);
  expect(invite(saved, log, {})).toMatchObject({
    id: 'PAT-010',
    place: 'on the road',
    card: { source: 'alam' },
  });
  expect(JSON.stringify(saved)).toBe(copy);
  expect(
    invite(visit('alam', { lastSupportAt: 9, lastIndependentAt: 12, lastCorrect: true }), log, {})
  ).toBeUndefined();
  expect(
    invite(visit('alam', { lastSupportAt: 19, lastIndependentAt: 12, lastCorrect: true }), log, {})
      .id
  ).toBe('PAT-010');
  expect(invite(saved, step(log, 'PAT-010', 0, 'help'), {})).toBeUndefined();
  expect(invite(saved, step(log, 'PAT-010', 0, 'right'), {})).toBeUndefined();
  expect(invite({}, log, {})).toBeUndefined();
});
it('uses the more recent line, skips a self-rating and matches a slip verbatim', () => {
  const saved = visit('ilm', { lastSupportAt: 11 });
  const log = fresh();
  const ar = lessons[0].sort[0][1];
  const c = rows.find((r) => canonical(r.ar) === canonical(ar));
  const ledger = (mode, mark, at) => ({ seen: { [mode + c.uid]: [0, mark, 0, 1, at] } });
  expect(invite(saved, log, ledger('w', 1, 14))).toMatchObject({
    id: 'PAT-001',
    place: 'at the long table',
    card: c,
  });
  for (const l of [ledger('s', 1, 15), ledger('r', 2, 70), ledger('w', 0, 10)]) {
    expect(invite(saved, log, l).id).toBe('PAT-010');
  }
});

it('keeps one invitation at a time when a familiar word belongs to several patterns', () => {
  const book = visit('kitab', { lastCorrect: false, lastIndependentAt: 34 });
  const log = fresh();
  const first = invite(book, log, {});
  expect(first).toBeDefined();
  expect(links.get('kitab').length).toBeGreaterThan(2);
  expect(invite(book, step(log, first.id, 0, 'help'), {})).toBeUndefined();
  expect(invite(book, step(log, first.id, 0, 'right'), {})).toBeUndefined();
});
