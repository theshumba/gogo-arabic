import { tagged, recordSash, restoreCloth, available, setTable } from './pennant/season.js';
import { playRound, coach, clubId, rivalTeam } from './grounds/league.js';
import { cleanPassport, fixture, recordAway } from './grounds/away.js';
import { readBook, resultsBook } from './circuit/almanac.js';
import { validNote, weekRecord, validWeek } from './circuit/history.js';
import { standardise, validRules } from './circuit/rules.js';
import { signedDraft } from './circuit/draft.js';
import { openCourt, replay, tick, inPlay } from './arena.js';
import { athletes, settings, legal, editDraft, sideCount } from './athletes.js';
import { gameLength } from './court.js';
import { lanes as streets } from '../town/town.js';
import { courses } from './match.js';

export const badges = ['Good calls', 'Shared supplies', 'Great run', 'Steady support'];
export const seasonGames = 6;
export const club = (year, index) => streets[(year * 7 + index * 3) % streets.length] + ' Club';
export const newLeague = (runner = 0) => ({
  draft: settings(runner),
  active: null,
  played: 0,
  won: 0,
  ranking: 900,
  year: 0,
  week: 0,
  table: [],
  previous: [],
  saved: null,
  book: {},
  passport: {},
  sash: {},
  supper: setTable(),
  results: [],
  kudos: {},
  favourites: [],
});
const validFixture = (f) =>
  legal(f?.config) &&
  (f.config.pennant == null || tagged(f.config)) &&
  validRules(f.config) &&
  Number.isInteger(f.config.course) &&
  !!courses[f.config.course] &&
  Number.isInteger(f.config.season) &&
  f.config.season >= 0 &&
  f.config.season < 4 &&
  Number.isInteger(f.tick) &&
  f.tick >= 0 &&
  f.tick <= gameLength &&
  f.orders &&
  typeof f.orders === 'object' &&
  !Array.isArray(f.orders) &&
  Object.entries(f.orders).every(
    ([at, order]) =>
      Number.isInteger(Number(at)) &&
      Number(at) >= 0 &&
      Number(at) < f.tick &&
      order &&
      typeof order === 'object' &&
      Object.values(order).every((n) => Number.isInteger(n) || typeof n === 'boolean')
  );
export function readLeague(data, runner = 0) {
  const blank = newLeague(runner);
  if (!legal(data?.draft)) return blank;
  const state = {
    ...blank,
    ...data,
    book: readBook(data.book),
    passport: cleanPassport(data.passport),
    sash: restoreCloth(data.sash),
  };
  if (!validFixture(state.active) || state.active.tick >= gameLength) state.active = null;
  state.supper = setTable(data.supper, state.sash);
  const tag = state.active?.config?.pennant;
  if (
    tag != null &&
    (!available(state.sash, tag) || state.sash[tag]?.choice !== state.active.config.agreement)
  )
    state.active = null;
  if (!Array.isArray(state.results)) state.results = [];
  if (!state.kudos || typeof state.kudos !== 'object' || Array.isArray(state.kudos))
    state.kudos = {};
  state.kudos = Object.fromEntries(
    Object.entries(state.kudos).filter(
      ([id, count]) => athletes[Number(id)] && Number.isInteger(count) && count > 0
    )
  );
  function restoreTape(r) {
    if (
      !validFixture(r) ||
      r.tick !== gameLength ||
      !Array.isArray(r.score) ||
      r.score.length !== r.config.picks.length / sideCount(r.config.format) ||
      !r.score.every(Number.isInteger) ||
      !r.result ||
      (r.result.winner != null && !Number.isInteger(r.result.winner))
    )
      return null;
    const notes = Array.isArray(r.notes)
      ? r.notes.filter((m) => validNote(m) && r.config.picks.includes(m.id)).slice(0, 8)
      : [];
    return { ...r, notes };
  }
  state.results = state.results.map(restoreTape).filter(Boolean).slice(0, 5);
  state.saved = restoreTape(state.saved);
  if (
    !Number.isInteger(state.ranking) ||
    !Number.isInteger(state.played) ||
    !Number.isInteger(state.won) ||
    state.year < 0 ||
    state.year > 1000000 ||
    !Number.isInteger(state.week) ||
    state.week < 0 ||
    state.week >= seasonGames ||
    !Number.isInteger(state.year) ||
    !Array.isArray(state.previous) ||
    !state.previous.every(
      (year) =>
        Number.isInteger(year?.year) &&
        Number.isInteger(year.place) &&
        Number.isInteger(year.rating)
    ) ||
    !Array.isArray(state.table) ||
    state.table.length !== state.week ||
    !state.table.every(
      (r) =>
        [0, 1, 3].includes(r?.points) &&
        Array.isArray(r.others) &&
        r.others.length === 6 &&
        r.others.every(Number.isInteger)
    ) ||
    !Array.isArray(state.favourites)
  )
    return blank;
  state.previous = state.previous.slice(0, 8).map((row) => ({
    ...row,
    log: Array.isArray(row.log) ? row.log.slice(0, 6).map((r) => (validWeek(r) ? r : null)) : [],
  }));
  return state;
}
export const standing = (rating) =>
  ['Courtyard', 'Town', 'District', 'Capital', 'Coast'][
    [950, 1050, 1150, 1250].filter((n) => rating >= n).length
  ];
