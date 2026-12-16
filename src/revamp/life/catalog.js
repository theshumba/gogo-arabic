import { nurseryFor } from './nursery.js';
import { cookbook } from './cuisine.js';
import { roomNames } from './furnishings.js';
// Garden names include named cultivars and culinary types. Growth and prices are game rules.
const groups = [
  [
    'Roots',
    2,
    2,
    'Roast|Stew|Mash',
    'Carrot|Potato|Onion|Red onion|Shallot|Garlic|Leek|Spring onion|White onion|Pearl onion|Red potato|Sweet potato|Purple potato|Yukon Gold potato|Russet potato|King Edward potato|Maris Piper potato|Fingerling potato|Charlotte potato|Turnip|Swede|Parsnip|Beetroot|Golden beet|Chioggia beet|Radish|Daikon|Black radish|Watermelon radish|French breakfast radish|Celeriac|Salsify|Jerusalem artichoke|Yam|Purple yam|Taro|Lotus root|White carrot|Purple carrot|Chantenay carrot|Yellow carrot|Pink radish|Jicama|Kohlrabi|Purple kohlrabi|Burdock|Elephant garlic|Florence fennel|Cipollini onion|Crosne',
  ],
  [
    'Orchard',
    6,
    6,
    'Tart|Preserve|Cooler',
    'Date|Medjool date|Deglet Noor date|Barhi date|Ajwa date|Fig|Black Mission fig|Brown Turkey fig|Apricot|Peach|Nectarine|Plum|Apple|Pear|Cherry|Sour cherry|Red plum|Greengage|Damson|Quince|Pomegranate|Asian pear|Nashi pear|Loquat|Persimmon|Mirabelle plum|Mulberry|White mulberry|Black mulberry|Jujube|Crab apple|Bramley apple|Gala apple|Braeburn apple|Granny Smith apple|Pink Lady apple|Fuji apple|Honeycrisp apple|Golden Delicious apple|Red Delicious apple|Cox apple|Conference pear|Comice pear|Williams pear|Bosc pear|Blood peach|White peach|Flat peach|Pluot|Satsuma plum|Bing cherry|Rainier cherry',
  ],
  [
    'Summer',
    1,
    4,
    'Grill|Flatbread|Stew',
    'Tomato|Cherry tomato|Plum tomato|Beefsteak tomato|Yellow tomato|Roma tomato|San Marzano tomato|Grape tomato|Heirloom tomato|Green zebra tomato|Yellow pear tomato|Aubergine|White aubergine|Japanese aubergine|Thai aubergine|Graffiti aubergine|Sweet pepper|Green pepper|Red pepper|Yellow pepper|Orange pepper|Poblano pepper|Shishito pepper|Padrón pepper|Banana pepper|Jalapeño|Okra|Red okra|Courgette|Yellow courgette|Round courgette|Pumpkin|Butternut squash|Delicata squash|Kabocha squash|Spaghetti squash|Acorn squash|Pattypan squash|Hubbard squash|Red kuri squash|Marrow|Sweetcorn|Baby corn|Tomatillo|Purple tomatillo|Romanesco courgette|Buttercup squash|Crookneck squash|Gem squash|Sweet dumpling squash|Cucumber|Persian cucumber|Lemon cucumber|Armenian cucumber',
  ],
  [
    'Leaves',
    5,
    2,
    'Broth|Fritters|Rice bowl',
    'Spinach|Chard|Red chard|Rainbow chard|Silverbeet|Kale|Curly kale|Black kale|Red Russian kale|Collard greens|Cabbage|Savoy cabbage|Red cabbage|White cabbage|Napa cabbage|Pointed cabbage|Bok choy|Choy sum|Mustard greens|Turnip greens|Beet greens|Mizuna|Tatsoi|Rocket|Sorrel|Purslane|Watercress|Endive|Escarole|Chicory|Radicchio|Broccoli|Purple sprouting broccoli|Broccolini|Cauliflower|Purple cauliflower|Orange cauliflower|Romanesco|Brussels sprouts|Chinese broccoli|Artichoke|Cardoon|Asparagus|White asparagus|Celery|Dandelion greens|New Zealand spinach|Malabar spinach|Water spinach|Amaranth greens|Lettuce|Romaine lettuce|Butterhead lettuce|Iceberg lettuce',
  ],
  [
    'Fruit',
    3,
    4,
    'Cooler|Compote|Sorbet',
    'Strawberry|Wild strawberry|Raspberry|Blackberry|Blueberry|Blackcurrant|Redcurrant|White currant|Gooseberry|Boysenberry|Loganberry|Tayberry|Cranberry|Lingonberry|Cloudberry|Bilberry|Black raspberry|Golden raspberry|Red grape|Green grape|Black grape|Muscat grape|Concord grape|Watermelon|Yellow watermelon|Honeydew melon|Cantaloupe|Galia melon|Canary melon|Mango|Papaya|Pineapple|Banana|Guava|Passion fruit|Lychee|Dragon fruit|Kiwi|Golden kiwi|Rambutan|Mangosteen|Longan|Star fruit|Prickly pear|Cape gooseberry|Tamarind|Sapodilla|Custard apple|Jackfruit|Feijoa',
  ],
  [
    'Citrus',
    6,
    5,
    'Marmalade|Cooler|Cake',
    'Orange|Lemon|Lime|Mandarin|Grapefruit|Pomelo|Tangerine|Clementine|Satsuma|Blood orange|Navel orange|Valencia orange|Seville orange|Cara Cara orange|Meyer lemon|Eureka lemon|Lisbon lemon|Key lime|Persian lime|Finger lime|Kumquat|Citron|Yuzu|Calamansi|Tangelo|Sweet lime|Pink grapefruit|White grapefruit|Ruby red grapefruit|Bergamot orange',
  ],
  [
    'Pulses',
    7,
    3,
    'Stew|Rice bowl|Patties',
    'Lentil|Fava bean|Chickpea|Garden pea|Snow pea|Snap pea|Green bean|Runner bean|Black bean|Kidney bean|Pinto bean|Cannellini bean|Navy bean|Borlotti bean|Lima bean|Black-eyed pea|Mung bean|Adzuki bean|Soybean|Edamame|Pigeon pea|Cowpea|Red lentil|Green lentil|Brown lentil|Black lentil|Yellow lentil|Puy lentil|Yellow split pea|Green split pea|Desi chickpea|Kabuli chickpea|Black chickpea|Yardlong bean|Wax bean|French bean|Purple bean|Flageolet bean|Butter bean|Cranberry bean',
  ],
  [
    'Grain',
    0,
    4,
    'Porridge|Loaf|Crackers',
    'Wheat|Barley|Rye|Oat|Rice|Spelt|Durum wheat|Einkorn|Emmer|Buckwheat|Millet|Quinoa|Amaranth|Sorghum|Teff|Fonio|Pearl millet|Finger millet|Foxtail millet|Red quinoa|Black quinoa|White quinoa|Basmati rice|Jasmine rice|Arborio rice|Black rice|Red rice|Wild rice|Sticky rice|Brown rice|Blue maize|White maize|Yellow maize|Popcorn maize|Black barley|Purple barley|Khorasan wheat|Spring wheat|Winter wheat|Triticale',
  ],
  [
    'Herbs',
    5,
    2,
    'Flatbread|Pilaf|Soup',
    'Mint|Basil|Parsley|Coriander|Dill|Oregano|Thyme|Rosemary|Chives|Tarragon|Sage|Marjoram|Bay leaf|Chervil|Savory|Lovage|Lemon thyme|French thyme|Greek oregano|Thai basil|Purple basil|Lemon basil|Sweet basil|Holy basil|Flat leaf parsley|Curly parsley|Garlic chives|Spearmint|Peppermint|Apple mint|Lemon balm|Lemongrass|Shiso|Cress|Fenugreek|Dill seed|Caraway|Fennel seed|Cumin|Coriander seed|Turmeric|Ginger|Cardamom|Cinnamon|Clove|Saffron|Sumac|Black pepper|Paprika|Anise',
  ],
  [
    'Nuts and seeds',
    0,
    5,
    'Biscuits|Loaf|Crumble',
    'Almond|Pistachio|Walnut|Hazelnut|Cashew|Chestnut|Pecan|Pine nut|Macadamia|Brazil nut|Peanut|Coconut|Sunflower seed|Pumpkin seed|Sesame|Black sesame|White sesame|Flaxseed|Chia|Nigella',
  ],
];
export const crops = groups.flatMap(([family, row, days, methods, names], k) =>
  names.split('|').map((name, i) => ({
    name,
    family,
    row,
    days: days + (i % 2),
    methods: methods.split('|'),
    season: [2, 2, 1, 0, 1, 3, 0, 2, 0, 2][k],
    price: days + 1 + (i % 3),
    orchard: family === 'Orchard' || family === 'Citrus',
  }))
);
// The original seed rows retain their three historical cookbook IDs. Named
// nursery stock shares its parent's recipes and carries its own harvest key.
export const nursery = nurseryFor(Object.fromEntries(crops.map((c) => [c.name, c])));
export const allSeeds = [...crops, ...nursery];
export const seedBank = Object.fromEntries(allSeeds.map((c) => [c.name, c]));
export const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const recipes = cookbook(crops);
export const byRecipe = Object.fromEntries(recipes.map((r) => [r.name, r]));
export * from './furnishings.js';
export { materialPrices, pantryPrices } from './workshop.js';
export const fields = ['Garden', 'Home', 'Village', 'Town'];
export const plots = ['Garden', 'Orchards', 'Apiary', 'Pasture', 'Wilds'];
export const plotLabels = {
  Garden: 'Kitchen beds',
  Orchards: 'Fruit grove',
  Apiary: 'Bee garden',
  Pasture: 'Ranch',
  Wilds: 'Foraging path',
};
export const outdoors = (place) => plots.includes(place);
export const spaces = {
  ...Object.fromEntries(plots.map((place) => [place, [5, 4, 48, 52]])),
  ...Object.fromEntries(roomNames.map((place) => [place, [6, 4, 48, 56]])),
  Village: [4, 3, 96, 96],
  Town: [5, 4, 96, 96],
};
export const sites = {
  House: ['village-corner', 0, 0, 80, 80],
  Bakery: ['village-corner', 80, 0, 96, 80],
  Market: ['market-arrival', 0, 112, 64, 64],
  'Fruit stall': ['village-corner', 64, 144, 48, 48],
  Laundry: ['village-corner', 197, 240, 48, 32],
  Well: ['village-corner', 64, 240, 32, 40],
  'Farm kitchen': ['farm-square', 80, 0, 80, 80],
  Farmhouse: ['farm-square', 0, 0, 80, 80],
  'Tool shed': ['farm-square', 160, 0, 64, 80],
  'Spice shop': ['souk', 192, 0, 80, 80],
  Fountain: ['souk', 736, 112, 64, 48],
  'Weaving room': ['souk', 272, 0, 64, 80],
  'Honey stall': ['souk', 192, 176, 48, 48],
  'Cloth stall': ['souk', 240, 176, 48, 48],
  Stable: ['keepers-yard', 0, 0, 96, 80],
  'Tool shop': ['market-arrival', 192, 0, 80, 80],
  'Date store': ['palm-groves', 144, 0, 80, 80],
  'Garden hut': ['palm-groves', 160, 352, 64, 64],
  'Fruit tree': ['farm-square', 160, 80, 32, 44],
  'Date palm': ['village-corner', 128, 80, 32, 64],
  Cow: ['keepers-yard', 24, 128, 24, 21],
  Hen: ['keepers-yard', 96, 203, 13, 14],
  Sheep: ['keepers-yard', 156, 185, 19, 16],
};
export const facilities = [
  'Orchard',
  'Hen',
  'Cow',
  'Sheep',
  'Hive',
  'Irrigation',
  'Greenhouse',
  'Compost bin',
  'Garden flowers',
  'Rose bed',
  'Sunflowers',
  'Lavender border',
  'Clover patch',
  'Water trough',
  'Shelter',
  'Pasture grass',
  'Worm bed',
  'Rain barrel',
  'Shade net',
  'Herb border',
];
export const arabic = {
  Carrot: 'jazar',
  Tomato: 'tamatim',
  Date: 'tamr',
  Potato: 'batatis',
  Onion: 'basal',
  'Fava bean': 'ful',
  Wheat: 'qamh',
  Lentil: 'adas',
  Honey: 'asal',
};
export const kitchenWords = {
  ...arabic,
  Flour: 'daqiq',
  Bread: 'khubz',
  Rice: 'ruzz',
  Tea: 'shay',
  Salt: 'milh',
  Sugar: 'sukkar',
  Oil: 'zayt',
  Coffee: 'qahwa',
  Apple: 'tuffah',
  'Red grape': 'inab',
  'Green grape': 'inab',
  'Black grape': 'inab',
  'Muscat grape': 'inab',
  'Concord grape': 'inab',
  Garden: 'hadiqa',
  Orchard: 'shajara',
  Seed: 'badhra',
  Harvest: 'hasad',
  Plant: 'nabta',
  Soil: 'turab',
  'Garden flowers': 'zahra',
  Water: 'maa',
  Irrigation: 'qanaa',
  Rain: 'matar',
  Dry: 'jaaf',
};
