// Cultivar names are sourced in scripts/revamp/life/crops.md. Days, seasons,
// prices and care goals are game rules, not horticultural recommendations.
// Each tuple gives the name, growth cost, bonus season and care goal.
import { marketSeeds } from './marketSeeds.js';
const collection = {
  Apple: [
    ['Discovery', 4, 1, 'Bees'],
    ['Pixie', 4, 2, 'Shade'],
    ['Greensleeves', 5, 1, 'Canal'],
    ['Sunset', 5, 2, 'Bees'],
    ['Fiesta', 5, 2, 'Compost'],
    ['Falstaff', 6, 2, 'Rain'],
    ['Egremont Russet', 6, 2, 'Mulch'],
    ['Golden Noble', 6, 1, 'Rain'],
    ['Emneth Early', 4, 1, 'Mulch'],
    ['Charles Ross', 5, 1, 'Compost'],
    ['Blenheim Orange', 6, 2, 'Canal'],
    ['Kidd’s Orange Red', 6, 1, 'Bees'],
  ],
  Pear: [
    ['Beth', 4, 1, 'Bees'],
    ['Beurré Hardy', 5, 2, 'Rain'],
    ['Concorde', 5, 2, 'Compost'],
    ['Catillac', 6, 3, 'Shade'],
    ['Merton Pride', 4, 2, 'Canal'],
    ['Onward', 5, 1, 'Mulch'],
    ['Pitmaston Duchesse', 6, 2, 'Bees'],
    ['Louise Bonne of Jersey', 6, 2, 'Mulch'],
  ],
  Plum: [
    ['Opal', 4, 1, 'Mulch'],
    ['Czar', 5, 1, 'Shade'],
    ['Victoria', 5, 2, 'Bees'],
    ['Jefferson', 5, 1, 'Rain'],
    ['Blue Tit', 4, 1, 'Canal'],
    ['Cambridge Gage', 6, 2, 'Compost'],
    ['Imperial Gage', 5, 1, 'Bees'],
    ['Oullins Gage', 6, 1, 'Mulch'],
    ['Marjorie’s Seedling', 6, 2, 'Canal'],
    ['Pershore', 5, 2, 'Rain'],
  ],
  Cherry: [
    ['Kordia', 6, 1, 'Bees'],
    ['Stella', 4, 1, 'Rain'],
    ['Lapins', 5, 1, 'Bees'],
    ['Penny', 5, 2, 'Canal'],
    ['Merchant', 4, 1, 'Compost'],
    ['Sweetheart', 6, 1, 'Shade'],
  ],
  'Fava bean': [
    ['Aquadulce', 4, 0, 'Mulch'],
    ['Vroma', 4, 0, 'Bees'],
    ['Witkiem', 5, 0, 'Rain'],
    ['Meteor', 4, 3, 'Shade'],
    ['Dreadnought', 6, 0, 'Canal'],
    ['Statissa', 5, 1, 'Compost'],
  ],
  Kale: [
    ['Redbor', 4, 2, 'Rain'],
    ['Winterbor', 5, 3, 'Mulch'],
    ['Reflex', 3, 3, 'Compost'],
    ['Starbor', 4, 0, 'Shade'],
  ],
  Tomato: [
    ['Better Boy', 4, 1, 'Compost'],
    ['Brandywine', 5, 1, 'Bees'],
    ['Carolina Gold', 5, 1, 'Glass'],
    ['Celebrity', 4, 1, 'Mulch'],
    ['Cherokee Purple', 6, 2, 'Glass'],
    ['Early Girl', 3, 0, 'Glass'],
    ['Golden Sweet', 4, 1, 'Canal'],
    ['Jet Star', 4, 1, 'Shade'],
    ['Juliet', 3, 1, 'Bees'],
    ['Pony Express', 5, 2, 'Canal'],
    ['Red Deuce', 5, 1, 'Shade'],
    ['Supersweet 100', 4, 0, 'Glass'],
  ],
  Aubergine: [
    ['Cappi', 4, 1, 'Canal'],
    ['Epic', 4, 1, 'Glass'],
    ['Megal', 5, 2, 'Compost'],
    ['Nadia', 5, 1, 'Bees'],
    ['Black Beauty', 6, 1, 'Mulch'],
    ['Rosa Bianca', 5, 1, 'Glass'],
  ],
  'Sweet pepper': [
    ['Ace', 3, 1, 'Glass'],
    ['Aristotle', 5, 1, 'Canal'],
    ['Bell Boy', 4, 1, 'Mulch'],
    ['California Wonder', 5, 1, 'Glass'],
    ['Revolution', 5, 1, 'Bees'],
    ['Socrates', 4, 1, 'Compost'],
  ],
  Potato: [
    ['Adirondack Blue', 5, 2, 'Compost'],
    ['Alturas', 6, 2, 'Canal'],
    ['Anoka', 4, 0, 'Mulch'],
    ['Aquila', 5, 1, 'Shade'],
    ['Katahdin', 6, 2, 'Rain'],
    ['Kennebec', 5, 2, 'Mulch'],
    ['Keuka Gold', 5, 1, 'Canal'],
    ['Krantz', 5, 0, 'Rain'],
    ['Norchip', 4, 1, 'Compost'],
    ['NorDonna', 4, 1, 'Rain'],
    ['Yellow Finn', 5, 0, 'Shade'],
    ['Yukon Gem', 5, 0, 'Canal'],
  ],
  Carrot: [
    ['Bolero', 4, 2, 'Canal'],
    ['Danvers 126', 4, 0, 'Compost'],
    ['Mokum', 3, 0, 'Rain'],
    ['Nelson', 3, 2, 'Mulch'],
    ['Nutri-Red', 5, 2, 'Glass'],
    ['Purple Haze', 4, 1, 'Shade'],
    ['Royal Chantenay', 5, 0, 'Mulch'],
    ['Scarlet Nantes', 4, 0, 'Rain'],
    ['Sugarsnax 54', 5, 1, 'Canal'],
    ['Yaya', 3, 0, 'Glass'],
  ],
  Beetroot: [
    ['Blankoma', 4, 0, 'Compost'],
    ['Cylindra', 5, 1, 'Mulch'],
    ['Detroit Dark Red', 4, 2, 'Rain'],
    ['Egyptian Flat', 3, 1, 'Shade'],
    ['Lutz Green Leaf', 6, 2, 'Canal'],
    ['Red Ace', 4, 0, 'Canal'],
    ['Red Cloud', 5, 2, 'Shade'],
    ['Ruby Queen', 5, 2, 'Compost'],
  ],
  Strawberry: [
    ['Honeoye', 3, 0, 'Bees'],
    ['Wendy', 3, 0, 'Glass'],
    ['Earliglow', 3, 0, 'Mulch'],
    ['Annapolis', 3, 1, 'Canal'],
    ['Sable', 4, 0, 'Rain'],
    ['Cabot', 4, 1, 'Compost'],
    ['Jewel', 4, 1, 'Bees'],
    ['Kent', 4, 1, 'Rain'],
    ['Mesabi', 4, 1, 'Glass'],
    ['Ovation', 5, 1, 'Mulch'],
    ['Sparkle', 5, 1, 'Bees'],
    ['Winona', 5, 1, 'Shade'],
  ],
  Blueberry: [
    ['Bluecrop', 5, 1, 'Bees'],
    ['Patriot', 4, 1, 'Canal'],
    ['Polaris', 4, 1, 'Glass'],
    ['Superior', 6, 2, 'Bees'],
    ['Chippewa', 5, 1, 'Rain'],
    ['Northblue', 5, 1, 'Compost'],
    ['Northcountry', 5, 2, 'Shade'],
    ['Northland', 5, 2, 'Mulch'],
  ],
  Raspberry: [
    ['Prelude', 4, 1, 'Bees'],
    ['Nova', 4, 1, 'Rain'],
    ['Encore', 5, 1, 'Mulch'],
    ['Polka', 4, 2, 'Canal'],
    ['Polana', 4, 2, 'Glass'],
    ['Caroline', 5, 2, 'Shade'],
    ['Heritage', 6, 2, 'Bees'],
    ['Anne', 6, 2, 'Compost'],
  ],
  ...marketSeeds,
};
export const seedSelections = Object.entries(collection).flatMap(([base, list]) =>
  list.map(([cultivar, days, season, goal]) => ({
    name: cultivar + ' ' + base.toLowerCase(),
    base,
    cultivar,
    days,
    season,
    goal,
  }))
);
export const careNotes = {
  Bees: 'Grow beside a hive',
  Shade: 'Use a shade net or greenhouse',
  Canal: 'Use a channel or rain barrel',
  Glass: 'Grow under glass',
  Compost: 'Improve the soil to 3',
  Mulch: 'Lay a cover of fibre',
  Rain: 'Grow on a rainy day',
};
export function goalMet(seed, cell, conditions, rain) {
  switch (seed.goal) {
    case 'Canal':
      return conditions.irrigated;
    case 'Bees':
      return conditions.pollinated;
    case 'Glass':
      return conditions.protectedBed;
    case 'Shade':
      return conditions.covered;
    case 'Compost':
      return cell.soil >= 3;
    case 'Rain':
      return rain;
    case 'Mulch':
      return Boolean(cell.mulch);
    default:
      return false;
  }
}
export function nurseryFor(base) {
  return seedSelections.map((row) => ({
    ...base[row.base],
    ...row,
    price: row.days + 2,
  }));
}

