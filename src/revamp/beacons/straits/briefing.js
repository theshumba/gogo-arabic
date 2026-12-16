import { weatherPeriod } from './mandates.js';
import { WORDS } from '../../../data/opening/learning.js';
import { mix } from '../../expedition/routes.js';
import { course, cardinal } from './coast.js';
import { scale } from '../match.js';
import { athletes } from '../athletes.js';

export const missions = {
  aid: [
    'Rescue call',
    'Find the three supply packs at the numbered posts. Carry each one back to the gold diamond on the left.',
  ],
  relay: [
    'District relay',
    'Take a post by reaching its flag. Each gold post earns one point per beat. The marked post earns two.',
  ],
  works: [
    'Build day',
    'Take materials from your diamond to each numbered post. Restock at home between trips.',
  ],
  race: [
    'Invite a duel',
    'One runner on each side. Touch your three posts in order, then return home before your rival.',
  ],
  redress: [
    'Repair duty',
    'Visit each numbered post with a repair bundle. Restock at home between trips.',
  ],
};
export const quantity = (n, one, many = one + 's') => n + ' ' + (n === 1 ? one : many);
export const grounds = [
  [
    'Boardwalk',
    'Mud',
    'Rain',
    'Dry track',
    'Long jump',
    'Jump across the next low bank, up to two squares wide. Mud cannot slow you for three beats.',
  ],
  [
    'Current',
    'Shallows',
    'Low tide',
    'High tide',
    'Trim sail',
    'For four beats any current can take you forward, even against the tide. Shallows stay passable at speed.',
  ],
  [
    'Thermal',
    'Cloud',
    'Crosswind',
    'Clear sky',
    'Gain height',
    'Fly above one ridge up to three squares wide. Keep your speed in cloud for four beats.',
  ],
];
export const periods = ['Spring', 'Summer', 'Autumn', 'Winter'];
export function conditions(g, steps = 0) {
  const b = course(g.district),
    { region } = b.d;
  const period = weatherPeriod(g);
  const phase = Math.floor((g.tick + steps) / period),
    index = (phase + g.seed) % 4;
  const wind = [0, 2, 1, 3][(index + region) % 4],
    rough = index % 2 === 1;
  return {
    wind,
    rough,
    remaining: period - ((g.tick + steps) % period),
    name: grounds[region][rough ? 2 : 3],
    direction: cardinal[wind],
  };
}
export function affinity(g, a, index = 0) {
  const type = (course(g.district).d.surface + index * 7 + (g.season % 4)) % 24;
  return { type, multiplier: scale(athletes[a.id].element, type) };
}

