import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, HARVEST, MILL, SACK_BOOK, millLimit, canAskMarwan } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/mill.js';
import { mill, reports, starts, turns, nextReport, record } from './tales/mill/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, mill, MILL);
const state = (log) => log.series[MILL];
describe('The miller and the red peg', () => {
  it('moves to the right hole across twelve in both directions and matches accounts to the evidence', () => {
    const jobs = Array.from({ length: 12 }, (_, heard) =>
      nextReport({ marks: '0'.repeat(24), heard })
    );
    checkReadings(MILL, mill, [
      ...mill.flatMap((b) => [b.start, b.prompt, b.clue, ...b.connect.choices]),
      ...jobs.flatMap((t) => [t.report.name, ...t.choices]),
    ]);
    expect(new Set(mill.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(mill.map((b) => b.clue.ar)).size).toBe(24);
    for (let j = 1; j <= 12; j++) expect(starts.filter((n) => n === j)).toHaveLength(2);
    for (const b of mill) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 125]);
      expect(seats[1].role).toBe('Marwan');
      const i = b.number - 1;
      expect(+b.start.en).toBe(starts[i]);
      expect(+b.connect.answer.en).toBe(1 + ((starts[i] + turns[i] + 11) % 12));
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(4);
      expect(b.questions[2].answer).toBe(b.start.ar);
      expect(b.questions[5].choices.find((c) => c.ar === b.questions[5].answer).en).toBe(
        turns[i] > 0 ? 'Forward' : 'Back'
      );
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
    expect(reports.map((s) => s.name.en)).toEqual([
      'Sadiq',
      'Imran',
      'Lubna',
      'Fathi',
      'Faris',
      'Hana',
    ]);
    expect(new Set(jobs.map((t) => t.answer.ar)).size).toBe(12);
  });
  it('restores the completed turns and each stage of six accounts', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', hung: 2 };
    let log = { ...blank(), series: { [HARVEST]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of mill) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, 'turnPeg', bad)).toBe(log);
      move('turnPeg', b.connect.choices.find((c) => c !== b.connect.answer).ar);
      expect(state(log).step).toBe(1);
      move('turnPeg', b.connect.answer.ar);
      expect(event(log, 'turnPeg', b.connect.answer.ar)).toBe(log);
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextReport(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextReport(state(log)); w; w = nextReport(state(log))) {
        const { cursor, book, late, report, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(late).toBe(cursor >= 6);
        expect(answer).toBe(late ? report.fact : report.seen);
        expect(new Set(choices.map((c) => c.ar)).size).toBe(late ? 3 : 2);
        if (late) expect(b.number).toBe(24);
        seen.add(cursor);
        expect(record(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(record(log, cursor, c.ar)).toBe(log);
        log = keep(record(log, cursor, answer.ar));
        expect(record(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).heard ?? 0).toBe(millLimit(state(log)));
    }
    expect(seen.size).toBe(12);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), heard: 12, corrections: 24 });
    expect(log.series[HARVEST]).toEqual(prior);
  });
  it('only restores reachable testimony', () => {
    const old = blank();
    expect(canAskMarwan(null, old)).toBe(false);
    expect(canAskMarwan({ facts: { farmWorkshopsPassed: true } }, old)).toBe(true);
    expect(canAskMarwan(null, { ...old, files: { [SACK_BOOK]: fresh() } })).toBe(true);
    expect(canAskMarwan(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const heard of [-1, null, 1.5, 2, '1'])
      expect(ok(MILL, { marks: '1001', heard })).toBe(false);
    expect(ok(MILL, { marks: '100', heard: 1 })).toBe(false);
    expect(ok(MILL, { marks: '1001', heard: 1 })).toBe(true);
    expect(ok(MILL, { marks: '0'.repeat(22), heard: 6 })).toBe(false);
    expect(ok(MILL, { marks: '0'.repeat(23), heard: 6 })).toBe(true);
    expect(ok(MILL, { marks: '0'.repeat(23), heard: 7 })).toBe(false);
    expect(ok(HARVEST, { marks: '1001', heard: 0 })).toBe(false);
  });
});
