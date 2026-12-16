import { mix, move, siteFor, worlds, transit, weatherAt } from '../routes.js';
// Local travel challenge. Altitude, deck and platform numbers are game
// coordinates on the departure board. The charter check runs at both ends.
export const lines = [
  [
    'qafila',
    'caravan',
    'Caravan road',
    'Lane',
    'Lower track',
    'Stay level',
    'Upper track',
    'Shade stops have two paths above and below the main road.',
  ],
  [
    'hisan',
    'horse',
    'Bridle ridge',
    'Terrace',
    'Descend',
    'Follow',
    'Climb',
    'At the long stride marks a change of terrace counts double.',
  ],
  [
    'safina',
    'ship',
    'Tide crossing',
    'Channel',
    'Port',
    'Drift',
    'Starboard',
    'The tide changes after each pair of marks.',
  ],
  [
    'tadhkira',
    'ticket',
    'Switchyard',
    'Line',
    'Low branch',
    'Express',
    'High branch',
    'A switch carries its direction into the following section.',
  ],
  [
    'rih',
    'wind',
    'Updrafts',
    'Height',
    'Dip',
    'Coast',
    'Catch lift',
    'Updrafts and sinking air alternate. Lift is worth two levels.',
  ],
  [
    'sahab',
    'clouds',
    'Air post',
    'Height',
    'Let out',
    'Float',
    'Rise',
    'A change of height lasts two turns unless you level out.',
  ],
  [
    'raf',
    'lifting',
    'Transfer lift',
    'Deck',
    'Down',
    'Hold',
    'Up',
    'Express stages move two decks. Local stages move one.',
  ],
  [
    'bawwaba',
    'gate',
    'Ring transfer',
    'Ring',
    'Inner',
    'Align',
    'Outer',
    'The ring turns between signals. Ring seven wraps round to ring one.',
  ],
  [
    'shiraa',
    'sail',
    'Ship passage',
    'Channel',
    'Left tack',
    'Run',
    'Right tack',
    'Tide and sail are separate. A fitted trim cancels the tide.',
  ],
];
export const stages = 8;
export const tile = (v, i) => ({ x: 320 - 36 * i, y: 146 - 15 * v });
const valid = (cmd) => Number.isInteger(cmd) && cmd >= 0 && cmd <= 2;
export function currents(mode, seed, i, prior, weather, trim) {
  const sign = mix(seed + Math.floor(i / 2) * 197) % 2 ? 1 : -1;
  const gust = (mix(seed + i * 197) % 3) - 1;
  switch (mode) {
    case 0:
      return [0, 1 + (i % 3 === 2 ? 1 : 0), 1 + (i % 3 === 2 ? 1 : 0)];
    case 1:
      return [0, i % 2 === 1 ? 2 : 1, i % 2 === 1 ? 2 : 1];
    case 2:
      return [sign, weather === 'Clear' ? 1 : 2, weather === 'Clear' ? 1 : 2];
    case 3:
      return [i % 2 ? prior : 0, 1, 1];
    case 4:
      return [gust, 1, 2];
    case 5:
      return [prior, 1, 1];
    case 6:
      return [0, (i + seed) % 3 === 0 ? 1 : 2, (i + seed) % 3 === 0 ? 1 : 2];
    case 7:
      return [gust || sign, 2, 2];
    case 8:
      return [trim ? 0 : sign, 2, 1];
  }
}
function step(sheet, i, y, prior) {
  const { mode, seed, weather, trim } = sheet;
  const [shift, down, up] = currents(mode, seed, i, prior, weather, trim);
  const options = [-down, 0, up].map((d, cmd) => {
    const v = y + shift + d;
    return { cmd, y: mode === 7 ? (v + 7) % 7 : v, safe: mode === 7 || (v >= 0 && v < 7) };
  });
  return { options, shift };
}
export function schedule(st, dest, mode) {
  const world = worlds[dest.world],
    seed = mix(dest.seed + st.turn * 2971 + mode * 73 + siteFor(st.site).seed);
  const { weather } = weatherAt(world, dest, st.turn);
  const sheet = { mode, seed, weather, trim: !!(st.field?.gear & 4), world, dest, start: 3 };
  let prior = 0,
    y = sheet.start;
  const targets = [y];
  for (let i = 0; i < stages; i++) {
    const { options } = step(sheet, i, y, prior);
    const safe = options.filter((o) => o.safe);
    // Favour a change of height, avoiding repeated straight journeys.
    const fresh = safe.filter((o) => o.y !== y);
    const set = fresh.length && mix(seed + 8 * i) % 3 ? fresh : safe;
    const o = set[mix(seed + 100 + i) % set.length];
    y = o.y;
    prior = o.cmd - 1;
    targets.push(i % 2 === 1 ? y : null);
  }
  return { ...sheet, targets };
}
function fits(sheet, i, o) {
  return o.safe && (sheet.targets[i] === null || sheet.targets[i] === o.y);
}
export function leg(sheet, history = []) {
  let prior = 0,
    y = sheet.start;
  const used = [],
    track = [y];
  if (Array.isArray(history))
    for (const cmd of history.slice(0, stages)) {
      if (!valid(cmd)) break;
      const i = used.length,
        { options } = step(sheet, i, y, prior);
      const o = options[cmd];
      if (!fits(sheet, i + 1, o)) break;
      used.push(cmd);
      y = o.y;
      prior = cmd - 1;
      track.push(y);
    }
  const i = used.length,
    done = i === stages;
  const { options, shift } = step(sheet, i, y, prior);
  const memo = new Map();
  const viableFrom = (i, y, prior) => {
    if (i === stages) return true;
    const key = i * 100 + y * 10 + prior;
    if (!memo.has(key))
      memo.set(
        key,
        step(sheet, i, y, prior).options.some(
          (o) => fits(sheet, i + 1, o) && viableFrom(i + 1, o.y, o.cmd - 1)
        )
      );
    return memo.get(key);
  };
  const planned = options.map((o) => {
    const ok = !done && fits(sheet, i + 1, o);
    const viable = ok && viableFrom(i + 1, o.y, o.cmd - 1);
    return { ...o, ok, viable };
  });
  return { i, track, used, done, options: planned, shift, y };
}
export const hasMark = (st, world, mode) => Boolean(st.passages?.[world.id] & (1 << mode));
export function voyage(st, action, perks) {
  const { dest, mode, act, value } = action;
  const site = siteFor(dest);
  if (
    action.type !== 'voyage' ||
    action.site !== st.site ||
    site.id !== dest ||
    dest === st.site ||
    !Number.isInteger(mode) ||
    !lines[mode] ||
    transit(st, site, mode, perks).why
  )
    return st;
  const sheet = schedule(st, site, mode);
  const previous = st.pilot;
  const active =
    previous &&
    previous.seed === sheet.seed &&
    previous.dest === dest &&
    previous.mode === mode &&
    previous.day === st.turn &&
    previous.from === st.site;
  const save = (used) => ({
    ...st,
    pilot: {
      dest,
      mode,
      day: st.turn,
      from: st.site,
      seed: sheet.seed,
      used,
      quarter: action.quarter === true,
      field: action.field === true,
    },
  });
  if (act === 'board' && value === lines[mode][0])
    return save(active ? leg(sheet, previous.used).used : []);
  if (!active) return st;
  const state = leg(sheet, previous.used);
  if (act === 'undo' && state.i > 0) return save(state.used.slice(0, -1));
  if (act === 'steer' && action.i === state.i && valid(value) && state.options[value].ok)
    return save([...state.used, value]);
  if (act === 'land' && state.done) {
    const landed = move(st, { type: 'travel', site: site.id, mode }, perks);
    if (landed === st) return st;
    const world = worlds[site.world],
      first = !hasMark(st, world, mode);
    return {
      ...landed,
      pilot: null,
      passages: { ...st.passages, [world.id]: (st.passages?.[world.id] || 0) | (1 << mode) },
      samples: st.samples + Number(first),
    };
  }
  return st;
}
