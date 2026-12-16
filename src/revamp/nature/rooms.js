// Small tasks in each keeper's room. Arabic labels and the number stamps
// are separate cards from the existing word book, never generated phrases.
import { companionCare } from './companion.js';
import { homeOf, practiceCare, cleanBank, keep, zone, wildlife, waterGarden } from './wildlife.js';
import { roles, reserves } from './shifts.js';

export const shelves = {
  duck: {
    title: 'The reed store',
    ask: 'Can you lay out the breakfast supplies and my clean jars?',
    stock: ['jarra', 'salla', 'qamh'],
  },
  horse: {
    title: 'The stable hooks',
    ask: 'Pack the brushes and baskets. The straw labels go to the stable door.',
    stock: ['fursha', 'tibn', 'salla'],
  },
  sheep: {
    title: 'The weaving shelf',
    ask: 'Will you sort the weaver’s order before the cloth cart arrives?',
    stock: ['suf', 'qumash', 'khayt'],
  },
  goose: {
    title: 'The gate office',
    ask: 'Someone mixed the supplies for the gate staff and the pier. Help me sort them.',
    stock: ['fanus', 'ishara', 'kharita'],
  },
  camel: {
    title: 'The caravan scales',
    ask: 'Our reading bags and boxes have lost their labels. Check the order for the school.',
    stock: ['haqiba', 'sunduq', 'kitab'],
  },
  cow: {
    title: 'The resting field',
    ask: 'The workers need their supplies before they put up the shade cloth.',
    stock: ['qumash', 'maa', 'khashab'],
  },
  chicken: {
    title: 'The garden counter',
    ask: 'The garden team sent a slip for new labels. Match the items on the trays.',
    stock: ['siniyya', 'badhra', 'nabta'],
  },
};
export const hides = {
  frog: {
    title: 'The reed screens',
    ask: 'Mark the quiet parts of the pond on these three weather cards.',
    stock: ['birka', 'zahra', 'sakhra'],
  },
  swan: {
    title: 'The landing book',
    ask: 'Use the pier log to match the weather with each view from the hide.',
    stock: ['abbara', 'qarib', 'diffa'],
  },
  capybara: {
    title: 'The pool notebook',
    ask: 'Label these views so the keeper knows when the path was quiet.',
    stock: ['maa', 'shajara', 'masar'],
  },
  mouse: {
    title: 'The hedge log',
    ask: 'Our gardener made these drawings through the hedge. Can you file all three?',
    stock: ['hadiqa', 'bawwaba', 'malja'],
  },
  vulture: {
    title: 'The ridge window',
    ask: 'Mark each view with the weather at the lookout. Stay inside with me.',
    stock: ['sakhra', 'nakhla', 'tariq'],
  },
};
const names = Object.keys({ ...shelves, ...hides });
const weather = ['shams', 'sahab', 'rih', 'matar'];
const cuts = [
  [0, 1, 2],
  [2, 1, 0],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
];
const shuffle = (items, seed) => cuts[seed % cuts.length].map((i) => items[i]);
export function signed(s, id, day) {
  const log = s.reserve.rooms?.[id];
  return log?.day === day && log.index === 3;
}
export function available(s, id) {
  if (roles[id]) return !!companionCare(s, id);
  if (!reserves[id]) return false;
  const entry = s.reserve.book[id];
  return !!entry && (!wildlife[id].report || entry.rescued);
}
export function request(s, id, day) {
  const hide = !!hides[id];
  const info = (hide ? hides : shelves)[id];
  const log = s.reserve.rooms?.[id];
  const visits = log?.visits ?? 0;
  const fresh = { day, index: 0, help: false, mistakes: 0, visits };
  const record = log?.day === day ? log : fresh;
  const seed = day + names.indexOf(id) * 7;
  const shift = Math.min(2, Math.floor((visits - Number(record.index === 3)) / 2)) * 3;
  const stamps = Array.from({ length: 3 }, (_, i) =>
    hide ? weather[(seed + i) % 4] : 'num_' + (1 + shift + i)
  );
  const labels = shuffle(info.stock, seed * 5 + 2),
    tags = shuffle(stamps, seed);
  const grid = labels.flatMap((w) => tags.map((k) => [w, k]));
  const slips = shuffle(info.stock, seed * 11 + day + 5).map((w, i) => [
    w,
    stamps[(seed * 5 + i + 1) % 3],
  ]);
  const answers = slips.map(([w, k]) => grid.findIndex(([a, b]) => a === w && b === k));
  return { hide, info, record, grid, slips, answers };
}
function recordVisit(s, id, result) {
  return keep(s, { rooms: { ...s.reserve.rooms, [id]: result } });
}
export function stampJob(s, id, day, tile) {
  if (
    !available(s, id) ||
    !Number.isSafeInteger(day) ||
    day < 0 ||
    s.reserve.rooms?.[id]?.day > day
  )
    return s;
  const { hide, record: r, answers, grid } = request(s, id, day);
  if (r.index >= 3) return s;
  if (tile === 'help') return r.help ? s : recordVisit(s, id, { ...r, help: true });
  if (!Number.isInteger(tile) || !grid[tile] || answers.slice(0, r.index).includes(tile)) return s;
  if (answers[r.index] !== tile) return recordVisit(s, id, { ...r, mistakes: r.mistakes + 1 });
  if (r.index < 2) return recordVisit(s, id, { ...r, index: r.index + 1 });
  let next = s;
  if (!hide) next = practiceCare(s, id);
  else {
    // Conservation is local. Keep the selected shore, any target and the
    // tide intact when the observation hide is in another part of the map.
    const site = homeOf(id);
    const local = waterGarden(cleanBank({ ...s, site }));
    next = {
      ...local,
      site: s.site,
      tended: s.tended.map((n, i) => (i === site ? Math.min(4, n + 1) : n)),
    };
  }
  return recordVisit(next, id, { ...r, index: 3, visits: r.visits + 1 });
}
export const roomCount = (s) => names.filter((k) => s.reserve.rooms?.[k]?.visits > 0).length;
export function localHabitat(s, id) {
  const site = homeOf(id),
    z = zone({ ...s, site });
  return { reeds: s.tended[site], pressure: z.pressure };
}
