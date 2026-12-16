import { mix, siteFor, worlds, weatherAt } from './routes.js';

// Four seasonal jobs per site. The board keeps the same solution if the
// traveller leaves and returns within the same season. No timers or wagers.
export const projects = [
  [
    'flow',
    'Orchard nursery',
    'Water from the old channel stops short of the new saplings.',
    'A dark line spreads through the soil under the youngest trees.',
    'qanaa',
  ],
  [
    'sort',
    'Stream screen',
    'The wet season has brought loose cargo into the stream screen. Match the labels before it goes back to the ferry.',
    'Water runs freely past the landing. The screen has caught one last yellow leaf.',
    'maa',
    'qumash jarra qalam lawh',
  ],
  [
    'shade',
    'Shade yard',
    'The canvas has twisted in a dust storm. The seedlings need an unbroken patch of shade.',
    'From the gate the square of shade looks like another piece of sky.',
    'zill',
  ],
  [
    'shade',
    'Winter shelter',
    'Gaps in the windbreak let snow into the sheltered beds.',
    'The first clean strip of snow settles outside the fence.',
    'malja',
  ],
  [
    'sort',
    'Sea grass nursery',
    'Loose gear has collected round the nursery ropes. Pair each piece with the right storage tag.',
    'A small patch of sea grass stands straight again.',
    'sahil',
    'shiraa habl anjar lawh',
  ],
  [
    'lamp',
    'Kiln greenhouse',
    'Ash has dimmed the upper windows. Balance the grow lights to the keeper’s readings.',
    'Three lines of light pick out the new shoots in their trays.',
    'daw',
  ],
  [
    'flow',
    'Seed terraces',
    'A wheelbarrow has knocked the water channels out of line.',
    'The farthest terrace is the first to turn green.',
    'badhra',
  ],
  [
    'lamp',
    'Cave garden',
    'The underground nursery shares a dimmer with two other beds. Adjust the lamps together.',
    'The new leaves cast tiny shadows on the wall.',
    'misbah',
  ],
  [
    'shade',
    'Roof screens',
    'A crosswind has lifted the slats over the roof garden.',
    'A little avenue opens between the planters, sheltered from the gusts.',
    'rih',
  ],
  [
    'flow',
    'Courtyard garden',
    'The shared tap is running, but the far end of the courtyard is dry.',
    'A line of wet stones leads all the way to the last pot of mint.',
    'hadiqa',
  ],
  [
    'sort',
    'Rail allotment',
    'A crate came open on the way to the repair yard. Match its contents to the store labels to clear the beds.',
    'The plot beside the tracks is ready to plant.',
    'makhzan',
    'hadid tin khashab jild',
  ],
  [
    'lamp',
    'Sun chamber',
    'The station passes through the shadow of the ring. Set each lamp to its marked level.',
    'The pale leaves tilt towards the lit side of the chamber.',
    'shams',
  ],
].map(([kind, name, task, finish, tag, items]) => ({
  kind,
  name,
  task,
  finish,
  tag,
  items: items?.split(' '),
}));

const steps = [-3, 1, 3, -1],
  directions = [1, 2, 4, 8];
const opposite = (i) => (i + 2) % 4;
const fits = (a, b) =>
  b >= 0 &&
  b < 9 &&
  Math.abs((a % 3) - (b % 3)) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) === 1;
const rotate = (n) => ((n << 1) | (n >> 3)) & 15;
const flip = (i) =>
  steps.reduce((mask, d) => (fits(i, i + d) ? mask | (1 << (i + d)) : mask), 1 << i);

