import { expect, it } from 'vitest';
import { index, books } from './catalogue.js';
import { act, restoreLog, mainCount } from './log.js';
import { canonical } from '../study/text.js';
import { noteFor, correspondence } from './correspondents.js';

const facts = { errand: true, boundManuscript: true };
function beforeDecision(b) {
  let state = restoreLog();
  for (let t = 0; t < mainCount(b); t++) {
    const l = b.letters[t];
    for (const i of l.lines.keys()) state = act(state, b.id, t, 'open', i);
    state = act(state, b.id, t, 'reply', 0);
    state = act(state, b.id, t, 'draft');
    state = act(state, b.id, t, 'send', { mode: 'type', answer: l.report.ar });
    state = act(state, b.id, t, 'next');
  }
  return state;
}
it('ties every Coast and Palace file to a genuine decision elsewhere and honours the two visiting orders', () => {
  const arrivals = books.filter(
    (b) => b.source?.startsWith('CAS-') && ['coast', 'palace'].includes(b.world)
  );
  expect(arrivals.length).toBe(40);
  for (const b of arrivals) expect(correspondence.has(b.id)).toBe(true);
  const positions = new Set();
  const lines = new Set();
  for (const [to, { from }] of correspondence) {
    const prior = index.get(from);
    expect(prior.world).not.toBe(index.get(to).world);
    const state = beforeDecision(prior);
    expect(noteFor(to, restoreLog(), facts)).toBeNull();
    expect(noteFor(to, state, facts)).toBeNull();
    for (const choice of [0, 1]) {
      const saved = act(state, from, mainCount(prior), 'choose', choice);
      const s = restoreLog(JSON.stringify(saved));
      expect(noteFor(to, s, {})).toBeNull();
      expect(noteFor(to, s, { errand: true })).toBeNull();
      const note = noteFor(to, s, facts);
      expect(note?.answer, to).toBe(choice);
      expect(note.memory).toBe(prior.options[choice][2]);
      expect([...note.order].sort()).toEqual([0, 1, 2]);
      positions.add(note.order.indexOf(choice));
      expect(lines.has(note.line.ar), note.line.ar).toBe(false);
      lines.add(note.line.ar);
      expect(new Set(note.replies.map((q) => canonical(q.ar, false))).size, to).toBe(3);
      const later = beforeDecision(index.get(to));
      const all = restoreLog(
        JSON.stringify({ ...s, files: { ...s.files, ...later.files }, rev: s.rev + later.rev })
      );
      expect(noteFor(to, all, facts)).toEqual(note);
    }
  }
  expect(positions.size).toBe(3);
});
it('rules out the borrowed straw hat only if it is still at the Mountain inn', () => {
  const log = (chosen) => ({ files: { seaHat: { chosen } } });
  expect(noteFor('hatAgain', log(0), facts).clue).toContain('somebody else');
  expect(noteFor('hatAgain', log(1), facts).clue).toContain('sail');
  for (const value of [undefined, null, true, 2, '1', -1])
    expect(noteFor('hatAgain', log(value), facts)).toBeNull();
});
