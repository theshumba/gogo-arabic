import { beforeEach, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { setOpeningFact, restoreJourney } from '../../store/slices/openingSlice.js';
import { storyFor } from '../story/opening.js';
import { carried } from '../bag.js';
import { voiceFor, pageVoice } from '../shell/sound.js';
import { topBook } from './library.js';

const facts = () => store.getState().opening.facts;
const seed = (changes) =>
  store.dispatch(
    restoreJourney({
      ...freshOpeningLearning(),
      facts: { errand: true, metMum: true, delivered: true, bread: true, ...changes },
    })
  );
const set = (k) => store.dispatch(setOpeningFact(k));
const again = () =>
  store.dispatch(restoreJourney(JSON.parse(JSON.stringify(store.getState().opening))));
const seen = [];
const audio = [];
function play(steps, ...picks) {
  const queue = [...(steps || [])];
  let count = 0;
  while (queue.length) {
    if (count++ > 70) throw Error('Conversation loop');
    const a = queue.shift();
    if (a.kind === 'run') a.run();
    if (a.kind === 'do') queue.unshift(...(a.run() || []));
    if (a.kind === 'line' || a.kind === 'page') {
      const l = a.page || a;
      if (l.ar) seen.push(l.ar);
      if (l.sound) audio.push(pageVoice(l)?.file);
    }
    if (a.kind === 'choice' || a.kind === 'ask') {
      const q = a.step || a;
      const pick = picks.shift();
      const row = q.options.find((t) => t.key === pick);
      expect(row, q.en + ' got ' + pick + ' expected ' + q.options.map((t) => t.key)).toBeTruthy();
      if (row.ar) seen.push(row.ar);
      if (row.voice) audio.push(voiceFor(row.voice, row.ar, 'Player')?.file);
      if (row.correct === false) {
        row.miss?.();
        queue.unshift(a);
        continue;
      }
      q.onPick?.(row);
      queue.unshift(...(row.then?.() || []), ...(q.then?.(row) || []));
    }
  }
  expect(picks).toEqual([]);
}
const meet = (place, name, ...choices) => play(storyFor('talk', place, name), ...choices);
beforeEach(() => {
  seen.length = 0;
  audio.length = 0;
  seed({ cataloguePassed: true });
});
it('carries a slip, recovers from the wrong vowels, and requires independent physical evidence before filing', () => {
  set('camelFiled');
  expect(facts().camelFiled).toBeFalsy();
  meet('catalogue-hall', 'reader-a', 'mark', 'sentences', 'camel', 'visit');
  expect(facts()).toMatchObject({ camelSlip: true, camelAmended: true });
  expect(facts().camelProved).toBeFalsy();
  expect(carried(facts()).find((x) => x.id === 'borrowers-slip').text).toContain('Basil');
  again();
  meet('catalogue-hall', 'basil', 'agree');
  meet('catalogue-hall', 'reader-a', 'mark', 'camel', 'notes', 'basil', 'together');
  expect(facts()).toMatchObject({ camelByVoice: true, camelPartners: true });
  meet('catalogue-hall', 'reader-a', 'tomorrow', 'map');
  expect(facts().camelListened).toBe(true);
  meet('library-court', 'huda');
  expect(facts().camelWaiting).toBe(true);
  set('camelFiled');
  expect(facts().camelFiled).toBeFalsy();
  set('camelShelf');
  expect(topBook(facts())).toContain('all along');
  again();
  meet('library-court', 'huda', 'hall', 'house', 'her', 'mine');
  expect(facts().camelFiled).toBe(true);
  expect(carried(facts()).some((x) => x.id === 'borrowers-slip')).toBe(false);
  expect(audio).toContain('assets/voices/v4/68ca3c42c23f43d6d23215f4.mp3');
  expect(audio).toContain('assets/voices/v4/9fed0c023d1e530c9fa074e1.mp3');
  expect(audio).toContain('assets/voices/v4/c72cb313c4315317102bc9d6.mp3');
  expect(voiceFor('bayti', 'بَيْتِي', 'Player').file).toContain('efd6eacb5eddee1dbe49c94a');
  expect(audio.every(Boolean)).toBe(true);
});
it('remembers an early inspection and lets a reader work without Basil or a partnership', () => {
  seed({ metDima: true, copy_a: true });
  set('camelShelf');
  meet('catalogue-hall', 'reader-a', 'reverse', 'price', 'cover', 'camel', 'borrower', 'apart');
  expect(facts()).toMatchObject({ given_a: true, camelByPaper: true });
  again();
  meet('library-court', 'huda', 'house', 'mine');
  expect(facts().camelFiled).toBe(true);
  expect(facts().camelBasil).toBeFalsy();
  expect(facts().camelPartners).toBeFalsy();
});

import { journalKey } from '../thread/journal.js';
import { carriers, jarAtDoor } from './coast.js';
import { afterEach } from 'vitest';
afterEach(() => localStorage.removeItem(journalKey));
it.each(carriers.map((c, i) => [c.who, i]))(
  'follows %s to the quay, keeps the missing night and answers after Mum tells her story',
  (who, pick) => {
    seed({ mountainMasterPassed: true, basketKnot: true });
    const info = pick === 3 ? { step: 0, left: true, read: true } : { step: 2, pick };
    localStorage.setItem(journalKey, JSON.stringify({ version: 1, records: { 'MKT-1': info } }));
    expect(jarAtDoor(facts())).toBe(pick);
    meet(
      'hani-home',
      'lubaba',
      'paper',
      who,
      'other0',
      'fact',
      'inn',
      'unsure',
      'cloth',
      'read',
      'mother'
    );
    expect(seen).toContain(carriers[pick].memory);
    expect(facts()).toMatchObject({
      ['jarVia' + who]: true,
      jarStory: true,
      jarMother: true,
      jarRepaired: true,
    });
    expect(carried(facts()).some((x) => x.id === 'coast-cup')).toBe(true);
    expect(facts().jarAnswered).toBeFalsy();
    localStorage.removeItem(journalKey);
    again();
    expect(jarAtDoor(facts())).toBe(pick);
    meet('downstairs', 'umm');
    expect(carried(facts()).some((x) => x.id === 'coast-cup')).toBe(false);
    seed({ ...facts(), boundManuscript: true, heardMumRoad: true });
    meet('hani-home', 'lubaba', 'time', 'winter', 'night');
    expect(facts().jarAnswered).toBe(true);
  }
);
it('marks only the first homecoming on this edition and lets older journeys finish open promises', () => {
  seed({ basketKnot: true });
  set('heardMumRoad');
  expect(facts().heardMumRoad).toBeFalsy();
  expect(facts().seaLetterNeeded).toBeFalsy();
  seed({ basketKnot: true, boundManuscript: true });
  meet('downstairs', 'umm', 'sea');
  expect(facts()).toMatchObject({ heardMumRoad: true, seaLetterNeeded: true });
  again();
  expect(facts().seaLetterNeeded).toBe(true);
  seed({ basketKnot: true, boundManuscript: true, heardMumRoad: true });
  set('heardMumRoad');
  expect(facts().seaLetterNeeded).toBeFalsy();
});
import { key as mumKey } from '../mumsRoad/archive.js';
import { coastScene } from './coast.js';
it('waits for Mum to tell her own story before offering a new answer at Lubaba’s door', () => {
  seed({
    mountainMasterPassed: true,
    basketKnot: true,
    heardMumRoad: true,
    boundManuscript: true,
    jarStory: true,
    jarViaRida: true,
    jarUnwrapped: true,
    seaLetterNeeded: true,
  });
  const db = new Map(),
    store = { getItem: (k) => db.get(k) ?? null };
  const visit = () => coastScene('hani-home', 'lubaba', facts(), store);
  const answers = (q) => q.find((x) => x.kind === 'ask').options;
  const cloth = (q) =>
    answers(q)
      .find((x) => x.key === 'cloth')
      .then();
  for (const n of [0, 11, 12]) {
    db.set(
      mumKey,
      JSON.stringify({
        v: 1,
        active: 'MUM-CST-4',
        records: { 'MUM-CST-4': { written: 0, at: 0, answers: Array(n).fill(2) } },
      })
    );
    for (const q of [visit(), cloth(visit())])
      expect(answers(q).some((x) => x.key === 'time')).toBe(n === 12);
  }
  play(visit(), 'time', 'week', 'night');
  expect(facts().jarAnswered).toBe(true);
  again();
  db.clear();
  expect(answers(visit()).some((x) => x.key === 'time')).toBe(false);
});
it('leaves out the cup and the ending when the jar was never sent', () => {
  seed({ mountainMasterPassed: true });
  expect(jarAtDoor(facts())).toBe(-1);
  meet('hani-home', 'lubaba');
  expect(facts().jarUnwrapped).toBeFalsy();
});

import { farisLines } from './palace.js';
it('remembers the household at the palace across all loaf choices and both requests', () => {
  const accounts = new Set();
  for (const cup of [false, true]) {
    for (const [fact, pick] of [
      ['loafHome', 'home'],
      ['loafShared', 'share'],
      ['loafLayla', 'chase'],
    ]) {
      seed({ royalMasterPassed: true, cup, [fact]: true, sawLoaf: cup });
      seen.length = 0;
      audio.length = 0;
      const first = cup ? 'maa' : 'khubz';
      meet('palace-gate', 'faris', first, 'questions', 'oven', cup ? 'loaf' : 'empty', first, pick);
      expect(facts()).toMatchObject({ toldFaris: true, farisCorrection: true });
      expect(facts().farisRecited).toBeFalsy();
      expect(audio.every(Boolean)).toBe(true);
      again();
      meet('palace-scholar-room', 'rashida', 'listen', 'translate', 'finish', 'farisRoad');
      expect(facts()).toMatchObject({ farisRecited: true, farisRoad: true, farisHelp: true });
      set('farisDoor');
      expect(facts().farisDoor).toBeFalsy();
      const lines = farisLines(facts());
      expect(lines.every((l) => seen.includes(l))).toBe(true);
      accounts.add(lines.join(' '));
    }
  }
  expect(accounts.size).toBe(6);
});
it('makes space for a title on the short route before the book goes home', () => {
  seed({ royalMasterPassed: true, basketKnot: true, camelFiled: true, jarStory: true });
  meet('manuscript-hall', 'sakina', 'khubz', 'agree', 'finish', 'farisBasket', 'stay');
  expect(facts()).toMatchObject({
    toldFaris: true,
    farisRecited: true,
    farisBasket: true,
    boundManuscript: true,
  });
  expect(seen.join(' ')).toContain('الْكِتَابَ');
  expect(seen.join(' ')).toContain('الْقُمَاشِ');
});
it('lets the traveller postpone the conversation and bind the book anyway', () => {
  seed({ royalMasterPassed: true });
  meet('manuscript-hall', 'sakina', 'later', 'stay');
  expect(facts().boundManuscript).toBe(true);
  expect(facts().toldFaris).toBeFalsy();
  meet('palace-gate', 'faris', 'khubz', 'agree');
  meet('palace-scholar-room', 'rashida', 'listen', 'finish', 'later');
  expect(facts().farisRecited).toBe(true);
  meet('palace-scholar-room', 'rashida', 'title', 'farisDoor');
  expect(facts().farisDoor).toBe(true);
});

it('does not backdate discoveries into an account the guard already gave', () => {
  seed({ royalMasterPassed: true, basketKnot: true, camelProved: true, camelShelf: true });
  meet('palace-gate', 'faris', 'khubz', 'agree');
  const first = farisLines(facts());
  set('camelFiled');
  set('openedKnot');
  set('toldFaris');
  again();
  expect(facts()).toMatchObject({ camelFiled: true, openedKnot: true });
  expect(farisLines(facts())).toEqual(first);
});