function channel(seed) {
  const inlet = mix(seed) % 3,
    outlet = mix(seed + 1) % 3;
  const solution = Array.from({ length: 9 }, (_, i) => (mix(seed + i + 2) % 2 ? 5 : 3));
  const a = 3 * inlet + 1,
    b = 3 * outlet + 1;
  solution[a - 1] = 10;
  solution[b + 1] = 10;
  if (a === b) solution[a] = 10;
  else {
    solution[a] = a > b ? 9 : 12;
    solution[b] = a > b ? 6 : 3;
    if (Math.abs(a - b) === 6) solution[4] = 5;
  }
  const start = solution.map((mask, i) => {
    let turns = 1 + (mix(seed + 791 * i) % 3);
    while (turns--) mask = rotate(mask);
    return mask;
  });
  // Make the inlet closed initially, independent of the other rotations.
  start[a - 1] = 5;
  return { inlet, outlet, solution, start };
}
export function flow(board, panels) {
  const { inlet, outlet } = board,
    first = inlet * 3;
  const wet = new Set();
  if (panels[first] & 8) wet.add(first);
  for (const i of wet) {
    for (let d = 0; d < 4; d++) {
      const j = i + steps[d];
      if (fits(i, j) && panels[i] & directions[d] && panels[j] & directions[opposite(d)])
        wet.add(j);
    }
  }
  const end = outlet * 3 + 2;
  return { wet, solved: wet.has(end) && Boolean(panels[end] & 2) };
}
function shade(seed) {
  let start = 511;
  const order = Array.from({ length: 9 }, (_, i) => i).sort(
    (a, b) => mix(seed + a) - mix(seed + b)
  );
  for (let i = 0; i < 3 + (seed % 3); i++) start ^= flip(order[i]);
  return { start };
}
function lamps(seed) {
  const target = [0, 1, 2].map((i) => mix(seed + i) % 5);
  const start = target.map((v, i) => (v + 1 + (mix(seed + 7 * i) % 4)) % 5);
  return { target, start };
}
function sort(project, seed) {
  const start = 0;
  const terms = project.items;
  const labels = [0, 1, 2, 3].sort((a, b) => mix(seed + a) - mix(seed + b));
  if (labels.every((n, i) => n === i)) labels.reverse();
  return { terms, labels, start };
}
export function job(st) {
  const site = siteFor(st.site),
    world = worlds[site.world];
  const project = projects[world.c],
    season = Math.floor(st.turn / 6) % 4;
  const seed = mix(site.seed + season * 337);
  const piece =
    project.kind === 'flow'
      ? channel(seed)
      : project.kind === 'lamp'
        ? lamps(seed)
        : project.kind === 'shade'
          ? shade(seed)
          : sort(project, seed);
  const old = st.field?.care?.[st.site];
  const mask = Number.isInteger(old?.mask) ? old.mask & 15 : 0;
  const ready = Number.isInteger(old?.due) && old.due >= 0 && mask > 0 ? old.due : null;
  const saved = old?.season === season && old?.tiles;
  const valid = Array.isArray(piece.start)
    ? Array.isArray(saved) &&
      saved.length === piece.start.length &&
      saved.every((n) => Number.isInteger(n) && n >= 0 && n < 16)
    : Number.isInteger(saved) && saved >= 0 && saved <= 511;
  const tiles = valid ? saved : piece.start;
  const blocked = Boolean(mask & (1 << season));
  const weather = weatherAt(world, site, st.turn).weather;
  const bonus = {
    flow: ['Rain', 'Heat wave'],
    sort: ['Rain', 'Electrical storm', 'Dust storm'],
    shade: ['Heat wave', 'Blizzard', 'Dust storm'],
    lamp: ['Fog', 'Ash fall', 'Meteor shower'],
  }[project.kind].includes(weather);
  return { ...project, ...piece, seed, season, mask, ready, blocked, bonus, tiles };
}
export function solved(j) {
  switch (j.kind) {
    case 'flow':
      return flow(j, j.tiles).solved;
    case 'shade':
      return j.tiles === 511;
    case 'lamp':
      return j.tiles.every((v, i) => v === j.target[i]);
    case 'sort':
      return j.tiles === 15;
  }
}
export function adjust(j, i) {
  if (!Number.isInteger(i) || i < 0 || i > 8) return j.tiles;
  if (j.kind === 'flow') return j.tiles.map((v, n) => (i === n ? rotate(v) : v));
  if (j.kind === 'shade') return j.tiles ^ flip(i);
  if (j.kind === 'lamp' && i < 3)
    return j.tiles.map((v, n) => (n === i || n === (i + 1) % 3 ? (v + 1) % 5 : v));
  if (j.kind === 'sort' && i < 4) return j.tiles | (1 << i);
  return j.tiles;
}
// Hints are derived from the current state, so a player can experiment and
// recover without being asked to reset a board.
export function suggest(j) {
  if (solved(j)) return -1;
  if (j.kind === 'flow') return j.tiles.findIndex((n, i) => n !== j.solution[i]);
  if (j.kind === 'sort') return [0, 1, 2, 3].find((i) => !(j.tiles & (1 << i)));
  if (j.kind === 'shade') {
    for (let taps = 1; taps < 512; taps++) {
      let tiles = j.tiles;
      for (let i = 0; i < 9; i++) if (taps & (1 << i)) tiles ^= flip(i);
      if (tiles === 511) return Math.log2(taps & -taps);
    }
  }
  if (j.kind === 'lamp') {
    for (let a = 0; a < 5; a++)
      for (let b = 0; b < 5; b++)
        for (let c = 0; c < 5; c++) {
          const presses = [a, b, c];
          if (j.tiles.every((n, i) => (n + presses[i] + presses[(i + 2) % 3]) % 5 === j.target[i]))
            return presses.findIndex((n) => n);
        }
  }
  return -1;
}
export function tend(st, act, value, trail) {
  const j = job(st);
  const site = siteFor(st.site);
  const entry = { mask: j.mask, due: j.ready, season: j.season, tiles: j.tiles };
  const save = (updates, record) => ({
    ...st,
    ...updates,
    field: { ...st.field, care: { ...st.field?.care, [st.site]: { ...entry, ...record } } },
  });
  if (act === 'collectCare') {
    if (j.ready === null || j.ready > st.turn) return st;
    return save({ samples: st.samples + 1, supplies: 6 }, { due: null });
  }
  if (j.blocked || j.ready !== null) return st;
  if (act === 'restore') {
    if (!solved(j)) return st;
    const hp = st.health[site.world] ?? 3;
    return save(
      {
        fares: st.fares + Number(j.bonus),
        health: { ...st.health, [site.world]: Math.min(5, hp + (trail?.graze ? 2 : 1)) },
      },
      { mask: j.mask | (1 << j.season), due: st.turn + 1 }
    );
  }
  if (act === 'adjust') {
    const n = j.kind === 'sort' ? value?.left : value;
    if (
      value !== 'reset' &&
      j.kind === 'sort' &&
      (!Number.isInteger(value?.right) || j.labels[value.right] !== n)
    )
      return st;
    const tiles = value === 'reset' ? j.start : adjust(j, n);
    if (tiles !== j.tiles) return save({}, { tiles });
  }
  return st;
}
