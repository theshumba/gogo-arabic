// The tally and instructions are calculated from the same 5 × 4 board that grows the crops.
// No second garden, inventory or clock. An unconfirmed line only lives on the screen.
import { seedBank } from './catalog.js';
import { activeFields, daysGrowth } from './seasonWork.js';
import { addHoney } from './fieldwork.js';
import { flowers, growth, inspectBed, ready, season, weather } from './gardens.js';
import { continuous, distance, inBounds, nextTo, tiles, today, walks } from './fieldMarks.js';

export const titles = { water: 'Water run', bloom: 'Flower trail', patrol: 'Leaf patrol' };

export const finishLabel = {
  water: 'Send the water',
  bloom: 'Open the flower trail',
  patrol: 'Mark the beds checked',
};
export const help = {
  water:
    'Lead the water from the spring marker to the requested bed. Growing crops you pass will keep water into tomorrow.',
  bloom:
    'Pass the flowers before the crop. Bees reach every growing bed after the flowers and make a comb if there’s room.',
  patrol:
    'Inspect the leaves in the requested bed. Each growing bed along the patrol gets protection for one rest.',
};
const signs = [
  [
    'أَرَى ثُقُوبًا صَغِيرَةً فِي وَسَطِ الْوَرَقَةِ.',
    'I see little holes in the middle of the leaf.',
    'Holes in the middle',
    'The middle needs a closer look. The keeper fits a fine cover for the night.',
  ],
  [
    'بَيْنَ حَافَتَيِ الْوَرَقَةِ خَطٌّ أَبْيَضُ مُتَعَرِّجٌ.',
    'A winding white line runs between the two edges of the leaf.',
    'A winding line',
    'The keeper follows the line all the way to the edge. The neighbouring leaves are clear.',
  ],
  [
    'عَلَى طَرَفِ الْوَرَقَةِ بُقَعٌ صَفْرَاءُ.',
    'There are yellow spots at the edge of the leaf.',
    'Spots at the edge',
    'The keeper checks each spot and watches the next row too.',
  ],
];
export function sample(p) {
  const order = [
    [1, 2, 0],
    [2, 0, 1],
    [0, 2, 1],
    [2, 1, 0],
    [0, 1, 2],
    [1, 0, 2],
  ][(p.day + 2 * p.end + p.start) % 6];
  const correct = (p.day + Math.floor(p.end / 5) + p.start * 2) % 3;
  const [ar, en, , note] = signs[correct];
  return { ar, en, correct, note, choices: order.map((n) => ({ n, name: signs[n][2] })) };
}
const ordinals = ['الْأَوَّلِ', 'الثَّانِي', 'الثَّالِثِ', 'الرَّابِعِ', 'الْخَامِسِ'];
const position = (i) =>
  ['فِي الصَّفِّ', ordinals[Math.floor(i / 5)], 'وَالْعَمُودِ', ordinals[i % 5]].join(' ');
