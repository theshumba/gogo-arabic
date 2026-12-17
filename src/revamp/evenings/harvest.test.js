import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, STABLE, HARVEST, HEN_BOOK, harvestLimit, canAskSamah } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/harvest.js';
import { harvest, slips, nextTag, hang } from './tales/harvest/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, harvest, HARVEST);
const state = (log) => log.series[HARVEST];
describe('Samah’s kitchen', () => {
  it('lets Sami read earlier and later events and open seven distinct slips', () => {
    const tags = Array.from({ length: 21 }, (_, hung) => nextTag({ marks: '0'.repeat(24), hung }));
    checkReadings(HARVEST, harvest, [
      ...harvest.flatMap((b) => [b.start, b.end, b.phrase, ...b.connect.choices]),
      ...tags.flatMap((t) => [t.question, ...t.choices, ...(t.clue ? [t.clue] : [])]),
    ]);
    expect(
      new Set(harvest.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(harvest.flatMap((b) => [b.start.ar, b.end.ar])).size).toBe(48);
    expect(harvest.filter((b) => b.connect.answer.en === 'Before that')).toHaveLength(12);
    for (const b of harvest) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 103]);
      expect(seats[1].role).toBe('Samah');
      expect(b.phrase.ar).toBe(b.start.ar + '. ' + b.connect.answer.ar + ' ' + b.end.ar + '.');
      for (const index of [2, 5]) {
        const q = b.questions[index],
          backwards = b.connect.answer.en === 'Before that',
          first = q.en.includes('first');
        expect(q.answer).toBe((backwards === first ? b.end : b.start).ar);
        expect(q.source.line).toBe(b.phrase);
      }
      expect(b.questions[8].evidence.slice(-3).map((e) => e.line)).toEqual(b.pages);
    }
    expect(slips.map((s) => s.book.number)).toEqual([4, 7, 10, 13, 16, 19, 22]);
    expect(slips.map((s) => s.name.en)).toEqual([
      'Nura',
      'Suad',
      'Adil',
      'Salma',
      'Layla',
      'Fawwaz',
      'The four of us',
    ]);
    expect(new Set(tags.map((t) => t.answer.ar)).size).toBe(21);
  });
  it('restores both sides of each record with the names hidden until night 23', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', asked: true, assigned: 2 };
    let log = { ...blank(), series: { [STABLE]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of harvest) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, 'connect', bad)).toBe(log);
      move('connect', b.connect.choices.find((c) => c !== b.connect.answer).ar);
      expect(state(log).step).toBe(1);
      move('connect', b.connect.answer.ar);
      expect(event(log, 'connect', b.connect.answer.ar)).toBe(log);
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextTag(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextTag(state(log)); w; w = nextTag(state(log))) {
        const { cursor, book, source, turn, slip, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(source.number).toBeLessThanOrEqual(b.number);
        expect(turn).toBe(cursor >= 14 ? 2 : cursor % 2);
        expect(answer).toBe([slip.lost, slip.kept, slip.name][turn]);
        expect(Boolean(w.clue)).toBe(turn === 2);
        expect(new Set(choices.map((c) => c.ar)).size).toBe(3);
        if (turn === 2) expect(b.number).toBe(23);
        seen.add(cursor);
        expect(hang(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(hang(log, cursor, c.ar)).toBe(log);
        log = keep(hang(log, cursor, answer.ar));
        expect(hang(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).hung ?? 0).toBe(harvestLimit(state(log)));
    }
    expect(seen.size).toBe(21);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), hung: 21, corrections: 24 });
    expect(log.series[STABLE]).toEqual(prior);
  });
  it('only restores the reachable faces of the seven slips', () => {
    const old = blank();
    expect(canAskSamah(null, old)).toBe(false);
    expect(canAskSamah({ facts: { farmVillagePassed: true } }, old)).toBe(true);
    expect(canAskSamah(null, { ...old, files: { [HEN_BOOK]: fresh() } })).toBe(true);
    expect(canAskSamah(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const hung of [-1, null, 1.5, 3, '1'])
      expect(ok(HARVEST, { marks: '1001', hung })).toBe(false);
    expect(ok(HARVEST, { marks: '100', hung: 1 })).toBe(false);
    expect(ok(HARVEST, { marks: '1001', hung: 2 })).toBe(true);
    expect(ok(HARVEST, { marks: '0'.repeat(22), hung: 15 })).toBe(false);
    expect(ok(HARVEST, { marks: '0'.repeat(23), hung: 21 })).toBe(true);
    expect(ok(STABLE, { marks: '1001', hung: 0 })).toBe(false);
  });
});
