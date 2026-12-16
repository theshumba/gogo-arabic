// Vowelled MSA draft. Complete phrases retain their actual case endings.
// Each command describes two physical parts of this particular fixture.
import { lanes, camps } from '../court.js';
import { stage } from '../circuit/rules.js';
import { mix } from '../../expedition/routes.js';
import { pitchOf } from './maps.js';

const stops = [
  ['a spring', 'الْعَيْنِ', 'بِالْعَيْنِ', 'a water spring'],
  ['a market', 'السُّوقِ', 'بِالسُّوقِ', 'the market'],
  ['a sprint mat', 'بِسَاطِ السُّرْعَةِ', 'بِبِسَاطِ السُّرْعَةِ', 'the sprint mat'],
];
const ends = [
  ['الْبُرْجِ الشَّمَالِيِّ', 'the northern tower'],
  ['الْبُرْجِ الْأَوْسَطِ', 'the middle tower'],
  ['الْبُرْجِ الْجَنُوبِيِّ', 'the southern tower'],
];
const first = [
  ['أَمُرُّ', 'I pass', true],
  ['أَبْدَأُ مِنَ', 'I start from'],
  ['أَنْطَلِقُ مِنَ', 'I set off from'],
  ['أَصِلُ إِلَى', 'I reach'],
  ['أَذْهَبُ إِلَى', 'I go to'],
  ['أَتَوَجَّهُ إِلَى', 'I head to'],
];
const last = [
  ['أُسْرِعُ إِلَى', 'I hurry to'],
  ['أَرْكُضُ نَحْوَ', 'I run towards'],
  ['أَتَّجِهُ إِلَى', 'I head towards'],
  ['أَعُودُ إِلَى', 'I return to'],
  ['أَقِفُ عِنْدَ', 'I stand at'],
  ['أُوَاصِلُ السَّيْرَ إِلَى', 'I continue to'],
];
const messages = new Map();
export function routeCall(g) {
  const m = pitchOf(g),
    period = stage(g);
  if (!m || period % 2 === 0) return null;
  const key = [g.config.course, g.config.seed, period].join('/');
  if (messages.has(key)) return messages.get(key);
  const salt = mix(947 * g.config.seed + 317 * m.id + 101 * period);
  const kind = (m.garden + Math.floor(period / 2)) % 3;
  const lane = (m.cut + g.config.seed + period) % 3;
  const [verb, meaning, by] = first[salt % first.length];
  const [finish, target] = last[(salt >>> 9) % last.length];
  // min + a definite noun with an initial consonant cluster. The first two
  // nouns need the linking vowel. The third starts with a vocalised baa.
  const start = kind === 2 ? verb.replace(/مِنَ$/u, 'مِنْ') : verb;
  const pieces = [
    [start, meaning],
    [stops[kind][by ? 2 : 1], stops[kind][3]],
    ['ثُمَّ', 'then'],
    [finish, target],
    ends[lane],
  ];
  const other = (lane + 1 + (salt % 2)) % 3,
    alt = (kind + 1 + ((salt >>> 7) % 2)) % 3;
  const label = (k, l) => stops[k][0] + ' → ' + lanes[l].name;
  const options = [label(kind, lane), label(kind, other), label(alt, lane), label(alt, other)]
    .map((line, i) => ({ line, i, sort: mix(salt + 17 * i) }))
    .sort((a, b) => a.sort - b.sort);
  const call = {
    phrase: pieces.map(([word], i) => word + (i === 1 ? '،' : '')).join(' ') + '.',
    pieces,
    period,
    lane,
    choices: options.map((c) => c.line),
    token: options.findIndex((c) => !c.i),
    tip: 'Read the first stop on the right. The word ثُمَّ means “then”. The last adjective tells you which tower.',
    stops:
      kind === 2
        ? [...m.fast]
        : camps.filter((c) => c.type === (kind === 0 ? 'spring' : 'market')).map((c) => c.cell),
  };
  if (messages.size >= 90) messages.clear();
  messages.set(key, call);
  return call;
}
