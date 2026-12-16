// Prices here are per household unit. The supply counter sells at this price.
// Wool comes from sheep. Spinning also works with the fibre from the reed beds.
export const materialPrices = {
  Timber: 2,
  Reed: 1,
  Clay: 2,
  Stone: 2,
  Fibre: 1,
  Resin: 2,
  Sand: 1,
  Petals: 1,
  Beeswax: 3,
  Boards: 4,
  Cord: 2,
  Cloth: 4,
  Bricks: 4,
  Tile: 5,
  Glass: 3,
  Varnish: 4,
  Pigment: 3,
  Paper: 3,
};
export const pantryPrices = {
  Mushroom: 3,
  Avocado: 4,
  Flour: 2,
  Oil: 2,
  Salt: 1,
  Sugar: 2,
  Butter: 3,
  Milk: 3,
  Egg: 2,
  Honey: 4,
  Yeast: 1,
  Yoghurt: 3,
  Cheese: 4,
  Cream: 4,
  Semolina: 2,
  'Baking powder': 1,
  Bulgur: 3,
  Pasta: 3,
  'Rose water': 2,
  'Orange blossom water': 2,
  Cocoa: 3,
  Coffee: 3,
  Tea: 2,
  'Black tea': 2,
  'Green tea': 2,
  Raisins: 2,
  'Olive oil': 3,
  Tahini: 3,
  'Pomegranate molasses': 4,
  'Dried apricot': 3,
  'Dried fig': 3,
  'Date syrup': 3,
  'Coconut milk': 3,
  'Tomato paste': 3,
  Bread: 2,
  'Rice flour': 2,
  Cornflour: 2,
  Vanilla: 2,
  Olives: 3,
};
export const starterMaterials = {
  Timber: 10,
  Reed: 8,
  Clay: 6,
  Stone: 4,
  Fibre: 8,
  Sand: 6,
  Resin: 2,
  Petals: 4,
  Boards: 6,
  Cord: 4,
  Cloth: 3,
  Bricks: 3,
  Tile: 2,
  Glass: 2,
  Beeswax: 2,
};
export const tasks = [
  ['Saw boards', 'Bench', { Timber: 2 }, { Boards: 2 }],
  ['Twist cord', 'Loom', { Reed: 2 }, { Cord: 2 }],
  ['Weave cloth', 'Loom', { Fibre: 3, Cord: 1 }, { Cloth: 2 }],
  ['Spin wool', 'Loom', {}, { Cloth: 3 }, { Wool: 1 }],
  ['Fire bricks', 'Kiln', { Clay: 2, Timber: 1 }, { Bricks: 2 }],
  ['Glaze tiles', 'Kiln', { Clay: 2, Pigment: 1 }, { Tile: 2 }],
  ['Blow glass', 'Kiln', { Sand: 3, Timber: 1 }, { Glass: 2 }],
  ['Mix varnish', 'Bench', { Resin: 1, Beeswax: 1 }, { Varnish: 2 }],
  ['Grind petals', 'Mill', { Petals: 3 }, { Pigment: 2 }],
  ['Make paper', 'Bench', { Fibre: 2, Reed: 1 }, { Paper: 2 }],
  ['Mill flour', 'Mill', {}, {}, { Wheat: 1 }, { Flour: 3 }],
  ['Churn butter', 'Churn', {}, {}, { Milk: 2 }, { Butter: 2 }],
  ['Strain yoghurt', 'Churn', {}, {}, { Milk: 2 }, { Yoghurt: 2 }],
  ['Set cheese', 'Churn', {}, {}, { Milk: 3 }, { Cheese: 2 }],
  ['Separate cream', 'Churn', {}, {}, { Milk: 2 }, { Cream: 1 }],
  ['Press oil', 'Press', {}, {}, { 'Sunflower seed': 1 }, { Oil: 2 }],
  ['Grind tahini', 'Mill', {}, {}, { Sesame: 1 }, { Tahini: 2 }],
  ['Dry grapes', 'Rack', {}, {}, { 'Red grape': 1 }, { Raisins: 2 }],
  ['Dry figs', 'Rack', {}, {}, { Fig: 1 }, { 'Dried fig': 2 }],
  ['Dry apricots', 'Rack', {}, {}, { Apricot: 1 }, { 'Dried apricot': 2 }],
  ['Reduce dates', 'Hob', {}, {}, { Date: 2 }, { 'Date syrup': 2 }],
  ['Reduce tomatoes', 'Hob', {}, {}, { Tomato: 2 }, { 'Tomato paste': 2 }],
  ['Press pomegranates', 'Press', {}, {}, { Pomegranate: 2 }, { 'Pomegranate molasses': 2 }],
  ['Mill rice', 'Mill', {}, {}, { Rice: 1 }, { 'Rice flour': 2 }],
  ['Press olives', 'Press', {}, {}, { Olives: 2 }, { 'Olive oil': 3 }],
  ['Bake bread', 'Oven', {}, {}, { Flour: 1, Yeast: 1 }, { Bread: 3 }],
  ['Roll pasta', 'Bench', {}, {}, { Flour: 1, Egg: 1 }, { Pasta: 3 }],
  ['Mill semolina', 'Mill', {}, {}, { 'Durum wheat': 1 }, { Semolina: 2 }],
  ['Cut bulgur', 'Mill', {}, {}, { Wheat: 1 }, { Bulgur: 2 }],
].map(([name, station, uses, makes, food = {}, produce = {}]) => ({
  name,
  station,
  uses,
  makes,
  food,
  produce,
}));
export const entries = (o) => Object.entries(o || {});
export const describe = (bag) =>
  entries(bag)
    .map(([n, k]) => k + ' ' + n)
    .join(' · ');
export function gain(bag, name, count = 1) {
  bag[name] = (bag[name] || 0) + count;
  if (!bag[name]) delete bag[name];
}
export const covers = (bag, need) =>
  entries(need).every(([name, count]) => (bag[name] || 0) >= count);
export const difference = (bag, need) =>
  Object.fromEntries(
    entries(need)
      .map(([n, count]) => [n, count - (bag[n] || 0)])
      .filter(([, k]) => k > 0)
  );
export function transfer(bag, items, sign = 1) {
  for (const [name, count] of entries(items)) gain(bag, name, count * sign);
}
export const bill = (missing, prices) =>
  entries(missing).reduce((sum, [n, k]) => sum + prices[n] * k, 0);
