import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, VILLAGE, LETTERS, HANI_BOOK, canAskHani, letterLimit } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/letters.js';
import { letters, intentions } from './tales/letters/index.js';
import { days, hours, nextJob, schedule } from './tales/letters/days.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, letters, LETTERS);
const state = (log) => log.series[LETTERS];

describe('Lamis writes to the observatory', () => {
  it('uses three ordered strips and a polite exchange at each of 24 letters', () => {
    checkReadings(LETTERS, letters, [
      ...Object.values(intentions),
      ...hours,
      ...days.flatMap((d) => d.order.flatMap((j) => [j, j.clue])),
    ]);
    expect(new Set(letters.map((b) => b.note.ar)).size).toBe(24);
    expect(
      new Set(letters.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    for (const b of letters) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 48]);
      expect(b.note.ar).toContain(b.phrase.ar);
      expect(b.strips.join(' ')).toBe(b.note.ar);
      expect(b.strips).toHaveLength(3);
      expect(new Set(b.strips).size).toBe(3);
      expect(b.strips).not.toEqual(b.offer);
      expect(b.questions[2].answer).toBe(b.heading.ar);
      expect(b.questions[5].ar).toBe(b.note.ar);
      expect(b.questions[8].ar).toBe(b.note.ar);
    }
  });
  it('keeps a partial note through a transfer and books each day once', () => {
    const old = { ...firstEpisode(), marks: '1100', senses: '0011', filed: 3 };
    let log = { ...blank(), series: { [VILLAGE]: old } };
    const keep = notebook(log);
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of letters) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const v of [true, false, 0, '', null]) expect(event(log, 'piece', v)).toBe(log);
      move('piece', b.strips[2]);
      move('piece', b.strips[0]);
      expect(state(log).joined).toBe(true);
      expect(event(log, 'piece', b.strips[0])).toBe(log);
      move('piece', b.strips[1]);
      expect(state(log).joined).toBeUndefined();
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextJob(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextJob(state(log)); w; w = nextJob(state(log))) {
        const { cursor, choices, next } = w;
        expect(choices.length).toBe(4 - w.i);
        expect(choices).toContain(next);
        for (const c of choices) if (c !== next) expect(schedule(log, cursor, c.id)).toBe(log);
        expect(schedule(log, cursor + 1, next.id)).toBe(log);
        log = keep(schedule(log, cursor, next.id));
        expect(schedule(log, cursor, next.id)).toBe(log);
      }
      expect(state(log).scheduled ?? 0).toBe(letterLimit(state(log)));
    }
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), scheduled: 24, corrections: 24 });
    expect(log.series[VILLAGE]).toEqual(old);
  });
  it('fits four jobs into four hours with only one solution for each day', () => {
    expect(days.map((d) => d.order.map((j) => j.id))).toEqual([
      [2, 3, 1, 0],
      [0, 2, 3, 1],
      [2, 1, 3, 0],
      [3, 1, 0, 2],
      [0, 3, 2, 1],
      [1, 0, 3, 2],
    ]);
    for (const { order } of days) {
      expect(new Set(order.map((j) => j.id)).size).toBe(4);
      order.forEach((job, i) => expect(job.when).toContain(String(i)));
    }
  });
  it('opens by invitation, return or an Observatory encounter, never from invalid progress', () => {
    const old = blank();
    expect(canAskHani(null, old)).toBe(false);
    expect(canAskHani({ facts: { metHani: true } }, old)).toBe(true);
    expect(canAskHani(null, { ...old, files: { [HANI_BOOK]: fresh() } })).toBe(true);
    expect(canAskHani(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const joined of ['', '1', 1, false, null, {}])
      expect(ok(LETTERS, { joined, step: 1 })).toBe(false);
    for (const scheduled of [false, 4.3, 5, '4', -1, null])
      expect(ok(LETTERS, { marks: '1111', scheduled })).toBe(false);
    expect(ok(LETTERS, { step: 2, joined: true })).toBe(false);
    expect(ok(LETTERS, { step: 1, joined: true })).toBe(true);
    expect(ok(LETTERS, { filed: 0 })).toBe(false);
    expect(ok(VILLAGE, { scheduled: 0 })).toBe(false);
    expect(ok(VILLAGE, { joined: true, step: 1 })).toBe(false);
  });
});
