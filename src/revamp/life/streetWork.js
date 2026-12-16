import { returnRoom } from './annex.js';
import { extraRounds } from './neighbourRounds.js';
import { neighbours } from '../town/town.js';
import { spaces } from './catalog.js';
import {
  landmarks,
  streetAreas,
  streets,
  awnings,
  borders,
  surfaces,
  porchSides,
  ground,
} from './streetMap.js';
import { findPiece, designFor, designByShape, pieceName, finishes } from './furnishings.js';
import { gain, materialPrices } from './workshop.js';
import { supports } from './suites.js';
import { season, weather } from './gardens.js';

// Household-errand objects never debit crop or shop stocks. Players
// borrow the parcel at its source and carry it back to the requester.
export const work = {
  House: [
    'Bakery',
    'khubz',
    'Two people stayed to help with the roof. I need one more loaf for the table.',
    'I had to cut the last slice into three. The youngest helper asked for the crust.',
    'Cloth',
  ],
  Bakery: [
    'Well',
    'maa',
    'The first batch is cooling. Bring the blue jug back full for the second.',
    'The little round rolls are yours to share with the queue.',
    'Flour',
  ],
  'Date palm': [
    'Weaving room',
    'habl',
    'The last bunch is above the ladder. We need a long line for the picking basket.',
    'The basket can reach the ground without bruising a single date.',
    'Date',
  ],
  'Date store': [
    'Fruit stall',
    'salla',
    'The display tray cracked. Could I borrow something with handles until tomorrow?',
    'It holds exactly twelve little bags. I counted them twice.',
    'Reed',
  ],
  'Fruit tree': [
    'Garden hut',
    'zahra',
    'We have a bare patch under the tree. A splash of colour would help.',
    'The new bed runs right up to the trunk.',
    'Petals',
  ],
  Well: [
    'Tool shop',
    'adah',
    'The handle turns but the bucket stays put. We need something for the loose bolt.',
    'The smallest child in the lane can turn it with one hand now.',
    'Timber',
  ],
  'Fruit stall': [
    'Date store',
    'tamr',
    'The riders asked for fruit they can carry all afternoon. Bring a bag of the dried ones.',
    'I split the bag in two and tucked one portion in each saddlebag.',
    'Apple',
  ],
  Laundry: [
    'Cloth stall',
    'qumash',
    'One of the sheets needs a patch. Can you bring a piece big enough to cover my hand?',
    'Hold it to the sun. There is no light coming through the tear now.',
    'Cloth',
  ],
  'Garden hut': [
    'Market',
    'waraqa',
    'I have measured the new beds but have nowhere left to draw them.',
    'We fitted an extra row where the path bends.',
    'Paper',
  ],
  Market: [
    'Farmhouse',
    'tawila',
    'Someone brought another crate of pears. We need somewhere to set them out.',
    'The pears are up where people can smell them.',
    'Boards',
  ],
  'Spice shop': [
    'Honey stall',
    'asal',
    'Our tea tastes a little sharp. A spoonful of sweetness should do it.',
    'Just right. Someone has already asked for the recipe.',
    'Cinnamon',
  ],
  'Weaving room': [
    'Cloth stall',
    'khayt',
    'We are six inches from the end of a blue stripe and the spool is empty.',
    'See how the stripe goes all the way to the edge?',
    'Cord',
  ],
  Farmhouse: [
    'Bakery',
    'khubz',
    'The soup is ready. Bring something warm to dip in it.',
    'We set the bowl in the middle and each took a piece.',
    'Flour',
  ],
  Stable: [
    'Tool shop',
    'khashab',
    'One rail has split on the paddock fence. A straight offcut would fit.',
    'The last board sits level with the rest now.',
    'Timber',
  ],
  'Cloth stall': [
    'Weaving room',
    'ibra',
    'There is a loose hem on the striped awning. I have matching thread but no way to sew it.',
    'The wind can lift the awning again without pulling the hem out.',
    'Fibre',
  ],
  Fountain: [
    'Garden hut',
    'zahra',
    'A visitor asked to meet by the yellow bloom. Could you bring one for the ledge?',
    'They found each other before the water had filled the bowl.',
    'Petals',
  ],
  'Honey stall': [
    'Laundry',
    'qumash',
    'A jar is going on the morning cart. We need something clean to wrap around the lid.',
    'It rode all the way to the corner without a drip.',
    'Honey',
  ],
  'Tool shop': [
    'Spice shop',
    'shay',
    'Someone has been waiting here since dawn. Bring a little pot for two.',
    'They stayed long enough to show me how the latch works.',
    'Stone',
  ],
  'Tool shed': [
    'Date store',
    'salla',
    'My hinges are mixed up with the handles. Can you find something to carry the small ones?',
    'Now I can take the whole batch to the repair bench.',
    'Boards',
  ],
  'Farm kitchen': [
    'Fruit stall',
    'jazar',
    'The soup needs one last splash of orange. Pick up a bunch with leaves still on.',
    'The stock is bright enough to see the bottom of the ladle.',
    'Carrot',
  ],
};
const homeWords = {
  House: 'bayt',
  Bakery: 'khubz',
  'Date palm': 'nakhla',
  'Date store': 'tamr',
  'Fruit tree': 'shajara',
  Well: 'bir',
  'Fruit stall': 'salla',
  Laundry: 'qumash',
  'Garden hut': 'hadiqa',
  Market: 'suq',
  'Spice shop': 'shay',
  'Weaving room': 'khayt',
  Farmhouse: 'bayt',
  Stable: 'bawwaba',
  'Cloth stall': 'qumash',
  Fountain: 'maa',
  'Honey stall': 'asal',
  'Tool shop': 'adah',
  'Tool shed': 'warsha',
  'Farm kitchen': 'wajba',
};
export const homeWord = (item) => homeWords[item] || 'hadiqa';
export const outsideKit = [
  'Hammock',
  'Bench',
  'Desk',
  'Plant stand',
  'Tea table',
  'Window seat',
  'Cushion',
  'Bookcase',
  'Rug',
];
export const finishFields = {
  trim: finishes,
  paving: surfaces,
  border: borders,
  side: porchSides,
  awning: awnings,
};
export const streetActions = [
  'frontage',
  'rebuild',
  'adopt',
  'kit',
  'porch',
  'stow',
  'spin',
  'porchLight',
  'beginRound',
  'dropRound',
  'collectParcel',
  'deliver',
  'tendBorder',
  'preparePatch',
  'pickBorder',
  'parkVisit',
];
const count = (a, max) => Number.isInteger(a) && a >= 0 && a < max;
function plotOK(place, i) {
  if (!streets(place)) return false;
  const [x, y] = spaces[place];
  return count(i, x * y);
}
export const kitPiece = (shape, finish = 9) => pieceName(designByShape[shape].s, 1, finish);
function site(farm, { place, i }) {
  return plotOK(place, i) ? farm[place][i]?.item : null;
}
const address = (place, i) => place + ' ' + (i + 1);
const sourceFor = (farm, place, dest) => {
  for (const district of [place, ...streetAreas.filter((name) => name !== place)]) {
    const found = Object.entries(farm[district]).find(([, c]) => c.item === dest);
    if (found) return { place: district, i: Number(found[0]) };
  }
  return null;
};
export function jobAt(farm, place, i) {
  const name = site(farm, { place, i }),
    info = work[name];
  if (!info) return null;
  const entry = farm.roundBook?.[name],
    done = entry?.day === farm.day;
  const options = [info, ...extraRounds[name]];
  const current = farm.parcel?.day === farm.day && farm.parcel.name === name ? farm.parcel : null;
  const locked = done ? entry?.variant : current?.variant;
  let variant = count(locked, options.length) ? locked : (entry?.visits || 0) % options.length;
  if (locked == null && !sourceFor(farm, place, options[variant][0])) {
    const available = options.findIndex((row) => sourceFor(farm, place, row[0]));
    if (available >= 0) variant = available;
  }
  const [dest, word, request, note, reward] = options[variant];
  const source = sourceFor(farm, place, dest);
  return { name, dest, word, request, note, reward, done, entry, source, variant };
}
export function parcelAt(farm) {
  const job = farm.parcel;
  if (!job || job.day !== farm.day || site(farm, job) !== job.name) return null;
  const ticket = jobAt(farm, job.place, job.i);
  if (!ticket || ticket.done || !ticket.source) return null;
  const collected = job.collected === true;
  const stop = collected ? { place: job.place, i: job.i } : ticket.source;
  return {
    ...ticket,
    origin: { place: job.place, i: job.i },
    stop,
    collected,
    site: collected ? ticket.name : ticket.dest,
    label: address(stop.place, stop.i),
  };
}
export function labelsFor(word, key) {
  const labels = Array.from(
      new Set([...Object.values(work), ...Object.values(extraRounds).flat()].map((row) => row[1]))
    ),
    offset = labels.indexOf(word);
  const list = [
    word,
    labels[(offset + 3 + (key % 4)) % labels.length],
    labels[(offset + 8 + (key % 3)) % labels.length],
  ];
  return list.slice(key % 3).concat(list.slice(0, key % 3));
}
const bloom = ['Petals', 'Petals', 'Petals', 'Mint', 'Petals', 'Basil'];
const now = (n, day) => Number.isSafeInteger(n) && n >= 1 && n <= day;
export function gardenAt(farm, place, i) {
  const cell = farm[place]?.[i];
  if (!cell) return null;
  const k = ground(place, i, cell, farm).garden;
  const wet = weather(farm.day) === 'Rain' || cell.watered === farm.day;
  const s = season(farm.day);
  const inSeason = [0, 1, 1, 3, 2, 0][k] === s;
  const count = 1 + Number(inSeason) + Number(cell.beds === k);
  const ready = now(cell.planted, farm.day) && cell.planted < farm.day;
  const paid = farm.blooms?.[place + ':' + k] === farm.day;
  return {
    k,
    wet,
    ready,
    paid,
    count,
    planted: cell.planted === farm.day,
    reward: bloom[k],
    inSeason,
  };
}
const outsideStyles = new Set(Object.keys(finishFields));
export function restoreStreets(farm, cleanFurniture) {
  const residents = new Set();
  for (const area of streetAreas)
    for (const c of Object.values(farm[area])) {
      if (c.porch) {
        c.porch = cleanFurniture(c.porch);
        if (!c.porch) delete c.porch;
      }
      if (!count(c.resident, neighbours.length) || residents.has(c.resident)) delete c.resident;
      else residents.add(c.resident);
      for (const [k, items] of Object.entries(finishFields))
        if (!count(c[k], items.length)) delete c[k];
      for (const k of ['watered', 'planted']) if (!now(c[k], farm.day)) delete c[k];
      if (!count(c.beds, borders.length)) delete c.beds;
    }
  farm.roundBook = Object.fromEntries(
    Object.entries(farm.roundBook || {}).filter(
      ([item, entry]) =>
        landmarks.includes(item) &&
        now(entry?.day, farm.day) &&
        Number.isSafeInteger(entry?.visits) &&
        entry.visits > 0
    )
  );
  farm.blooms = Object.fromEntries(
    Object.entries(farm.blooms || {}).filter(
      ([id, day]) => /^(Village|Town):[0-5]$/.test(id) && now(day, farm.day)
    )
  );
  if (!parcelAt(farm)) delete farm.parcel;
}
export function returnPorch(farm, c) {
  if (!c?.porch) return;
  farm.packed.push(c.porch);
  delete c.porch;
}
export function streetAction(next, { place, i, type, key, value, name, packed }) {
  const done = (msg) => [next, msg],
    stop = (msg) => [null, msg];
  if (!plotOK(place, i)) return stop('Choose a street plot.');
  const c = next[place][i];
  const parcel = parcelAt(next);
  if (type === 'dropRound') {
    if (!next.parcel) return stop('No parcel is waiting.');
    delete next.parcel;
    return done('Parcel returned. You can ask for it again.');
  }
  if (type === 'parkVisit') {
    if (c) return stop('Choose an open garden.');
    const id = place + ' common ' + (i + 1);
    next.moments[id] = next.day;
    return done('A little time in the garden. The day stays the same.');
  }
  if (!c || !landmarks.includes(c.item)) return stop('Choose a building or tree.');
  if (type === 'frontage') {
    if (!outsideStyles.has(key) || !count(value, finishFields[key].length))
      return stop('Choose a finish.');
    if (key === 'border' && c.planted)
      return stop('Gather the border before changing its flowers.');
    c[key] = value;
    return done(finishFields[key][value] + ' · ' + address(place, i) + '.');
  }
  if (type === 'rebuild') {
    if (!landmarks.includes(name) || name === c.item) return stop('Choose a different site.');
    returnRoom(next, c);
    c.item = name;
    if (!parcelAt(next)) delete next.parcel;
    return done(name + ' is open. The garden and porch stay. Your indoor furniture is in storage.');
  }
  if (type === 'adopt') {
    if (value === null) {
      delete c.resident;
      return done('A different neighbour can help each day.');
    }
    if (!count(value, neighbours.length)) return stop('Choose a neighbour.');
    for (const a of streetAreas)
      for (const [slot, cell] of Object.entries(next[a]))
        if (c !== cell && cell.resident === value)
          return stop('Already helping at ' + address(a, +slot) + '.');
    c.resident = value;
    return done(neighbours[value].name + ' will look after this spot.');
  }
  if (type === 'kit' || type === 'porch') {
    if (c.porch) return stop('Pack the current piece first.');
    if (type === 'kit') {
      if (!outsideKit.includes(name)) return stop('Choose a starter piece.');
      c.porch = { item: kitPiece(name, c.trim ?? 9) };
    } else {
      if (!count(packed, next.packed.length)) return stop('Choose a stored piece.');
      c.porch = next.packed.splice(packed, 1)[0];
    }
    return done('Ready on the porch.');
  }
  if (type === 'stow') {
    if (!c.porch) return stop('Nothing here to pack.');
    returnPorch(next, c);
    return done('In storage with its contents.');
  }
  if (type === 'spin' || type === 'porchLight') {
    const spec = designFor(findPiece(c.porch?.item)?.s);
    if (!spec) return stop('Choose a porch piece.');
    if (type === 'spin' && spec.rotates) {
      c.porch.turn = ((c.porch.turn || 0) + 1) % 4;
      return done('Turned the piece.');
    }
    if (type === 'porchLight' && supports(spec, 'light')) {
      c.porch.off = !c.porch.off;
      return done(c.porch.off ? 'Lamp out.' : 'Lamp lit.');
    }
    return stop('This piece has no such fitting.');
  }
  if (type === 'beginRound') {
    if (parcel) return stop('Return the current parcel first.');
    const job = jobAt(next, place, i);
    if (!job?.source)
      return stop(job ? 'Build a nearby ' + job.dest + ' first.' : 'Choose a place to help.');
    if (job.done) return stop('Come back tomorrow.');
    next.parcel = { place, i, name: c.item, day: next.day, variant: job.variant };
    return done(
      'Ask for the parcel at ' + job.dest + ' · ' + address(job.source.place, job.source.i) + '.'
    );
  }
  if (['collectParcel', 'deliver'].includes(type)) {
    if (!parcel || parcel.stop.place !== place || parcel.stop.i !== i)
      return stop('Walk to the marked plot first.');
    if (type === 'collectParcel' && !parcel.collected) {
      if (name !== parcel.word) return stop('Look at the label again.');
      next.parcel.collected = true;
      return done(
        'Bring the parcel back to ' +
          parcel.name +
          ' · ' +
          address(parcel.origin.place, parcel.origin.i) +
          '.'
      );
    }
    if (type === 'deliver' && parcel.collected) {
      next.roundBook ||= {};
      const visits = (parcel.entry?.visits || 0) + 1;
      next.roundBook[parcel.name] = { day: next.day, visits, variant: parcel.variant };
      gain(
        Object.hasOwn(materialPrices, parcel.reward) ? next.materials : next.crops,
        parcel.reward
      );
      delete next.parcel;
      return done('Delivered. You received 1 ' + parcel.reward + '.');
    }
    return stop('Check your route.');
  }
  const plot = gardenAt(next, place, i);
  if (type === 'tendBorder') {
    if (plot.wet) return stop('The soil is damp.');
    c.watered = next.day;
    return done('The border is damp. Set out the cuttings.');
  }
  if (type === 'preparePatch') {
    if (!plot.wet) return stop('Water the border first.');
    if (plot.planted || plot.ready) return stop('The border is planted.');
    if (plot.paid) return stop('A fresh bed will be ready tomorrow.');
    c.planted = next.day;
    c.beds = plot.k;
    return done('Cuttings planted. Come back after a rest.');
  }
  if (type === 'pickBorder') {
    if (!plot.ready || plot.paid) return stop('Try another border or come back tomorrow.');
    gain(
      Object.hasOwn(materialPrices, plot.reward) ? next.materials : next.crops,
      plot.reward,
      plot.count
    );
    next.blooms ||= {};
    next.blooms[place + ':' + plot.k] = next.day;
    delete c.planted;
    delete c.beds;
    return done('Gathered ' + plot.count + ' ' + plot.reward + '.');
  }
  return stop('Choose a site.');
}