export const coordinates = (i) => 'row ' + (Math.floor(i / 5) + 1) + ', column ' + ((i % 5) + 1);
export function locationWords(plan) {
  const target = position(plan.end),
    en = coordinates(plan.end);
  if (plan.kind === 'bloom')
    return [
      [
        ['مُرَّ بِالزَّهْرِ', position(plan.via)].join(' ') + '،',
        'Pass the flowers in ' + coordinates(plan.via) + '.',
        plan.via,
      ],
      [
        ['ثُمَّ صِلْ إِلَى الزَّرْعِ', target].join(' ') + '.',
        'Then reach the plant in ' + en + '.',
        plan.end,
      ],
    ];
  return [
    [
      [plan.kind === 'patrol' ? 'تَفَقَّدِ الْأَوْرَاقَ' : 'اِسْقِ الزَّرْعَ', target].join(' ') +
        '.',
      (plan.kind === 'patrol' ? 'Check the leaves in ' : 'Water the plant in ') + en + '.',
      plan.end,
    ],
  ];
}
// Breadth first search with the far bed reserved until the blossom is reached.
// When a path goes round a corner the reverse search can recover a shorter arm.
function through(start, end, via, blocked) {
  const run = (a, b, avoid) => {
    const queue = [[a]],
      seen = new Set(avoid);
    seen.add(a);
    for (const path of queue) {
      const tip = path.at(-1);
      if (tip === b) return path;
      for (const k of nextTo(tip))
        if (!seen.has(k)) {
          seen.add(k);
          queue.push([...path, k]);
        }
    }
  };
  if (via == null || via === start) return run(start, end, blocked);
  const trySide = (a, b) => {
    const first = run(a, via, [...blocked, b]);
    if (!first) return;
    const second = run(via, b, [...blocked, ...first.slice(0, -1)]);
    if (second) return [...first, ...second.slice(1)];
  };
  const a = trySide(start, end),
    b = trySide(end, start)?.reverse();
  return a && (!b || b.length >= a.length) ? a : b;
}
export function bestNext(plan, line) {
  const head = line.at(-1);
  if (head === plan.end) return;
  const route = through(
    head,
    plan.end,
    line.includes(plan.via) ? null : plan.via,
    line.slice(0, -1)
  );
  if (route && line.length + route.length - 1 <= plan.limit) return route[1];
}
export function lineOk(plan, line) {
  return (
    continuous(line) &&
    line[0] === plan.start &&
    line.length <= plan.limit &&
    line.at(-1) === plan.end &&
    (plan.via == null || line.includes(plan.via))
  );
}
export function changeLine(p, line, i) {
  const last = line.at(-1);
  if (!inBounds(i)) return [line, 'The path stops at the wall.'];
  if (i === last) return [line, ''];
  if (line.includes(i))
    return [line.slice(0, line.indexOf(i) + 1), 'Back to ' + coordinates(i) + '.'];
  if (last === p.end)
    return [line, 'The request is filled. Confirm it or go back along your line.'];
  if (distance(last, i) !== 1) return [line, 'Take one step at a time, across or down a row.'];
  if (line.length >= p.limit) return [line, 'Out of steps. Go back to a square you passed.'];
  if (i === p.end && p.via != null && !line.includes(p.via))
    return [line, 'Find the requested flowers before arriving at the crop.'];
  const path = [...line, i];
  return [
    path,
    i !== p.end && bestNext(p, path) == null
      ? 'There’s no way through from here. Tap a previous square to go back.'
      : '',
  ];
}
export function recipient(c) {
  return !!c && (c.item === 'Orchard' || (c.crop && !ready(c)));
}
export const bedName = (c) =>
  c?.crop || (c?.item === 'Orchard' ? c.tree || 'Date' : c?.item || 'Open soil');
