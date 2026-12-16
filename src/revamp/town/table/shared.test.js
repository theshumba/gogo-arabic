import { it, expect } from 'vitest';
import { neighbours, initial, nextDay } from '../town.js';
import { WORDS } from '../../../data/opening/learning.js';
import { decodeHousehold, joinHousehold } from '../../household/ledger.js';
import { page, ask, respond, remember, choices } from './table.js';
import { together, themeOf, themes, authors } from './subjects.js';
import { voice } from './voices.js';
import {
  startPage,
  draft,
  suggestions,
  bind,
  attach,
  releasePage,
  bound,
  shelf,
  signature,
} from './shared.js';
const write = (s, id) => remember(respond(ask({ ...s, id }), id % 2), voice(neighbours[id]).word);
it('can pair each of the 500 residents with a choice of different lanes and two distinct Arabic words', () => {
  expect(themes.length).toBe(25);
  expect(new Set(themes.map((t) => t.art)).size).toBe(25);
  expect(authors.flat()).toHaveLength(neighbours.length);
  const shares = new Set();
  for (const p of neighbours) {
    const members = together(p.id);
    const theme = themeOf(p);
    expect(members.length).toBeGreaterThan(1);
    const own = voice(p).word;
    for (const n of members) {
      shares.add([p.id, n.id].sort((a, b) => a - b).join('-'));
      const other = voice(n).word;
      if (theme !== themeOf(n) || p.lane === n.lane || WORDS[own].ar === WORDS[other].ar)
        throw Error('Ambiguous pair ' + p.name + ' ' + n.name);
      for (const side of [0, 1]) {
        const deck = choices(p.id, side ? other : own, side + 1, [side ? own : other]);
        if (new Set(deck.map((w) => WORDS[w].ar)).size !== 3)
          throw Error('Indistinguishable labels');
      }
    }
  }
  expect(shares.size).toBeGreaterThan(3000);
});
it('can host a two-voice story in either order, stopping to visit the other person and no duplicated points', () => {
  for (const p of neighbours) {
    const s = write(initial(), p.id);
    const friend = suggestions(s)[0];
    const f = voice(friend).word,
      w = voice(p).word;
    const invitation = startPage(s, friend.id);
    expect(draft(invitation).stage).toBe('call');
    expect(startPage(invitation, friend.id)).toBe(invitation);
    expect(attach(invitation, 0, w)).toBe(invitation);
    expect(bind(invitation, 0)).toBe(invitation);
    expect(signature(invitation, friend.id)).toContain(p.name);
    const next = write(nextDay(invitation), friend.id);
    const editable = JSON.parse(JSON.stringify(next));
    expect(draft(editable).stage).toBe('label');
    expect(attach(editable, 1, w)).toBe(editable);
    expect(attach(editable, 0, f)).toBe(editable);
    const outside = { ...editable, id: (p.id + 10) % 500 };
    if (outside.id !== friend.id) expect(attach(outside, 0, w)).toBe(outside);
    for (const side of [0, 1]) {
      const one = attach(editable, side, side ? f : w);
      expect(bind(one, 0)).toBe(one);
      expect(attach(one, side, side ? f : w)).toBe(one);
      const both = attach(one, 1 - side, side ? w : f);
      expect(draft(both).stage).toBe('order');
      const done = bind(both, side);
      expect(bound(done, p.id).first).toBe(side);
      expect(bound(done, p.id).partner).toBe(friend.id);
      expect(draft(done)).toBeNull();
      expect(bind(done, side)).toBe(done);
      expect(startPage(done, p.id)).toBe(done);
      expect(done.friends[p.id].points).toBe(3);
      expect(done.friends[friend.id].points).toBe(3);
      expect(shelf(done)).toHaveLength(1);
      expect(done.coins).toBe(s.coins);
      expect(done.inventory).toEqual(s.inventory);
      expect(signature(done, p.id)).toContain(friend.name);
    }
    const pause = releasePage(editable);
    expect(draft(pause)).toBeNull();
    expect(page(pause, p.id)).toEqual(page(editable, p.id));
    expect(editable).toEqual(next);
  }
}, 30000);
it('protects unrelated data and respects the shared household dates after closing the book', () => {
  const s = write(initial(), 0);
  const { id } = suggestions(s)[0];
  const top = write(startPage(s, id), id);
  const done = bind(
    attach(attach(top, 0, voice(neighbours[0]).word), 1, voice(neighbours[id]).word),
    1
  );
  const ledger = joinHousehold(null, done);
  const after = decodeHousehold(JSON.parse(JSON.stringify(ledger)));
  expect(shelf(after.town)).toEqual(shelf(done));
  const broken = {
    ...done,
    civic: {
      ...done.civic,
      folio: { editor: -5, partner: 500 },
      folios: { 0: { partner: 0, first: 1, day: 0 }, 493: { partner: 10, first: 1, day: 50 } },
    },
  };
  expect(draft(broken)).toBeNull();
  expect(shelf(broken)).toEqual([]);
});

it('leaves a partner for even the last editor and avoids mirrored copies in an entire 500-page town', () => {
  const marked = neighbours.reduce((s, p) => write(s, p.id), initial());
  const all = new Set();
  for (const p of neighbours) {
    const options = suggestions(marked, p.id);
    expect(options.length).toBeGreaterThanOrEqual(2);
    for (const q of options) all.add([p.id, q.id].sort((a, b) => a - b).join('-'));
  }
  expect(all.size).toBe(3888);
  for (const direction of [0, 1]) {
    let book = marked;
    for (const p of direction ? [...neighbours].reverse() : neighbours) {
      const id = p.id;
      const other = suggestions(book, id).at(direction ? -1 : 0);
      expect(other, p.name).toBeTruthy();
      const active = startPage({ ...book, id }, other.id);
      const withFirst = attach(active, 0, voice(p).word);
      book = bind(attach(withFirst, 1, voice(other).word), direction);
    }
    const pages = shelf(book);
    expect(pages.length).toBe(500);
    expect(
      new Set(pages.map((f) => [f.editor, f.partner].sort((a, b) => a - b).join('-'))).size
    ).toBe(500);
  }
}, 20000);
