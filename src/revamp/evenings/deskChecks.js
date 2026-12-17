// Tests for new evening serials with a page-two choice and an optional
// record which unlocks in groups of four. Each serial supplies its own
// assertions about the task, answers, extra reading and journal contents.
import { expect, it } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, FLOWERS } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { notebook } from './seriesChecks.js';

export function exerciseBook({
  id,
  nights,
  invitation,
  gate,
  canAsk,
  field,
  limit,
  action,
  next,
  record,
  inspect,
}) {
  const event = (log, type, value) => seriesEvent(log, { type, value }, nights, id);
  const state = (log) => log.series[id];
  it('saves a corrected choice and every new record, leaving an earlier book intact', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', labelled: 1 };
    let log = { ...blank(), series: { [FLOWERS]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of nights) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, action, bad)).toBe(log);
      move(action, b.connect.choices.find((c) => c.ar !== b.connect.answer.ar).ar);
      expect(state(log).step).toBe(1);
      move(action, b.connect.answer.ar);
      expect(event(log, action, b.connect.answer.ar)).toBe(log);
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(next(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = next(state(log)); w; w = next(state(log))) {
        const { cursor, book, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(new Set(choices.map((c) => c.ar)).size).toBe(choices.length);
        expect(choices).toContain(answer);
        inspect(w);
        seen.add(book.number);
        expect(record(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(record(log, cursor, c.ar)).toBe(log);
        log = keep(record(log, cursor, answer.ar));
        expect(record(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log)[field] ?? 0).toBe(limit(state(log)));
    }
    expect(seen.size).toBe(24);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), [field]: 24, corrections: 24 });
    expect(log.series[FLOWERS]).toEqual(prior);
  });
  it('accepts only earned access and reachable record positions', () => {
    const old = blank();
    expect(canAsk(null, old)).toBe(false);
    if (gate) expect(canAsk({ facts: { [gate]: true } }, old)).toBe(true);
    expect(canAsk(null, { ...old, files: { [invitation]: fresh() } })).toBe(true);
    expect(canAsk(null, event(old, 'begin'))).toBe(true);
    const ok = (key, marks, value) =>
      isEvenings({ ...old, series: { [key]: { ...firstEpisode(), marks, [field]: value } } });
    for (const value of [-1, null, 1.5, 5, '1']) expect(ok(id, '1001', value)).toBe(false);
    expect(ok(id, '100', 1)).toBe(false);
    expect(ok(id, '1001', 4)).toBe(true);
    expect(ok(id, '0'.repeat(23), 20)).toBe(true);
    expect(ok(id, '0'.repeat(23), 21)).toBe(false);
    expect(ok(FLOWERS, '1001', 0)).toBe(false);
  });
}
