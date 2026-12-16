import { runners, roles, elements } from './match.js';
import { lanes } from './court.js';

export const passives = [
  ['Second wind', 'Every sprint lasts two extra beats.'],
  ['Home crowd', 'Adds four strength while defending a lit tower.'],
  ['Market eye', 'Collecting supplies earns ten extra tokens.'],
  ['Quick reset', 'All four skills recharge two beats sooner.'],
  ['In company', 'Adds three strength near a teammate, or when alone in a solo match.'],
];
export const kit = [
  { name: 'Running shoes', price: 20, detail: 'Sprints last three more beats.' },
  { name: 'Towel', price: 25, detail: 'Restores stamina every six beats instead of eight.' },
  { name: 'Team sash', price: 35, detail: 'Adds two strength inside a tower ring.' },
  { name: 'Stopwatch', price: 30, detail: 'Skills recharge three beats sooner.' },
  { name: 'Lunch bag', price: 20, detail: 'Every supply stop also restores three stamina.' },
];
export const badges = [
  { name: 'Early start', detail: 'Sprint free for the first three beats.' },
  { name: 'Team colours', detail: 'Two extra strength in the double lane.' },
  { name: 'Reserve', detail: 'Two extra stamina at the start and a higher capacity.' },
];
export const tactics = [
  ['Read the field', 'Teammates choose where to help.'],
  ['Hold lanes', 'Teammates keep to their starting lanes.'],
  ['Follow the double', 'Two teammates chase the lane worth double.'],
  ['Collect supplies', 'Teammates stop at a nearby spring or market.'],
];
const skill = (name, cost, cd, word, detail, fx) => ({ name, cost, cd, word, detail, fx });
const pace = [
  skill('Quick feet', 1, 10, 'tariq', 'Sprint for three beats.', { sprint: 3 }),
  skill('Long stride', 2, 16, 'masar', 'Sprint for six beats.', { sprint: 6 }),
  skill('Flying start', 2, 15, 'jahiz', 'Sprint for four beats with a strength boost.', {
    sprint: 4,
    power: 5,
    duration: 5,
  }),
  skill('Slipstream', 2, 14, 'rih', 'Sprint for three beats with nearby teammates.', {
    sprint: 3,
    share: 4,
  }),
  skill('Fast return', 1, 12, 'ruju', 'Sprint for four beats and ready your second skill.', {
    sprint: 4,
    reset: 1,
  }),
];
const pressure = [
  skill('Raise flag', 2, 13, 'alam', 'Add twelve strength for four beats.', {
    power: 12,
    duration: 4,
  }),
  skill('Hold line', 2, 19, 'himaya', 'Add seven strength for eight beats.', {
    power: 7,
    duration: 8,
  }),
  skill('Lamplight', 1, 11, 'daw', 'Add eight strength for three beats.', {
    power: 8,
    duration: 3,
  }),
  skill('Bridge call', 2, 16, 'maabar', 'Add nine strength for five beats and sprint for two.', {
    power: 9,
    duration: 5,
    sprint: 2,
  }),
];
const support = [
  skill('Share water', 0, 22, 'maa', 'Recover two stamina with nearby teammates.', {
    restore: 2,
    share: 4,
  }),
  skill('Race plan', 0, 23, 'fariq', 'Recover one stamina and refresh everyone’s sprint.', {
    restore: 1,
    reset: 0,
    share: 30,
  }),
  skill('Signal', 0, 22, 'usaaid', 'Give nearby teammates and yourself a short boost.', {
    restore: 1,
    power: 4,
    duration: 4,
    share: 6,
  }),
  skill('Half time', 0, 24, 'istiraha', 'Recover three stamina.', { restore: 3 }),
];
const finishes = [
  skill('Last lap', 3, 42, 'maslak', 'Sprint for seven beats. Gain ten strength for ten beats.', {
    sprint: 7,
    power: 10,
    duration: 10,
  }),
  skill(
    'Home stand',
    3,
    44,
    'aman',
    'Nearby teammates and you gain ten strength for eight beats.',
    { power: 10, duration: 8, share: 4 }
  ),
  skill(
    'Meet at market',
    3,
    45,
    'suq',
    'Restock a camp, sprint for five beats and earn ten tokens.',
    { restock: true, sprint: 5, coins: 10 }
  ),
  skill(
    'Reset clock',
    3,
    41,
    'taghyir',
    'Refresh your first three skills. Add twenty strength for four beats.',
    { refresh: true, power: 20, duration: 4 }
  ),
  skill(
    'Whole team',
    3,
    48,
    'fariq',
    'Everyone on your side sprints for three beats with six extra strength.',
    { share: 30, sprint: 3, power: 6, duration: 6 }
  ),
];
// Three independent choices and a role finish yield 40 distinct line-ups per role.
const starts = [
  'Started racing on the delivery round before the market opened.',
  'Learned the short way home while carrying hot bread.',
  'Spent a summer timing the last ferry from the tower steps.',
  'First joined as a substitute with borrowed shoes.',
  'Kept the score for two seasons before joining the team.',
  'Ran a children’s relay in the square every Friday.',
  'Practised turns along the canal after closing the shop.',
  'Found a faded team sash in the back of a cupboard.',
  'Won a place after a rain delay left the squad one runner short.',
  'Mapped the field in chalk behind the workshop.',
];
const goals = [
  'Wants to win on the same side as a younger cousin.',
  'Keeps a notebook of every final crossing.',
  'Still wears the first medal on a shoelace.',
  'Always runs a warm-up lap in the opposite direction.',
];
export const athletes = runners.map((n) => {
  const v = Math.floor(n.id / 5),
    role = n.role;
  const line = [
    pace[v % 5],
    pressure[Math.floor(v / 5) % 4],
    support[(Math.floor(v / 20) + role * 2 + (v % 5)) % 4],
    finishes[role],
  ];
  return {
    ...n,
    title: roles[role],
    type: elements[n.element],
    laneName: lanes[(v + role) % 3].name,
    history: n.story.split('. ')[0] + '. ' + starts[v % 10] + ' ' + goals[Math.floor(v / 10)],
    skills: line,
    passive: passives[role],
  };
});

