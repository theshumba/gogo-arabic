// Club cups are local races. Stewardship only changes when a race finishes.
import { mix, worlds } from '../expedition/routes.js';
import { neighbours } from '../town/town.js';
import { tile, xy, path, facing, stride } from './works.js';

export const clubs = [
  { name: 'Copper Quay', colour: 'amber', perk: 'Boosts carry you an extra square.' },
  { name: 'Blue Sails', colour: 'blue', perk: 'Boosts recharge two beats sooner.' },
  { name: 'Olive Grove', colour: 'green', perk: 'A correct signal sets your next boost ready.' },
];
export const circuits = [
  {
    name: 'Harbours',
    kind: 'harbour',
    ride: 'Sail',
    words: ['qil', 'madd', 'qarib', 'shati', 'safina'],
    clue: 'The current pushes sideways every fourth beat. Brace with C, or let it carry you.',
  },
  {
    name: 'Sky lanes',
    kind: 'sky lane',
    ride: 'Glide',
    words: ['samaa', 'rih', 'ishara', 'masar', 'alam'],
    clue: 'The wind carries you two squares every fifth beat. A boost rides above it.',
  },
  {
    name: 'Outposts',
    kind: 'outpost',
    ride: 'Run',
    words: ['maabar', 'alam', 'habl', 'misbah', 'masar'],
    clue: 'Pass through striped gates when they glow green. Red gates close for two beats.',
  },
];
export const wards = Array.from({ length: 18 }, (_, id) => {
  const name = worlds[240 + id].name + ' ' + circuits[id % 3].kind;
  const seed = mix(1451 + id * 241);
  return { name, id, kind: id % 3, seed, rival: seed % neighbours.length };
});
export const freshCup = () => ({
  member: null,
  index: 0,
  owners: wards.map((w) => (w.id + Math.floor(w.id / 3)) % 3),
  pace: 0,
  race: null,
  wins: 0,
  records: {},
  meets: 0,
});
const clubId = (n) => Number.isInteger(n) && !!clubs[n];
export function readCup(value) {
  const cup = value ?? freshCup();
  if (
    !wards[cup.index] ||
    !Number.isInteger(cup.index) ||
    !(cup.member === null || clubId(cup.member)) ||
    !Array.isArray(cup.owners) ||
    cup.owners.length !== wards.length ||
    !cup.owners.every(clubId) ||
    !Number.isSafeInteger(cup.meets) ||
    !Number.isSafeInteger(cup.wins) ||
    !cup.records ||
    typeof cup.records !== 'object'
  )
    return freshCup();
  const r = cup.race;
  if (
    r &&
    (!clubId(cup.member) ||
      cup.index !== r.id ||
      cup.member !== r.club ||
      !Number.isSafeInteger(r.beats) ||
      typeof r.done !== 'string' ||
      typeof r.prompt !== 'string' ||
      !clubId(r.club) ||
      !clubId(r.rival) ||
      !r.player ||
      !r.bot ||
      [r.player, r.bot].some(
        (p) =>
          !Object.hasOwn(stride, p.dir) ||
          !course(r.id).open.has(p.prev) ||
          !course(r.id).open.has(p.pos) ||
          !Number.isInteger(p.score) ||
          p.score < 0 ||
          p.score > 3
      ))
  )
    return { ...cup, race: null };
  return cup;
}
export function join(cup, id) {
  if (cup.race || cup.member != null || !clubId(id)) return cup;
  return { ...cup, member: id };
}
export const resign = (cup) => ({ ...cup, member: null, race: null });
export const selectWard = (cup, id) =>
  cup.race || !Number.isInteger(id) || !wards[id] ? cup : { ...cup, index: id };
