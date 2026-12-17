import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { WORLDS } from '../atlas.js';
import { ids, choices, limits, empty, ready, key, isEpisodes, done } from './archive.js';
import { page, step, write, read, available } from './walk.js';
import { stories } from './stories/index.js';
import { targets, sceneState } from './actions.js';
import { gardensAt } from '../vault/glasshouse/doors.js';
import { stops, stopAt } from '../story/activities.js';

const full = { facts: { boundManuscript: true } };
const store = () => {
  const data = new Map();
  return { setItem: (k, v) => data.set(k, v), getItem: (k) => data.get(k) ?? null };
};
function play(s, last = false) {
  let out = s,
    calls = 0;
  while (!done(out, out.active)) {
    if (++calls > 55) throw Error('Stuck at ' + JSON.stringify(out));
    const p = page(out),
      { stage, turn, action, id, story, at, route } = p;
    const scene = sceneState(story, route, at, stage);
    const buttons = targets(id, at, scene, action);
    const working = action && !action.ready;
    for (const [i, [x, y, w, h]] of buttons.entries()) {
      expect(x >= 0 && y >= 0 && x + w <= 320 && y + h <= 192).toBe(true);
      expect(working ? action.items[i] : p.answers[i]).toBeTruthy();
    }
    let next;
    if (working) {
      expect(stage).toBeLessThanOrEqual(limits[id][at]);
      expect(step(out, turn.kind, 0)).toBe(out);
      const index = action.mask
        ? action.items.findIndex((_, i) => !(stage & (1 << i)))
        : action.choose && last
          ? 1
          : action.next;
      next = step(out, 'item', index);
    } else if (turn.kind === 'talk') {
      const possible = p.answers.flatMap((a, i) => (a.ok ? [i] : []));
      p.answers.forEach((a, i) => {
        if (!a.ok) expect(step(out, 'talk', i)).toBe(out);
      });
      next = step(out, 'talk', possible[last ? possible.length - 1 : 0]);
    } else if (turn.kind === 'paper') next = step(out, 'paper');
    else {
      expect(step(out, 'line', 'private')).toBe(out);
      next = step(out, 'line', turn.text[0]);
    }
    expect(next).not.toBe(out);
    expect(isEpisodes(next), JSON.stringify(next)).toBe(true);
    out = next;
  }
  return out;
}
it('recognises the delivered loaf and never reveals a locked story on load', () => {
  const first = { facts: { delivered: true } };
  expect(ready({ facts: { errand: true } })).toBe(false);
  expect(ids.filter((id) => available(first, empty(), id))).toEqual(['STO-OAS-1']);
  const s = { ...empty(), active: 'MAS-OAS' };
  const db = store();
  expect(write(s, db)).toBe(true);
  expect(read(first, 'MAS-OAS', db).s.active).toBe(ids[0]);
  db.setItem(key, 'unexpected');
  expect(read(first, null, db).locked).toBe(true);
  expect(
    read(full, null, {
      getItem: () => {
        throw Error();
      },
    }).locked
  ).toBe(true);
  expect(write(s, {})).toBe(false);
});
it('checks publication, invitation, atlas, stage and save bounds for every room', () => {
  expect(ids).toEqual(stories.map((e) => e.id));
  for (const s of stories) {
    const { id, turns, place, object, chapter, i, master } = s;
    expect(stopAt(place, object)).toEqual({ id: 'episodes', entry: id, label: s.label });
    expect(stops.filter(([p, o]) => p === place && o === object)).toHaveLength(1);
    expect(gardensAt.some(([p, o]) => p === place && o === object)).toBe(false);
    const file = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json'));
    expect(file.looks.find((e) => e.name === object)?.squares?.length).toBeGreaterThan(0);
    expect(WORLDS[chapter].districts[master ? 5 : i].places).toContain(place);
    expect(
      turns.map((t) => (t.kind === 'talk' ? t.answers.filter((a) => a.ok).length : 1)).join('')
    ).toBe(choices[id]);
    expect(turns.filter((t) => t.kind === 'talk').length).toBeGreaterThanOrEqual(master ? 15 : 10);
    for (const t of turns) expect(t.text.every(Boolean)).toBe(true);
  }
});
it.each(ids)('plays each route and the last valid alternatives in %s', (id) => {
  const s = step(empty(), 'go', id, full);
  for (const last of [false, true]) {
    const result = play(s, last),
      db = store();
    expect(write(result, db)).toBe(true);
    expect(read(full, id, db).s).toEqual(result);
    expect(step(result, 'talk', 0)).toBe(result);
    expect(JSON.stringify(result)).not.toMatch(/\p{Script=Arabic}/u);
  }
});
it('a missing basket prompts an admission, with no change to the road', () => {
  const id = 'STO-OAS-2',
    s = { ...empty(), active: id, records: { [id]: { route: '00000010', stage: 0 } } };
  expect(page(s).answers[0].text[1]).toBe('I counted wrong.');
  expect(isEpisodes(s)).toBe(true);
});
it('the tallies survive an interruption or a recount and cannot skip a basket', () => {
  const id = 'STO-OAS-2',
    s = { ...empty(), active: id, records: { [id]: { route: '100', stage: 0 } } };
  const partial = step(step(s, 'item', 6), 'item', 0);
  const db = store();
  expect(write(partial, db)).toBe(true);
  const next = read(full, id, db).s;
  expect(page(next).stage).toBe(65);
  expect(page(step(next, 'item', 6)).stage).toBe(1);
  expect(step(next, 'talk', 0)).toBe(next);
});
it('adds six stories to the final practice without awarding a main trial', () => {
  const o = { facts: { delivered: true, caravanPassed: true } };
  let s = empty();
  for (const w of WORLDS[0].districts) o.facts[w.fact] = true;
  for (const id of ids.slice(0, 6)) {
    expect(available(o, s, 'MAS-OAS')).toBe(false);
    s = play(step(s, 'go', id, o));
  }
  expect(available(o, s, 'MAS-OAS')).toBe(true);
  expect(o.facts.oasisMasterPassed).toBeUndefined();
});
