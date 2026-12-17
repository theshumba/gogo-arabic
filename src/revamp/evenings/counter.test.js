import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import {
  firstEpisode,
  RECEIPTS,
  COUNTER,
  HALA_BOOK,
  counterLimit,
  canAskBashir,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/counter.js';
import { counter, rounds, nextParcel, reserve } from './tales/counter/index.js';

const event = (log, type, value) => seriesEvent(log, { type, value }, counter, COUNTER);
const state = (log) => log.series[COUNTER];
describe('Bashir’s shop', () => {
  it('keeps distinct customers, pairs of requested items and a calendar through day forty', () => {
    checkReadings(COUNTER, counter, [
      ...counter.flatMap((b) => [b.person, b.order, ...b.goods]),
      ...rounds.flatMap((r) => [...r.goods, ...r.clients.map((c) => c.note)]),
    ]);
    expect(new Set(counter.map((b) => b.order.ar)).size).toBe(24);
    expect(new Set(counter.map((b) => b.person.en)).size).toBe(24);
    expect(
      new Set(counter.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(counter.map((b) => b.day)).toEqual([
      1, 2, 4, 5, 7, 9, 11, 12, 14, 15, 17, 18, 20, 21, 23, 25, 27, 28, 30, 32, 34, 36, 38, 40,
    ]);
    for (const b of counter) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 67]);
      expect(new Set(b.goods.map((g) => g.ar)).size).toBe(4);
      expect(
        b.goods
          .filter((g) => g.wanted)
          .map((g) => g.ar)
          .sort()
      ).toEqual([b.questions[2].answer, b.questions[5].answer].sort());
    }
  });
  it('checks all 24 requests in either order and preserves a partly packed basket through a save', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', settled: 3, share: 2 };
    let log = { ...blank(), series: { [RECEIPTS]: prior } };
    const keep = notebook(log);
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of counter) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 4, '2', 1.1, true]) expect(event(log, 'pack', bad)).toBe(log);
      const ids = [0, 1, 2, 3],
        right = ids.filter((i) => b.goods[i].wanted),
        wrong = ids.filter((i) => !b.goods[i].wanted);
      for (const i of wrong) move('pack', i);
      expect(event(log, 'pack', right[0])).toBe(log);
      move('serve', wrong.join(''));
      expect(state(log).step).toBe(1);
      for (const i of wrong) move('pack', i);
      expect(state(log)).not.toHaveProperty('basket');
      if (b.number % 2) right.reverse();
      move('pack', right[0]);
      expect(event(log, 'serve', right[0] + '')).toBe(log);
      move('pack', right[1]);
      expect(event(log, 'serve', '')).toBe(log);
      move('serve', right.join(''));
      expect(state(log)).not.toHaveProperty('basket');
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextParcel(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextParcel(state(log)); w; w = nextParcel(state(log))) {
        const { cursor, slot, rules, answer } = w;
        expect(w.possible).toBe(true);
        expect(cursor).toBeLessThan(b.number);
        expect(reserve(log, cursor + 1, +answer[slot])).toBe(log);
        for (const i of [-1, null, '1', false, 1.1, 4]) expect(reserve(log, cursor, i)).toBe(log);
        if (slot === 0) {
          expect(reserve(log, cursor, 'undo')).toBe(log);
          const other = +[...rules[0]].find((x) => x !== answer[0]);
          log = keep(reserve(log, cursor, other));
          expect(nextParcel(state(log)).possible).toBe(false);
          expect(reserve(log, cursor + 1, other)).toBe(log);
          log = keep(reserve(log, cursor + 1, 'undo'));
        }
        log = keep(reserve(log, cursor, +answer[slot]));
      }
      expect(state(log).orders?.length ?? 0).toBe(counterLimit(state(log)));
    }
    expect(state(log)).toMatchObject({
      marks: '10'.repeat(12),
      orders: '021321031032302123013012',
      corrections: 24,
    });
    expect(log.series[RECEIPTS]).toEqual(prior);
    expect(reserve(log, 24, 'undo')).toBe(log);
  });
  it('bounds the shelf indices and accepts only compatible orders, one item each', () => {
    const old = blank();
    expect(canAskBashir(null, old)).toBe(false);
    expect(canAskBashir({ facts: { provisionsPassed: true } }, old)).toBe(true);
    expect(canAskBashir(null, { ...old, files: { [HALA_BOOK]: fresh() } })).toBe(true);
    expect(canAskBashir(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const basket of ['', 12, '21 ', '11', '222', '4', 'a', null])
      expect(ok(COUNTER, { step: 1, basket })).toBe(false);
    expect(ok(COUNTER, { step: 2, basket: '21' })).toBe(false);
    expect(ok(COUNTER, { step: 1, basket: '21' })).toBe(true);
    expect(ok(RECEIPTS, { step: 1, basket: '21' })).toBe(false);
    for (const orders of ['00', '0231', '02130', '4', ' ', null, 1])
      expect(ok(COUNTER, { marks: '1001', orders })).toBe(false);
    expect(ok(COUNTER, { marks: '100', orders: '0' })).toBe(false);
    expect(ok(COUNTER, { marks: '1001', orders: '0213' })).toBe(true);
    expect(ok(COUNTER, { marks: '1001', orders: '3' })).toBe(true);
    expect(ok(RECEIPTS, { marks: '1001', orders: '0' })).toBe(false);
  });
});
