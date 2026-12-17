import { it, expect } from 'vitest';
import { spot, stitch, cell } from './cloth.js';
import { spools, spoolAt, dayAt } from './loom.js';
import { beamCount, tooth, callPositions, wheelAt, villageAt } from './mill.js';
import { games } from './games.js';
import { ids, isMumsRoad } from './archive.js';
import {
  start,
  sitting,
  read,
  save,
  change,
  boxes,
  finished,
  nextStory,
  written,
  nextLine,
  canEnter,
  copyText,
} from './road.js';
import { script, comparison, tiles, route } from './script.js';
import { stories } from './stories.js';
const plainQuestion = (text) => text.replace(/[\u064b-\u0652\u0670]/gu, '');
import { guide } from './guide.js';

it('finds every mark on the illustrated beam, all three routes and the brass wheel separately', () => {
  expect(beamCount(33)).toBe(0);
  expect(beamCount(289)).toBe(30);
  for (let n = 0; n < 30; n++) {
    const x = tooth(n);
    for (let k = 0; k < 4; k++) expect(beamCount(x + k)).toBe(n + 1);
    expect(villageAt(x, 184)).toBe(-1);
  }
  for (const [n, [x, y]] of callPositions.entries()) {
    expect(villageAt(x, y)).toBe(n);
    expect(villageAt(x, y - 32)).toBe(n);
    expect(wheelAt(x, y)).toBe(false);
  }
  expect(villageAt(33, 81)).toBe(-1);
  expect(wheelAt(33, 81)).toBe(true);
  expect(wheelAt(33, 55)).toBe(true);
});
it('can pick each illustrated spindle and each of six rows from bottom to top', () => {
  for (const [index, [x, y]] of spools.entries()) {
    expect(spoolAt(x, y)).toBe(index);
    expect(dayAt(x, y)).toBe(-1);
  }
  for (let n = 0; n < 6; n++) {
    const y = 169 - 20 * n;
    expect(dayAt(135, y)).toBe(n);
    expect(spoolAt(135, y)).toBe(-1);
  }
  expect(dayAt(135, 49)).toBe(-1);
  expect(dayAt(135, 189)).toBe(-1);
});
it('retains only guided progress and refuses out of order, unknown and unsafe records', () => {
  const id = ids[0],
    s = start();
  expect(isMumsRoad(s)).toBe(true);
  expect(change(s, 'page', 2)).toBe(s);
  expect(change(s, 'write', 0)).toBe(s);
  expect(change(s, 'open', 'MUM-XYZ-99')).toBe(s);
  expect(change(s, 'sign', 1)).toBe(s);
  for (const val of [
    null,
    false,
    'mine',
    undefined,
    { v: 1, active: id },
    [],
    { ...s, attempt: 'text' },
    { ...s, active: 'MUM-OAS-7' },
  ])
    expect(isMumsRoad(val)).toBe(false);
  const r = { answers: [1, 0], at: 2, written: 1 };
  for (const val of [
    null,
    [],
    { ...r, answers: [2, 3] },
    { ...r, written: 2 },
    { ...r, at: 3 },
    { ...r, answers: [0.3, 1] },
    { ...r, note: 'text' },
    { ...r, answers: Array(13).fill(0) },
  ]) {
    expect(isMumsRoad({ ...s, records: { [id]: val } })).toBe(false);
  }
  expect(isMumsRoad({ ...s, records: { [id]: r } })).toBe(true);
  expect(read(null, { getItem: () => '{"v":2}' }).locked).toBe(true);
  expect(
    save(s, {
      setItem: () => {
        throw Error('unavailable');
      },
    })
  ).toBe(false);
  for (const boundManuscript of [true, false])
    for (const heardMumRoad of [true, false])
      expect(canEnter({ facts: { boundManuscript, heardMumRoad } })).toBe(
        boundManuscript && heardMumRoad
      );
});
it('replays all twelve turns in every available memory and preserves the other nights on reload', () => {
  const data = new Map();
  const storage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
  let s = start();
  expect(stories.map((x) => x.id)).toEqual(ids);
  for (const [done, story] of stories.entries()) {
    s = change(s, 'open', story.id);
    expect(sitting(s).answers).toEqual([]);
    if (story.id === 'MUM-CST-4') {
      expect(change(s, 'answer', 0)).toBe(s);
      s = change(s, 'invite');
    }
    let n = 0;
    for (let i = 0; i < 12; i++) {
      s = change(s, 'answer', i % 3);
      expect(isMumsRoad(s)).toBe(true);
      s = change(s, 'page', i + 1);
      expect(sitting(s).at).toBe(i + 1);
      if (i % 2) {
        expect(nextLine(sitting(s))).toBe(n);
        s = change(s, 'write', n);
        expect(written(sitting(s), n++)).toBe(true);
      }
      expect(save(s, storage)).toBe(true);
      expect(read(undefined, storage).state).toEqual(s);
    }
    expect(finished(s)).toBe(done + 1);
    expect(sitting(s).written).toBe(63);
    expect(
      boxes(s)
        .flat()
        .filter((x) => x === 2).length
    ).toBe(done + 1);
    const copy = copyText(story, sitting(s), 'My personal ending');
    expect(copy).toContain('My personal ending');
    expect(copy).toContain(story.body[0][3][0]);
    expect(copy).toContain(story.body[1][4][0]);
    expect(copy).not.toContain(story.body[2][4][0]);
    s = change(s, 'page', 1);
    s = change(s, 'answer', 0);
    expect(sitting(s).answers).toHaveLength(12);
    expect(finished(s)).toBe(done + 1);
  }
  expect(nextStory(s)).toBeUndefined();
  expect([...data.values()].join('')).not.toContain('My personal ending');
  expect([...data.values()].join('').length).toBeLessThan(16384);
});
it('allows omitted marks while rejecting wrong vowels, ordered duplicates and a word too many', () => {
  expect(comparison('وَصَلْتَ', 'وَصَلْتِ')).toBe(0);
  expect(comparison('وصلت', 'وَصَلْتِ')).toBe(-1);
  expect(comparison('وَصَلْتُ', 'وَصَلْتِ')).toBe(0);
  for (const story of stories) {
    expect(new Set(route(story)).size).toBe(story.board.length);
    for (const [ar, transcription, meaning] of story.words)
      expect(guide(story, ar)).toEqual({ ar, say: transcription, en: meaning });
    for (const [, , , a, b] of story.body) {
      for (const [ar] of [a, b]) {
        expect(comparison(plainQuestion(ar), ar), story.id + ' ' + ar).toBe(-1);
      }
    }
    for (let n = 0; n < 6; n++) {
      const model = script(story, n)[0];
      const row = tiles(model)
        .sort((a, b) => a.i - b.i)
        .map((x) => x.word)
        .join(' ');
      expect(comparison(row, model)).toBe(-1);
      expect(comparison(model.replace(/[\u064b-\u0652\u0670]/gu, ''), model)).toBe(-1);
      expect(comparison(row + ' ' + row, model)).toBeGreaterThan(1);
    }
  }
});

