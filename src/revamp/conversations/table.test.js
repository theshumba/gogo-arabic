import { it, expect } from 'vitest';
import { independent, challenge, rounds, questionForm, exerciseFor } from './rounds.js';
import {
  topics,
  pupils,
  canAttend,
  byId,
  selectedSide,
  floor,
  evidenceOptions,
  reflect,
  mark,
  bankFor,
} from './table.js';
import {
  cleanConversations,
  isConversations,
  readConversations,
  validTopic,
  recordSeat,
  conversationsKey,
} from './progress.js';
const start = cleanConversations(null);
const store = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
};
it('only admits List 7 identifiers, never a pupil profile or free text', () => {
  const ids = Array.from({ length: 100 }, (_, k) => 'DEB-' + String(k + 1).padStart(3, '0'));
  for (const [prefix, n] of [
    ['MED', 36],
    ['TEA', 48],
  ])
    for (let i = 1; i <= n; i++) ids.push(prefix + '-' + String(i).padStart(2, '0'));
  for (const code of ['OAS', 'LIB', 'MKT', 'FRM', 'CMP', 'MTN', 'CST', 'PAL'])
    for (let i = 1; i <= 8; i++) ids.push('TAL-' + code + '-' + i);
  expect(ids).toHaveLength(248);
  const full = { last: 'TAL-CST-8', seats: Object.fromEntries(ids.map((id) => [id, [7, 7]])) };
  expect(JSON.stringify(full).length).toBeLessThan(8192);
  expect(isConversations(full)).toBe(true);
  expect(cleanConversations(full)).toEqual(full);
  for (const bad of [
    'PUPIL-1',
    'DEB-000',
    'DEB-101',
    'MED-37',
    'TEA-49',
    'TAL-ABC-2',
    'TAL-CMP-9',
    'DEB-001\n',
    'toString',
    '__proto__',
    null,
  ])
    expect(validTopic(bad)).toBe(false);
  for (const bad of [
    null,
    {},
    { ...start, last: 'DEB-002' },
    { ...start, private: 'word' },
    ...[[], [0, 1, 2], [null], ['0'], [8], [-1], new Array(2)].map((v) => ({
      ...start,
      seats: { 'DEB-001': v },
    })),
  ])
    expect(isConversations(bad)).toBe(false);
});
it('preserves visits in other windows, refuses stale repeats and never writes drafts', () => {
  const s = store(),
    id = 'DEB-001',
    first = recordSeat(start, id, mark(0, false, false), s);
  expect(recordSeat(start, id, 1, s)).toBeNull();
  expect(recordSeat(first, id, 'words', s)).toBeNull();
  expect(recordSeat(first, id, 1, {})).toBeNull();
  expect(recordSeat(start, 'MED-01', 0, s).seats[id]).toEqual([0]);
  const second = recordSeat(first, id, mark(1, true, true), s);
  expect(second).toEqual({ last: id, seats: { 'DEB-001': [0, 7], 'MED-01': [0] } });
  expect(readConversations(s)).toEqual(second);
  expect(recordSeat(second, id, 1, s)).toBeNull();
  s.setItem(conversationsKey, '{');
  expect(recordSeat(start, 'MED-03', 1, s)).toBeNull();
  expect(readConversations(s)).toEqual(start);
});
it('unlocks the Palace ring on arrival, teaching after PAL-1, and private home scenes after homecoming', () => {
  const oasis = byId.get('TAL-OAS-1'),
    ring = byId.get('DEB-001'),
    lesson = byId.get('TEA-01'),
    home = { region: 8, id: 'MED-36' };
  const o = { facts: { errand: true } };
  expect(canAttend(oasis, o)).toBe(true);
  expect(canAttend(ring, o)).toBe(false);
  expect(canAttend(ring, o, 'small-council')).toBe(true);
  const pal = { facts: { errand: true, boundManuscript: true } };
  expect(canAttend(lesson, pal)).toBe(false);
  expect(canAttend(lesson, pal, null, { records: { 'PAL-1': { step: 1 } } })).toBe(true);
  expect(canAttend(home, pal)).toBe(false);
  expect(canAttend(home, { facts: { ...pal.facts, heardMumRoad: true } })).toBe(true);
  expect(canAttend(lesson, o, null, null, { seats: { 'TEA-01': [1] } })).toBe(true);
});
it('changes seats and requires the other viewpoint before you argue', () => {
  const ring = byId.get('DEB-001');
  expect(selectedSide(ring, 0)).toBeNull();
  for (const pos of [0, 1]) {
    const p = floor(ring, pos, 0);
    expect(p.source).toBe(1 - pos);
    expect(p.summary).toBe(ring.sides[1 - pos].meaning);
    expect(p.answer).toBe(ring.sides[pos].reply);
    const second = selectedSide(ring, 1, mark(pos, true, true));
    expect(second).toBe(1 - pos);
    expect(floor(ring, second, 1).speaks).toEqual([1, 0]);
  }
});
it('does not certify a private answer and distinguishes duplicating the printed model', () => {
  const side = byId.get('DEB-001').sides[0];
  expect(reflect('a b c', side).enough).toBe(false);
  expect(reflect('نعم نعم نعم', side).enough).toBe(false);
  expect(reflect('حمل الخريطة فهو مسمار', side).same).toBe(true);
  expect(reflect('بقيت الخريطة على الحائط', side)).toMatchObject({
    enough: true,
    same: false,
    echoed: ['بقيت', 'الخريطة', 'على', 'الحائط'],
  });
});
it('checks every authored passage, reply and evidence puzzle', () => {
  expect(byId.size).toBe(topics.length);
  expect(pupils).toHaveLength(8);
  for (const t of topics) {
    expect(t.sides[0].meaning.ar, t.id).not.toBe(t.sides[1].meaning.ar);
    for (const [i, s] of t.sides.entries()) {
      const other = t.sides[1 - i];
      expect(s.task && s.ending && s.name, t.id).toBeTruthy();
      for (const l of [s.voice, s.clue, s.reply, s.meaning, s.test, ...t.more]) {
        if (
          !l.en ||
          /[|\u0600-\u06ff]/u.test(l.en) ||
          /[a-z|]/iu.test(l.ar) ||
          l.ar.split(/\s+/).some((w) => !/[\u064b-\u0652]/u.test(w))
        )
          throw Error(t.id + ' ' + l.ar);
      }
      for (const field of ['meaning', 'reply']) {
        const { wanted, deck } = bankFor(s[field], other[field], t.id);
        const built = deck
          .filter((a) => a.id < wanted.length)
          .sort((a, b) => a.id - b.id)
          .map((t) => t.word)
          .join(' ');
        if (!built || built !== s[field].ar) throw Error(t.id + ' impossible ' + field);
      }
      const { target, gap, choices } = evidenceOptions(s.clue, other.voice, t.id + 'proof' + i);
      if (
        choices.length < 2 ||
        choices.filter((w) => w === target).length !== 1 ||
        gap.replace('ـــ', target) !== s.clue.ar
      )
        throw Error(t.id + ' unplayable evidence');
    }
  }
});

