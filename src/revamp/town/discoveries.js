// Point each street detail at one object in the existing reading course.
// Looking around records a local memory, never a scored learning attempt.
const entries = {
  shade: ['zill', 'The bench stays in shade while the queue moves.'],
  pergola: ['zahra', 'The gardener trained flowers along the crossbeam.'],
  canopy: ['qumash', 'The striped cloth screens the shop from afternoon sun.'],
  trees: ['shajara', 'These fruit trees share a narrow bed.'],
  citrus: ['shajara', 'The citrus trees have fruit at picking height.'],
  dates: ['tamr', 'The first dates are in a basket under the palms.'],
  jars: ['jarra', 'This glazed jar has a band around its middle.'],
  jugs: ['jarra', 'The potter set the small jars in front.'],
  tea: ['shay', 'Tea is ready for the late shift.'],
  trays: ['siniyya', 'The trays sit in a row so everyone can reach.'],
  well: ['bir', 'The central rope lowers the bucket into the well.'],
  water: ['maa', 'Water flows into a shallow trough.'],
  bath: ['hawd', 'The potters use this basin before they head home.'],
  mosaic: ['rasm', 'This drawing turned into a mosaic.'],
  tiles: ['jidar', 'The blue wall has a chequered border.'],
  loom: ['nawl', 'The loom has a strip of unfinished cloth.'],
  bench: ['maqad', 'A long seat leaves room for friends.'],
  saw: ['lawh', 'The carpenter kept a short plank for the bench.'],
  grain: ['qamh', 'A sample of wheat waits for the miller.'],
  salt: ['milh', 'The salt is ready to pack.'],
  oven: ['furn', 'The oven has a tray at its side.'],
  kiln: ['tin', 'Clay becomes pottery in this kiln.'],
  cart: ['araba', 'A cart is ready for the market run.'],
  press: ['mikbas', 'The fruit growers share this press.'],
  hive: ['asal', 'This is where the bees make honey. Watch from here.'],
  dye: ['sibgh', 'The weaver compares two samples of dye.'],
  library: ['kitab', 'Pick a book from either shelf.'],
  post: ['palaceChanceryMail', 'The mail is sorted by destination.'],
  cabinet: ['sunduq', 'Each little box holds a repair job.'],
  glass: ['nabta', 'A glass panel protects the youngest plant.'],
  lantern: ['fanus', 'Each lantern hangs at a slightly different height.'],
  chest: ['sunduq', 'The big box keeps travelling bundles dry.'],
  lamp: ['misbah', 'The lamp marks one end of the row of flags.'],
  palm: ['nakhla', 'This palm tree shades the market.'],
  flowers: ['zahra', 'The border is in bloom.'],
  pots: ['jarra', 'These jars are waiting for the fair.'],
  baskets: ['tamr', 'The neighbours share dates at the gate.'],
  breakfast: ['khubz', 'Bread for the morning rush.'],
  parcel: ['salla', 'The first basket of dates has arrived.'],
  stallbooks: ['kitab', 'Each book has its own ribbon.'],
  raised: ['zahra', 'A flower for the plant exchange.'],
  house: ['bab', 'The number marks a household door.'],
  project: ['khutta', 'The local plan changes as the neighbours contribute.'],
  counter: ['araba', 'Bread and dates are at the breakfast cart.'],
  jug: ['maa', 'Water is on the second shelf.'],
  cloth: ['qumash', 'Ask for a length of cloth here.'],
  garden: ['asal', 'The apiary sends honey to this stall.'],
};
export const words = [...new Set(Object.values(entries).map((row) => row[0]))];
export function detail(o) {
  const key =
    o.type === 'mark'
      ? o.variant
      : o.type === 'planter'
        ? ['flowers', 'pots', 'baskets'][o.variant]
        : o.type === 'shelf'
          ? ['breakfast', 'parcel', 'stallbooks', 'raised'][o.variant]
          : o.type === 'shop'
            ? ['counter', 'jug', 'cloth', 'garden'][o.id]
            : o.type;
  const row = entries[key];
  return row ? { word: row[0], line: row[1] } : null;
}
export const collected = (s) => words.filter((w) => Number.isInteger(s.civic?.words?.[w]?.day));
export function discover(s, o, lane) {
  const row = detail(o);
  if (!row || s.civic?.words?.[row.word]) return s;
  const words = { ...s.civic?.words, [row.word]: { day: s.day, lane } };
  return { ...s, civic: { ...s.civic, words } };
}