it('keeps fingers on checks, allows fast straight strokes, counts out thread and unpicks back to a bend', () => {
  for (let i = 0; i < 35; i++) expect(cell(...spot(i))).toBe(i);
  expect(cell(19, 15)).toBe(-1);
  expect(cell(300, 15)).toBe(-1);
  expect(cell(90, 212)).toBe(-1);
  const route = stitch([24], 21, 4).path;
  expect(route).toEqual([24, 23, 22, 21]);
  const turn = stitch(route, 14, 4).path;
  expect(turn).toEqual(games['MUM-MKT-6'].rounds[0][1]);
  expect(stitch(turn, 7, 4).path).toEqual(turn);
  expect(stitch(route, 20, 4).path).toEqual(route);
  expect(stitch(route, 24, 4).path).toEqual([24]);
  expect(stitch([24, 23, 16, 17], 24, 9).note).toContain('crosses');
  expect(stitch([24, 23, 16, 17], 21, 9).note).toContain('corner');
});
it('preserves the physical findings using either pan and a small date worth two units', () => {
  const game = games['MUM-MKT-3'];
  expect(
    game.rounds.map(([, i, j, n]) => Math.sign(game.measures[i] + 2 * n - game.measures[j]))
  ).toEqual([0, -1, 1, -1, 0]);
});
