import { describe, it, expect } from 'vitest';
import { HELM, ONION_BOOK, helmLimit, canAskCaptainSafiya } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/helm.js';
import { helm, crew, nextMotion, backMotion } from './tales/helm/index.js';
describe('A crew without a captain', () => {
  it('hears a specific concern from each of the six trades', () => {
    checkReadings(HELM, helm, [...crew, ...helm.flatMap((b) => [b.response, b.concern])]);
    expect(new Set(helm.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(helm.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(helm.map((b) => b.response.ar)).size).toBe(24);
    expect(new Set(helm.map((b) => b.connect.answer.ar)).size).toBe(6);
    for (const b of helm) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 249]);
      expect(seats[1].role).toBe('Captain Safiya');
      const seen = b.questions[2];
      expect(b.pages[0].ar).toContain(seen.answer);
      expect(b.pages[0].ar).not.toContain(seen.choices.find((c) => c.ar !== seen.answer).ar);
      expect(crew).toContain(b.connect.answer);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[5].answer).toBe(b.response.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: HELM,
    nights: helm,
    invitation: ONION_BOOK,
    gate: 'coastalVoyagePassed',
    canAsk: canAskCaptainSafiya,
    field: 'motions',
    limit: helmLimit,
    action: 'callCrew',
    next: nextMotion,
    record: backMotion,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.response);
      expect(words).toBe(book.concern);
    },
  });
});