// The radio conveys field orders using the same vocalised vocabulary as the
// word book. Noun phrases stay masculine, indefinite and in the nominative.
const needs = [
  ['kis', 'sunduq', 'saghir', 'kabir'],
  ['qumash', 'alam', 'jaaf', 'mubtall'],
  ['daftar', 'tard', 'jadid', 'qadim'],
  ['kis', 'qumash', 'nazif', 'wasikh'],
  ['alam', 'khatt', 'color_green', 'color_blue'],
  ['maabar', 'mamarr', 'wasi', 'dayyiq'],
  ['masar', 'tariq', 'tawil', 'qasir'],
  ['miftah', 'sunduq', 'saghir', 'kabir'],
  ['qumash', 'kis', 'sameek', 'raqeeq'],
  ['alam', 'tard', 'color_red', 'color_yellow'],
  ['daftar', 'sunduq', 'jaaf', 'mubtall'],
  ['mamarr', 'maabar', 'jadid', 'qadim'],
];
// Deliberate sequences from jobs on the coast. Incorrect English choices
// swap two steps, so knowing only the first word is never sufficient.
const actions = [
  ['ujahhiz', 'ahmil', 'usaaid'],
  ['ajma', 'afriz', 'aghsil'],
  ['ahsub', 'uraji', 'usahhih'],
  ['ulahiz', 'uballigh', 'ataawan'],
  ['aftah', 'uslih', 'ughliq'],
  ['aamal', 'antahi', 'artah'],
  ['abda', 'usharik', 'artah'],
  ['akhtar', 'ajma', 'afriz'],
  ['usaaid', 'ataawan', 'usharik'],
  ['aghsil', 'ujahhiz', 'ahmil'],
  ['ujahhiz', 'azra', 'araa'],
  ['afriz', 'ahsub', 'uballigh'],
  ['aftah', 'ulahiz', 'uballigh'],
  ['artah', 'abda', 'aamal'],
  ['usharik', 'usaaid', 'artah'],
  ['ujahhiz', 'ajma', 'ahmil'],
  ['ulahiz', 'uraji', 'usahhih'],
  ['ajma', 'ahmil', 'artah'],
  ['ahsub', 'adfa', 'ahmil'],
  ['usahhih', 'uraji', 'uballigh'],
  ['ujahhiz', 'aftah', 'usharik'],
  ['ajma', 'aghsil', 'athhan'],
  ['abda', 'uslih', 'antahi'],
  ['ataawan', 'uslih', 'artah'],
];
const manifest = [
  ['kharita', 'tadhkira', 'risala', 'qaima'],
  ['shiraa', 'watad', 'qumash', 'khashab'],
  ['safina', 'manara', 'mina', 'jazira'],
  ['khatm', 'qalam', 'tawqi', 'daftar'],
  ['tariq', 'suq', 'mahatta', 'bab'],
  ['alam', 'ishara', 'daw', 'shiraa'],
  ['shihna', 'sunduq', 'kis', 'tard'],
  ['shams', 'rih', 'matar', 'asifa'],
];
const position = (n, i) => [n, (n + i) % 3, (n + 3 - i) % 3];
const then = (items) => items.flatMap((id, i) => (i ? ['thumma', id] : [id]));
function order(q) {
  const [x, y, z] = actions[q % actions.length];
  return {
    prompt: 'Which shift plan did the captain send?',
    words: then([x, y, z]),
    options: [
      [x, y, z],
      [x, z, y],
      [z, y, x],
    ].map((a) => a.map((w) => WORDS[w].en).join(' · ')),
    tip: 'Start at the right. Find the two words for “then” to separate the jobs.',
  };
}
function labels(q) {
  const [a, b, c, d] = needs[q % needs.length];
  const [noun, other] = mix(q + 13) % 2 ? [a, b] : [b, a],
    [adj, alternate] = mix(q + 23) % 2 ? [c, d] : [d, c];
  return [
    [noun, adj],
    [other, adj],
    [noun, alternate],
  ];
}
const phrase = ([n, j]) => WORDS[j].en + ' ' + WORDS[n].en;
function request(q) {
  const pairs = labels(q);
  return {
    prompt: 'What is the steward looking for?',
    words: pairs[0],
    options: pairs.map(phrase),
    tip: 'The noun comes first on the right. The second word describes it.',
  };
}
function double(q) {
  const [one, two] = labels(q),
    [next, other] = labels(mix(q));
  if (one[0] === next[0]) return request(q);
  return {
    prompt: 'Repeat the two labels to the steward in order.',
    words: [...one, 'thumma', ...next],
    options: [
      [one, next],
      [two, next],
      [one, other],
    ].map((row) => row.map(phrase).join(' · ')),
    tip: 'Each noun has its own description. Begin with the pair on the right.',
  };
}
function dispatch(q) {
  const j = q % manifest.length;
  const terms = manifest[j],
    a = mix(q) % 4,
    b = (a + 1 + (mix(q + 11) % 3)) % 4;
  const [x, y, z, w] = [terms[a], terms[b], ...terms.filter((_, i) => i !== a && i !== b)];
  return {
    prompt: 'Report the three signals in order.',
    words: then([x, y, z]),
    options: [
      [x, y, z],
      [x, w, y],
      [y, x, z],
    ].map((row) => row.map((k) => WORDS[k].en).join(' · ')),
    tip: 'The list reads right to left. Find “then” twice, and check what comes between them.',
  };
}
function bearings(q) {
  const compass = ['sharq', 'janub', 'gharb', 'shamal'],
    x = q % 4,
    y = (x + 1 + (mix(q) % 3)) % 4;
  const spare = (y + 1) % 4;
  return {
    prompt: 'Repeat the two bearings to the crew.',
    words: then([compass[x], compass[y]]),
    options: [
      [x, y],
      [y, x],
      [x, spare],
    ].map(([i, j]) => cardinal[i] + ' then ' + cardinal[j]),
    tip: 'The first bearing is on the right. The middle word means “then”.',
  };
}
export function radio(g) {
  const n = g.answered,
    key = mix(g.seed * 271 + 113 * n + 7 * g.district + 31 * g.week);
  const make = [request, order, bearings, dispatch, double][(n + g.district + g.week) % 5],
    task = make(key);
  const permutation = position(mix(key) % 3, 1 + (mix(key + 1) % 2));
  return {
    ...task,
    options: permutation.map((i) => task.options[i]),
    correct: permutation.indexOf(0),
    terms: task.words.map((id) => WORDS[id]),
    text: task.words.map((id) => WORDS[id].ar).join(' '),
  };
}

export function answer(g, pick) {
  if (
    !Number.isInteger(pick) ||
    pick < 0 ||
    pick > 2 ||
    g.finished ||
    g.answered >= 3 ||
    g.tick < g.answered * 12
  )
    return g;
  const task = radio(g),
    right = task.correct === pick;
  return {
    ...g,
    answered: g.answered + 1,
    accurate: g.accurate + Number(right),
    crew: right
      ? g.crew.map((a) =>
          a.side
            ? a
            : { ...a, energy: athletes[a.id].capacity, surge: Math.max(g.reading ? 4 : 3, a.surge) }
        )
      : g.crew,
    notice: right
      ? 'Call verified. The gold crew has full stamina and ' +
        (g.reading ? 'four' : 'three') +
        ' fast beats.'
      : 'The captain repeated “' + task.options[task.correct] + '”. No penalty.',
  };
}
