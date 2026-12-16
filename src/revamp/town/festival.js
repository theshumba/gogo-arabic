import { neighbours, lanes, fairs, wares } from './town.js';
import { districts } from './district.js';
import { townMap, reached, columns } from './lane.js';
import { detail } from './discoveries.js';
import { record } from './society.js';
import { roomFor, beside } from './roomGrid.js';

// Seven occasions to each fair. An occasion follows an existing landmark
// even if the district changes its arrangement of shops and courtyards.
const programme = [
  [
    0,
    'shade',
    0,
    'A seat in the shade',
    'Hang a scrap of cloth where the first patch of shade touches the square.',
    'People have been pausing there to introduce themselves.',
  ],
  [
    14,
    'pergola',
    2,
    'The jasmine arch',
    'Mark the last opening flower before the shutters close.',
    'The gardeners left a low stem for a child to measure.',
  ],
  [
    22,
    'hive',
    0,
    'First honey',
    'Find the stall where a keeper is sharing the first small jar.',
    'A spoonful went round the entire breakfast table.',
  ],
  [
    2,
    'trees',
    1,
    'Orchard ribbons',
    'Choose a ribbon for the earliest tree to flower.',
    'We counted eleven knots by the end of the street.',
  ],
  [
    12,
    'glass',
    0,
    'Little green roof',
    'Help a grower label the smallest plant under cover.',
    'The label is taller than its owner.',
  ],
  [
    19,
    'bench',
    1,
    'Rest a while',
    'Save a place beside the walkers’ basket.',
    'The last walker left a book for the next one.',
  ],
  [
    6,
    'library',
    2,
    'An open page',
    'Find the book where people have pressed spring leaves.',
    'An acacia leaf has left a fine gold outline.',
  ],
  [
    16,
    'tea',
    0,
    'Cool cups',
    'Carry the first cup to the stall with the lowest counter.',
    'The mint seller brought enough stems for seconds.',
  ],
  [
    15,
    'press',
    1,
    'The long squeeze',
    'Check the label on the press before the lemons arrive.',
    'Six families shared the juice from the final basket.',
  ],
  [
    3,
    'well',
    0,
    'A bucket between us',
    'Find the rope before the early water round.',
    'A knot on the rope marks the level on the hottest morning.',
  ],
  [
    5,
    'canopy',
    1,
    'The shared awning',
    'Look for the cloth that shades two stalls at once.',
    'A strip of white cloth marks where the stalls meet.',
  ],
  [
    10,
    'post',
    2,
    'Letters at sundown',
    'Locate the last bundle of post before the evening cart.',
    'Two replies came back on the very same cart.',
  ],
  [
    11,
    'trees',
    0,
    'The fig line',
    'Find the tree where fruit baskets change hands.',
    'The shortest picker kept the count in a paper book.',
  ],
  [
    18,
    'citrus',
    1,
    'The orange stall',
    'Choose the fruit tree beneath the sellers’ new flag.',
    'The shopkeeper tied a little flag to the last basket.',
  ],
  [
    9,
    'dates',
    0,
    'The first dates',
    'Find a harvest basket that reached the market before the sun.',
    'The last handful is reserved for the people cleaning up.',
  ],
  [
    4,
    'oven',
    1,
    'The open oven',
    'Mark the tray that belongs to the street supper.',
    'The baker cut a loaf long enough to cross two tables.',
  ],
  [
    17,
    'jars',
    2,
    'The olive circle',
    'Match one of the glazed jars before the press closes.',
    'Every jar has a loop tied by a different grower.',
  ],
  [
    7,
    'kiln',
    0,
    'Warm clay',
    'Choose a sample for the potter to take into the courtyard.',
    'The sample is marked with the grower’s initials.',
  ],
  [
    23,
    'salt',
    1,
    'White grains',
    'Help mark the little packages for the kitchen gardens.',
    'The cooks sent back bread with a few grains on top.',
  ],
  [
    8,
    'trays',
    2,
    'The tray walk',
    'Spot the tray at the head of a line of neighbours.',
    'They kept it level all the way to the supper table.',
  ],
  [
    21,
    'loom',
    1,
    'The last reeds',
    'Meet the weavers making a mat from the last dry bundle.',
    'Each weaver added a stripe before passing the shuttle.',
  ],
  [
    20,
    'library',
    0,
    'Under one cover',
    'Find the book that holds everyone’s winter patterns.',
    'The final pattern came folded into a tiny square.',
  ],
  [
    24,
    'canopy',
    1,
    'Silk over the square',
    'Identify the woven cover before the market opens.',
    'The reflected colours moved across the white wall all morning.',
  ],
  [
    13,
    'dye',
    2,
    'Night blues',
    'Look for the last blue sample by lantern light.',
    'We chose the shade that still looked blue after dark.',
  ],
  [
    1,
    'lantern',
    2,
    'Lantern row',
    'Find the lantern that marks the quiet turn.',
    'The lamp keeper saved a second light for the return walk.',
  ],
  [
    0,
    'bench',
    0,
    'A place beside me',
    'Locate the long seat where neighbours share a blanket.',
    'Two people brought blankets and five came to share.',
  ],
  [
    3,
    'mosaic',
    1,
    'Tile by tile',
    'Find the drawing that started this year’s tile pattern.',
    'The weavers drew the last square in coloured thread.',
  ],
  [
    5,
    'chest',
    2,
    'The travelling chest',
    'Choose the box for the cloth that will travel with the morning cart.',
    'Each lane added a scrap for the next town.',
  ],
];
export const secretRoutes = [
  {
    title: 'The pressed flower',
    finish:
      'A tiny white petal slipped between the pages of the street book. In the spring light you can see a drawing of the entire lane through it.',
    steps: [
      ['window', 'Begin where the morning light comes in.'],
      ['plant', 'A loose petal fell beside a taller flower.'],
      ['book', 'Look for the page where it came to rest.'],
    ],
  },
  {
    title: 'The cool corner',
    finish:
      'Behind the cushion is a pattern for a shade cloth. A different neighbour tied each corner to make the last sunny seat cool.',
    steps: [
      ['table', 'Someone set out a cup for you.'],
      ['lamp', 'Follow the shadow to the reading light.'],
      ['seat', 'Where would a tired visitor stop to rest?'],
    ],
  },
  {
    title: 'A harvest to share',
    finish:
      'A packing slip lists a second basket for every household. Each has a blank line for the name of someone to share it with.',
    steps: [
      ['stock', 'Start where the supplies are stored.'],
      ['bench', 'Someone set a sample by the tools.'],
      ['post', 'The last receipt came in a letter.'],
    ],
  },
  {
    title: 'The thread at the door',
    finish:
      'A thread leads from the sample to a winter border. Twenty small patterns, one for each house, meet at the last knot.',
    steps: [
      ['book', 'Look between the family books.'],
      ['craft', 'A length of thread runs to the back work station.'],
      ['shelf', 'Follow it to the display near the door.'],
    ],
  },
];
const dayIndex = (day) => day % 28;
export function eventFor(day) {
  const index = dayIndex(day),
    season = Math.floor(index / 7);
  const [lane, mark, period, title, clue, reply] = programme[index];
  const site = Number(districts[lane].order[districts[lane].marks.indexOf(mark)]);
  const word = detail({ type: 'mark', variant: mark })?.word;
  const host = lane * 20 + ((index * 7 + period * 3) % 20);
  return {
    index,
    lane,
    street: lanes[lane],
    key: 'mark' + site,
    mark,
    period,
    title,
    clue,
    reply,
    host,
    word,
    season,
    fair: fairs[season],
  };
}
export const calendar = programme.map((_, i) => eventFor(i));
export function festivalEntry(s) {
  const event = eventFor(s.day);
  const start = { ...s, id: event.host, period: event.period };
  const map = townMap(start);
  const landmark = map.byKey[event.key];
  const stop = map.groups[landmark.id].counter.pos + 3 * columns;
  return {
    ...start,
    civic: {
      ...s.civic,
      target: event.key,
      festivalDay: s.day,
      last: { lane: event.lane, pos: stop },
    },
  };
}
export const festivalDate = (s, index = dayIndex(s.day)) => {
  const day = s.civic?.festival?.[index];
  return Number.isSafeInteger(day) && day >= 0 && day <= s.day && dayIndex(day) === index
    ? day
    : null;
};
export const attendedToday = (s) => festivalDate(s) === s.day;
export function festivalChoices(s) {
  const event = eventFor(s.day);
  const options = [
    event.word,
    calendar[(event.index + 1) % 28].word,
    calendar[(event.index + 4) % 28].word,
    ...wares,
  ];
  const words = [...new Set(options)].slice(0, 3);
  const n = (event.period + event.index + 1) % 3;
  return [...words.slice(n), ...words.slice(0, n)];
}
export function onSite(s, pos) {
  const event = eventFor(s.day);
  if (neighbours[s.id]?.lane !== event.lane || s.period !== event.period) return false;
  const map = townMap(s);
  return map.open.has(pos) && reached(map.byKey[event.key], pos);
}
export function attend(s, pos, word) {
  const e = eventFor(s.day);
  if (!onSite(s, pos) || word !== e.word || attendedToday(s)) return s;
  const old = record(s, e.host);
  const festival = { ...s.civic?.festival, [e.index]: s.day };
  const friends = {
    ...s.friends,
    [e.host]: { ...old, points: Math.min(20, old.points + 1), fair: s.day },
  };
  const previous = trail(s, e.season);
  // The host who gave the first clue keeps it safely across later seasons.
  const trails = previous
    ? s.civic.trails
    : { ...s.civic?.trails, [e.season]: { host: e.host, index: e.index, step: 0 } };
  return { ...s, coins: s.coins + 4, friends, civic: { ...s.civic, festival, trails } };
}
export function trail(s, season) {
  const v = s.civic?.trails?.[season];
  if (
    !v ||
    !Number.isInteger(v.index) ||
    calendar[v.index]?.season !== season ||
    !Number.isInteger(v.host) ||
    v.host !== calendar[v.index].host ||
    !Number.isInteger(v.step) ||
    v.step < 0 ||
    v.step > 3 ||
    festivalDate(s, v.index) == null
  )
    return null;
  return { ...v, season, ...secretRoutes[season], done: v.step === 3 };
}
export const trails = (s) => secretRoutes.map((_, i) => trail(s, i)).filter(Boolean);
export function trace(s, season, pos) {
  const puzzle = trail(s, season);
  if (
    !puzzle ||
    puzzle.done ||
    puzzle.host !== s.id ||
    !beside(roomFor(s), puzzle.steps[puzzle.step][0], pos)
  )
    return s;
  const next = { host: puzzle.host, index: puzzle.index, step: puzzle.step + 1 };
  return { ...s, civic: { ...s.civic, trails: { ...s.civic.trails, [season]: next } } };
}