export const mirror = (p) => {
  const [x, y] = xy(p);
  return tile(26 - x, y);
};
const courses = new Map();
export function course(id) {
  if (courses.has(id)) return courses.get(id);
  const w = wards[id],
    seed = w.seed,
    kind = w.kind;
  // Mirror the sides for an equal start and approach to the shared finish.
  const goals = [tile(3 + (seed % 6), 4), tile(10 + (seed % 2), 11 + (seed % 3)), tile(13, 5)];
  const open = new Set(),
    stones = [],
    gates = [];
  for (let y = 2; y <= 14; y++)
    for (let x = 1; x <= 25; x++) {
      const p = tile(x, y),
        px = Math.min(x, 26 - x);
      const fence = [6, 9, 12].includes(px) && ![4, 8, 13].includes(y);
      const ridge = [6, 10].includes(y) && ![2, 7, 10, 13].includes(px);
      const n = mix(seed + tile(px, y));
      const protectedLine = px === 3 || px >= 10 || [4, 8, 13].includes(y);
      if (!protectedLine && ((fence && n % 5 > 0) || ridge || n % 9 === 0)) stones.push(p);
      else {
        open.add(p);
        if (
          kind === 2 &&
          ((y === 7 && px <= 8) || (px === 9 && [4, 8, 13].includes(y)) || (y === 9 && px >= 10))
        )
          gates.push(p);
      }
    }
  const result = { open, stones, gates, goals, seed, kind };
  courses.set(id, result);
  return result;
}
export function firstHeat(cup) {
  const w = wards[cup.index],
    club = cup.member,
    owner = cup.owners[w.id];
  const rival = club === owner ? (owner + 1 + (cup.meets % 2)) % 3 : owner;
  const runner = (pos) => ({ pos, prev: pos, dir: 'up', score: 0, boost: 0 });
  return {
    id: w.id,
    club,
    rival,
    pace: cup.pace === 1 ? 1 : 0,
    player: runner(tile(3, 13)),
    bot: runner(tile(23, 13)),
    beats: 0,
    correct: 0,
    slips: 0,
    done: '',
    prompt: 'Follow the gold pennant. The other club starts on the right.',
  };
}
export function startRace(cup) {
  if (cup.race || !clubId(cup.member)) return cup;
  return { ...cup, race: firstHeat(cup) };
}
export function weather(r) {
  const w = wards[r.id],
    gust = w.kind === 1,
    cycle = gust ? 5 : 4;
  const k = Math.floor(r.beats / cycle) + w.seed;
  const dir = gust ? ['up', 'left', 'down', 'right'][k % 4] : ['left', 'right'][k % 2];
  return {
    dir,
    distance: gust ? 2 : 1,
    remaining: cycle - (r.beats % cycle),
    red: (r.beats + w.seed) % 4 < 2,
  };
}
export function target(r, bot = false) {
  const n = (bot ? r.bot : r.player).score;
  const p = course(r.id).goals[Math.min(2, n)];
  return bot ? mirror(p) : p;
}
export const stationed = (r, bot = false) => target(r, bot) === (bot ? r.bot : r.player).pos;
export function question(r) {
  const site = wards[r.id],
    list = circuits[site.kind].words;
  const offset = site.seed + r.player.score;
  const id = list[offset % 5];
  const choices = Array.from(
    { length: 3 },
    (_, i) => list[(offset + ((i + (mix(offset) % 3)) % 3)) % 5]
  );
  return { id, choices };
}
export function steer(r, to = target(r), bot = false) {
  const map = course(r.id),
    p = bot ? r.bot : r.player;
  const route = path(map.open, p.pos, to);
  if (!route?.length) return 'rest';
  if (weather(r).red && map.gates.includes(route[0])) return 'rest';
  return facing(route[0] - p.pos);
}
function rivalTurn(r) {
  if (stationed(r, true)) return r.bot.wait >= (r.id < 12 ? 2 : 1) ? 'signal' : 'rest';
  const wait = r.pace ? [4, 6, 8][Math.floor(r.id / 6)] : 3;
  if ((r.beats + 1) % wait === 0) return 'rest';
  const p = r.bot,
    next = steer(r, target(r, true), true);
  const room = course(r.id);
  if (
    r.pace &&
    r.id >= 6 &&
    !p.boost &&
    p.dir === next &&
    path(room.open, p.pos, target(r, true))?.[1] === p.pos + 2 * stride[next]
  )
    return 'dash';
  if (room.kind === 0 && weather(r).remaining === 1) return 'guard';
  return next;
}
function pass(r, move, bot = false) {
  const runner = bot ? r.bot : r.player,
    club = bot ? r.rival : r.club;
  const p = { ...runner, prev: runner.pos, boost: Math.max(0, runner.boost - 1) };
  const map = course(r.id),
    wind = weather(r),
    goal = target(r, bot);
  const step = (direction) => {
    const next = p.pos + stride[direction];
    if (!map.open.has(next) || (wind.red && map.gates.includes(next))) return false;
    p.pos = next;
    return true;
  };
  if (stationed(r, bot)) {
    p.wait = (p.wait || 0) + 1;
    if (move === 'signal') {
      p.wait = 0;
      p.score++;
      if (club === 2) p.boost = 0;
    }
    return p;
  }
  if (move === 'dash') {
    p.boost = club === 1 ? 5 : 7;
    for (let i = 0; i < (club === 0 ? 4 : 3); i++) if (!step(p.dir) || p.pos === goal) break;
  } else if (Object.hasOwn(stride, move)) {
    p.dir = move;
    step(move);
  }
  if (map.kind !== 2 && wind.remaining === 1 && move !== 'guard' && move !== 'dash') {
    let direction = wind.dir;
    if (bot && ['left', 'right'].includes(direction))
      direction = direction === 'left' ? 'right' : 'left';
    for (let j = 0; j < wind.distance && p.pos !== goal; j++) if (!step(direction)) break;
  }
  return p;
}
export const limit = 96;
export function raceMove(cup, action) {
  const r = cup.race;
  if (!r || r.done || cup.member !== r.club) return cup;
  const here = stationed(r),
    ask = question(r);
  const answer = ['tap', 'press', 'guard'].indexOf(action);
  if (here && answer < 0) return cup;
  if (
    !here &&
    !(
      Object.hasOwn(stride, action) ||
      action === 'rest' ||
      action === 'guard' ||
      (action === 'dash' && !r.player.boost)
    )
  )
    return cup;
  const correct = here && ask.id === ask.choices[answer];
  const player = pass(r, correct ? 'signal' : action),
    bot = pass(r, rivalTurn(r), true);
  const race = {
    ...r,
    player,
    bot,
    beats: r.beats + 1,
    correct: r.correct + Number(correct),
    slips: r.slips + Number(here && !correct),
  };
  race.prompt = correct
    ? 'Signal accepted. Follow the next pennant.'
    : here
      ? 'Try the signal again.'
      : stationed(race)
        ? 'Match the Arabic word to send your signal.'
        : action === 'guard'
          ? 'Holding your place.'
          : action === 'rest'
            ? 'Waiting one beat.'
            : r.player.pos === player.pos
              ? 'Path blocked. Try another direction.'
              : '';
  if (player.score === 3 || bot.score === 3 || race.beats >= limit) {
    const draw = player.score === bot.score,
      won = player.score > bot.score;
    race.done = draw ? 'Draw' : won ? 'Route secured' : 'Rival takes the route';
    const owners = cup.owners.map((v, i) => (i === r.id && !draw ? (won ? r.club : r.rival) : v));
    race.prompt = clubs[owners[r.id]].name + ' keep watch at ' + wards[r.id].name + '.';
    const records = { ...cup.records };
    const key = r.id + '/' + r.pace;
    if (won) records[key] = Math.min(records[key] ?? Infinity, race.beats);
    return { ...cup, owners, race, records, wins: cup.wins + Number(won), meets: cup.meets + 1 };
  }
  return { ...cup, race };
}