it('puts both visits to work in every return journey without giving away the reply', () => {
  for (const t of topics) {
    expect(challenge[t.kind]?.prompt, t.id).toBeTruthy();
    for (const index of t.kind === 'DEB' ? [0, 1] : [1]) {
      const cards = rounds(t, index);
      expect(cards.map((c) => c.n).sort(), t.id).toEqual([0, 1]);
      if (t.kind === 'DEB') expect(cards[0].n).not.toBe(index);
      for (const c of cards) {
        expect(c.choices.filter((ch) => ch.line.ar === c.wanted.ar).length).toBe(1);
        expect(c.choices.find((ch) => ch.n === c.n).line, t.id).toBe(c.wanted);
        expect(c.prompt.ar).not.toBe(c.wanted.ar);
        for (const l of [c.prompt, c.proof, c.wanted, ...c.choices.map((o) => o.line)])
          expect(l.ar, t.id).not.toBe(t.sides[index].reply.ar);
      }
    }
  }
});
it('keeps the independent floor model-free and rejects copied replies with or without marks', () => {
  const t = byId.get('DEB-001');
  expect(independent('نعم نعم نعم نعم', t)).toMatchObject({ count: 1, ready: false });
  expect(independent('حمل الخريطة فهو مسمار', t)).toMatchObject({
    count: 4,
    copy: true,
    ready: false,
  });
  expect(independent('لكن القلم أيضا يحمل الورقة', t)).toMatchObject({
    count: 5,
    copy: false,
    ready: true,
  });
  for (const subject of topics)
    for (const s of subject.sides)
      for (const l of [s.meaning, s.reply, s.voice, s.test, s.clue])
        if (independent(l.ar, subject).ready) throw Error(subject.id + ' copied line');
});

it('includes all 248 two-sided topics and leaves all eight pupils distinct from them', () => {
  expect(topics).toHaveLength(248);
  for (const [kind, n] of Object.entries({ DEB: 100, TAL: 64, MED: 36, TEA: 48 }))
    expect(topics.filter((t) => t.kind === kind)).toHaveLength(n);
  const writings = topics.flatMap((t) => [
    ...t.more,
    ...t.sides.flatMap((s) => [s.voice, s.clue, s.meaning, s.reply, s.test]),
  ]);
  expect(new Set(writings.map((l) => l.ar)).size).toBe(writings.length);
  expect(topics.reduce((n, t) => n + t.sides.length, 0)).toBe(496);
  expect(new Set(topics.flatMap((t) => t.sides.map((s) => s.pupil?.id).filter(Boolean))).size).toBe(
    8
  );
});
it('asks for questions at the last mat and offers a pair in free rehearsal', () => {
  const t = byId.get('DEB-100');
  expect(exerciseFor(t)).not.toBe(exerciseFor(byId.get('DEB-001')));
  for (const s of t.sides) expect(questionForm(s.reply.ar, t, false)).toBe(true);
  expect(questionForm('هل سمعت؟', t, true)).toBe(false);
  expect(questionForm('هل سمعت؟ ما الخبر؟', t, true)).toBe(true);
  expect(questionForm('هل سمعت؟؟', t, true)).toBe(false);
  expect(questionForm('هل سمعت؟ ما الخبر', t, true)).toBe(false);
  expect(questionForm('لم أسمع', byId.get('DEB-099'), true)).toBe(true);
});
