import { siteFor, worlds, weatherAt, seasons, move, mix } from '../routes.js';
import { pictures, memories } from '../quarters/memories.js';
import { orders, signs } from './requests.js';
import { desk, equal, limit, machines, turn, target } from './machines.js';
import { finds } from './secrets.js';
import { street, stationAt, steps } from './plans.js';

// The four seasonal orders belong to the region. Families at each crossing
// share their workshop and carry unfinished apparatus from street to street.
// The little observations at the bridges stay with the individual town.
const int = (v, max) => (Number.isInteger(v) && v >= 0 && v <= max ? v : 0);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const range = (n) => Array.from({ length: n }, (_, i) => i);
const mapKeys = (source, max) =>
  Object.fromEntries(
    Object.entries(obj(source)).filter(([k]) => /^\d{1,3}$/.test(k) && String(+k) === k && +k < max)
  );
function progress(raw, k) {
  const c = k >> 2,
    s = k & 3,
    stage = int(raw?.stage, 3);
  let log =
    stage > 1 &&
    typeof raw?.log === 'string' &&
    raw.log.length <= limit &&
    /^\d*$/.test(raw.log) &&
    [...raw.log].every((n) => +n < machines[c].levers.length)
      ? raw.log
      : '';
  if (stage === 3 && !equal(turn(c, log), target(c, s))) log = desk(c, s, '').solution;
  if (stage === 2 && equal(turn(c, log), target(c, s))) log = '';
  return { stage, log, help: int(raw?.help, 7), miss: int(raw?.miss, 7) };
}
const yearState = (st) => obj(st.year);
function localRecord(raw) {
  return {
    pos: int(raw?.pos, 458),
    found: raw?.found === true,
    help: raw?.help === true,
    miss: int(raw?.miss, 7),
    clue: raw?.clue === true,
  };
}
export function plates(world) {
  const n = world.id % 25,
    z = mix(world.seed + 281),
    a = (n + 1 + (z % 24)) % 25;
  let b = (a + 1 + (mix(z + 31) % 23)) % 25;
  if (b === n) b = (a + 24) % 25;
  if (b === n || b === a) b = (n + 1 + (a === (n + 1) % 25 ? 1 : 0)) % 25;
  const words = [pictures[n], pictures[a], pictures[b]];
  const right = mix(world.seed + 951) % 3;
  return { right, words: words.map((_, i) => words[(i - right + 3) % 3]) };
}
export function register(st) {
  const y = yearState(st),
    jobs = mapKeys(y.jobs, 48),
    seen = mapKeys(y.towns, 300);
  const finished = range(48).filter((k) => jobs[k]?.stage === 3);
  const discovered = range(300).filter((k) => seen[k]?.found === true);
  return {
    finished,
    discovered,
    cleared: finished.filter((k) => !jobs[k]?.miss && !jobs[k]?.help),
    read: discovered.filter((k) => !seen[k]?.miss && !seen[k]?.help),
  };
}
export function market(st) {
  const site = siteFor(st.site),
    world = worlds[site.world],
    { id, c } = world,
    year = yearState(st);
  const today = weatherAt(world, site, st.turn),
    s = Math.max(0, seasons.indexOf(today.season)),
    k = 4 * c + s;
  const data = localRecord(year.towns?.[id]),
    job = progress(year.jobs?.[k], k);
  const bits = range(4).reduce((n, i) => n | (year.jobs?.[4 * c + i]?.stage === 3 ? 1 << i : 0), 0);
  const board = street(world, s, bits),
    pos = board.open.has(data.pos) ? data.pos : board.start,
    here = stationAt(board, pos);
  return {
    site,
    world,
    id,
    c,
    s,
    k,
    today,
    days: 6 - (st.turn % 6),
    board,
    pos,
    here,
    bits,
    job,
    data,
    order: orders[c][s],
    names: signs[c],
    picture: memories[id],
    find: finds[id],
    plates: plates(world),
    visiting: year.visiting === id,
    seq: int(year.seq, 1e9),
    turn: st.turn,
  };
}
export function instruction(m, act, value) {
  return { type: 'year', site: m.site.id, act, value, seq: m.seq, turn: m.turn };
}
export function marketMove(st, a) {
  if (st.site !== a.site) return st;
  const m = market(st),
    y = yearState(st),
    { id, k, c, s, here, job, data, order, plates, board, seq } = m;
  const { act, value } = a;
  if (act !== 'enter' && (!m.visiting || seq !== a.seq || m.turn !== a.turn)) return st;
  const stamp = { ...y, visiting: id, seq: (seq + 1) % 1000000001 };
  const save = (changes = {}, town, task) => {
    const year = { ...stamp };
    if (town) year.towns = { ...mapKeys(y.towns, 300), [id]: { ...data, ...town } };
    if (task) year.jobs = { ...mapKeys(y.jobs, 48), [k]: { ...job, ...task } };
    return { ...st, ...changes, year };
  };
  const care = () => ({ ...st.health, [id]: Math.min(5, (st.health[id] ?? 3) + 1) });
  if (act === 'enter') return m.visiting ? st : save();
  if (act === 'leave') return { ...st, year: { ...stamp, visiting: null } };
  if (act === 'season') {
    let next = st;
    for (let i = 0; i < m.days; i++) next = move(next, { type: 'rest' });
    return { ...next, year: stamp };
  }
  if (act === 'move') {
    if (!board.open.has(value) || value === m.pos || !steps(board, m.pos, value)) return st;
    return save({}, { pos: value });
  }
  if (act === 'clue' && typeof value === 'boolean' && data.clue !== value)
    return save({}, { clue: value });
  if (act === 'help') {
    if (data.clue) return data.found || data.help ? st : save({}, { help: true });
    if (job.stage === 3) return st;
    const help = job.help | (1 << job.stage);
    return help === job.help ? st : save({}, null, { help });
  }
  if (!here) return st;
  if (data.clue) {
    if (act !== 'find' || data.found || here.id < 5 || here.id > 7) return st;
    const i = here.id - 5;
    if (i !== plates.right) return save({}, { miss: data.miss | (1 << i) });
    return save({ samples: st.samples + 1, health: care() }, { found: true });
  }
  if (job.stage < 2 && act === 'take' && here.id < 5) {
    if (here.id !== order.stations[job.stage])
      return save({}, null, { miss: job.miss | (1 << job.stage) });
    return save({}, null, { stage: job.stage + 1 });
  }
  if (job.stage !== 2 || here.id !== 1) return st;
  if (act === 'undo' && job.log) return save({}, null, { log: job.log.slice(0, -1) });
  if (act === 'reset' && job.log) return save({}, null, { log: '' });
  if (
    act !== 'lever' ||
    job.log.length >= limit ||
    !Number.isInteger(value) ||
    !machines[c].levers[value]
  )
    return st;
  const a0 = turn(c, job.log),
    a1 = machines[c].levers[value].fn(a0);
  if (equal(a0, a1)) return st;
  const log = job.log + value;
  if (!equal(a1, target(c, s))) return save({}, null, { log });
  return save({ fares: st.fares + 1, health: care() }, null, { log, stage: 3 });
}
