// Short field sentences. Direction and reading order refer to the square
// as seen from above. Translations stay available at every decision.
import { chance, span, delta } from './land.js';

const signs = [
  ['Red · I', 'الْحَمْرَاءِ', 'red'],
  ['Blue · II', 'الزَّرْقَاءِ', 'blue'],
  ['Green · III', 'الْخَضْرَاءِ', 'green'],
  ['Violet · IIII', 'الْبَنَفْسَجِيَّةِ', 'violet'],
];
const corners = [
  ['Northwest', 'الشَّمَالِيَّةِ الْغَرْبِيَّةِ'],
  ['Northeast', 'الشَّمَالِيَّةِ الشَّرْقِيَّةِ'],
  ['Southeast', 'الْجَنُوبِيَّةِ الشَّرْقِيَّةِ'],
  ['Southwest', 'الْجَنُوبِيَّةِ الْغَرْبِيَّةِ'],
];
const rows = ['الْأَوَّلِ', 'الثَّانِي', 'الثَّالِثِ'];
const cuts = ['الْيُسْرَى', 'الْوُسْطَى', 'الْيُمْنَى'];
const rowNames = ['top', 'middle', 'bottom'];
const colNames = ['left', 'centre', 'right'];
export const toolNames = ['Brush', 'Sieve', 'Trace'];
const verbs = [
  ['أُزِيلُ الْغُبَارَ بِالْفُرْشَاةِ.', 'I remove the dust with the brush.'],
  ['أَنْخُلُ التُّرَابَ بِالْمِنْخَلِ.', 'I sift the soil with the sieve.'],
  ['أَنْسَخُ الرَّسْمَ عَلَى الْوَرَقِ.', 'I copy the drawing onto paper.'],
];
export const numbers = [
  'وَاحِدٌ',
  'اِثْنَانِ',
  'ثَلَاثَةٌ',
  'أَرْبَعَةٌ',
  'خَمْسَةٌ',
  'سِتَّةٌ',
  'سَبْعَةٌ',
  'ثَمَانِيَةٌ',
  'تِسْعَةٌ',
];
const meter = {
  sap: ['أَقِيسُ كَمِّيَّةَ الْمَاءِ.', 'I measure the amount of water.'],
  track: ['أَصِلُ بَيْنَ النِّقَاطِ.', 'I join the dots.'],
  tide: ['أُرَاقِبُ اتِّجَاهَ التَّيَّارِ.', 'I watch the direction of the current.'],
  light: ['أُوَجِّهُ الضَّوْءَ نَحْوَ الدَّائِرَةِ.', 'I direct the light towards the circle.'],
  scale: ['أَضَعُ الْأَوْزَانَ عَلَى الْمِيزَانِ.', 'I put the weights on the scale.'],
  plots: ['أُغَيِّرُ شَكْلَ النَّمَطِ.', 'I change the shape of the pattern.'],
  sort: ['أُرَتِّبُ الْأَشْكَالَ فِي صُفُوفٍ.', 'I arrange the shapes in rows.'],
  sequence: ['أَقْرَأُ الْأَعْدَادَ بِالتَّرْتِيبِ.', 'I read the numbers in order.'],
};
const orders = ['بَعْدَ', 'قَبْلَ'];
// At the arcade an initial compass reading is followed by a relative move.
export function readings(land, r) {
  const seed = land.site.seed;
  const k = chance(seed, 13 + r.day * 7, 4),
    j = (k + 1 + chance(seed, 17, 3)) % 4;
  const reverse = chance(seed, 31, 2);
  const start = chance(seed, 40, 4),
    v = 3 - start;
  const horizontal = chance(seed, 63, 2);
  const finish = horizontal ? start ^ 1 : v;
  const [to, en] = (horizontal ? start === 0 || start === 3 : start >= 2)
    ? horizontal
      ? ['الشَّرْقِ', 'east']
      : ['الشَّمَالِ', 'north']
    : horizontal
      ? ['الْغَرْبِ', 'west']
      : ['الْجَنُوبِ', 'south'];
  const order = reverse ? [k, j] : [j, k];
  const sig = order[Math.min(r.read, 1)];
  const last = r.depth === 2;
  const answer =
    (chance(seed, 73, 9) + [0, 1 + chance(seed, 91, 4), 5 + chance(seed, 81, 4)][r.depth % 3]) % 9;
  const row = Math.floor(answer / 3),
    col = answer % 3;
  const tool = (chance(seed, 137, 3) + r.depth) % 3;
  const clause = 'فِي الصَّفِّ ' + rows[row] + '، ';
  return {
    L: {
      cells: land.sensors,
      labels: signs.map((s) => s[0]),
      answer: sig,
      ar:
        'أَقِفُ عِنْدَ الْعَلَامَةِ ' +
        signs[k][1] +
        ' ' +
        orders[reverse] +
        ' الْعَلَامَةِ ' +
        signs[j][1] +
        '.',
      en:
        'I stop at the ' +
        signs[k][2] +
        ' mark ' +
        (reverse ? 'before' : 'after') +
        ' the ' +
        signs[j][2] +
        ' one. ' +
        signs[order[0]][0] +
        ' first, then ' +
        signs[order[1]][0] +
        '.',
    },
    C: { ar: meter[land.profile.rule][0], en: meter[land.profile.rule][1] },
    U: {
      cells: land.hollows,
      labels: corners.map((c) => c[0]),
      answer: r.stone ? finish : start,
      ar: 'أَبْدَأُ مِنَ الزَّاوِيَةِ ' + corners[start][1] + '، ثُمَّ أَسِيرُ نَحْوَ ' + to + '.',
      en: 'I start in the ' + corners[start][0].toLowerCase() + ' corner, then head ' + en + '.',
    },
    D: {
      cells: land.dig,
      labels: span(9, (i) => rowNames[Math.floor(i / 3)] + ' ' + colNames[i % 3]),
      answer,
      tool,
      ar: clause + 'أَخْتَارُ الْخَانَةَ ' + cuts[col] + '. ' + verbs[tool][0],
      en:
        'I choose the ' +
        colNames[col] +
        ' square in the ' +
        rowNames[row] +
        ' row. ' +
        verbs[tool][1],
      deep: last,
    },
  };
}
const finds = [
  [
    'a wooden spacer',
    'Small holes kept the young trunks apart.',
    'an imprint of two joined branches',
    'A nursery once ran along the ridge.',
  ],
  [
    'a knotted fibre loop',
    'The loops once carried a screen for catching mist.',
    'the lower end of a rain gauge',
    'The highest mark sits just below the old walkway.',
  ],
  [
    'a glazed channel tile',
    'Its pale underside stayed cool beneath the sand.',
    'a square lid with a hollow rim',
    'Another water jar fitted over it, hidden from the sun.',
  ],
  [
    'a slate marker',
    'A deep line shows where the ice once came up to.',
    'a pair of scored stones',
    'The two marks on the gorge walls line up in winter.',
  ],
  [
    'a piece of a tide scale',
    'The smallest ticks sit on the sheltered side.',
    'a clay harbour seal',
    'A groove matches the edge of the old landing.',
  ],
  [
    'a fired brick with a hollow centre',
    'A line of these bricks once carried warm air.',
    'a dark streak of ash',
    'The ash lies below a newer working floor.',
  ],
  [
    'a grooved seed board',
    'Each row left room for a second crop.',
    'a tiny clay measure',
    'Its rim fits the first hole in the seed board.',
  ],
  [
    'a ceramic wick holder',
    'The notch on the rim faces the inner wall.',
    'a mason’s mark',
    'It appears on the lowest course of the arch as well.',
  ],
  [
    'a woven cord end',
    'A crossed knot marks the windward side.',
    'a metal collar',
    'The pinhole was made for a second mast.',
  ],
  [
    'a numbered paving brick',
    'Its number is the old street address.',
    'a brass shop sign',
    'The first house on this block was a print shop.',
  ],
  [
    'a brass spacer',
    'It leaves just enough room for a turning wheel.',
    'a stamped packing slip',
    'A whole row of parts came from the same workshop.',
  ],
  [
    'a glass dial',
    'Tiny dots record the passing of a shadow.',
    'a folded observation card',
    'Two stations once shared the same clock.',
  ],
];
export function notebook(land) {
  const [a, b, c, d] = finds[land.world.c],
    p = land.profile;
  return [
    [a, b],
    [p.find, p.note],
    [c, d],
  ];
}

