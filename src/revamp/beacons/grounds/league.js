// The other fixtures use the same moving gates, footing, skills and AI as a
// watched match. Save a seed and the short score only. A scout can replay a
// particular result later without giving medals, money or another league win.
import { lanes as streets } from '../../town/town.js';
import { sideCount, settings } from '../athletes.js';
import { standardise } from '../circuit/rules.js';
import { gameLength } from '../court.js';
import { tick, openCourt } from '../arena.js';

export const clubId = (year, seat) => (year * 7 + seat * 3) % streets.length;
export const coach = (id) => (Math.floor(id / 3) + (id % 3) * 2) % 6;
const all = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
export const roster = (id, year) => all(8, (i) => id * 8 + ((i + year) % 8));
// Where a visitor has selected a local runner, fill from the same club's
// bench first. Four bans plus five visitors could use its entire roster.
export function rivalTeam(id, year, size, taken) {
  const pool = [...roster(id, year), ...all(200, (i) => (i + 13 * id) % 200)];
  return [...new Set(pool)].filter((n) => !taken.includes(n)).slice(0, size);
}
export function drawFor(week) {
  const weeks = week === 5 ? [week, 6] : [week];
  return weeks.flatMap((w) =>
    all(6, (a) => [a, (w + 13 - a) % 7])
      .filter(([a, b]) => a < b && b < 6)
      .map(([a, b]) => ({ a, b, w }))
  );
}
export function clubGame(year, match) {
  const { a, b, w, format } = match;
  const index = clubId(year, a),
    rival = clubId(year, b);
  const seed = (year * 73 + w * 3 + a) % 99999999;
  const n = sideCount(format);
  const picks = [...roster(index, year).slice(0, n), ...roster(rival, year).slice(0, n)];
  return standardise({
    ...settings(picks[0], seed),
    picks,
    season: year % 4,
    grounds: 1,
    watching: true,
    course: (seed * 17 + b * 7 + 3) % 100,
    format,
    difficulty: 1 + Number(year % 4 === 3),
    homeStyle: coach(index),
    rival: coach(rival),
  });
}
export function playRound(year, week, format, points) {
  const others = Array(6).fill(0);
  others[week] = points === 1 ? 1 : 3 - points;
  const matches = drawFor(week).map((pair) => {
    const match = { ...pair, format: format === 'open' ? 'small' : format };
    const config = clubGame(year, match);
    let g = openCourt(config);
    while (g.tick < gameLength) g = tick(g);
    const [left, right] = g.score;
    others[pair.a] += left > right ? 3 : left === right ? 1 : 0;
    others[pair.b] += left < right ? 3 : left === right ? 1 : 0;
    return { ...match, score: g.score };
  });
  return { others, matches };
}
export function fixtures(row, week) {
  if (!Array.isArray(row?.matches)) return [];
  return drawFor(week).flatMap(({ w, a, b }) => {
    const e = row.matches.find((m) => m?.w === w && m.a === a && m.b === b);
    return e &&
      ['small', 'large'].includes(e.format) &&
      Array.isArray(e.score) &&
      e.score.length === 2 &&
      e.score.every((s) => Number.isInteger(s) && s >= 0 && s < 500)
      ? [e]
      : [];
  });
}
export function scoutingTape(year, match) {
  return {
    config: clubGame(year, match),
    orders: {},
    tick: gameLength,
    score: match.score,
    result: {
      winner: match.score[0] === match.score[1] ? null : Number(match.score[1] > match.score[0]),
    },
  };
}
