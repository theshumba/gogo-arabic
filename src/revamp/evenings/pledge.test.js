import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import {
  firstEpisode,
  PLEDGE,
  COUNTER,
  PLANK_BOOK,
  pledgeLimit,
  canAskTahir,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/pledge.js';
import { pledge, rulings, nextCopy, report } from './tales/pledge/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, pledge, PLEDGE);
const state = (log) => log.series[PLEDGE];
describe('Tahir’s lesson', () => {
  it('records exactly which phrase is supported and changes the answer for each new record', () => {
    checkReadings(PLEDGE, pledge, [
      ...rulings,
      ...pledge.flatMap((b) => [b.promise, ...b.change.copies, b.change.question]),
    ]);
    expect(new Set(pledge.map((b) => b.change.question.ar)).size).toBe(24);
    expect(new Set(pledge.flatMap((b) => b.change.copies.map((x) => x.ar))).size).toBe(48);
    expect(new Set(pledge.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    for (const b of pledge) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 99]);
      expect(b.draft.split('_')).toHaveLength(2);
      expect(b.promise.ar).toBe(b.draft.replace('_', b.word));
      expect(b.pieces).toHaveLength(3);
      expect(new Set(b.change.rulings).size).toBe(2);
      expect(b.change.reasons.every((r) => r.length > 10)).toBe(true);
    }
    expect(pledge.map((b) => b.change.rulings.join('')).join(' ')).toBe(
      '20 10 21 02 12 10 02 10 20 02 10 01 21 20 01 20 10 12 01 20 21 02 10 21'
    );
  });
  it('checks the preview before sealing and transfers the replacement record independently', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', orders: '3', basket: '13' };
    let log = { ...blank(), series: { [COUNTER]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of pledge) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'seal')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, 'draft', bad)).toBe(log);
      const answer = b.pieces.findIndex((p) => p.ar === b.word),
        wrong = (answer + 1) % 3;
      move('draft', wrong);
      expect(event(log, 'seal', answer)).toBe(log);
      move('seal', wrong);
      expect(state(log).step).toBe(1);
      move('draft', answer);
      move('seal', answer);
      expect(state(log)).not.toHaveProperty('stamp');
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextCopy(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextCopy(state(log)); w; w = nextCopy(state(log))) {
        const { cursor, book, revision, answer, source } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(source).toBe(book.change.copies[+revision]);
        expect(revision).toBe(!!(cursor % 2));
        seen.add(source.ar);
        expect(report(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of rulings) if (c !== answer) expect(report(log, cursor, c.ar)).toBe(log);
        log = keep(report(log, cursor, answer.ar));
        expect(report(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).checked ?? 0).toBe(pledgeLimit(state(log)) * 2);
    }
    expect(seen.size).toBe(48);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), checked: 48, corrections: 24 });
    expect(log.series[COUNTER]).toEqual(prior);
  });
  it('bounds the current copy and the number of comparisons already earned', () => {
    const old = blank();
    expect(canAskTahir(null, old)).toBe(false);
    expect(canAskTahir({ facts: { councilPassed: true } }, old)).toBe(true);
    expect(canAskTahir(null, { ...old, files: { [PLANK_BOOK]: fresh() } })).toBe(true);
    expect(canAskTahir(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const stamp of ['1', false, -1, 3, 2.7, null])
      expect(ok(PLEDGE, { step: 1, stamp })).toBe(false);
    expect(ok(PLEDGE, { step: 2, stamp: 1 })).toBe(false);
    expect(ok(PLEDGE, { step: 1, stamp: 0 })).toBe(true);
    expect(ok(COUNTER, { step: 1, stamp: 1 })).toBe(false);
    for (const checked of [-1, null, 2.5, 9, '1'])
      expect(ok(PLEDGE, { marks: '1001', checked })).toBe(false);
    expect(ok(PLEDGE, { marks: '100', checked: 1 })).toBe(false);
    expect(ok(PLEDGE, { marks: '1001', checked: 8 })).toBe(true);
    expect(ok(COUNTER, { marks: '1001', checked: 0 })).toBe(false);
  });
});
