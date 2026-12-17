import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, MILL, FLOWERS, ANT_BOOK, flowersLimit, canAskRafa } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/flowers.js';
import { flowers, bridges, labels, nextBed, markPlace } from './tales/flowers/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, flowers, FLOWERS);
const state = (log) => log.series[FLOWERS];
describe('Rafa and Iman', () => {
  it('keeps a noun, a relative clause and a predicate together across all four forms', () => {
    checkReadings(FLOWERS, flowers, [
      ...flowers.flatMap((b) => [b.frame, b.joined, ...b.connect.choices]),
      ...labels.flatMap((s) => [s.where, s.what]),
    ]);
    expect(
      new Set(flowers.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(flowers.map((b) => b.joined.ar)).size).toBe(24);
    for (let i = 0; i < 24; i += 4)
      expect(new Set(flowers.slice(i, i + 4).map((b) => b.connect.answer))).toEqual(
        new Set(bridges)
      );
    for (const b of flowers) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 134]);
      expect(seats[1].role).toBe('Rafa');
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(4);
      expect(b.questions[2].answer).toBe(b.noun.ar);
      expect(b.questions[5].answer).toBe(b.predicate.ar);
      expect(b.frame.ar.replace('…', b.connect.answer.ar)).toBe(b.joined.ar);
      expect(b.joined.ar).toBe(
        [b.noun.ar, b.connect.answer.ar, b.relative.ar, b.predicate.ar].join(' ') + '.'
      );
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
    expect(new Set(labels.map((s) => s.where.ar)).size).toBe(24);
    expect(new Set(labels.map((s) => s.what.ar)).size).toBe(24);
  });
  it('restores every pairing and only shows labels from finished nights', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', heard: 1 };
    let log = { ...blank(), series: { [MILL]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of flowers) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true])
        expect(event(log, 'linkLabel', bad)).toBe(log);
      move('linkLabel', b.connect.choices.find((c) => c !== b.connect.answer).ar);
      expect(state(log).step).toBe(1);
      move('linkLabel', b.connect.answer.ar);
      expect(event(log, 'linkLabel', b.connect.answer.ar)).toBe(log);
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextBed(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextBed(state(log)); w; w = nextBed(state(log))) {
        const { cursor, book, back, prompt, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(back).toBe(cursor % 2 === 1);
        expect(prompt).toBe(labels[book.number - 1][back ? 'what' : 'where']);
        expect(answer).toBe(labels[book.number - 1][back ? 'where' : 'what']);
        expect(new Set(choices.map((c) => c.ar)).size).toBe(4);
        expect(
          choices.every((c) =>
            labels.slice(b.number - 4, b.number).some((s) => s[back ? 'where' : 'what'] === c)
          )
        ).toBe(true);
        seen.add(book.number);
        expect(markPlace(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(markPlace(log, cursor, c.ar)).toBe(log);
        log = keep(markPlace(log, cursor, answer.ar));
        expect(markPlace(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).labelled ?? 0).toBe(flowersLimit(state(log)));
    }
    expect(seen.size).toBe(24);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), labelled: 24, corrections: 24 });
    expect(log.series[MILL]).toEqual(prior);
  });
  it('accepts only reachable readings and label positions', () => {
    const old = blank();
    expect(canAskRafa(null, old)).toBe(false);
    expect(canAskRafa({ facts: { harvestPassed: true } }, old)).toBe(true);
    expect(canAskRafa(null, { ...old, files: { [ANT_BOOK]: fresh() } })).toBe(true);
    expect(canAskRafa(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const labelled of [-1, null, 1.5, 5, '1'])
      expect(ok(FLOWERS, { marks: '1001', labelled })).toBe(false);
    expect(ok(FLOWERS, { marks: '100', labelled: 1 })).toBe(false);
    expect(ok(FLOWERS, { marks: '1001', labelled: 4 })).toBe(true);
    expect(ok(FLOWERS, { marks: '0'.repeat(23), labelled: 20 })).toBe(true);
    expect(ok(FLOWERS, { marks: '0'.repeat(23), labelled: 21 })).toBe(false);
    expect(ok(MILL, { marks: '1001', labelled: 0 })).toBe(false);
  });
});
