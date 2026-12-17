import { loads, cargo, floors } from './orders.js';
import { mix, worlds, seasons, siteFor, weatherAt } from '../routes.js';
import { returns } from './returns.js';
import { compareWritten } from '../../study/text.js';
import { scoreFor, best, letters } from './ledger.js';

const base = {
  battery: 6,
  limit: 6,
  charge: 2,
  release: 2,
  breeze: 0,
  kit: [],
  powers: {},
  stamp: 'helper',
};
const pick = (values, n) =>
  values
    .map((v, i) => [mix(n + i), v])
    .sort((a, b) => a[0] - b[0])
    .map((p) => p[1]);
const range = (n) => [0, 1, 2].filter((k) => Math.abs(n - k) <= 1);
export function posting(site, turn) {
  const w = worlds[site.world],
    c = w.c;
  const { season: time, weather: forecast } = weatherAt(w, site, turn);
  const season = seasons.indexOf(time),
    seed = mix(site.seed + season * 317 + 13);
  const recipient = (site.v + site.world + season) % 3;
  const [who, first, next, ar, translation, ending] = loads[c][recipient];
  const level = mix(seed + 91) % 3;
  const alternatives = cargo.filter((k) => k !== first && k !== next);
  const gate = floors[level];
  const grid = Array.from({ length: 6 }, (_, j) => {
    if (j === 5) return [0, 1, 2].map((row) => ({ mark: String(row) }));
    if (j % 2 === 0) return pick(['spring', 'wind', null], seed + j * 17).map((mark) => ({ mark }));
    return pick(
      [first, next, alternatives[mix(seed + j) % alternatives.length]],
      seed + j * 17
    ).map((word, row) => ({ word, mark: String(row) }));
  });
  const targets = [
    grid[1].findIndex((c) => c.word === first),
    grid[3].findIndex((c) => c.word === next),
    level,
  ];
  const at = mix(seed + 29) % 3;
  const allowed = range(at ? targets[at - 1] : 1).filter((k) => Math.abs(k - targets[at]) <= 1);
  const mailbox = allowed[mix(seed + 31) % allowed.length];
  grid[at * 2][mailbox] = { mark: 'mail' };
  const hot = forecast === 'Heat wave' || forecast === 'Ash fall';
  const gust = ['Electrical storm', 'Dust storm', 'Blizzard'].includes(forecast);
  return {
    site: site.id,
    world: w.id,
    who,
    recipient,
    level,
    ar,
    translation,
    ending,
    first,
    next,
    grid,
    targets,
    c,
    seed,
    season,
    time,
    hot,
    gust,
    gate,
    forecast,
    turn,
  };
}
export const packMove = (level, motor = false, aid = -1) =>
  level + Number(motor) * 3 + (aid + 1) * 6;
