import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, FLOWERS, FENCE, FIELDS_BOOK, fenceLimit, canAskSalih } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/fence.js';
import { fence, owners, history, nextNotch, arrange } from './tales/fence/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, fence, FENCE);
const state = (log) => log.series[FENCE];
describe('The fence', () => {
  it('carries all twelve verbs both ways without changing hands or the object', () => {
    checkReadings(FENCE, fence, [
      ...fence.flatMap((b) => [b.item, b.intro, ...b.connect.choices]),
      ...history.map((s) => s.event),
    ]);
    expect(new Set(fence.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(fence.map((b) => b.intro.ar)).size).toBe(24);
    const stems = new Set();
    for (const b of fence) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 112]);
      expect(seats[1].role).toBe('Salih');
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(4);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
      expect(b.connect.answer.ar.startsWith(b.partner.ar + ':')).toBe(true);
      expect(b.intro.ar.startsWith(b.partner.ar + ':')).toBe(false);
      expect(b.connect.answer.ar.endsWith(b.item.ar + '.')).toBe(true);
      const form = (s) => s.en.split(': ')[1].replace(b.item.en, '').trim();
      const i = form(b.intro),
        j = form(b.connect.answer);
      expect(i.startsWith('I ')).toBe(j.startsWith('You '));
      expect(i.split(' ')[1]).toBe(j.split(' ')[1]);
      stems.add(i.split(' ')[1]);
      expect(owners.includes(b.to) && owners.includes(b.from) && b.to !== b.from).toBe(true);
      const hand =
        i.includes('from') === i.startsWith('I ') ? b.partner : owners.find((c) => c !== b.partner);
      expect(b.from).toBe(hand);
      expect(b.questions[2].choices.find((c) => c.ar === b.questions[2].answer).en).toBe(
        hand === owners[0] ? 'From the west' : 'From the east'
      );
      expect(b.questions[5].answer).toBe(b.to.ar);
    }
    expect(stems.size).toBeGreaterThanOrEqual(10);
    expect(new Set(history.map((s) => s.event.ar)).size).toBe(24);
  });
  it('restores both the exchanges and each step of ordering the six decades', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', labelled: 1 };
    let log = { ...blank(), series: { [FLOWERS]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of fence) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true])
        expect(event(log, 'speakAcross', bad)).toBe(log);
      move('speakAcross', b.connect.choices.find((c) => c !== b.connect.answer).ar);
      expect(state(log).step).toBe(1);
      move('speakAcross', b.connect.answer.ar);
      expect(event(log, 'speakAcross', b.connect.answer.ar)).toBe(log);
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextNotch(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextNotch(state(log)); w; w = nextNotch(state(log))) {
        const { cursor, book, turn, batch, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(turn).toBe(cursor % 3);
        expect(batch.length).toBe(4);
        expect(answer).toBe(batch[[0, 3, 1][turn]].event);
        expect(new Set(choices.map((c) => c.ar)).size).toBe(4 - turn);
        expect(
          choices.every((c) => history.slice(b.number - 4, b.number).some((s) => s.event === c))
        ).toBe(true);
        seen.add(book.number);
        expect(arrange(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(arrange(log, cursor, c.ar)).toBe(log);
        log = keep(arrange(log, cursor, answer.ar));
        expect(arrange(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).bench ?? 0).toBe(fenceLimit(state(log)));
    }
    expect(seen.size).toBe(18);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), bench: 18, corrections: 24 });
    expect(log.series[FLOWERS]).toEqual(prior);
  });
  it('needs a genuine discovery and only restores reachable decades', () => {
    const old = blank();
    expect(canAskSalih(null, old)).toBe(false);
    expect(canAskSalih({ facts: { farmlandMasterPassed: true, boundManuscript: true } }, old)).toBe(
      false
    );
    expect(canAskSalih(null, { ...old, files: { [FIELDS_BOOK]: fresh() } })).toBe(true);
    expect(canAskSalih(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const bench of [-1, null, 1.5, 4, '1'])
      expect(ok(FENCE, { marks: '1001', bench })).toBe(false);
    expect(ok(FENCE, { marks: '100', bench: 1 })).toBe(false);
    expect(ok(FENCE, { marks: '1001', bench: 3 })).toBe(true);
    expect(ok(FENCE, { marks: '0'.repeat(23), bench: 15 })).toBe(true);
    expect(ok(FENCE, { marks: '0'.repeat(23), bench: 16 })).toBe(false);
    expect(ok(FLOWERS, { marks: '1001', bench: 0 })).toBe(false);
  });
});
