import { describe, it, expect } from 'vitest';
import { teaGame, teaHint, swap, teaCards, traditions, corners } from './tea.js';
import { WORDS } from '../../data/opening/learning.js';
import { normalizeTown } from '../household/ledger.js';
import { greeting, planFor, seasonalLine } from './conversation.js';
import { recollection } from './society.js';
import { initial, neighbours, wares, nextDay } from './town.js';
import { portrait } from './portraits.js';
import { roomFor, arrival, roomPath, beside, roomFacing, roomDirection } from './roomGrid.js';
import {
  studioAction,
  studioStory,
  roomGuide,
  activity,
  friendsToInvite,
  guestNote,
} from './resident.js';
import { challenge, runWork, nudge, solveWork } from './handwork.js';
import {
  calendar,
  attend,
  attendedToday,
  festivalEntry,
  festivalChoices,
  trace,
  trail,
  trails,
} from './festival.js';
import { townMap, path } from './lane.js';

const load = (s) => normalizeTown(JSON.parse(JSON.stringify(s)));
const near = (s, key) => roomPath(roomFor(s), arrival, key).at(-1) ?? arrival;
const act = (s, key, kind, options = {}) => studioAction(s, near(s, key), { kind, ...options });
describe('Inside the workrooms', () => {
  it('has a personal visit for every resident across all shifts and intact dictionary links', () => {
    const stories = neighbours.map(portrait);
    for (const field of ['errand', 'clue', 'letter'])
      expect(new Set(stories.map((o) => o[field]).filter(Boolean)).size).toBe(500);
    const layouts = new Set(),
      terms = new Set();
    for (const { id } of neighbours) {
      const s = { ...initial(), id };
      expect([0, 1, 2].map((t) => activity(s, id, t))).toContain(stories[id].errand);
      for (const period of [0, 1, 2]) {
        const room = roomFor({ ...s, period });
        expect(room.byKey[stories[id].target]).toBeDefined();
        for (const node of room.nodes) if (node.word) terms.add(node.word);
        const key = [period, room.plan, room.reverse].join('/');
        if (layouts.has(key)) continue;
        layouts.add(key);
        for (const node of room.nodes) {
          const route = roomPath(room, arrival, node.key);
          expect(route, key + '/' + node.key).not.toBeNull();
          const dest = route.at(-1) ?? arrival;
          expect(beside(room, node.key, dest)).toBe(true);
          expect(roomFacing(room, dest, roomDirection(room, dest, node.key))).toBe(node.key);
        }
      }
    }
    expect(layouts.size).toBe(24);
    for (const term of terms) expect(WORDS[term]?.tr, term).toBeTruthy();
  });
  it('preserves each first conversation and changes the next visit with the season and shared work', () => {
    for (const person of neighbours) {
      const s = { ...initial(), id: person.id };
      expect(greeting(s, person.id)).toBe(recollection(s, person.id));
      expect(new Set([0, 7, 14, 21].map((day) => seasonalLine({ ...s, day }, s.id))).size).toBe(4);
      expect([0, 1, 2].map((t) => planFor(s, s.id, t))).toContain(portrait(person).errand);
    }
    const s = act(initial(), 'host', 'talk');
    const found = act(s, roomGuide(s), 'find');
    const made = act(found, 'bench', 'make', { moves: [0, 2], choice: 1 });
    expect(planFor(made, 0, 1)).toContain('letter');
    const later = nextDay(made);
    expect(greeting(later, 0)).toContain('letter box');
    expect(greeting(act(later, 'post', 'read'), 0)).toBe(portrait(neighbours[0]).letter);
  });
  it('every bench can be solved, replayed and hinted from its actual starting state', () => {
    let longest = 0;
    for (const person of neighbours) {
      const game = challenge(person),
        moves = solveWork(game);
      expect(WORDS[game.word]?.ar, game.word).toBeTruthy();
      expect(moves?.length, person.name).toBeGreaterThan(0);
      longest = Math.max(longest, moves.length);
      expect(game.solved(runWork(game, moves))).toBe(true);
      expect(nudge(game)).toBe(moves[0]);
      expect(runWork(game, [...moves, 0])).toBeNull();
    }
    expect(longest).toBeLessThanOrEqual(32);
  });
  it('requires a conversation, the matching object, genuine bench moves and a later visit for a return gift', () => {
    for (const choice of [0, 1]) {
      const s = initial(),
        { caller } = roomFor(s),
        host = neighbours[s.id];
      const clue = portrait(host).target;
      expect(act(s, clue, 'find')).toBe(s);
      const spoken = act(s, roomGuide(s), 'talk');
      expect(roomGuide(spoken)).toBe(clue);
      expect(studioAction(spoken, arrival, { kind: 'find' })).toBe(spoken);
      const found = load(act(spoken, clue, 'find'));
      expect(roomGuide(found)).toBe('bench');
      expect(act(found, clue, 'find')).toBe(found);
      for (const moves of [undefined, [-1], [], [1], Array(99).fill(1)])
        expect(act(found, 'bench', 'make', { moves, choice })).toBe(found);
      const worked = load(act(found, 'bench', 'make', { moves: [0, 2], choice }));
      expect(studioStory(worked).solved).toBe(true);
      expect(act(worked, 'post', 'read')).toBe(worked);
      expect(!!guestNote(worked, caller)).toBe(choice === 1);
      const later = nextDay(worked);
      expect(roomGuide(later)).toBe('post');
      const read = load(act(later, 'post', 'read'));
      expect(read.inventory[host.like]).toBe(s.inventory[host.like] + (1 - choice));
      expect(studioStory(read).read).toBe(true);
      expect(act(read, 'post', 'read')).toBe(read);
    }
  });
  it('puts the invited visitor at the table and remembers hospitality on both sides', () => {
    const s = act(initial(), 'host', 'talk');
    const guest = friendsToInvite(s).find((n) => n !== roomFor(s).caller);
    expect(act(s, 'table', 'invite', { guest: s.id })).toBe(s);
    const room = load(act(s, 'table', 'invite', { guest }));
    expect(roomFor(room).caller).toBe(guest);
    const word = wares[neighbours[guest].like];
    expect(act(room, 'table', 'serve', { word: 'missing' })).toBe(room);
    const shared = load(act(room, 'table', 'serve', { word }));
    expect(studioStory(shared).saved.shared).toBe(guest);
    expect(studioStory(shared, guest).saved.host).toBe(s.id);
    expect(act(shared, 'table', 'serve', { word })).toBe(shared);
    const tomorrow = nextDay(shared);
    expect(act(tomorrow, 'table', 'serve', { word })).not.toBe(tomorrow);
  });
});
describe('After tea', () => {
  it('lets every home pack a solvable tray, even when two neighbours like the same thing', () => {
    for (const word of corners.flat()) expect(WORDS[word]?.ar, word).toBeTruthy();
    for (const person of neighbours) {
      const s = act({ ...initial(), id: person.id }, 'host', 'talk');
      const guest = roomFor(s).caller,
        word = wares[neighbours[guest].like];
      const shared = act(s, 'table', 'serve', { word });
      const game = teaGame(shared);
      for (const id of game.goal) expect(WORDS[id]?.tr, id).toBeTruthy();
      expect(new Set(game.goal).size).toBe(4);
      let board = game.start;
      expect(act(shared, 'table', 'pack', { board })).toBe(shared);
      for (let i = 0; i < 3; i++) {
        const hint = teaHint(game, board);
        if (!hint) break;
        board = swap(board, ...hint);
      }
      expect(board).toEqual(game.goal);
      expect(act(shared, 'seat', 'pack', { board })).toBe(shared);
      const packed = load(act(shared, 'table', 'pack', { board }));
      expect(teaCards(packed)[0].title).toBe(traditions[person.lane].title);
      expect(guestNote(packed, guest)).toContain(traditions[person.lane].title);
      expect(act(packed, 'table', 'pack', { board })).toBe(packed);
    }
  });
});
describe('Street calendar', () => {
  it('has 28 dated events spread across all lanes, each a walk away, with one reward per date', () => {
    expect(new Set(calendar.map((e) => e.title)).size).toBe(28);
    expect(new Set(calendar.map((e) => e.lane)).size).toBe(25);
    expect(new Set(calendar.map((e) => e.host)).size).toBe(28);
    let s = initial();
    for (const event of calendar) {
      s = festivalEntry(s);
      const map = townMap(s),
        start = s.civic.last.pos;
      const route = path(map, start, map.byKey[event.key]);
      expect(route?.length, event.title).toBeGreaterThan(0);
      const pos = route.at(-1);
      expect(festivalChoices(s)).toContain(event.word);
      for (const word of festivalChoices(s)) expect(WORDS[word]?.ar, word).toBeTruthy();
      expect(attend(s, pos, 'wrong')).toBe(s);
      expect(attend(s, start, event.word)).toBe(s);
      const after = load(attend(s, pos, event.word));
      expect(attendedToday(after)).toBe(true);
      expect(attend(after, pos, event.word)).toBe(after);
      s = nextDay(after);
    }
    expect(trails(s)).toHaveLength(4);
    expect(attendedToday(s)).toBe(false);
    for (const story of trails(s)) {
      s = { ...s, id: story.host };
      for (const [key] of story.steps) {
        expect(trace(s, story.season, arrival)).toBe(s);
        s = load(trace(s, story.season, near(s, key)));
      }
      expect(trail(s, story.season).done).toBe(true);
    }
    const repeat = festivalEntry(s),
      map = townMap(repeat);
    const pos = path(map, repeat.civic.last.pos, map.byKey[calendar[0].key]).at(-1);
    const again = attend(repeat, pos, calendar[0].word);
    expect(again.coins).toBe(initial().coins + 29 * 4);
    expect(trails(again).every((t) => t.done)).toBe(true);
  });
});
