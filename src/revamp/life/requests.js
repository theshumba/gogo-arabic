// Guests keep their existing town name and cast row. These are independent
// hospitality tasks. They never alter a villager's standing or language marks.
import { neighbours } from '../town/town.js';
import { arabic, byRecipe } from './catalog.js';
import { designs, designFor, findPiece, styling, wallPieces, floorings } from './furnishings.js';
import { supports } from './suites.js';
import { gain } from './workshop.js';

const rows = [
  [
    'Bookbinder',
    'The first page',
    'Home',
    'read',
    'rest',
    'Window',
    'Date',
    'Paper',
    'A place to read aloud, with a seat close enough to share the page.',
    'I copied the title onto the spine. You can find it from across the room.',
  ],
  [
    'Baker',
    'The rising dough',
    'Hearth',
    'bake',
    'Bench',
    'Dawn',
    'Wheat',
    'Boards',
    'I need to shape the loaves within reach of the oven.',
    'The dough rose while we were talking. We had just enough for one more loaf.',
  ],
  [
    'Gardener',
    'Rose water',
    'Veranda',
    'petals',
    'water',
    'Dawn',
    'Carrot',
    'Petals',
    'The flowers will travel better if we cut them beside a little water.',
    'The pale roses opened before I reached the gate.',
  ],
  [
    'Weaver',
    'A length of cloth',
    'Studio',
    'Loom',
    'store',
    'Boards',
    'Onion',
    'Cloth',
    'Arrange the loom near the yarn. A plain floor makes the dropped threads easy to spot.',
    'I slipped a strip of the old cloth into the edge of the new one.',
  ],
  [
    'Tea seller',
    'Morning tea',
    'Home',
    'tea',
    'rest',
    'Dawn',
    'Honey',
    'Glass',
    'I would like to sit by the first pot before the day gets busy.',
    'The last cup stayed warm long enough for the post to arrive.',
  ],
  [
    'Potter',
    'A shelf for samples',
    'Studio',
    'Kiln',
    'craft',
    'Tiled shelf',
    'Tomato',
    'Tile',
    'Fresh tiles and hand tools belong on the same side of the room.',
    'A tile that looked plain beside the kiln caught the afternoon light.',
  ],
  [
    'Courier',
    'Letters for the lane',
    'Loft',
    'read',
    'pack',
    'Lantern',
    'Lentil',
    'Cord',
    'Keep a chest beside a writing place. There are letters to sort before I leave.',
    'The letter at the very bottom was going to the house next door.',
  ],

  [
    'Tea seller',
    'A cool corner',
    'Veranda',
    'tea',
    'rest',
    'Shutters',
    'Date',
    'Clay',
    'A place to pour, a place to sit, and a little shelter from the midday sun.',
    'The little cups stayed cool in the strip of shade.',
  ],
  [
    'Gardener',
    'The mint shelf',
    'Veranda',
    'herb',
    'water',
    'Noon',
    'Potato',
    'Reed',
    'I have brought a fresh cutting. The mint likes to be close to its water.',
    'There was a second little root under the first one.',
  ],
  [
    'Baker',
    'The early lunch',
    'Hearth',
    'serve',
    'food',
    'Mosaic',
    'Fava bean',
    'Bricks',
    'Can we bring the pantry and the serving table closer together?',
    'We put the extra bowl at the end of the table. Someone always needs it.',
  ],
  [
    'Dyer',
    'A sample in sunlight',
    'Studio',
    'palette',
    'Loom',
    'Noon',
    'Onion',
    'Pigment',
    'I would like to compare a dyed thread with the woven cloth at noon.',
    'The thread looked brighter once the whole piece lay flat.',
  ],
  [
    'Carpenter',
    'A shelf by the bench',
    'Studio',
    'Bench',
    'store',
    'Window',
    'Wheat',
    'Timber',
    'A bright place to work with the timber just beside us.',
    'The narrow board became a shelf just wide enough for a cup.',
  ],
  [
    'Beekeeper',
    'The flower path',
    'Veranda',
    'bees',
    'petals',
    'Hanging basket',
    'Honey',
    'Beeswax',
    'Put a little patch of flowers beside the hive supplies.',
    'There were enough petals left over for a second basket.',
  ],
  [
    'Courier',
    'A map and a chair',
    'Home',
    'journey',
    'rest',
    'Palm print',
    'Tomato',
    'Paper',
    'There is a shaded way across the valley. Let us mark it while we sit.',
    'The old road and the new path meet at the same palm.',
  ],

  [
    'Gardener',
    'The first oranges',
    'Veranda',
    'fruit',
    'water',
    'Sunset print',
    'Carrot',
    'Reed',
    'The little orange trees need a place near a basin.',
    'One orange was still green on the underside. We left it on the branch.',
  ],
  [
    'Baker',
    'From grain to loaf',
    'Hearth',
    'Mill',
    'bake',
    'Flagstones',
    'Wheat',
    'Stone',
    'A mill beside the baking station will save a walk through the flour.',
    'We swept the last handful straight into the flour bin.',
  ],
  [
    'Tea seller',
    'Tea before closing',
    'Hearth',
    'tea',
    'serve',
    'Dusk',
    'Date',
    'Glass',
    'Put the service close to the tea while I finish the evening round.',
    'The handcart rattled past just as we set the final cup down.',
  ],
  [
    'Potter',
    'The clay collection',
    'Loft',
    'album',
    'read',
    'Tiled shelf',
    'Lentil',
    'Tile',
    'A place for the collection with a desk for notes beside it.',
    'We matched three fragments to the same painted rim.',
  ],
  [
    'Carpenter',
    'Repair afternoon',
    'Studio',
    'craft',
    'Bench',
    'Noon',
    'Potato',
    'Boards',
    'Set the tools near a strong bench. We have two stools to repair.',
    'The shorter stool fits under the taller one now.',
  ],
  [
    'Bookbinder',
    'The borrowing box',
    'Home',
    'read',
    'pack',
    'Clock',
    'Fava bean',
    'Paper',
    'I want readers to return their books right where they sat down.',
    'One borrower left a dried leaf marking a favourite page.',
  ],
  [
    'Beekeeper',
    'A place for the jars',
    'Hearth',
    'food',
    'sell',
    'Dusk',
    'Honey',
    'Beeswax',
    'Could the pantry open near the sales counter for one afternoon?',
    'We kept the two smallest jars for the neighbours across the way.',
  ],

  [
    'Weaver',
    'Winter light',
    'Loft',
    'read',
    'light',
    'Night',
    'Tomato',
    'Cloth',
    'Set a working lamp beside a page. I would like to read the pattern after dark.',
    'The blue stripe was only one thread wide. We could still see it.',
  ],
  [
    'Dyer',
    'Matching the sash',
    'Loft',
    'dress',
    'palette',
    'Lattice',
    'Onion',
    'Pigment',
    'I need somewhere to compare the colour samples beside a wardrobe.',
    'The plain sash was the best match in the end.',
  ],
  [
    'Tea seller',
    'The night table',
    'Home',
    'tea',
    'light',
    'Night',
    'Date',
    'Beeswax',
    'A working lamp beside the teapot will guide the last visitor in.',
    'The lamp was still visible from the corner of the lane.',
  ],
  [
    'Potter',
    'The tile stand',
    'Studio',
    'Kiln',
    'store',
    'Checker tiles',
    'Wheat',
    'Clay',
    'Leave a place for our clay close to the work. I brought a floor pattern to try.',
    'The new tiles fitted the old floor without a single cut.',
  ],
  [
    'Bookbinder',
    'The rainy day game',
    'Loft',
    'ornament',
    'rest',
    'Wall carpet',
    'Lentil',
    'Paper',
    'Let us have a seat next to a word game and something warm on the wall.',
    'We found all the matching cards before the rain stopped.',
  ],
  [
    'Carpenter',
    'A seat in the sun',
    'Veranda',
    'rest',
    'water',
    'Dawn',
    'Carrot',
    'Timber',
    'A quiet place to wash and sit before we start work.',
    'The first light showed every little turn in the grain of the bench.',
  ],
  [
    'Courier',
    'The final parcel',
    'Home',
    'pack',
    'light',
    'Dusk',
    'Fava bean',
    'Cord',
    'Leave a working light beside a chest for the last parcel of the season.',
    'The parcel held the first book we lent out in spring.',
  ],
];
const actions = {
  read: 'Reading',
  rest: 'Seating',
  bake: 'Baking',
  petals: 'Flowers',
  water: 'Water',
  store: 'Materials',
  tea: 'Tea',
  craft: 'Crafting',
  pack: 'Storage',
  herb: 'Mint',
  serve: 'Serving',
  food: 'Pantry',
  palette: 'Colour',
  bees: 'Beekeeping',
  journey: 'Travel',
  fruit: 'Fruit',
  album: 'Collections',
  sell: 'Selling',
  light: 'Light',
  dress: 'Clothes',
  ornament: 'Word cards',
};
const light = ['Dawn', 'Noon', 'Dusk', 'Night'];
const alphabet = Object.keys(arabic);
export const visits = rows.map(
  ([job, title, place, use, near, touch, food, gift, request, after], id) => {
    const lane = (id * 17) % 25;
    const guest = neighbours.filter((n) => n.lane === lane && n.job === job)[id >= 25 ? 1 : 0];
    const type = light.includes(touch) ? 'pause' : 'style';
    const finish =
      type === 'pause'
        ? { type, name: touch }
        : floorings.includes(touch)
          ? { type, name: 'ground', value: floorings.indexOf(touch) }
          : { type, name: 'hang', value: wallPieces.indexOf(touch) };
    const names = [food];
    for (let k = 0; names.length < 4; k++) {
      const name = alphabet[(id * 5 + k * 4) % alphabet.length];
      if (!names.includes(name)) names.push(name);
    }
    const slot = (id * 7 + 2) % 4;
    [names[0], names[slot]] = [names[slot], names[0]];
    return { id, title, place, use, near, touch, food, gift, request, after, guest, finish, names };
  }
);
export const labelFor = (use) => actions[use] || use;
export const exampleFor = (use) => designs.find((d) => d.use === use);
const validId = (id) => Number.isInteger(id) && id >= 0 && id < visits.length;
const cellIndex = (i) => Number.isInteger(i) && i >= 0 && i < 24;
export const suggestion = (farm) =>
  visits[validId(farm.invitation) ? farm.invitation : (farm.day - 1) % visits.length];