// A substitute works in the broad recipe only. A named apple is fine for
// apple cake. A recipe asking for a specific variety keeps that requirement.
const ingredientGroups = {
  Carrot: 'White carrot|Purple carrot|Chantenay carrot|Yellow carrot',
  Potato:
    'Red potato|Purple potato|Yukon Gold potato|Russet potato|King Edward potato|Maris Piper potato|Fingerling potato|Charlotte potato',
  Onion: 'Red onion|White onion|Pearl onion|Cipollini onion',
  Beetroot: 'Golden beet|Chioggia beet',
  Radish: 'Daikon|Black radish|Watermelon radish|French breakfast radish|Pink radish',
  Date: 'Medjool date|Deglet Noor date|Barhi date|Ajwa date',
  Fig: 'Black Mission fig|Brown Turkey fig',
  Apple:
    'Bramley apple|Gala apple|Braeburn apple|Granny Smith apple|Pink Lady apple|Fuji apple|Honeycrisp apple|Golden Delicious apple|Red Delicious apple|Cox apple',
  Pear: 'Asian pear|Nashi pear|Conference pear|Comice pear|Williams pear|Bosc pear',
  Plum: 'Red plum|Satsuma plum|Mirabelle plum|Greengage|Damson',
  Peach: 'Blood peach|White peach|Flat peach',
  Cherry: 'Sour cherry|Bing cherry|Rainier cherry',
  Mulberry: 'White mulberry|Black mulberry',
  Tomato:
    'Cherry tomato|Plum tomato|Beefsteak tomato|Yellow tomato|Roma tomato|San Marzano tomato|Grape tomato|Heirloom tomato|Green zebra tomato|Yellow pear tomato',
  Aubergine: 'White aubergine|Japanese aubergine|Thai aubergine|Graffiti aubergine',
  'Sweet pepper': 'Green pepper|Yellow pepper|Orange pepper|Red pepper',
  Courgette: 'Yellow courgette|Round courgette|Romanesco courgette',
  Cucumber: 'Persian cucumber|Lemon cucumber|Armenian cucumber',
  Kale: 'Curly kale|Black kale|Red Russian kale',
  Cauliflower: 'Purple cauliflower|Orange cauliflower',
  Chard: 'Silverbeet|Red chard|Rainbow chard',
  Lettuce: 'Romaine lettuce|Butterhead lettuce|Iceberg lettuce',
  Cabbage: 'White cabbage|Red cabbage|Savoy cabbage|Pointed cabbage',
  Strawberry: 'Wild strawberry',
  Raspberry: 'Black raspberry|Golden raspberry',
  Kiwi: 'Golden kiwi',
  Watermelon: 'Yellow watermelon',
  Orange: 'Blood orange|Navel orange|Valencia orange|Cara Cara orange',
  Lemon: 'Meyer lemon|Eureka lemon|Lisbon lemon',
  Lime: 'Key lime|Persian lime',
  Grapefruit: 'Pink grapefruit|White grapefruit|Ruby red grapefruit',
  Lentil: 'Red lentil|Green lentil|Brown lentil|Black lentil|Yellow lentil|Puy lentil',
  Chickpea: 'Desi chickpea|Kabuli chickpea|Black chickpea',
  Rice: 'Basmati rice|Jasmine rice|Arborio rice|Black rice|Red rice|Sticky rice|Brown rice',
  Quinoa: 'Red quinoa|White quinoa|Black quinoa',
  Wheat: 'Durum wheat|Khorasan wheat|Winter wheat|Spring wheat',
  Mint: 'Spearmint|Apple mint|Peppermint',
  Basil: 'Thai basil|Lemon basil|Purple basil|Sweet basil',
  Parsley: 'Curly parsley|Flat leaf parsley',
  Sesame: 'Black sesame|White sesame',
};
const kitchenGroup = new Map(
  Object.entries(ingredientGroups).flatMap(([ingredient, choices]) =>
    choices.split('|').map((name) => [name, ingredient])
  )
);
for (const s of seedSelections) kitchenGroup.set(s.name, s.base);
export const foodGroup = (name) => kitchenGroup.get(name) || name;
export function equivalents(stock) {
  const groups = new Map();
  for (const [name, n] of Object.entries(stock)) {
    const base = foodGroup(name);
    if (base === name || n <= 0) continue;
    if (!groups.has(base)) groups.set(base, []);
    groups.get(base).push(name);
  }
  return groups;
}
export function portion(stock, ingredients, preferred = '', available = equivalents(stock)) {
  const need = {},
    swaps = {};
  const change = (name, n) => {
    if (n > 0) need[name] = (need[name] || 0) + n;
  };
  // Reserve all exact recipe lines before considering a different use for them.
  function takeVariant(name, amount) {
    const free = (stock[name] || 0) - (ingredients[name] || 0) - (swaps[name] || 0);
    const used = Math.max(0, Math.min(free, amount));
    if (used) swaps[name] = (swaps[name] || 0) + used;
    change(name, used);
    return amount - used;
  }
  for (const [base, n] of Object.entries(ingredients)) {
    const candidates = available.get(base);
    if (!candidates) {
      change(base, n);
      continue;
    }
    let amount = n;
    if (preferred && candidates.includes(preferred)) amount = takeVariant(preferred, amount);
    const held = Math.min(stock[base] || 0, amount);
    change(base, held);
    amount -= held;
    for (const name of candidates) {
      if (!amount) break;
      amount = takeVariant(name, amount);
    }
    change(base, amount);
  }
  return { need, swaps };
}
