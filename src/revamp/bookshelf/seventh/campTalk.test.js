import { it, expect } from 'vitest';
import { moments } from './campTalk.js';
import { openings } from './campArt.js';
import { seat, invite, invitationLine, voices, cardKey, widadId } from '../campCard.js';
import { openVolume, titleById } from '../volumes.js';
import { bookshelfKey } from '../progress.js';
import { choicesAt } from '../../story/offers.js';
import { CAMP_STORY } from '../../story/camp.js';
import { panelFor } from '../../shell/panels/index.js';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';
function paper() {
  const rows = new Map();
  return { getItem: (k) => rows.get(k) ?? null, setItem: (k, s) => rows.set(k, s) };
}
const here = { facts: { errand: true } };
const burhan = CAMP_STORY['record-tent'].talk.burhan;
it('visits each painted opening and changes the reply in each of the twenty-one conversations', async () => {
  const t = await openVolume(titleById.get(widadId));
  expect(t.moments).toBe(moments);
  expect(t.find.drawer).toBe(0);
  expect(typeof t.paintLeaves).toBe('function');
  expect(t.chapters.map((c) => c.picture)).toEqual(openings.flatMap((v) => Array(4).fill(v)));
  const keys = Object.keys(moments).map(Number);
  expect(keys).toEqual([3, 7, 11, 13, 19, 23, 27]);
  const lines = [],
    seen = new Set();
  const add = ({ ar, en }) => {
    expect(en).toBeTruthy();
    expect(ar).toBeTruthy();
    expect(seen.has(ar), ar).toBe(false);
    seen.add(ar);
    lines.push({ text: ar, id: lines.length });
  };
  for (const k of keys) {
    const m = moments[k];
    expect(m.title).toBeTruthy();
    expect(m.who).toBeTruthy();
    add(m.opening);
    expect(m.turns.length).toBe(3);
    for (const turn of m.turns) {
      add(turn);
      add(turn.reply);
      expect(turn.after.length).toBeGreaterThan(18);
    }
  }
  for (const v of voices) {
    add(v);
    if (v.word !== '…') add({ ar: v.word, en: v.name });
  }
  expect([...Object.values(checkHarakat(lines)).flat(), ...checkMechanical(lines)]).toEqual([]);
});
it('invites the reader from the writing table, and keeps the mark and the district lesson independent', () => {
  const disk = paper();
  const table = (o) => choicesAt('record-tent', 'writing table', o, panelFor, disk);
  expect(table({ facts: {} })).toEqual([]);
  expect(table({ ...here, trial: { status: 'active' } })).toEqual([]);
  expect(table(here)).toContainEqual({
    id: 'bookshelf',
    entry: widadId,
    label: 'Widad’s hidden book',
  });
  for (const n of [0, 1, 2]) {
    disk.setItem(
      bookshelfKey,
      JSON.stringify({ last: widadId, marks: { [widadId]: [11, n, 0, 0] } })
    );
    expect(table(here).find((t) => t.id === 'bookshelf').label).toBe(
      n ? 'Widad’s last word' : 'Back to Widad’s table'
    );
  }
  expect(seat(disk)).toBe(0);
  expect(burhan(here, disk)).toBe(null);
  const steps = Object.fromEntries([0, 1, 2].map((n) => ['step:campStories:' + n, true]));
  const learning = { facts: steps };
  const original = burhan(learning, disk);
  expect(original.some((p) => p.kind === 'lesson')).toBe(true);
  for (const n of [1, 2, 3, 4]) {
    expect(invite(n - 1, n, disk)).toBe(true);
    expect(seat(disk)).toBe(n);
    expect(burhan(learning, disk).map((p) => p.kind)).toEqual(original.map((p) => p.kind));
    expect(burhan(here, disk).at(-1)).toMatchObject({ en: voices[n - 1].en, ar: voices[n - 1].ar });
    const both = burhan({ facts: { ...steps, 'step:campStories:3': true } }, disk);
    expect(both).toHaveLength(2);
    expect(both[0].en).toContain('corrected');
    expect(both[1].en).toBe(voices[n - 1].en);
    expect(burhan({ ...here, trial: { status: 'active' } }, disk)).toBeNull();
  }
});
it('distinguishes a blank card from a missing one and rejects old tabs or damaged, inaccessible storage', () => {
  const d = paper();
  expect(invite(0, 4, d)).toBe(true);
  expect(invite(0, 2, d)).toBe(false);
  for (const bad of [0, 5, 3.1, NaN, null, false, [], {}, '1'])
    expect(invite(4, bad, d)).toBe(false);
  expect(seat(d)).toBe(4);
  d.setItem(cardKey, 'not a choice');
  expect(seat(d)).toBe(0);
  expect(invite(0, 1, d)).toBe(false);
  expect(d.getItem(cardKey)).toBe('not a choice');
  expect(seat({})).toBe(0);
  expect(invite(0, 1, {})).toBe(false);
});

it('matches tomorrow’s verb to the invited teller and keeps an open ending for a blank', () => {
  expect(invitationLine(1).ar).toBe('وَفِي الْغَدِ سَيَرْوِي الْحِكَايَةَ زَيْدٌ.');
  expect(invitationLine(2).ar).toBe('وَفِي الْغَدِ سَتَرْوِي الْحِكَايَةَ مَهَا.');
  expect(invitationLine(3).ar).toBe('وَفِي الْغَدِ سَتَرْوِي الْحِكَايَةَ حَنَانُ.');
  expect(invitationLine(4)).toEqual(invitationLine(0));
  expect(invitationLine(4).ar.endsWith('…')).toBe(true);
});
