import { jobs } from './occupations.js';

// Each finished exhibit gets its own little two-tone cut stamp. Eight
// rows of eight bits are shared by the room plaque and the passport pin.
const entries = {
  Baker: [
    'Morning basket',
    'The school receives a covered basket of warm bread before the first lesson.',
    '0024147e81ff7e00',
    'batch',
  ],
  Miller: [
    'The turning mill',
    'The sluice is open again. The grain bins are full for winter.',
    '8118244299661881',
    'wheels',
  ],
  Cook: [
    'Three meals together',
    'The long table stays open from breakfast until the last bowl of rice.',
    '240912007e815a3c',
    'rest',
  ],
  'Tea host': [
    'Courtyard tea service',
    'A second pot of fresh tea is ready by the water jar for late arrivals.',
    '1824187e7f45463c',
    'support',
  ],
  Grocer: [
    'The pantry shelf',
    'The first oranges are set aside for the children on the lane.',
    '06183c42a981423c',
    'reserve',
  ],
  Caterer: [
    'Lantern supper',
    'Every table has a tray and the courtyard helpers sit down to eat.',
    '00183c4281ff0018',
    'margin',
  ],
  Beekeeper: [
    'Cloth for the honey jars',
    'Reusable wax covers replace the old cloth ties at the honey stall.',
    '24669d9942996624',
    'notes',
  ],
  Farmer: [
    'The resting field',
    'A harvest leaves enough grain to rest two fields until spring.',
    '1225542a54181010',
    'reserve',
  ],
  Gardener: [
    'The shade walk',
    'A path of deep green runs all the way from the gate to the pond.',
    '3c427e5a3c187e24',
    'rest',
  ],
  'Orchard keeper': [
    'Fruit for the journey',
    'A new basket of ripe dates hangs from each caravan cart.',
    '6c9218249208183c',
    'batch',
  ],
  Irrigator: [
    'First water',
    'A line of dark soil reaches the last bed in the orchard.',
    '181824244281423c',
    'wheels',
  ],
  'Herd keeper': [
    'Grazing circuit',
    'The new register keeps the family herd close to shade and drinking water.',
    '18187e18187e1818',
    'support',
  ],
  'Stable hand': [
    'An open stall',
    'A sheltered stall and a fresh feed basket wait at each end of the route.',
    '3c428181a581423c',
    'margin',
  ],
  'Weather scout': [
    'The rain record',
    'The harbour receives a season of rain readings in time for the ferry meeting.',
    '00384c42817e542a',
    'notes',
  ],
  Carpenter: [
    'The reading table',
    'An inlaid table takes the place of two narrow desks in the library.',
    '007eff0081422424',
    'batch',
  ],
  Potter: [
    'Clay from the canal',
    'The new public kitchen has a matched set of glazed storage jars.',
    '3c2424428181423c',
    'reserve',
  ],
  Weaver: [
    'The long runner',
    'The last red stripe reaches the far end of the meeting hall.',
    'aa55ff6699ff55aa',
    'wheels',
  ],
  Tailor: [
    'Festival scarves',
    'The welcome team ties the matching scarves over the guest house rail.',
    '6336499264489122',
    'notes',
  ],
  Builder: [
    'First light on the roof',
    'The first family to move in finds a courtyard sheltered from the wind.',
    '182442ff81bdada5',
    'rest',
  ],
  Upholsterer: [
    'The window seat',
    'A new set of cushions turns the landing into a quiet reading corner.',
    '4266425a5a7e3c24',
    'support',
  ],
  Repairer: [
    'New life for old goods',
    'The repaired fountain runs beside a row of mended market covers.',
    '0609090e18244830',
    'margin',
  ],
  Bookbinder: [
    'The journeys edition',
    'An atlas, a reader and a slim journal travel together in a new case.',
    '7e425a427e42627e',
    'wheels',
  ],
  Librarian: [
    'The travelling shelves',
    'A small shelf of maps, stories and craft books reaches the valley school.',
    '003c24a5a5a5bdff',
    'reserve',
  ],
  Scribe: [
    'The welcome ledger',
    'Visitors can leave a letter for the next traveller in the new register.',
    '030609122448907f',
    'notes',
  ],
  Teacher: [
    'The classroom mosaic',
    'Every group contributes a tile and the final pattern fills the school wall.',
    '182442a599422418',
    'support',
  ],
  Translator: [
    'The facing pages',
    'Two editions open at the same passage for a shared reading lesson.',
    '006699998181995a',
    'rest',
  ],
  Archivist: [
    'The missing survey',
    'The last sheet of the survey returns to its place beside the council reply.',
    '3c24ff81999981ff',
    'margin',
  ],
  Illustrator: [
    'Border of the sea',
    'A narrow line of blue tiles in the page margin follows the bends of the harbour.',
    '99663c42c33c6699',
    'batch',
  ],
  Pilot: [
    'The evening sailing',
    'The final passenger can now cross the harbour after the market closes.',
    '181c1e1918ff423c',
    'wheels',
  ],
  'Sail maker': [
    'Striped canvas',
    'The ferry can be recognised from shore by the three stripes on its sail.',
    '10181c161b1d1f10',
    'batch',
  ],
  Shipwright: [
    'A boat for the school',
    'A small passenger boat takes its place at the school landing.',
    '00003c24ff423c99',
    'support',
  ],
  Porter: [
    'First freight',
    'The old warehouse receives its first cargo by handcart from the new pier.',
    '80403e22241e0a0a',
    'margin',
  ],
  Guide: [
    'Valley path',
    'A shaded crossing and a recorded spring bring the old valley path back into use.',
    '081422559588ff00',
    'rest',
  ],
  Courier: [
    'The evening letter',
    'Even the last letter makes it home before the lamps are put out.',
    '00ff815a248181ff',
    'reserve',
  ],
  Surveyor: [
    'Orchard boundary',
    'A family can plant their last row inside the agreed boundary.',
    '01030509112141ff',
    'notes',
  ],
  'Market clerk': [
    'The price board',
    'Receipts and shelf prices now agree at every row of stalls.',
    'ff8155ffabff81ff',
    'notes',
  ],
  Trader: [
    'A fair exchange',
    'The bakery and farm have the same written record of their first grain exchange.',
    '18ff185a99ff183c',
    'margin',
  ],
  Medic: [
    'The quiet waiting room',
    'Visitors can wait in a shaded courtyard until their appointment.',
    '1818ff818181ff00',
    'rest',
  ],
  Steward: [
    'Linen for the hostel',
    'The latest arrival finds a made bed and a folded blanket by the door.',
    '8040bc8181ff8181',
    'batch',
  ],
  Planner: [
    'The school link',
    'A footpath shortens the walk from the bus stop to the school gate.',
    '447c44ff223e2200',
    'wheels',
  ],
  Coordinator: [
    'A shared timetable',
    'All six courtyards can borrow the same work crew without a clash.',
    '42ff8181bd81ff00',
    'support',
  ],
  Storekeeper: [
    'The winter store',
    'Every delivery can now reach a labelled shelf by a clear aisle.',
    'ff995a3c241842ff',
    'reserve',
  ],
};
const pinBenefits = {
  batch: ['perfect', 'tokens for gold'],
  wheels: ['grace', 'moves for gold'],
  rest: ['shift', 'shift energy'],
  support: ['partner', 'tokens with a partner'],
  reserve: ['reserve', 'resource capacity'],
  margin: ['fee', 'tokens per commission'],
  notes: ['help', 'clues without losing gold'],
};
export const exhibitions = jobs.map((j) => {
  const [title, story, pattern, theme] = entries[j.title];
  const [stat, effect] = pinBenefits[theme];
  const stamp = pattern.match(/../g).map((h) => parseInt(h, 16));
  return { title, story, stamp, stat, effect };
});
export function pinLevel(b) {
  return b?.showcase ? Math.min(...b.showcase) : 0;
}
export function activePin(state) {
  const id = state.pin,
    tier = pinLevel(state.books[id]);
  return tier && exhibitions[id] ? { ...exhibitions[id], tier, id } : null;
}
export function eligible(b) {
  return Boolean((b.earned >= 12 || b.prestige) && b.completed.every(Boolean));
}
// Exhibition boards use a separate sequence, so a half-finished standard
// order always reappears with the exact same inputs after an exhibition.
export const slotFor = (b) => b.focus + (b.exhibit ? 3 : 0);
export const roundFor = (b) =>
  b.exhibit ? 31 + b.shown[b.focus] : b.completed[b.focus] - b.shown[b.focus];

export function challenge(job, spec, info, run, puzzle) {
  const conditions = [
    ['Use ' + job.signature + '.', run.boost],
    ['Finish without clues, signatures or ultimates.', !run.hints && !run.boost && !run.ultimate],
    ['Have ' + job.partner + ' join the work by earning 3 XP there.', info.joined],
    ['Finish in ' + puzzle.par + ' moves or fewer.', puzzle.moves <= puzzle.par],
    ['Train four points in ' + job.specs[spec] + '.', info.tier >= 4],
    ['Finish without corrections.', puzzle.misses === 0],
  ];
  const [goal, met] = conditions[(job.index + spec) % conditions.length];
  return { goal, met };
}
