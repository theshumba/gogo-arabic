import { describe, it, expect } from 'vitest';
import {
  arabicWords,
  mechanicalFaults,
  placementFaults,
  harakatOf,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { composition } from './art/hours.js';
import { blank, isEvenings, saveLog, loadLog } from './log.js';
import {
  SLATE,
  CARAVAN,
  WELL,
  DOORS,
  HOURS,
  canAskKhadija,
  firstEpisode,
  jobLimit,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { serials } from './tales/serials.js';
import { hours } from './tales/hours/index.js';
import { times, adjust, durations } from './tales/hours/clock.js';
import { schedule, nextDuty, assign } from './tales/hours/timetable.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, hours, HOURS);
const count = (pages) => pages.flatMap((p) => p.ar.split(' ')).length;
const file = (log) => log.series[HOURS];
describe('Khadija’s clock', () => {
  it('keeps the illustrated dials at the actual times, morning and evening', () => {
    expect(serials[HOURS]).toBe(hours);
    expect(hours[21].questions[8].source.line).toBe(hours[4].pages[1]);
    expect(hours).toHaveLength(24);
    expect(hours.filter((b) => b.recap).map((b) => count(b.recap))).toEqual([70, 70, 70, 70]);
    expect(new Set(hours.map((b) => b.appointment.ar)).size).toBe(24);
    expect(new Set(hours.map((b) => b.questions[8].ar)).size).toBe(24);
    expect(new Set(hours.map((b) => b.questions[5].answer)).size).toBe(12);
    expect(new Set(times.map((t) => t.ar)).size).toBe(25);
    expect(hours.map((b) => times[b.appointment.target].digits)).toEqual([
      '6:00',
      '6:10',
      '6:15',
      '6:20',
      '6:30',
      '6:25',
      '6:35',
      '6:40',
      '6:30',
      '6:50',
      '6:05',
      '6:10',
      '7:05',
      '6:30',
      '7:15',
      '8:00',
      '7:25',
      '6:45',
      '7:35',
      '7:40',
      '7:00',
      '7:50',
      '6:00',
      '8:00',
    ]);
    for (const b of hours) {
      expect(b.appointment.start).not.toBe(b.appointment.target);
      for (const day of [false, true]) {
        const painting = composition(b.number, day, 6);
        expect(painting.seats.map((s) => s.row)).toEqual([6, 10]);
        expect(painting.k).toBe(Math.floor((b.number - 1) / 4));
        expect(painting.time).toBe(times[b.number - 1 + Number(day)].digits);
      }
      expect(count(b.pages)).toBeGreaterThanOrEqual(90);
      expect(b.questions).toHaveLength(9);
      expect(b.keepsakes).toHaveLength(2);
      expect(b.questions[2].answer).toBe(times[b.number - 1].ar);
      const duration = b.questions[5];
      const [from, to] = duration.evidence.map((ref) => times.indexOf(ref.line));
      expect(to).toBe(b.number);
      expect(to - from).toBe(durations.findIndex((d) => d.ar === duration.answer) + 1);
      for (const q of b.questions) {
        expect(q.hint).toBeTruthy();
        expect(q.choices.filter((c) => c.ar === q.answer)).toHaveLength(1);
        expect(new Set(q.choices.map((c) => canonical(c.ar, false))).size).toBe(q.choices.length);
      }
    }
  });
  it('retains marks, translations and summary evidence throughout', () => {
    const errors = [];
    const check = ({ ar, en }) => {
      if (!en?.trim() || !ar?.trim() || !arabicWords(ar).length || mechanicalFaults(ar).length)
        errors.push({ ar, en });
      for (const w of arabicWords(ar))
        if (harakatOf(w).status !== 'ok' || placementFaults(w).length) errors.push(w);
    };
    for (const section of schedule) {
      check(section);
      for (const duty of section.duties) {
        check(duty);
        check({ ar: duty.clue, en: duty.guide });
      }
    }
    times.forEach(check);
    durations.forEach(check);
    for (const b of hours) {
      check(b.appointment);
      b.pages.forEach(check);
      b.questions.forEach((q) => {
        check(q);
        q.choices.forEach(check);
        q.evidence?.forEach((e) => check(e.line));
      });
      b.keepsakes.forEach((q) => {
        check(q);
        check({ ar: q.after, en: q.meaning });
      });
      b.recap?.forEach((q) => {
        check(q);
        expect(q.evidence.length).toBeGreaterThan(0);
        q.evidence.forEach((e) => check(e.line));
      });
    }
    expect(errors).toEqual([]);
  });
  it('lets players reach the story via the spring, a familiar listener or an older notebook', () => {
    const log = blank();
    expect(canAskKhadija(null, log)).toBe(false);
    expect(canAskKhadija({ facts: { gaveWater: true } }, log)).toBe(true);
    for (const id of ['03', '13'])
      expect(canAskKhadija(null, { files: { ['EVE-OAS-' + id]: {} } })).toBe(true);
    const one = event(log, 'begin');
    expect(canAskKhadija(null, one)).toBe(true);
    expect(event(one, 'turn', 1)).toBe(one);
    const two = event(one, 'read');
    expect(event(two, 'read')).toBe(two);
    expect(event(two, 'quote', 0)).toBe(two);
    for (const bad of ['1', 1.2, 2, -2, 13, 24, false, undefined])
      expect(event(two, 'turn', bad)).toBe(two);
    expect(file(event(two, 'check')).corrections).toBe(1);
    const three = event(two, 'turn', -3);
    expect(file(three)).toMatchObject({ step: 1, hand: 0 });
    const four = event(three, 'check');
    expect(file(four).step).toBe(2);
    expect(file(four)).not.toHaveProperty('hand');
    expect(assign(four, 'bad')).toBe(four);
    expect(adjust(0, -1)).toBe(0);
    expect(adjust(24, 1)).toBe(24);
  });
  it('resumes after each dial movement, retelling and completed job beside the other four records', () => {
    let raw = null;
    const store = {
      getItem: () => raw,
      setItem: (_, v) => {
        raw = v;
      },
    };
    let log = {
      ...blank(),
      series: {
        [WELL]: { ...firstEpisode(), long: 43 },
        [CARAVAN]: { ...firstEpisode(), marks: '001111', packed: 9 },
        [SLATE]: { ...firstEpisode(), quotes: '003', marks: '001' },
        [DOORS]: { ...firstEpisode(), marks: '0111', traces: '0010', mapped: 2 },
      },
    };
    raw = JSON.stringify(log);
    const keep = (next) => {
      expect(saveLog(next, log, store)).toBe(true);
      log = loadLog(store);
      expect(isEvenings(log)).toBe(true);
      expect(file(log)).toEqual(file(next));
    };
    keep(event(log, 'begin'));
    const seen = new Set();
    for (const b of hours) {
      keep(event(log, 'read'));
      const { start, target } = b.appointment;
      let i = start;
      while (i !== target) {
        const delta = target - i,
          inc = Math.sign(delta) * [12, 3, 1].find((span) => span <= Math.abs(delta));
        keep(event(log, 'turn', inc));
        i += inc;
        expect(file(log).hand).toBe(i);
      }
      keep(event(log, 'check'));
      expect(file(log)).not.toHaveProperty('hand');
      keep(event(log, 'read'));
      for (const q of b.questions) keep(event(log, 'reply', canonical(q.answer, false)));
      for (const row of b.recap ?? []) keep(event(log, 'recap', row.ar));
      keep(event(log, 'choose', b.number % 2));
      expect(file(log).marks).toHaveLength(b.number);
      if (b.number % 4 === 0)
        for (let j = 0; j < 4; j++) {
          const q = nextDuty(file(log));
          expect(q.group).toBe(b.number / 4 - 1);
          expect(q.choices).toHaveLength(4 - j);
          expect(q.previous).toHaveLength(j);
          expect(q.choices.filter((c) => c.ar === q.active.ar)).toHaveLength(1);
          expect(assign(log, q.choices.find((c) => c !== q.active)?.ar)).toBe(log);
          seen.add(q.active.ar);
          keep(assign(log, q.active.ar));
        }
      expect(nextDuty(file(log))).toBeNull();
      expect(file(log).jobs ?? 0).toBe(jobLimit(file(log)));
    }
    expect(seen.size).toBe(24);
    expect(file(log).jobs).toBe(24);
    expect(log.series[WELL].long).toBe(43);
    expect(log.series[CARAVAN].packed).toBe(9);
    expect(log.series[SLATE].quotes).toBe('003');
    expect(log.series[DOORS].mapped).toBe(2);
    expect(raw).not.toContain(hours[0].appointment.ar);
  });
  it('rejects forged hand or job progress, including fields in other series', () => {
    const check = (id, part) =>
      isEvenings({ ...blank(), series: { [id]: { ...firstEpisode(), ...part } } });
    for (const part of [
      { hand: 0 },
      { step: 1, hand: 25 },
      { step: 1, hand: 1.5 },
      { step: 1, hand: null },
      { step: 2, hand: 1 },
      { jobs: 1 },
      { marks: '1111', jobs: 5 },
      { written: 0 },
      { packed: 0 },
      { traces: '' },
      { long: 1 },
    ])
      expect(check(HOURS, part)).toBe(false);
    for (const id of [WELL, CARAVAN, SLATE, DOORS])
      for (const part of [{ hand: 0, step: 1 }, { jobs: 0 }]) expect(check(id, part)).toBe(false);
  });
});
