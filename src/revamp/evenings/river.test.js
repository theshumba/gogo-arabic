import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, BARTER, RIVER, SLUICE_BOOK, riverLimit, canAskShafi } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/river.js';
import { river, routeAt, nextLeg, walkRoute } from './tales/river/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, river, RIVER);
const state = (log) => log.series[RIVER];
describe('A schoolteacher on an island', () => {
  it('alternates speakers and keeps each of 24 markers in one position through each turn', () => {
    const routes = river.map((_, i) => routeAt(i));
    checkReadings(
      RIVER,
      river,
      river.flatMap((b, i) => [
        b.obj,
        b.front.prompt,
        b.back.prompt,
        b.receipt,
        ...routes[i].legs.map((l) => l.prompt),
      ])
    );
    expect(new Set(river.map((b) => b.obj.ar)).size).toBe(24);
    expect(new Set(river.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    const examples = [],
      exercises = [];
    for (const b of river) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, b.number % 2 ? 110 : 109]);
      expect(b.teller).toBe(b.number % 2 ? 'Shafi' : 'Hanan');
      expect(b.listener).not.toBe(b.teller);
      expect(seats[1].role).toBe(b.teller);
      expect(b.start).not.toBe(b.end);
      expect(b.front.answer).toBe(b.front.choices[b.point]);
      expect((b.end + b.back.choices.indexOf(b.back.answer)) % 4).toBe(b.point);
      expect(b.front.prompt.ar).toContain(b.back.choices[(b.point - b.start + 4) % 4].ar);
      expect(b.receipt.ar).toContain(b.back.answer.ar);
      examples.push([b.start, b.point, b.end].join(','));
      const { start, legs } = routes[b.number - 1];
      expect(start).toBe(b.front.answer);
      expect(legs[0].from).toBe(b.point);
      expect(legs).toHaveLength(3);
      exercises.push(legs.map((l) => l.prompt.ar).join());
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages.slice(0, 2));
    }
    expect(new Set(examples).size).toBe(24);
    expect(new Set(exercises).size).toBe(24);
    for (const k of [0, 1, 2, 3]) {
      expect(river.filter((b) => b.start === k)).toHaveLength(6);
      expect(river.filter((b) => b.end === k)).toHaveLength(6);
      expect(river.filter((b) => b.point === k)).toHaveLength(6);
      expect(river.filter((b) => b.back.choices.indexOf(b.back.answer) === k)).toHaveLength(6);
    }
  });
  it('restores both directions of each reading and each of 72 legs', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', flipped: true, linked: 2 };
    let log = { ...blank(), series: { [BARTER]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of river) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'turn', b.back.answer.ar)).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, 'face', bad)).toBe(log);
      move('face', b.front.choices.find((c) => c !== b.front.answer).ar);
      expect(state(log).pivot).toBeUndefined();
      move('face', b.front.answer.ar);
      expect(state(log).pivot).toBe(true);
      expect(event(log, 'face', b.front.answer.ar)).toBe(log);
      expect(event(log, 'read')).toBe(log);
      move('turn', b.back.choices.find((c) => c !== b.back.answer).ar);
      expect(state(log).step).toBe(1);
      move('turn', b.back.answer.ar);
      expect(state(log)).not.toHaveProperty('pivot');
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextLeg(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextLeg(state(log)); w; w = nextLeg(state(log))) {
        const { cursor, book, from, prompt, answer, choices, k } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(k).toBe(cursor % 3);
        const offset = prompt.en.includes('right')
          ? 1
          : prompt.en.includes('back')
            ? 2
            : prompt.en.includes('left')
              ? 3
              : 0;
        expect(answer).toBe(choices[(from + offset) % 4]);
        seen.add(book.number + ':' + k);
        expect(walkRoute(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(walkRoute(log, cursor, c.ar)).toBe(log);
        log = keep(walkRoute(log, cursor, answer.ar));
        expect(walkRoute(log, cursor, answer.ar)).toBe(log);
        if (k < 2) expect(nextLeg(state(log)).from).toBe(w.facing);
      }
      expect(state(log).traced ?? 0).toBe(riverLimit(state(log)));
    }
    expect(seen.size).toBe(72);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), traced: 72, corrections: 48 });
    expect(log.series[BARTER]).toEqual(prior);
  });
  it('validates a turn between speakers plus visits to the map', () => {
    const old = blank();
    expect(canAskShafi(null, old)).toBe(false);
    expect(canAskShafi({ facts: { canalPassed: true } }, old)).toBe(true);
    expect(canAskShafi(null, { ...old, files: { [SLUICE_BOOK]: fresh() } })).toBe(true);
    expect(canAskShafi(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const pivot of ['1', false, -1, 3, 2.7, null])
      expect(ok(RIVER, { step: 1, pivot })).toBe(false);
    expect(ok(RIVER, { step: 2, pivot: true })).toBe(false);
    expect(ok(RIVER, { step: 1, pivot: true })).toBe(true);
    expect(ok(BARTER, { step: 1, pivot: true })).toBe(false);
    for (const traced of [-1, null, 2.5, 13, '1'])
      expect(ok(RIVER, { marks: '1001', traced })).toBe(false);
    expect(ok(RIVER, { marks: '100', traced: 1 })).toBe(false);
    expect(ok(RIVER, { marks: '1001', traced: 12 })).toBe(true);
    expect(ok(BARTER, { marks: '1001', traced: 0 })).toBe(false);
  });
});
