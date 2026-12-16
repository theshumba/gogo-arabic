// Each saved meeting is a short list of human decisions. Re-run the rival's
// turns on the same pitch, so a manual edit cannot masquerade as a league pick.
import { athletes, sideCount } from '../athletes.js';
import { courses, scale } from '../match.js';
import { mix } from '../../expedition/routes.js';

export const meetingKey = (cfg) =>
  [cfg.format, cfg.course, cfg.season, cfg.seed, Number(cfg.ranked)].join('/');
export function suitability(cfg, id, party = []) {
  const a = athletes[id],
    hot = cfg.seed % 3;
  const surfaces = courses[cfg.course].terrain.map((t) => (t + cfg.season * 3) % 24);
  const opening = surfaces.map((t) => scale(a.element, t));
  let edge = 0;
  for (let turn = 0; turn < 6; turn++)
    for (let i = 0; i < 3; i++) {
      edge +=
        (scale(a.element, (surfaces[i] + turn * 5) % 24) - 1) * ((hot + turn) % 3 === i ? 2 : 1);
    }
  const newRole = !party.some((p) => athletes[p].role === a.role);
  const newType = !party.some((p) => athletes[p].element === a.element);
  const grade = edge * 10 + (newRole ? 100 : 0) + (newType ? 12 : 0) + a.capacity * 2;
  return { surfaces, opening, newRole, newType, edge, grade };
}
export function ranking(cfg, party, removed, turn) {
  const excluded = new Set(removed);
  return athletes
    .filter((a) => !excluded.has(a.id))
    .map((a) => {
      const fit = suitability(cfg, a.id, party);
      const adjustment = mix(a.id * 173 + turn * 7 + cfg.seed * 11 + cfg.course * 19) % 10;
      return { id: a.id, ...fit, score: fit.grade + adjustment };
    })
    .sort((x, y) => y.score - x.score || x.id - y.id);
}
function schedule(format) {
  const n = sideCount(format);
  // You start the bans, the rival answers twice. You pick the captain,
  // the other side picks twice, and so on until both sides fill up.
  const rounds = [0, 1, 1, 0].map((team) => ({ team, ban: true }));
  const sides =
    format === 'open'
      ? [0, 1, 2, 3, 4, 5]
      : Array.from({ length: n * 2 }, (_, i) => Number([1, 2].includes(i % 4)));
  return rounds.concat(sides.map((team) => ({ team, ban: false })));
}
export function runDraft(cfg, decisions = []) {
  const sides = Array.from({ length: cfg.format === 'open' ? 6 : 2 }, () => []);
  const bans = [],
    history = [],
    moves = [],
    taken = [];
  const rounds = schedule(cfg.format);
  let turn = null;
  for (const move of rounds) {
    let id;
    if (move.team === 0) {
      id = decisions[moves.length];
      if (!Number.isInteger(id) || !athletes[id] || taken.includes(id)) {
        turn = move;
        break;
      }
      moves.push(id);
    } else {
      const party = move.ban ? sides[0] : sides[move.team];
      id = ranking(cfg, party, taken, history.length)[0].id;
    }
    taken.push(id);
    history.push({ ...move, id });
    if (move.ban) bans.push(id);
    else sides[move.team].push(id);
  }
  return { sides, history, turn, bans, taken, moves, complete: turn === null, picks: sides.flat() };
}
export function signedDraft(cfg, slate) {
  if (slate?.key !== meetingKey(cfg) || !Array.isArray(slate.moves)) return false;
  const x = runDraft(cfg, slate.moves);
  return x.complete && x.bans.join() === cfg.bans.join() && x.picks.join() === cfg.picks.join();
}
