import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, GATE, READERS, SALT_BOOK, canAskLatif, gateLimit } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/gate.js';
import { gate, reading, nextGap, restore } from './tales/gate/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, gate, GATE);
const state = (log) => log.series[GATE];
describe('The argument with the camels in it', () => {
  it('alternates hosts, quotes original words and leaves open counts unresolved', () => {
    checkReadings(
      GATE,
      gate,
      gate.map((b) => b.gap)
    );
    expect(new Set(gate.map((b) => b.problem.ar)).size).toBe(24);
    expect(new Set(gate.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(gate.map((b) => b.target)).toEqual([
      3, -1, 3, 13, 1, 2, 3, 2, -1, 15, 6, 27, 10, -1, 4, 9, -1, 1, 8, -1, 10, 9, 0, -1,
    ]);
    for (const b of gate) {
      const other = b.number % 2 === 0;
      expect(b.teller).toBe(other ? 'Ilyas' : 'Latif');
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, other ? 57 : 53]);
      expect(b.questions[2].answer).toBe(b.quote.ar);
      expect(b.questions[5].answer).toBe(reading(b.target).ar);
      expect(b.gap.ar).toContain('[…]');
      expect(b.gap.ar.replace('[…]', b.quote.ar)).toBe(b.pages[0].ar);
      expect(b.questions[2].choices.filter((c) => b.pages[0].ar.includes(c.ar))).toHaveLength(1);
    }
  });
  it('restores the counting board and torn pages, without changing prior stories', () => {
    const prior = { ...firstEpisode(), step: 2, marks: '0011', dots: '01101', located: 1 };
    let log = { ...blank(), series: { [READERS]: prior } };
    const keep = notebook(log),
      used = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of gate) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'count', 3)).toBe(log);
      for (const x of [false, true, -1, -5, 2, 30, null, '1'])
        expect(event(log, 'stone', x)).toBe(log);
      move('stone', 5);
      move('stone', -1);
      expect(state(log).tray).toBe(4);
      move('stone', 0);
      move('count', b.target === 0 ? -1 : 0);
      expect(state(log).step).toBe(1);
      if (b.target >= 0) {
        for (let i = 0; i < Math.floor(b.target / 5); i++) move('stone', 5);
        for (let i = 0; i < b.target % 5; i++) move('stone', 1);
      }
      move('count', b.target);
      expect(state(log).step).toBe(2);
      expect(state(log)).not.toHaveProperty('tray');
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextGap(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextGap(state(log)); w; w = nextGap(state(log))) {
        const { cursor, page, options } = w;
        expect(options).toHaveLength(4);
        expect(options).toContain(page);
        expect(page.number).toBeLessThanOrEqual(b.number);
        expect(new Set(options.map((c) => c.quote.ar)).size).toBe(4);
        used.add(page.number);
        for (const c of options) if (c !== page) expect(restore(log, cursor, c.number)).toBe(log);
        expect(restore(log, cursor + 1, page.number)).toBe(log);
        log = keep(restore(log, cursor, page.number));
        expect(restore(log, cursor, page.number)).toBe(log);
      }
      expect(state(log).restored ?? 0).toBe(gateLimit(state(log)));
    }
    expect(used.size).toBe(24);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), restored: 24, corrections: 24 });
    expect(log.series[READERS]).toEqual(prior);
  });
  it('requires the find or both accounts, and accepts older notebooks', () => {
    const old = blank();
    expect(canAskLatif({ facts: { boundManuscript: true } }, old)).toBe(false);
    expect(canAskLatif(null, { ...old, files: { [SALT_BOOK]: fresh() } })).toBe(true);
    expect(canAskLatif(null, { ...old, files: { 'EVE-LIB-15': fresh() } })).toBe(false);
    expect(
      canAskLatif(null, { ...old, files: { 'EVE-LIB-15': fresh(), 'EVE-LIB-16': fresh() } })
    ).toBe(true);
    expect(canAskLatif(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const tray of [false, -1, 31, 1.5, '2', null])
      expect(ok(GATE, { step: 1, tray })).toBe(false);
    for (const restored of [false, -1, 5, 2.9, '2', null])
      expect(ok(GATE, { marks: '1001', restored })).toBe(false);
    expect(ok(GATE, { step: 1, tray: 30 })).toBe(true);
    expect(ok(GATE, { step: 2, tray: 3 })).toBe(false);
    expect(ok(GATE, { dots: '' })).toBe(false);
    expect(ok(READERS, { step: 1, tray: 1 })).toBe(false);
    expect(ok(READERS, { restored: 0 })).toBe(false);
  });
});
