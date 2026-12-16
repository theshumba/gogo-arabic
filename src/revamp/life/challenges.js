// Both games are local and untimed. Seeds only arrange cards. There are no
// purchases, stakes or chance-based rewards.
import { arabic, byRecipe } from './catalog.js';
import { kitchenRound, tryCard, completeRound } from './cooking.js';
import { gain } from './workshop.js';

function shuffle(list, seed) {
  const items = list.slice();
  let n = (seed * 131 + 79) >>> 0;
  for (let i = items.length - 1; i > 0; i--) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    const target = n % (i + 1);
    [items[i], items[target]] = [items[target], items[i]];
  }
  return items;
}

export const pairCounts = [3, 6, 9];
export function cardTable(day, count, deal = 0) {
  const words = shuffle(Object.keys(arabic), day + deal * 13).slice(0, count);
  const left = shuffle(words, day * 17 + deal * 7),
    right = shuffle(words, day + deal * 5);
  const cards = left.flatMap((name, i) => [
    { name, lang: 'en' },
    { name: right[i], lang: 'ar' },
  ]);
  return { count, deal, cards, matches: [], turns: 0, showing: [], hint: '' };
}
export function turnCard(table, index) {
  if (!Number.isInteger(index) || !table.cards[index]) return table;
  const card = table.cards[index];
  const open = table.showing.length === 2 ? [] : table.showing;
  if (table.matches.includes(card.name) || open.includes(index)) return table;
  if (open.length === 0) {
    return {
      ...table,
      showing: [index],
      hint: card.lang === 'ar' ? 'Find the English word.' : 'Find the Arabic word.',
    };
  }
  const other = table.cards[open[0]];
  if (other.lang === card.lang)
    return { ...table, showing: [index], hint: 'Look for the other language.' };
  const turns = table.turns + 1;
  if (other.name !== card.name)
    return { ...table, showing: [...open, index], turns, hint: 'Try another card.' };
  return {
    ...table,
    showing: [],
    turns,
    matches: [...table.matches, card.name],
    hint: 'A pair · ' + card.name,
  };
}
export function recordPairs(next, table) {
  if (
    !pairCounts.includes(table?.count) ||
    !Number.isInteger(table.turns) ||
    table.turns < table.count ||
    !Array.isArray(table.matches) ||
    new Set(table.matches).size !== table.count ||
    !table.matches.every((name) => Object.hasOwn(arabic, name))
  )
    return [null, 'Match all the cards first.'];
  const best = next.pairBests[table.count];
  if (best && table.turns >= best)
    return [null, 'All pairs matched. Personal best · ' + best + ' turns.'];
  next.pairBests[table.count] = table.turns;
  return [next, 'New best for ' + table.count + ' pairs · ' + table.turns + ' turns.'];
}

export const cookoffCalendar = [
  [
    'Carrot and tomato soup',
    'Onion skillet bread',
    'Foul medames',
    'Tabbouleh',
    'Spinach fatayer',
    'Mint tea',
    'Baghrir',
  ],
  [
    'Caprese salad',
    'Limonana',
    'Mango sticky rice',
    'Courgette frittata',
    'Greek salad',
    'Baba ganoush',
    'Pistachio kulfi',
  ],
  [
    'Stuffed dates',
    'Aloo gobi',
    'Date maamoul',
    'Pomegranate syrup',
    'Mujaddara',
    'Shakshuka',
    'Carrot halwa',
  ],
  [
    'Shorbat adas',
    'Karak tea',
    'Potato paratha',
    'Vegetable harira',
    'Kheer',
    'Saffron milk',
    'Ghraybeh',
  ],
];
export const ribbons = ['', 'Bronze', 'Silver', 'Gold'];
const options = [
  'Lemon',
  'Olive oil',
  'Milk',
  'Carrot',
  'Onion',
  'Tomato',
  'Pistachio',
  'Rice',
  'Date',
  'Egg',
  'Basil',
  'Sugar',
  'Salt',
  'Oat',
  'Rose water',
  'Cumin',
  'Butter',
];
export const special = (day) =>
  byRecipe[cookoffCalendar[Math.floor((day - 1) / 7) % 4][(day - 1) % 7]];
export function kitchenTray(day) {
  const recipe = special(day);
  const needed = Object.keys(recipe.ingredients);
  const extra = shuffle(
    options.filter((it) => !needed.includes(it)),
    day
  ).slice(0, 3);
  return {
    day,
    meal: recipe.name,
    foods: shuffle([...needed, ...extra], day + 52),
    selected: [],
    misses: 0,
    clue: false,
    hint: '',
    kitchen: kitchenRound(recipe),
  };
}
export function assembled(tray) {
  const need = byRecipe[tray.meal].ingredients;
  return (
    tray.selected.length === Object.keys(need).length &&
    Object.keys(need).every((n) => tray.selected.includes(n))
  );
}
export function pickIngredient(tray, name) {
  if (!tray.foods.includes(name) || tray.selected.includes(name) || assembled(tray)) return tray;
  if (!Object.hasOwn(byRecipe[tray.meal].ingredients, name))
    return {
      ...tray,
      misses: tray.misses + 1,
      hint: 'Leave ' + name.toLowerCase() + ' on the shelf.',
    };
  return { ...tray, selected: [...tray.selected, name], hint: '' };
}
export function pickStation(tray, card) {
  if (!assembled(tray)) return tray;
  return { ...tray, kitchen: tryCard(tray.kitchen, card) };
}
export const resultFor = (tray) =>
  1 + Number(!tray.misses && !tray.clue) + Number(!tray.kitchen.corrected && !tray.kitchen.clue);
export function finishChallenge(next, tray) {
  const recipe = special(next.day);
  if (
    tray?.day !== next.day ||
    tray.meal !== recipe.name ||
    !assembled(tray) ||
    !completeRound(recipe, tray.kitchen)
  )
    return [null, 'Finish today’s dish first.'];
  const name = recipe.name,
    score = resultFor(tray);
  const first = next.festivalDay !== next.day;
  if (first) {
    next.festivalDay = next.day;
    gain(next.dishes, name);
    gain(next.prepared, name);
    gain(next.mastered, name);
    next.found[name] = true;
  }
  next.ribbons[name] = Math.max(next.ribbons[name] || 0, score);
  return [
    next,
    ribbons[score] +
      ' ribbon. ' +
      (first ? 'One ' + name + ' is ready to serve.' : 'Best ribbon kept.'),
  ];
}