export const modes = [
  ['large', '5 vs 5', 'Two teams, four supply stops and all three lanes.'],
  ['small', '3 vs 3', 'A shorter bench. Every change of lane counts.'],
  ['open', 'Free for all', 'Six runners, six colours. Every runner scores alone.'],
];
export const teamColours = ['Gold', 'Blue', 'Coral', 'Green', 'Violet', 'White'];
export const styles = ['Friendly', 'Club', 'Expert'];
export const sideCount = (format) => (format === 'large' ? 5 : format === 'small' ? 3 : 1);
const slots = (format) => (format === 'large' ? 10 : 6);
export const settings = (leader = 0, seed = 0) => {
  const format = 'large';
  return {
    format,
    leader,
    seed,
    badge: 0,
    tactic: 0,
    bans: [],
    picks: autofill(format, [leader], [], seed),
    difficulty: 0,
    calm: true,
    ranked: false,
    watching: false,
  };
};
export function autofill(format, picks, bans, seed = 0) {
  const taken = new Set(bans);
  const crew = Array.from({ length: slots(format) }, (_, i) => {
    const id = picks[i];
    if (!Number.isInteger(id) || !athletes[id] || taken.has(id)) return null;
    taken.add(id);
    return id;
  });
  // Try each role before repeating, using a different pool for every fixture.
  for (let i = 0; i < crew.length; i++) {
    if (crew[i] != null) continue;
    const chosen = new Set(
      crew
        .slice(Math.floor(i / sideCount(format)) * sideCount(format), i)
        .filter((id) => id !== null)
        .map((id) => athletes[id].role)
    );
    const pool = athletes.filter((a) => !taken.has(a.id));
    const first = pool.filter((a) => !chosen.has(a.role));
    const options = first.length ? first : pool;
    const rows = new Set(crew.filter((n) => n != null).map((n) => athletes[n].row));
    const different = options.filter((a) => !rows.has(a.row));
    const chosenPool = different.length ? different : options;
    const id = chosenPool[(seed * 31 + i * 17 + 7) % chosenPool.length].id;
    taken.add(id);
    crew[i] = id;
  }
  return crew;
}
export function editDraft(config, patch) {
  const { shuffle, ...changes } = patch;
  const next = { ...config, ...changes };
  const changed = patch.format && config.format !== patch.format;
  const chosen = changed || shuffle ? [next.picks[0]] : next.picks;
  const picks = autofill(next.format, chosen, next.bans, next.seed);
  return { ...next, picks, leader: picks[0] };
}
export function pick(config, seat, id) {
  if (
    !Number.isInteger(id) ||
    !athletes[id] ||
    config.bans.includes(id) ||
    !Number.isInteger(seat) ||
    config.picks[seat] == null
  )
    return config;
  const picks = [...config.picks],
    old = picks.indexOf(id);
  if (old >= 0) picks[old] = picks[seat];
  picks[seat] = id;
  return editDraft(config, { picks });
}
export function ban(config, id) {
  const bans = config.bans.includes(id)
    ? config.bans.filter((n) => n !== id)
    : [...config.bans, id];
  if (!Number.isInteger(id) || !athletes[id] || bans.length > 4) return config;
  return editDraft(config, { bans });
}
export function legal(config) {
  if (
    !config ||
    !modes.some(([key]) => key === config.format) ||
    !Array.isArray(config.picks) ||
    !Array.isArray(config.bans)
  )
    return false;
  const all = [...config.picks, ...config.bans];
  return (
    config.picks.length === slots(config.format) &&
    config.bans.length <= 4 &&
    new Set(all).size === all.length &&
    all.every((id) => Number.isInteger(id) && !!athletes[id]) &&
    ['watching', 'calm', 'ranked'].every((k) => typeof config[k] === 'boolean') &&
    (config.tactic == null || (Number.isInteger(config.tactic) && !!tactics[config.tactic])) &&
    (config.route == null ||
      (Number.isInteger(config.route) && config.route >= 0 && config.route < 100)) &&
    Number.isInteger(config.seed) &&
    config.seed < 100000000 &&
    config.seed >= 0 &&
    Number.isInteger(config.difficulty) &&
    !!styles[config.difficulty] &&
    Number.isInteger(config.badge) &&
    !!badges[config.badge]
  );
}