export function standings(league) {
  const points = league.table.reduce((n, r) => n + r.points, 0);
  const players = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    points: league.table.reduce((sum, r) => sum + r.others[i], 0),
  }));
  return [...players, { id: null, points }].sort((a, b) => b.points - a.points);
}
export function rankOf(league) {
  const rows = standings(league),
    player = rows.find((r) => r.id === null);
  return 1 + rows.filter((r) => r.points > player.points).length;
}
export function matchConfig(league, course = 0) {
  const d = league.draft;
  const ranked = d.ranked && !d.watching;
  const seed = ranked ? league.year * seasonGames + league.week : d.seed;
  const index = ranked ? (seed * 17 + 3) % courses.length : courses[d.route] ? d.route : course;
  const fixed = standardise({
    ...d,
    grounds: 1,
    away: undefined,
    homeStyle: undefined,
    pennant: undefined,
    coach: undefined,
    ranked,
    seed,
    course: index,
    season: league.year % 4,
  });
  fixed.signed = signedDraft(fixed, d.slate);
  fixed.slate = undefined;
  if (!ranked) return fixed;
  const limit = sideCount(d.format);
  // The opponent fills its own side. Both teams have identical buying power.
  const difficulty = Math.min(2, Math.max(1, Math.floor(league.ranking / 550)));
  const id = clubId(league.year, league.week);
  const home = d.picks.slice(0, limit);
  const pins = fixed.signed
    ? d.picks
    : [...home, ...rivalTeam(id, league.year, d.picks.length - limit, [...home, ...d.bans])];
  return {
    ...fixed,
    picks: pins,
    coach: coach(id),
    difficulty,
    opponent: club(league.year, league.week),
  };
}
export function begin(league, course, away = false) {
  if (league.active) return league;
  const config = away ? fixture(league, course) : matchConfig(league, course);
  if (!legal(config) || !courses[config.course]) return league;
  return { ...league, active: { orders: {}, config, tick: 0 } };
}
export function resume(active) {
  if (!validFixture(active)) return null;
  return active.tick > 0 ? replay(active, active.tick).at(-1) : openCourt(active.config);
}
function ladder(league, points, record) {
  const { others, matches } = playRound(league.year, league.week, record.format, points);
  const table = [...league.table, { ...record, points, others, matches }];
  const ranking = Math.max(650, league.ranking + (points === 3 ? 25 : points === 1 ? 4 : -12));
  const week = league.week + 1;
  if (week < seasonGames) return { ...league, week, table, ranking };
  const closing = { ...league, week, table, ranking };
  const previous = [
    {
      year: league.year,
      place: rankOf(closing),
      rating: ranking,
      table: standings(closing),
      log: table,
    },
    ...league.previous,
  ].slice(0, 8);
  return { ...closing, year: league.year + 1, week: 0, table: [], previous };
}
function finish(league, g, fixture) {
  const won = g.result.winner === 0;
  const points = won ? 3 : g.result.winners.includes(0) ? 1 : 0;
  const entry = { ...fixture, score: g.score, result: g.result };
  const record = { ...league, active: null, results: [entry, ...league.results].slice(0, 5) };
  if (g.config.watching) return record;
  const tally = {
    ...recordAway(resultsBook(record, g), g),
    played: league.played + 1,
    won: league.won + Number(won),
  };
  return g.config.ranked
    ? ladder(tally, points, weekRecord(g, g.config, points))
    : recordSash(tally, g);
}
export function progress(league, g, command = {}, steps = 1) {
  const f = league.active;
  if (!f || !inPlay(g) || f.tick !== g.tick || !Number.isInteger(steps) || steps < 1)
    return { league, game: g };
  const orders =
    Object.keys(command).length && !f.config.watching
      ? { ...f.orders, [g.tick]: command }
      : f.orders;
  for (let i = 0; i < steps && inPlay(g); i++) g = tick(g, i ? {} : command);
  const active = { ...f, orders, tick: g.tick };
  return { league: inPlay(g) ? { ...league, active } : finish(league, g, active), game: g };
}
export function leave(league) {
  if (!league.active) return league;
  const left = { ...league, active: null };
  if (!league.active.config.ranked) return left;
  return ladder({ ...left, played: left.played + 1 }, 0, weekRecord(null, league.active.config, 0));
}
export function commend(league, seat, label) {
  const record = league.results[0];
  if (
    !record ||
    record.commend ||
    !Number.isInteger(label) ||
    !badges[label] ||
    !Number.isInteger(seat) ||
    seat < 1
  )
    return league;
  const id = record.config.picks[seat];
  if (!athletes[id]) return league;
  return {
    ...league,
    results: [{ ...record, commend: { id, label } }, ...league.results.slice(1)],
    kudos: { ...league.kudos, [id]: (league.kudos[id] ?? 0) + 1 },
  };
}
export const edit = (league, patch) =>
  league.active ? league : { ...league, draft: editDraft(league.draft, patch) };
