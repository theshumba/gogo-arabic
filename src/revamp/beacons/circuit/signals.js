import { routeCall } from '../grounds/phrases.js';
import { WORDS } from '../../../data/opening/learning.js';
import { mix } from '../../expedition/routes.js';
import { tile } from '../court.js';
import { stage } from './rules.js';

// Reuse vocalised course forms intact. The longer signs pair masculine
// indefinite nouns and adjectives in the nominative. No suffix stripping.
const routes = [
  ['shamal', 'janub', 'sharq', 'gharb'],
  ['maa', 'suq', 'miftah', 'alam'],
  ['shams', 'rih', 'matar', 'thalj'],
  ['ahmil', 'afriz', 'aghsil', 'akhtar'],
  ['tard', 'sunduq', 'kis', 'daftar'],
  ['mamarr', 'maabar', 'munataf', 'masar'],
  ['abda', 'usaaid', 'akhtar', 'antahi'],
  ['hadid', 'khashab', 'tin', 'qumash'],
];
const packs = [
  ['alam', 'qumash', 'tard', 'kis', 'color_red', 'color_green', 'color_blue', 'color_yellow'],
  ['khatt', 'qalam', 'miftah', 'alam', 'color_white', 'color_black', 'color_blue', 'color_red'],
  ['maabar', 'mamarr', 'masar', 'bab', 'wasi', 'dayyiq', 'jadid', 'qadim'],
  ['miftah', 'daftar', 'sunduq', 'kis', 'saghir', 'kabir', 'jadid', 'qadim'],
  ['qumash', 'alam', 'kis', 'khatt', 'qasir', 'tawil', 'raqeeq', 'sameek'],
  ['sunduq', 'qalam', 'miftah', 'daftar', 'nazif', 'wasikh', 'naaim', 'khashin'],
  ['tard', 'kis', 'alam', 'qumash', 'nazif', 'wasikh', 'jaaf', 'mubtall'],
  ['maabar', 'mamarr', 'khatt', 'masar', 'qasir', 'tawil', 'wasi', 'dayyiq'],
];
export const decoders = [tile(4, 6), tile(20, 8)];
const text = (id) => WORDS[id].en;
const firstFour = (n) => n % 4;
const other = (n, a) => (a + 1 + (Math.floor(n / 4) % 3)) % 4;
const link = (parts) => parts.flatMap((ids, i) => (i ? ['thumma', ...ids] : ids));
function shortCall(row, salt, triple) {
  const a = firstFour(salt),
    b = other(salt, a);
  const spare = row.filter((_, i) => i !== a && i !== b);
  const [x, y, z, w] = [row[a], row[b], ...spare];
  const variants = triple
    ? [
        [x, y, z],
        [x, z, y],
        [y, x, z],
        [x, y, w],
      ]
    : [
        [x, y],
        [y, x],
        [x, z],
        [z, y],
      ];
  return {
    words: link(variants[0].map((key) => [key])),
    answers: variants.map((line) => line.map(text).join(' → ')),
    tip: triple
      ? 'Read from the right. Find both occurrences of “then” to separate the three calls.'
      : 'Start with the word on the right. The word in the middle means “then”.',
  };
}
function pairedCall(row, salt) {
  const a = firstFour(salt),
    b = other(salt, a);
  const second = mix(salt + 37),
    c = firstFour(second),
    d = other(second, c);
  const [x, y, m, n] = [row[a], row[b], row[c + 4], row[d + 4]];
  const variants = [
    [
      [x, m],
      [y, n],
    ],
    [
      [y, n],
      [x, m],
    ],
    [
      [x, n],
      [y, m],
    ],
    [
      [x, m],
      [y, m],
    ],
  ];
  return {
    words: link(variants[0]),
    answers: variants.map((ids) =>
      ids.map(([noun, adjective]) => text(adjective) + ' ' + text(noun)).join(' → ')
    ),
    tip: 'In each pair the descriptive word follows the object it describes. Start with the object on the right.',
  };
}
export function signalFor(g) {
  const period = stage(g),
    { course, seed } = g.config;
  const run = routeCall(g);
  if (run) return { ...run, cells: decoders };
  const salt = mix(course * 173 + seed * 7 + period * 1789 + 33);
  const pack = period === 2 || period >= 4;
  const index = (period + course + seed) % routes.length;
  const call = pack ? pairedCall(packs[index], salt) : shortCall(routes[index], salt, period === 3);
  const choices = call.answers
    .map((line, id) => ({ line, id, order: mix(salt + id * 17) }))
    .sort((a, b) => a.order - b.order);
  return {
    words: call.words,
    choices: choices.map((c) => c.line),
    token: choices.findIndex((c) => c.id === 0),
    cells: decoders,
    period,
    tip: call.tip,
  };
}