export const around = (i) =>
  [i, i - 6, i + 6, ...(i % 6 ? [i - 1] : []), ...(i % 6 === 5 ? [] : [i + 1])].filter(cellIndex);
export function readyRoom(farm, plan, prefer = null) {
  const { use, near, finish, place } = plan,
    room = farm[place];
  const has = (k, need) => {
    const cell = room[k],
      piece = findPiece(cell?.item);
    return Boolean(piece && supports(designFor(piece.s), need) && (need !== 'light' || !cell.off));
  };
  const candidates = Object.keys(room)
    .map(Number)
    .filter((k) => has(k, use));
  if (candidates.includes(prefer)) candidates.unshift(prefer);
  let centre = candidates[0],
    side;
  for (const i of candidates) {
    const found = around(i).find((k) => has(k, near));
    if (found !== undefined) {
      centre = i;
      side = found;
      break;
    }
  }
  // Keep a nearly finished corner in reach. For example the first oven in
  // the hearth has no free neighbours but the next dough bench does.
  if (side === undefined && centre != null) {
    centre = candidates.find((i) => around(i).some((k) => !room[k])) ?? centre;
  }
  const free = Array.from({ length: 24 }, (_, k) => k).filter((k) => !room[k]);
  const start =
    free.find((i) => around(i).some((k) => has(k, near))) ??
    free.find((i) => around(i).some((k) => k !== i && !room[k])) ??
    free[0];
  const style = styling(farm, place);
  const dressed =
    finish.type === 'pause'
      ? (farm.light || 'Noon') === finish.name
      : finish.name === 'hang'
        ? style.hang.includes(finish.value)
        : style.ground === finish.value;
  const pair = side !== undefined;
  const have = (farm.crops[plan.food] || 0) > 0;
  const target = centre == null ? start : pair ? centre : around(centre).find((k) => !room[k]);
  return { centre, side, pair, dressed, have, target, ready: pair && dressed && have };
}
export function guestAction(next, { type, id, place, i, name }) {
  if (type === 'delayVisit') {
    delete next.invitation;
    return [next, 'Invitation put away.'];
  }
  if (!validId(id)) return [null, 'Choose a visitor.'];
  const plan = visits[id];
  if (type === 'invite') {
    if (next.guestBook[id]) return [null, 'This visit is already in the album.'];
    next.invitation = id;
    return [next, plan.guest.name + ' · ' + plan.request];
  }
  if (type !== 'host' || next.invitation !== id || place !== plan.place)
    return [null, 'Check your invitation.'];
  if (next.guestBook[id]) return [null, 'That visit is already in the album.'];
  const { centre, side, pair, dressed, have } = readyRoom(next, plan, i);
  if (!pair || !dressed) return [null, 'Finish the room first.'];
  if (i !== centre) return [null, 'Walk over to the prepared space.'];
  if (name !== plan.food) return [null, 'Read the label again. Nothing was taken.'];
  if (!have) return [null, 'Bring one ' + plan.food + ' from the pantry.'];
  gain(next.crops, plan.food, -1);
  gain(next.materials, plan.gift, 2);
  const style = styling(next, place);
  next.guestBook[id] = {
    day: next.day,
    at: i,
    side,
    items: [next[place][i].item, next[place][side].item],
    wallpaper: style.wallpaper,
    wall: style.wall,
    floor: style.floor,
    light: next.light || 'Noon',
  };
  next.company = id;
  delete next.invitation;
  return [next, plan.guest.name + ' left 2 ' + plan.gift + '.'];
}
export function visiting(farm, place) {
  const id = farm.company;
  if (!validId(id) || farm.guestBook?.[id]?.day !== farm.day || visits[id].place !== place)
    return null;
  const memory = farm.guestBook[id],
    meal = farm.lastMeal;
  const table =
    meal?.day === farm.day &&
    meal.sharedWith === id &&
    meal.place === place &&
    cellIndex(meal.i) &&
    farm[place][meal.i]
      ? meal.i
      : null;
  return { ...visits[id], memory, table, at: table ?? memory.at };
}
export function restoreVisitors(farm) {
  if (!validId(farm.invitation)) delete farm.invitation;
  const records = {};
  for (const [k, v] of Object.entries(farm.guestBook || {})) {
    const id = +k;
    if (
      !validId(id) ||
      String(id) !== k ||
      !cellIndex(v?.at) ||
      !cellIndex(v.side) ||
      !Number.isSafeInteger(v.day) ||
      v.day < 1
    )
      continue;
    if (!Array.isArray(v.items) || v.items.length !== 2 || !v.items.every(findPiece)) continue;
    if (
      ![v.wallpaper, v.wall, v.floor].every((i) => Number.isInteger(i) && i >= 0 && i < 20) ||
      v.wall >= 10 ||
      !light.includes(v.light)
    )
      continue;
    records[id] = { ...v };
    if (typeof v.dish !== 'string' || !Object.hasOwn(byRecipe, v.dish)) delete records[id].dish;
  }
  farm.guestBook = records;
  if (!validId(farm.company) || !records[farm.company]) delete farm.company;
  if (records[farm.invitation]) delete farm.invitation;
}
