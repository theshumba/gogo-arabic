import { describe, it, expect } from 'vitest';
import { EMBERS, ASH_BOOK, embersLimit, canAskKhalida } from './serialLog.js';
import { blank } from './log.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/embers.js';
import { embers, forms, offers, nextTray, passTray } from './tales/embers/index.js';
describe('Twenty-four families and the lost spoon', () => {
  it('needs the invitation at the council table, even after finishing the world', () => {
    expect(
      canAskKhalida({ facts: { campMasterPassed: true, boundManuscript: true } }, blank())
    ).toBe(false);
  });
  it('changes the pronoun between asking and offering, and carries one object into every new night', () => {
    checkReadings(EMBERS, embers, [
      ...forms.flat(),
      ...offers,
      ...embers.flatMap((b) => [b.host, b.gift, b.guest, b.prompt, b.report, b.offer]),
    ]);
    expect(new Set(embers.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(embers.map((b) => b.host.ar)).size).toBe(24);
    expect(new Set(embers.map((b) => b.gift.ar)).size).toBe(24);
    expect(new Set(embers.map((b) => b.prompt.ar)).size).toBe(24);
    expect(new Set(embers.map((b) => b.kind)).size).toBe(5);
    for (const b of embers) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 167]);
      expect(seats[1].role).toBe('Khalida');
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.connect.answer).toBe(forms[b.kind][0]);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(5);
      expect(b.questions[2].answer).toBe(b.guest.ar);
      expect(b.questions[5].answer).toBe(offers[b.kind].ar);
      expect(b.questions[5].answer).toContain(forms[b.kind][1].ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: EMBERS,
    nights: embers,
    invitation: ASH_BOOK,
    canAsk: canAskKhalida,
    field: 'handoffs',
    limit: embersLimit,
    action: 'serveGuest',
    next: nextTray,
    record: passTray,
    inspect({ book, answer, before, choices }) {
      expect(before?.number ?? 0).toBe(book.number - 1);
      expect(answer).toBe(book.gift);
      expect(choices).toHaveLength(4);
    },
  });
});
