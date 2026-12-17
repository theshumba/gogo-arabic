import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import {
  firstEpisode,
  GATE,
  RECEIPTS,
  FIG_BOOK,
  purses,
  receiptLimit,
  canAskSabir,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/receipts.js';
import { receipts, payWords, filings, nextReceipt, settle } from './tales/receipts/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, receipts, RECEIPTS);
const state = (log) => log.series[RECEIPTS];
describe('Sabir and the unsigned invitation', () => {
  it('accounts for every dirham, including short purses and wages already paid', () => {
    checkReadings(RECEIPTS, receipts, [
      ...payWords,
      ...filings,
      ...receipts.flatMap((b) => [b.slip, b.assignment]),
    ]);
    expect(new Set(receipts.map((b) => b.slip.ar)).size).toBe(24);
    expect(
      new Set(receipts.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(receipts.map((b) => b.purse)).toEqual(purses);
    expect(receipts.map((b) => b.pay)).toEqual([
      2, 2, 1, 0, 3, 3, 0, 5, 3, 2, 0, 5, 6, 4, 1, 7, 2, 8, 1, 1, 5, 1, 0, 8,
    ]);
    for (const b of receipts) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 93]);
      expect(b.pay + b.returned).toBe(b.purse);
      expect(b.pay + b.already + b.remainder).toBe(b.total);
      expect(b.remainder * b.returned).toBe(0);
      expect(b.questions[2].answer).toBe(b.recipient.ar);
      expect(b.questions[5].answer).toBe(payWords[b.pay].ar);
      expect(b.slip.ar).toContain(b.assignment.ar);
    }
  });
  it('requires the matching payment and controls every step on the board', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1010', tray: 25, restored: 2 };
    let log = { ...blank(), series: { [GATE]: prior } };
    const keep = notebook(log),
      used = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of receipts) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'pay', 1)).toBe(log);
      for (const x of [false, true, -1, b.purse + 1, null, '1'])
        expect(event(log, 'share', x)).toBe(log);
      const wrong = b.pay ? 0 : 1;
      if (wrong) move('share', wrong);
      move('pay', wrong);
      expect(state(log).step).toBe(1);
      move('share', b.pay);
      move('pay', b.pay);
      expect(state(log).step).toBe(2);
      expect(state(log)).not.toHaveProperty('share');
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextReceipt(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextReceipt(state(log)); w; w = nextReceipt(state(log))) {
        const { cursor, item, who, answer, options } = w;
        expect(options).toHaveLength(who ? 4 : 2);
        expect(options).toContain(answer);
        expect(item.number).toBeLessThanOrEqual(b.number);
        expect(new Set(options.map((c) => c.ar)).size).toBe(options.length);
        used.add(item.number + '-' + who);
        for (const c of options) if (c !== answer) expect(settle(log, cursor, c.ar)).toBe(log);
        expect(settle(log, cursor + 1, answer.ar)).toBe(log);
        log = keep(settle(log, cursor, answer.ar));
        expect(settle(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).settled ?? 0).toBe(receiptLimit(state(log)) * 2);
    }
    expect(used.size).toBe(48);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), settled: 48, corrections: 24 });
    expect(log.series[GATE]).toEqual(prior);
  });
  it('supports both invitations and bounds each saved purse independently', () => {
    const old = blank();
    expect(canAskSabir(null, old)).toBe(false);
    expect(canAskSabir({ facts: { councilPassed: true } }, old)).toBe(true);
    expect(canAskSabir(null, { ...old, files: { [FIG_BOOK]: fresh() } })).toBe(true);
    expect(canAskSabir(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const b of receipts) {
      const marks = '1'.repeat(b.number - 1);
      expect(ok(RECEIPTS, { marks, step: 1, share: b.purse })).toBe(true);
      expect(ok(RECEIPTS, { marks, step: 1, share: b.purse + 1 })).toBe(false);
    }
    for (const share of [false, -1, 1.5, '2', null])
      expect(ok(RECEIPTS, { step: 1, share })).toBe(false);
    for (const settled of [false, -1, 9, 2.9, '2', null])
      expect(ok(RECEIPTS, { marks: '1001', settled })).toBe(false);
    expect(ok(RECEIPTS, { step: 2, share: 3 })).toBe(false);
    expect(ok(RECEIPTS, { restored: 0 })).toBe(false);
    expect(ok(GATE, { step: 1, share: 1 })).toBe(false);
    expect(ok(GATE, { settled: 0 })).toBe(false);
  });
});
