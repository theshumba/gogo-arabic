import { describe, it, expect } from 'vitest';
import { canonical } from '../study/text.js';
import { blank, fresh, isEvenings } from './log.js';
import {
  firstEpisode,
  DAY,
  FARAH_BOOK,
  CARTS,
  DOORSTEP,
  canAskFarah,
  dayLimit,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/missingDay.js';
import { missingDay, dates, relative } from './tales/missingDay/index.js';
import { excerpts, addLine, nextLine } from './tales/missingDay/timeline.js';

const event = (log, type, value) => seriesEvent(log, { type, value }, missingDay, DAY);
const read = (log) => log.series[DAY];
describe('Farah and the missing day', () => {
  it('teaches a change of reference point on each day including shifts two days in either direction', () => {
    checkReadings(DAY, missingDay, [
      ...dates,
      ...relative,
      ...excerpts.flatMap((x) => [...x.events, x.answer]),
      ...missingDay.flatMap((x) => [x.quote, x.word]),
    ]);
    expect(missingDay.map((b) => b.target)).toEqual([
      14, 14, 14, 13, 15, 13, 15, 15, 13, 14, 15, 13, 15, 14, 14, 13, 15, 13, 14, 14, 15, 13, 14,
      15,
    ]);
    const rooms = new Set();
    for (const b of missingDay) {
      const pic = composition(b.number, false, 9);
      expect(pic.seats.map((p) => p.row)).toEqual([9, 55]);
      rooms.add(pic.landmarks[0].name);
      expect(b.quote.ar).toContain(b.word.ar);
      expect(b.questions[2].answer).toBe(b.word.ar);
      expect(b.from).not.toEqual(b.spoken);
      expect(b.questions[5].answer).toBe(relative[2 + b.target - b.from].ar);
      expect(b.questions[5].choices).toHaveLength(3);
    }
    expect(rooms.size).toBe(6);
    expect(new Set(missingDay.map((b) => b.questions[5].answer))).toEqual(
      new Set(relative.map((r) => r.ar))
    );
    expect(new Set(excerpts.flatMap((x) => x.events.map((e) => e.ar))).size).toBe(30);
  });
  it('keeps the true lines of the record in order, leaving out a changed detail at every setting', () => {
    let log = {
      ...blank(),
      series: {
        [CARTS]: { ...firstEpisode(), step: 1, cart: 31 },
        [DOORSTEP]: { ...firstEpisode(), marks: '1101', guesses: '0', sorted: 2 },
      },
    };
    const keep = notebook(log);
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of missingDay) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const value of [12, 16, '13', 14.5, NaN, true, null])
        expect(event(log, 'date', value)).toBe(log);
      move('date', b.target === 13 ? 14 : 13);
      expect(read(log).step).toBe(1);
      expect(read(log).corrections).toBe(b.number);
      move('date', b.target);
      expect(event(log, 'date', b.target)).toBe(log);
      move('read');
      for (const q of b.questions) move('reply', canonical(q.answer, false));
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextLine(read(log))).toBeNull();
      move('choose', b.number % 2);
      for (let work = nextLine(read(log)); work; work = nextLine(read(log))) {
        expect(work.choices.length).toBe(5 - work.position);
        expect(work.next.source).toBe(missingDay[work.next.night - 1].pages[work.next.page - 1]);
        expect(work.choices.map((x) => x.id)).toContain(work.next.id);
        for (const choice of work.choices) {
          if (choice.id !== work.next.id) expect(addLine(log, work.cursor, choice.id)).toBe(log);
        }
        expect(addLine(log, work.cursor + 1, work.next.id)).toBe(log);
        log = keep(addLine(log, work.cursor, work.next.id));
        expect(addLine(log, work.cursor, work.next.id)).toBe(log);
      }
      expect(read(log).lined ?? 0).toBe(dayLimit(read(log)));
    }
    expect(log.series[CARTS].cart).toBe(31);
    expect(log.series[DOORSTEP].guesses).toBe('0');
    expect(read(log)).toMatchObject({ step: 0, lined: 24, corrections: 24 });
  });
  it('allows the archive discovery or the invitation while accepting transferred work', () => {
    const old = blank();
    expect(canAskFarah(null, old)).toBe(false);
    expect(canAskFarah({ facts: { dateRestored: true } }, old)).toBe(true);
    expect(canAskFarah(null, { ...old, files: { [FARAH_BOOK]: fresh() } })).toBe(true);
    expect(canAskFarah(null, event(old, 'begin'))).toBe(true);
    const ok = (id, fields) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...fields } } });
    for (const lined of [1, -1, true, '3', 0.5, null]) expect(ok(DAY, { lined })).toBe(false);
    expect(ok(DAY, { marks: '1'.repeat(23), lined: 21 })).toBe(false);
    expect(ok(DAY, { marks: '1010', lined: 3 })).toBe(true);
    expect(ok(CARTS, { marks: '1010', lined: 3 })).toBe(false);
    expect(ok(DAY, { sent: 0 })).toBe(false);
    expect(ok(DAY, { cart: 13, step: 1 })).toBe(false);
  });
});