export function reached(f, p, line) {
  const beyond = p.via != null ? line.indexOf(p.via) : -1;
  if (p.via != null && beyond < 0) return [];
  return line
    .slice(beyond + 1)
    .filter((i) => recipient(f[p.place][i]) && (p.kind !== 'patrol' || f[p.place][i].crop));
}
function priority(f, place, i, kind) {
  const c = f[place][i],
    s = growth(f, i, place);
  if (kind === 'patrol') {
    if (c.pest) return 200;
    if (inspectBed(f, place, i, 'Pests', s).pest) return 100;
    return s.protectedBed || s.guard || c.screen ? 0 : 30;
  }
  const tree = c.item === 'Orchard';
  if (kind === 'bloom')
    return (
      (s.pollinated ? 0 : 40) +
      (tree
        ? seedBank[c.tree || 'Date'].season === season(f.day)
          ? 26
          : 0
        : c.pollinated
          ? 3
          : 24)
    );
  if (tree) return !s.irrigated && c.trellis ? 27 : 0;
  return (
    (!s.watered ? 65 : 0) +
    (!s.irrigated ? 24 : 0) +
    (seedBank[c.crop].days - c.age > daysGrowth(s) ? 14 : 4)
  );
}
export function request(f, place, kind) {
  if (!activeFields.includes(place) || !walks.includes(kind)) return null;
  const day = f.day,
    grid = f[place],
    past = today(f, place)[kind];
  if (past)
    return {
      kind,
      place,
      day,
      start: past.path[0],
      end: past.path.at(-1),
      via: past.at ? past.path[past.at] : null,
      done: past.path,
      limit: past.path.length,
    };
  const ends = tiles.filter((i) => recipient(grid[i]) && (kind !== 'patrol' || grid[i].crop));
  if (!ends.length)
    return { missing: 'Plant a growing crop or collect your ripe beds first.', supply: 'Wheat' };
  const matches = (name) => tiles.filter((i) => grid[i]?.item === name);
  let starts =
    kind === 'water'
      ? [...matches('Irrigation'), ...matches('Rain barrel')]
      : kind === 'bloom'
        ? matches('Hive')
        : [...matches('Herb border'), ...matches('Lavender border')].filter(
            (i) => grid[i].gathered !== day
          );
  const stops =
    kind === 'bloom'
      ? tiles.filter((i) => flowers[grid[i]?.item] && grid[i].gathered !== day)
      : [null];
  if (kind === 'bloom' && !starts.length)
    return { missing: 'Set up a hive in this field to start a flower trail.', supply: 'Hive' };
  if (!stops.length)
    return {
      missing: 'Add a flower bed or let a cut border grow back overnight.',
      supply: 'Garden flowers',
    };
  if (!starts.length) starts = [0, 4, 15, 19];
  const rotate = (i) => (i + day * 7 + activeFields.indexOf(place) * 3) % 20;
  ends.sort(
    (a, b) => priority(f, place, b, kind) - priority(f, place, a, kind) || rotate(a) - rotate(b)
  );
  for (const end of ends) {
    let best = null;
    for (const start of starts) {
      if (start === end) continue;
      for (const via of stops) {
        const path = through(start, end, via, []);
        if (!path || path.length > (kind === 'bloom' ? 15 : 8)) continue;
        const score =
          Math.abs(path.length - (kind === 'bloom' ? 7 : 5)) * 30 +
          ((rotate(start) + rotate(via || 0)) % 19);
        if (!best || score < best.score) best = { path, score, via, start };
      }
    }
    if (best) {
      const { start, path, via } = best;
      const spare = kind === 'water' && weather(day) === 'Heat' ? 0 : 2;
      return { day, place, kind, start, end, via, path, limit: path.length + spare };
    }
  }
  return {
    missing: 'Leave a little room between the hive, flowering border and growing beds.',
    supply: 'Garden flowers',
  };
}
export function registerWalk(f, act) {
  const { place, kind, path, day, leaf } = act;
  const p = request(f, place, kind);
  if (!p || day !== f.day || p.done || p.missing || !lineOk(p, path))
    return [null, 'Follow a fresh request for today.'];
  if (kind === 'patrol' && leaf !== sample(p).correct)
    return [null, 'Look more closely at the leaf.'];
  if (f.fieldPaths?.day !== day) f.fieldPaths = { day };
  const at = p.via == null ? 0 : path.indexOf(p.via);
  (f.fieldPaths[place] ||= {})[kind] = { path: path.slice(), at };
  const beds = reached(f, p, path);
  if (kind === 'patrol') for (const i of beds) f[place][i].pest = false;
  let extra = '';
  if (kind === 'bloom') {
    const flower = flowers[f[place][p.via].item];
    extra = addHoney(f[place][p.start], flower, 1)
      ? ' One comb of ' + flower.toLowerCase() + ' honey.'
      : ' The hive is full.';
  }
  return [
    f,
    titles[kind] +
      ' · ' +
      beds.length +
      (beds.length === 1 ? ' bed' : ' beds') +
      ' reached.' +
      (extra || ' Rest when you are ready.'),
  ];
}
