// Report game choices separately from labels. The allowance below intentionally
// excludes generic parent labels when the nursery already offers cultivars,
// alternate spellings, colour-only labels and different uses of one harvest.
import assert from 'node:assert/strict';
import { allSeeds, nursery, recipes, seedBank } from '../../../src/revamp/life/catalog.js';
import { foodGroup, careNotes } from '../../../src/revamp/life/nursery.js';
import { stationFor } from '../../../src/revamp/life/hearth.js';

const counted = [
  'Shallot|Sweet potato|Swede|Salsify|Jerusalem artichoke|Yam|Taro|Lotus root|Jicama|Burdock|Elephant garlic|Florence fennel|Crosne',
  'Date|Fig|Apricot|Peach|Nectarine|Quince|Pomegranate|Loquat|Persimmon|Mulberry|Jujube|Pluot',
  'Poblano pepper|Shishito pepper|Padrón pepper|Jalapeño|Okra|Courgette|Butternut squash|Delicata squash|Kabocha squash|Spaghetti squash|Acorn squash|Pattypan squash|Hubbard squash|Sweetcorn|Tomatillo|Buttercup squash|Crookneck squash|Gem squash',
  'Collard greens|Bok choy|Choy sum|Mustard greens|Mizuna|Tatsoi|Rocket|Sorrel|Purslane|Watercress|Endive|Chicory|Brussels sprouts|Chinese broccoli|Artichoke|Cardoon|Asparagus|Dandelion greens|New Zealand spinach|Malabar spinach|Water spinach',
  'Blackberry|Blackcurrant|Redcurrant|Gooseberry|Boysenberry|Loganberry|Tayberry|Cranberry|Lingonberry|Cloudberry|Bilberry|Muscat grape|Concord grape|Honeydew melon|Mango|Papaya|Pineapple|Banana|Guava|Passion fruit|Lychee|Dragon fruit|Kiwi|Rambutan|Mangosteen|Longan|Star fruit|Prickly pear|Cape gooseberry|Tamarind|Sapodilla|Custard apple|Jackfruit|Feijoa',
  'Orange|Lemon|Lime|Mandarin|Grapefruit|Pomelo|Finger lime|Kumquat|Citron|Yuzu|Calamansi|Tangelo|Sweet lime|Bergamot orange',
  'Lentil|Chickpea|Garden pea|Snow pea|Snap pea|Green bean|Runner bean|Black bean|Kidney bean|Pinto bean|Cannellini bean|Navy bean|Borlotti bean|Lima bean|Black-eyed pea|Mung bean|Adzuki bean|Soybean|Pigeon pea|Yardlong bean',
  'Wheat|Barley|Rye|Oat|Rice|Spelt|Einkorn|Emmer|Buckwheat|Quinoa|Amaranth|Sorghum|Teff|Fonio|Pearl millet|Finger millet|Foxtail millet|Wild rice|Triticale',
  'Mint|Basil|Parsley|Coriander|Dill|Oregano|Thyme|Rosemary|Chives|Tarragon|Sage|Marjoram|Bay leaf|Chervil|Savory|Lovage|Holy basil|Garlic chives|Lemon balm|Lemongrass|Shiso|Cress|Fenugreek|Caraway|Cumin|Turmeric|Ginger|Cardamom|Cinnamon|Clove|Saffron|Sumac|Black pepper|Anise',
  'Almond|Pistachio|Walnut|Hazelnut|Cashew|Chestnut|Pecan|Pine nut|Macadamia|Brazil nut|Peanut|Coconut|Sunflower seed|Sesame|Flaxseed|Chia|Nigella',
].flatMap((row) => row.split('|'));
const parents = new Set(nursery.map((r) => r.base));
const selectionNames = new Set();
for (const seed of nursery) {
  assert.ok(seedBank[seed.base] && careNotes[seed.goal] && seed.cultivar, seed.name);
  assert.equal(foodGroup(seed.name), seed.base);
  selectionNames.add(seed.base + '|' + seed.cultivar);
}
assert.equal(selectionNames.size, nursery.length);
for (const name of counted) {
  assert.ok(seedBank[name] && !parents.has(name) && foodGroup(name) === name, name);
}
assert.equal(counted.length, new Set(counted).size);
assert.equal(allSeeds.length, new Set(allSeeds.map((s) => s.name)).size);
const bySource = {};
const combinations = new Set();
for (const r of recipes) {
  bySource[r.source] = (bySource[r.source] || 0) + 1;
  combinations.add(JSON.stringify(Object.entries(r.ingredients).sort()));
}
assert.equal(combinations.size, recipes.length);
const stations = recipes.filter((r) => stationFor(r));
const report = {
  seedLabels: allSeeds.length,
  namedNurserySelections: selectionNames.size,
  nurseryGroups: parents.size,
  otherCropChoicesCounted: counted.length,
  countedCropOrVarietyChoices: selectionNames.size + counted.length,
  recipeEntries: recipes.length,
  ingredientBills: combinations.size,
  bySource,
  handsOnStations: stations.length,
  stationProfiles: new Set(stations.map((r) => r.method)).size,
};
assert.ok(report.countedCropOrVarietyChoices >= 400);
console.log(report);
