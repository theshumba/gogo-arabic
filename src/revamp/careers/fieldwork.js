import { challenge, roundFor, slotFor } from './exhibitions.js';
import { jobs } from './occupations.js';
import { badges, limits } from './skills.js';
import { resume, play, guide } from './puzzles.js';
import { playerPerks } from './practice.js';

export const blankJob = () => ({
  earned: 0,
  orders: 0,
  spent: 0,
  tokens: 0,
  sequence: 0,
  study: 0,
  rest: 0,
  gear: [0, 0, 0],
  ranks: Array(12).fill(0),
  completed: [0, 0, 0],
  ratings: [0, 0, 0],
  exhibit: false,
  shown: [0, 0, 0],
  showcase: [0, 0, 0],
  focus: 0,
  prestige: 0,
  power: 2,
  tools: 0,
  equipped: 0,
  dispatches: {},
});
const empty = () => ({
  moves: [],
  hints: 0,
  clue: false,
  boost: false,
  ultimate: false,
  guided: 0,
});
const setAt = (a, i, n) => a.map((v, k) => (k === i ? n : v));
const maximumMoves = 180;
const capXP = (b, x) => Math.max(0, Math.min(x, limits.points - b.earned));
const charge = 2;
export function station(state, b) {
  const id = state.career,
    job = jobs[id],
    spec = b.focus;
  const info = badges(state, b, job, spec);
  let run = b.dispatches[slotFor(b)] || empty();
  let puzzle = resume(id, spec, roundFor(b), run.moves);
  // A completed job cannot also be in progress. Discard only the stale
  // move log if an older build or invalid import supplied one.
  if (puzzle.done || puzzle.moves !== run.moves.length) {
    run = empty();
    puzzle = resume(id, spec, roundFor(b));
  }
  const hint = run.clue || run.guided > 0 ? guide(puzzle) : null;
  const cost = charge;
  const goal = b.exhibit ? challenge(job, spec, info, run, puzzle) : null;
  return { job, info, puzzle, run, hint, cost, maximumMoves, goal };
}
export function grade(p, run, info) {
  const type = jobs[p.job].resource;
  const { skill, grace } = info;
  const limit = p.par + grace + Number(run.boost && type === 'Fuel') * 2;
  const free = skill.tolerance + Number(run.boost && type === 'Focus');
  const allowed = skill.help;
  const missed = p.misses > free;
  const over = p.moves > limit + p.misses;
  const help = run.hints > allowed;
  return {
    stars: 3 - Number(missed || over) - Number(help),
    limit,
    free,
    allowed,
    missed,
    over,
    help,
  };
}
function settle(state, b, stats, project, p, run, power, spent) {
  const { job, info } = project;
  const { skill, tier, joined, endgame, rest, active, practice } = info;
  const spec = b.focus;
  const goal = b.exhibit ? challenge(job, spec, info, run, p) : null;
  const gradeResult = grade(p, run, info);
  const stars = goal && !goal.met ? Math.min(gradeResult.stars, 2) : gradeResult.stars;
  const gold = stars === 3;
  const resource = job.resource;
  const bonus = run.boost ? (resource === 'Heat' ? 5 : resource === 'Supplies' ? 3 : 0) : 0;
  const finale = run.ultimate ? job.district : -1;
  const prestige = b.prestige;
  const pay =
    stats.basePay +
    Math.floor(tier / 4) +
    stars +
    bonus +
    skill.fee +
    (joined ? 1 + skill.partner : 0) +
    (gold ? skill.perfect + 2 * Number(active === 2) : 0) +
    (endgame ? 2 : 0) +
    (finale === 2 ? 8 : finale === 4 ? 5 : finale === 5 ? 4 : 0) +
    prestige;
  const tokens = Math.min(limits.fee, pay + (b.exhibit ? 2 : 0));
  const bonusStudy = playerPerks(state, jobs).studyBonus;
  const raw =
    2 +
    Number(joined && state.background === 4) +
    skill.base +
    (gold ? 1 + skill.bonus : 0) +
    Number(endgame) +
    bonusStudy +
    Number(run.boost && resource === 'Supplies') +
    Number(practice.rank >= 6) +
    (finale === 0 ? 2 : finale === 2 ? 1 : finale === 3 ? 3 : 0);
  const xp = capXP(b, Math.min(limits.XP, raw));
  const recovery = rest + (finale === 0 ? 4 : finale === 1 ? stats.cap : finale === 4 ? 3 : 0);
  const gain =
    1 +
    skill.recharge +
    (run.ultimate ? skill.refund : 0) +
    (finale === 1 ? 2 : finale === 4 ? 1 : 0);
  const partner = { ...blankJob(), ...state.books[job.partnerId] };
  const helping = capXP(partner, (joined ? skill.mentor : 0) + (finale === 5 ? 2 : 0));
  const dispatches = { ...b.dispatches };
  delete dispatches[slotFor(b)];
  const patch = {
    ...b,
    dispatches,
    shown: b.exhibit ? setAt(b.shown, spec, b.shown[spec] + 1) : b.shown,
    showcase: b.exhibit ? setAt(b.showcase, spec, Math.max(stars, b.showcase[spec])) : b.showcase,
    spent: Math.max(0, spent + 1 - recovery),
    power: Math.min(info.cap, power + gain),
    earned: b.earned + xp,
    tokens: b.tokens + tokens,
    completed: setAt(b.completed, spec, b.completed[spec] + 1),
    ratings: setAt(b.ratings, spec, Math.max(stars, b.ratings[spec])),
    last: {
      spec,
      exhibit: b.exhibit,
      goalMet: goal?.met ?? false,
      stars,
      xp,
      tokens,
      moves: p.moves,
      helping,
      signature: run.boost,
      ultimate: run.ultimate,
    },
  };
  const books = { ...state.books, [state.career]: patch };
  if (helping) books[job.partnerId] = { ...partner, earned: partner.earned + helping };
  return { ...state, books };
}
export const workActions = ['move', 'clue', 'signature', 'ultimate', 'resetProject'];
export function dispatch(state, b, stats, type, arg) {
  const current = station(state, b);
  const { job, info, cost } = current;
  let run = { ...current.run },
    puzzle = current.puzzle;
  let power = info.power,
    spent = b.spent;
  const save = () => ({
    ...state,
    books: {
      ...state.books,
      [state.career]: { ...b, power, spent, dispatches: { ...b.dispatches, [slotFor(b)]: run } },
    },
  });
  if (type === 'resetProject') {
    run = { ...run, moves: [], clue: false, guided: 0 };
    return save();
  }
  if (type === 'clue') {
    if (run.clue || run.guided) return state;
    run.clue = true;
    run.hints++;
    return save();
  }
  if (type === 'ultimate') {
    if (!info.gate || run.ultimate || power < info.ultimateCost) return state;
    power -= info.ultimateCost;
    run.ultimate = true;
    return save();
  }
  if (!stats.energy || run.moves.length >= maximumMoves || puzzle.done) return state;
  if (type === 'signature') {
    if (run.boost || power < cost) return state;
    run.boost = true;
    power -= cost;
    if (job.resource === 'Stamina') {
      spent = Math.max(0, spent - 2);
      run.guided = 2;
    }
    if (job.resource === 'Focus') run.guided = 3;
    if (!['Charge', 'Fuel'].includes(job.resource)) return save();
  } else if (type !== 'move') return state;

  const repeats = type === 'signature' && job.resource === 'Charge' ? 2 : 1;
  for (let k = 0; k < repeats && !puzzle.done && run.moves.length < maximumMoves; k++) {
    const choice = type === 'signature' ? guide(puzzle) : arg;
    const next = play(puzzle, choice);
    if (next === puzzle) return state;
    if (next.misses > puzzle.misses) spent++;
    else if (run.guided > 0) run.guided--;
    run.clue = false;
    run.moves = [...run.moves, choice];
    puzzle = next;
  }
  if (puzzle.done) return settle(state, b, stats, current, puzzle, run, power, spent);
  return save();
}