export function parseMove(code) {
  return { level: code % 3, motor: code % 6 >= 3, aid: Math.floor(code / 6) - 1 };
}
function ready(crew) {
  return {
    level: 1,
    heat: 0,
    charge: crew.battery,
    pulls: 0,
    used: 0,
    mail: false,
    calm: crew.breeze,
    meals: crew.powers.cooking || 0,
    recovered: 0,
  };
}
// There is always a free manual move. The timing is counted in pulls,
// independent of how long a person takes to read, listen or choose.
export function pull(order, crew, state, column, code) {
  if (!Number.isInteger(code) || code < 0 || code > 47 || column < 0 || column >= 6)
    return { why: 'Choose a pulley.' };
  const { level, motor, aid } = parseMove(code);
  if (Math.abs(level - state.level) > 1) return { why: 'Move one floor at a time.' };
  const tool = aid === -1 ? null : crew.kit.find((t) => t.slot === aid);
  if (aid !== -1 && (!tool || state.used & (1 << aid)))
    return { why: 'That aid is resting until the next delivery.' };
  const kind = tool?.effect,
    boost = tool ? 1 + Number(tool.tier === 2) : 0;
  const p = crew.powers;
  const steep = level < state.level && kind !== 'align';
  const mark = order.grid[column][level].mark;
  const wind = mark === 'wind' && kind !== 'steady' && !state.calm;
  const gust = wind ? 1 + Number(order.gust) : 0;
  const meal = state.meals > 0 && !motor;
  const cost = motor
    ? Math.max(
        1,
        2 +
          Number(steep) -
          Number(steep && !!p.riding) -
          Number(kind === 'room' && column >= 2) * boost
      )
    : 0;
  const heat = motor
    ? Math.max(0, 2 + Number(steep) + Number(order.hot) - Number(kind === 'wrap') * boost * 2)
    : -crew.release;
  const toolPower = tool ? Math.max(1, Math.ceil(tool.cost / 2)) : 0;
  const toolHeat = tool ? Math.floor(tool.heat / 2) : 0;
  const nextCharge = state.charge - cost - toolPower;
  const peak = Math.max(0, state.heat + heat + toolHeat - (kind === 'cool' ? tool.amount : 0));
  if (nextCharge < 0) return { why: 'Not enough charge. Stow the aid and use the crank.' };
  if (peak > crew.limit) return { why: 'The motor is too hot. A hand pull will cool it.' };
  const reading = !!p.learning && (column === 1 || column === 3);
  const fill =
    (motor ? 0 : crew.charge) +
    (mark === 'spring' ? 1 + (p.gardening || 0) : 0) +
    (reading ? p.learning : 0) +
    (kind === 'rest' ? Math.max(2, Math.floor(tool.amount / 4)) : 0);
  const relief = (mark === 'spring' ? 2 + (p.fishing || 0) : 0) + (steep && p.riding > 1 ? 1 : 0);
  const ticks = Math.max(1, (motor || meal ? 1 : 2) + gust - (kind === 'stride' ? boost : 0));
  return {
    level,
    pulls: state.pulls + ticks,
    charge: Math.min(crew.battery, nextCharge + fill),
    heat: Math.max(0, peak - relief),
    calm: state.calm - Number(mark === 'wind' && !!state.calm && kind !== 'steady'),
    meals: state.meals - Number(meal),
    used: state.used | (aid === -1 ? 0 : 1 << aid),
    mail: state.mail || mark === 'mail',
    recovered: state.recovered + Number(kind === 'recover') * boost,
  };
}
export function linePlan(order, crew = base) {
  // First prefer the lost letter, then a cooling stop. Every pair of
  // destination levels admits at least one crossing in the column between.
  const route = [];
  let state = ready(crew);
  for (const [i, t] of order.targets.entries()) {
    const j = i * 2;
    const options = range(state.level).filter((k) => Math.abs(k - t) <= 1);
    const rank = (k) => ({ mail: 0, spring: 1, wind: 3 })[order.grid[j][k].mark] ?? 2;
    const via = options.sort((a, b) => rank(a) - rank(b))[0];
    for (const level of [via, t]) {
      let code = packMove(level, true),
        result = pull(order, crew, state, route.length, code);
      if (result.why) {
        code = packMove(level);
        result = pull(order, crew, state, route.length, code);
      }
      route.push(code);
      state = result;
    }
  }
  return { route, goal: state.pulls };
}
export function replay(order, moves, crew) {
  if (!Array.isArray(moves) || moves.length > 6) return null;
  let state = ready(crew);
  const steps = [];
  for (const [j, code] of moves.entries()) {
    state = pull(order, crew, state, j, code);
    if (state.why) return null;
    steps.push(state.level);
  }
  const k = moves.length;
  const first = k >= 2 && order.grid[1][steps[1]].word;
  const second = k >= 4 && order.grid[3][steps[3]].word;
  const bad =
    first && first !== order.first
      ? 1
      : second && second !== order.next
        ? 3
        : k === 6 && steps[5] !== order.level
          ? 5
          : null;
  return { state, steps, first, second, bad, k };
}
function current(st, crew) {
  const site = siteFor(st.site);
  const hold = st.wires?.pending?.[site.id];
  const valid =
    hold &&
    hold.stamp === crew.stamp &&
    Number.isSafeInteger(hold.day) &&
    hold.day >= 0 &&
    hold.day <= st.turn;
  if (valid) {
    const order = posting(site, hold.day);
    const view = replay(order, hold.moves, crew);
    if (view) return { order, moves: hold.moves, ...view };
  }
  const order = posting(site, st.turn);
  return { order, moves: [], ...replay(order, [], crew), changed: !!hold };
}
export function basket(st, crew) {
  const run = current(st, crew);
  const { order } = run,
    score = scoreFor(st, st.site, order.season);
  return {
    ...run,
    score,
    goal: linePlan(order).goal,
    done: run.k === 6 && run.bad === null && !!score,
  };
}
export function send(st, action, crew) {
  const { moves, order, done, score, goal } = basket(st, crew);
  const { act } = action;
  if (action.type === 'basket' && act === 'write') {
    const mark = 1 << order.recipient;
    const old = letters(st, order.c);
    if (
      !done ||
      mark & old ||
      action.recipient !== order.recipient ||
      !correctLetter(action.value, returns[order.c][order.recipient][0])
    )
      return st;
    return { ...st, wires: { ...st.wires, notes: { ...st.wires?.notes, [order.c]: old | mark } } };
  }
  if (
    action.type !== 'basket' ||
    !['pull', 'undo', 'restart'].includes(act) ||
    (done && act !== 'restart')
  )
    return st;
  if (act === 'pull' && action.index !== moves.length) return st;
  const route =
    act === 'restart' ? [] : act === 'undo' ? moves.slice(0, -1) : moves.concat([action.code]);
  if (act !== 'pull' && !moves.length && !st.wires?.pending?.[st.site]) return st;
  const result = replay(order, route, crew);
  if (!result) return st;
  const { state, bad, k } = result;
  const pending = { ...st.wires?.pending };
  if (k || act === 'undo') pending[st.site] = { moves: route, day: order.turn, stamp: crew.stamp };
  else delete pending[st.site];
  const wires = { ...st.wires, pending };
  if (k < 6 || bad !== null || act !== 'pull') return { ...st, wires };
  const first = !score,
    letter = state.mail && !(score & 64),
    express = state.pulls <= goal && !(score & 128);
  const ledger = [0, 1, 2, 3].map((season) => scoreFor(st, st.site, season));
  ledger[order.season] =
    (first ? state.pulls : Math.min(state.pulls, best(score))) |
    (score & 192) |
    (letter ? 64 : 0) |
    (express ? 128 : 0);
  wires.scores = { ...wires.scores, [st.site]: ledger };
  const p = crew.powers;
  const fares = (first ? 1 + (p.trading || 0) : 0) + Number(letter);
  const samples = Number(express);
  const health = first
    ? {
        ...st.health,
        [order.world]: Math.min(5, (st.health[order.world] ?? 3) + 1 + (p.care || 0)),
      }
    : st.health;
  const supplies = first ? Math.min(6, st.supplies + 1 + state.recovered) : st.supplies;
  pending[st.site].receipt = {
    fares,
    samples,
    supplies: supplies - st.supplies,
    care: (health[order.world] ?? 3) - (st.health[order.world] ?? 3),
  };
  return {
    ...st,
    wires,
    health,
    supplies,
    turn: st.turn + Number(first),
    fares: st.fares + fares,
    samples: st.samples + samples,
  };
}
export function correctLetter(value, model) {
  if (typeof value !== 'string' || value.length > 360) return false;
  const result = compareWritten(value, model);
  return result === 'exact' || (result === 'letters' && !/[\u064b-\u0652\u0670]/u.test(value));
}
export function nextCustomer(st, crew) {
  const origin = worlds[siteFor(st.site).world];
  // Always quote the free two-day caravan and honour a ticket that is
  // already hanging at the chosen station. Never overwrite an old basket.
  for (let j = 0; j < 12; j++) {
    const c = (origin.c + j) % 12,
      written = letters(st, c);
    if (written === 7) continue;
    const destinations = worlds.slice(c * 25, c * 25 + 25);
    for (const world of destinations)
      for (const site of world.sites) {
        if (site.id === st.site) continue;
        const { order } = current({ ...st, site: site.id, turn: st.turn + 2 }, crew);
        if (!(written & (1 << order.recipient))) return { site, world, who: order.who };
      }
  }
  return null;
}
