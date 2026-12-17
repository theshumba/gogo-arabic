import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, RIVER, STABLE, MEADOW_BOOK, stableLimit, canAskDawud } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/stable.js';
import { stable, shiftsAt, boardAt, nextShift, assign } from './tales/stable/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, stable, STABLE);
const state = (log) => log.series[STABLE];
describe('Ward and the four cousins', () => {
  it('asks each cousin once per round and shares every job equally across four days', () => {
    const days = stable.map((b, i) => shiftsAt(i));
    const desk = stable.map((b, i) => nextShift({ marks: '0'.repeat(24), assigned: i * 2 }));
    checkReadings(
      STABLE,
      stable,
      stable.flatMap((b, i) => [
        b.directions,
        ...b.pick.choices,
        ...b.offer.choices,
        desk[i].deny,
        desk[i].question,
      ])
    );
    expect(new Set(stable.map((b) => b.job.offer.ar)).size).toBe(24);
    expect(new Set(stable.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(days.map((group) => group.map((v) => v.en).join())).size).toBe(24);
    for (let i = 0; i < 24; i += 4) {
      expect(new Set(stable.slice(i, i + 4).map((b) => b.person.en)).size).toBe(4);
      for (const k of [0, 1, 2, 3])
        expect(new Set(days.slice(i, i + 4).map((row) => row[k].en)).size).toBe(4);
    }
    for (const b of stable) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 121]);
      expect(seats[1].role).toBe('Dawud');
      expect(b.pick.choices).toHaveLength(3);
      expect(b.offer.choices).toHaveLength(4);
      expect(b.pick.answer.ar).toContain(b.person.female ? 'تَتَوَلَّيْنَ' : 'تَتَوَلَّى');
      expect(b.pick.answer.ar.endsWith(b.person.female ? 'فَضْلِكِ؟' : 'فَضْلِكَ؟')).toBe(true);
      expect(b.pick.answer.ar).toContain(b.job.job.ar);
      expect(b.offer.answer).toBe(b.job.offer);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
      const board = boardAt(b.number - 1);
      expect(board[0].person).toBe(b.person);
      expect(board[0].book).toBe(b);
      expect(new Set(board.map((row) => row.person)).size).toBe(4);
      expect(new Set(board.map((row) => row.job)).size).toBe(4);
    }
  });
  it('restores requests and replies, keeping 48 rota decisions', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', pivot: true, traced: 2 };
    let log = { ...blank(), series: { [RIVER]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of stable) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'offer', b.offer.answer.ar)).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, 'request', bad)).toBe(log);
      move('request', b.pick.choices.find((c) => c !== b.pick.answer).ar);
      expect(state(log).asked).toBeUndefined();
      move('request', b.pick.answer.ar);
      expect(state(log).asked).toBe(true);
      expect(event(log, 'request', b.pick.answer.ar)).toBe(log);
      expect(event(log, 'read')).toBe(log);
      move('offer', b.offer.choices.find((c) => c !== b.offer.answer).ar);
      expect(state(log).step).toBe(1);
      move('offer', b.offer.answer.ar);
      expect(state(log)).not.toHaveProperty('asked');
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextShift(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextShift(state(log)); w; w = nextShift(state(log))) {
        const { cursor, book, turn, filled, deny, question, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(turn).toBe(cursor % 2);
        expect(question).toBe(book.job.name);
        expect(filled).toHaveLength(2 + turn);
        const available = choices.filter(
          (p) => !filled.some((r) => r.person === p) && !deny?.ar.startsWith(p.ar)
        );
        expect(available).toEqual([answer]);
        if (!turn) expect(deny.ar).toContain(book.job.job.ar);
        seen.add(cursor);
        expect(assign(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(assign(log, cursor, c.ar)).toBe(log);
        log = keep(assign(log, cursor, answer.ar));
        expect(assign(log, cursor, answer.ar)).toBe(log);
        if (!turn) expect(nextShift(state(log)).filled.at(-1).person).toBe(answer);
      }
      expect(state(log).assigned ?? 0).toBe(stableLimit(state(log)));
    }
    expect(seen.size).toBe(48);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), assigned: 48, corrections: 48 });
    expect(log.series[RIVER]).toEqual(prior);
  });
  it('validates requests through both invitations and positions on the rota', () => {
    const old = blank();
    expect(canAskDawud(null, old)).toBe(false);
    expect(canAskDawud({ facts: { animalCarePassed: true } }, old)).toBe(true);
    expect(canAskDawud(null, { ...old, files: { [MEADOW_BOOK]: fresh() } })).toBe(true);
    expect(canAskDawud(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const asked of ['1', false, -1, 3, 2.7, null])
      expect(ok(STABLE, { step: 1, asked })).toBe(false);
    expect(ok(STABLE, { step: 2, asked: true })).toBe(false);
    expect(ok(STABLE, { step: 1, asked: true })).toBe(true);
    expect(ok(RIVER, { step: 1, asked: true })).toBe(false);
    for (const assigned of [-1, null, 2.5, 9, '1'])
      expect(ok(STABLE, { marks: '1001', assigned })).toBe(false);
    expect(ok(STABLE, { marks: '100', assigned: 1 })).toBe(false);
    expect(ok(STABLE, { marks: '1001', assigned: 8 })).toBe(true);
    expect(ok(RIVER, { marks: '1001', assigned: 0 })).toBe(false);
  });
});