// A second reader of the survey has to recover the seal by following
// the original observation order, rather than matching a written colour.
export function seal(land, r) {
  const markers = [0, 1].map((read) => readings(land, { ...r, read }).L.answer);
  const hidden = chance(land.site.seed, 417, 2);
  const lock = chance(land.site.seed, 418, 2);
  const place = lock ? 'الثَّانِيَةِ' : 'الْأُولَى';
  const choose = hidden ? 'آخِرِ' : 'أَوَّلِ';
  const answer = [markers[hidden], readings(land, { ...r, depth: lock }).D.tool];
  return r.latch
    ? {
        answer: answer[1],
        labels: toolNames,
        ar: 'أَخْتَارُ أَدَاةَ الطَّبَقَةِ ' + place + '.',
        en: 'I select the tool of the ' + (lock ? 'second' : 'first') + ' layer.',
      }
    : {
        answer: answer[0],
        labels: signs.map((s) => s[0]),
        ar: 'أَخْتَارُ لَوْنَ ' + choose + ' عَلَامَةٍ.',
        en: 'I select the colour of the ' + (hidden ? 'last' : 'first') + ' mark.',
      };
}
export function report(r) {
  const planted = r.choice === 2;
  return {
    ar: planted ? 'حَمَيْنَا النَّبَاتَاتِ الصَّغِيرَةَ.' : 'رَفَعْنَا الْمَمَرَّ فَوْقَ الْمَاءِ.',
    en: planted ? 'We protected the young plants.' : 'We raised the path above the water.',
    labels: ['A new roof', 'A raised path', 'Protected seedlings'],
    answer: r.choice,
  };
}
export function bearing(land, at, goal) {
  const [dx, dy] = delta(at, land.pins[goal]);
  const words = [];
  if (dy) words.push(dy > 0 ? ['الْجَنُوبِ', 'south'] : ['الشَّمَالِ', 'north']);
  if (dx) words.push(dx > 0 ? ['الشَّرْقِ', 'east'] : ['الْغَرْبِ', 'west']);
  return {
    ar: 'أَتَّجِهُ نَحْوَ ' + words.map((w) => w[0]).join(' وَ') + '.',
    en: 'I head ' + words.map((w) => w[1]).join(' and ') + '.',
  };
}
