import { orders } from './windowOrders.js';

// These integers are part of a saved game. Version the board if the rules,
// order of shelves or mixing directions change in a future edition.
export const cookVersion = 1;
export const moveLimit = 80;
const spare = [
  'Sugar',
  'Salt',
  'Wheat',
  'Plum',
  'Rosemary',
  'Cream',
  'Lemon',
  'Walnut',
  'Honey',
  'Basil',
  'Pear',
  'Mint',
];
const roll = (str) => {
  let n = 2166136261;
  for (const c of str) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return (max) => {
    n = (Math.imul(1664525, n) + 1013904223) >>> 0;
    return Math.floor((n * max) / 4294967296);
  };
};
const mix = (items, dice) => {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = dice(i + 1);
    [a[j], a[i]] = [a[i], a[j]];
  }
  return a;
};
const indices = (n) => Array.from({ length: n }, (_, i) => i);
const quarters = ['Top', 'Right', 'Bottom', 'Left'];
const places = [
  'Back left',
  'Back middle',
  'Back right',
  'Front left',
  'Front middle',
  'Front right',
];
const at = [
  'فِي الْخَلْفِ عَنِ الْيَسَارِ',
  'فِي وَسَطِ الصَّفِّ الْخَلْفِيِّ',
  'فِي الْخَلْفِ عَنِ الْيَمِينِ',
  'فِي الْأَمَامِ عَنِ الْيَسَارِ',
  'فِي وَسَطِ الصَّفِّ الْأَمَامِيِّ',
  'فِي الْأَمَامِ عَنِ الْيَمِينِ',
];
const split = [
  'قِطْعَتَيْنِ مُتَسَاوِيَتَيْنِ',
  'ثَلَاثَ قِطَعٍ مُتَسَاوِيَةٍ',
  'أَرْبَعَ قِطَعٍ مُتَسَاوِيَةٍ',
];
const digits = '٠١٢٣٤٥٦٧٨٩';
const sight = (n) => digits[n];
const temperature = ['Left', 'Middle', 'Right'];

function equipment(kind, food, dice) {
  switch (kind) {
    case 'gather': {
      const shelf = mix(
        [
          ...food,
          ...mix(
            spare.filter((x) => !food.includes(x)),
            dice
          ).slice(0, 2),
        ],
        dice
      );
      return {
        choices: shelf,
        start: shelf.map(() => 0),
      };
    }
    case 'slice': {
      const block = 2 + dice(2),
        total = block * (block === 2 ? 3 + dice(2) : 2 + dice(2));
      return { total, block, choices: indices(total - 1).map((i) => 'Mark ' + (i + 1)), start: 0 };
    }
    case 'stir':
      return { choices: quarters, origin: dice(4), way: dice(2) ? 1 : -1, start: 0 };
    case 'turn':
      return { choices: ['First', 'Second', 'Third', 'Fourth'], start: dice(15), goal: 15 };
    case 'fire':
    case 'cool': {
      const goal = mix([1 + dice(3), 1 + dice(2), dice(3)], dice);
      return { choices: temperature, start: [0, 0, 0], goal };
    }
    case 'pour': {
      const cup = dice(2) + 2;
      return {
        choices: ['Add ' + cup, 'Add ' + (cup + 1), 'Return 1'],
        cup,
        goal: 4 + dice(6),
        start: 0,
      };
    }
    case 'share':
      return {
        choices: temperature,
        start: mix(dice(2) ? [0, 3, 3] : [1, 1, 4], dice),
        goal: [2, 2, 2],
      };
    case 'layer': {
      const choices = mix(food, dice).slice(0, 3);
      return { choices, order: mix(indices(choices.length), dice), start: 0 };
    }
    case 'place':
      return { choices: places, order: mix(indices(6), dice).slice(0, 2), start: 0 };
    default:
      throw Error('Unknown kitchen action ' + kind);
  }
}

export function makeService(recipe) {
  const food = Object.keys(recipe.ingredients);
  const dice = roll(recipe.name + '|' + recipe.method + '|' + food.join('|'));
  const plan = [
    {
      kind: 'gather',
      ar: 'نَجْمَعُ الْمَقَادِيرَ مِنْ عَلَى الرَّفِّ.',
      label: 'Gather the ingredients',
    },
    ...orders(recipe),
    { kind: 'place', ar: 'نُعِدُّ الْمَائِدَةَ.', label: 'Set the table' },
  ].map((step, i) => ({ ...step, ...equipment(step.kind, food, dice), i }));
  // Pick a whole jar at a time, including the second measure where requested.
  const shelf = plan[0];
  shelf.goal = shelf.choices.map((key) => recipe.ingredients[key] || 0);
  return { recipe, plan };
}
const sum = (ns) => ns.reduce((a, b) => a + b, 0);
const painted = (mask, i) => Boolean(mask & (1 << i));
export const spoonAt = (task, value) => (task.origin + task.way * value + 8) % 4;
export const checked = (task, value, i) =>
  task.kind === 'gather'
    ? value[i] > 0
    : task.kind === 'turn' || task.kind === 'slice'
      ? painted(value, i)
      : task.order?.slice(0, value).includes(i);

function ready(task, v) {
  switch (task.kind) {
    case 'slice':
      return indices(task.choices.length).every(
        (i) => painted(v, i) === ((i + 1) % task.block === 0)
      );
    case 'stir':
      return v === 4;
    case 'layer':
    case 'place':
      return v === task.order.length;
    default:
      return Array.isArray(task.goal) ? task.goal.every((n, i) => n === v[i]) : task.goal === v;
  }
}
const replace = (v, i, n) => v.map((k, j) => (j === i ? n : k));
export function tryMove(task, v, i) {
  if (!task || !Number.isInteger(i) || i < 0 || i >= task.choices.length) return null;
  switch (task.kind) {
    case 'gather':
      return v[i] < task.goal[i] ? replace(v, i, v[i] + 1) : null;
    case 'stir':
      return i === spoonAt(task, v + 1) ? v + 1 : null;
    case 'slice':
      return v ^ (1 << i);
    case 'turn':
      return v ^ [3, 7, 14, 12][i];
    case 'cool':
    case 'fire':
      return replace(v, i, (v[i] + 1) % 4);
    case 'pour': {
      const next = v + (i === 2 ? -1 : task.cup + i);
      return next <= 9 && next >= 0 ? next : null;
    }
    case 'share': {
      const j = (i + 1) % 3;
      return v[i] && v[j] < 4 ? replace(replace(v, i, v[i] - 1), j, v[j] + 1) : null;
    }
    case 'layer':
    case 'place':
      return task.order[v] === i ? v + 1 : null;
    default:
      return null;
  }
}
export function readService(board, moves) {
  if (!Array.isArray(moves) || moves.length > moveLimit) return null;
  let step = 0,
    begin = 0,
    task = board.plan[0],
    value = task.start;
  for (const [i, m] of moves.entries()) {
    if (!task) return null;
    value = tryMove(task, value, m);
    if (value === null) return null;
    if (ready(task, value)) {
      step++;
      begin = i + 1;
      task = board.plan[step];
      if (task) value = task.start;
    }
  }
  return { task, step, value, begin, done: !task };
}
// Direct answers for ordered moves. The smallest reversible puzzles have
// at most 16 configurations, so a hint can recover from a detour.
export function nextMove(task, v) {
  if (!task || ready(task, v)) return null;
  switch (task.kind) {
    case 'gather':
      return task.goal.findIndex((n, i) => v[i] < n);
    case 'slice':
      return task.choices.findIndex((_, i) => painted(v, i) !== ((i + 1) % task.block === 0));
    case 'stir':
      return spoonAt(task, v + 1);
    case 'fire':
    case 'cool':
      return task.goal.findIndex((n, i) => n !== v[i]);
    case 'layer':
    case 'place':
      return task.order[v];
  }
  const queue = [{ v, first: null }];
  const seen = new Set([String(v)]);
  for (const item of queue) {
    for (let i = 0; i < task.choices.length; i++) {
      const dest = tryMove(task, item.v, i);
      if (dest === null || seen.has(String(dest))) continue;
      if (ready(task, dest)) return item.first ?? i;
      seen.add(String(dest));
      queue.push({ v: dest, first: item.first ?? i });
    }
  }
  throw Error('No move at ' + task.kind);
}
export function serviceScore(board) {
  let count = 0;
  for (const task of board.plan) {
    let v = task.start;
    while (!ready(task, v)) {
      v = tryMove(task, v, nextMove(task, v));
      if (v === null || ++count > moveLimit) throw Error('Kitchen plan ' + board.recipe.name);
    }
  }
  return count;
}
const names = (task, indices) => indices.map((i) => task.choices[i]).join(', ') || 'None';
const dots = (task, v) => v.map((n, i) => task.choices[i] + ' ' + n).join(' · ');
const side = (task, n) => task.choices[task.order[n]].toLowerCase();
const amount = (t, v) =>
  t.choices
    .flatMap((c, i) => {
      const n = t.goal[i] - v[i];
      return n ? [c + (n > 1 ? ' × ' + n : '')] : [];
    })
    .join(' · ');

// Each change on the woodcut has a written equivalent. Spoken or written
// help is optional. The receipt and the order can always be read again.
export function instruction(task, v) {
  const { kind } = task;
  switch (kind) {
    case 'gather':
      return {
        ar: 'نَأْخُذُ مَا فِي الْقَائِمَةِ وَنَتْرُكُ مَا بَقِيَ.',
        en: 'Take the listed ingredients and leave the others.',
        action: 'Take one measure at a time. Two jars stay on the shelf.',
        state: 'Still needed · ' + amount(task, v),
        miss: 'Look at what is still needed. That jar can stay on the shelf.',
      };
    case 'slice': {
      const parts = task.total / task.block;
      return {
        ar: 'نَقْسِمُهُ ' + split[parts - 2] + '.',
        en: 'Divide it into ' + parts + ' equal pieces.',
        action: 'Place dividers between the ' + task.total + ' marks. Tap again to remove one.',
        state:
          'Dividers · ' +
          names(
            task,
            task.choices.flatMap((_, i) => (painted(v, i) ? [i] : []))
          ),
      };
    }
    case 'stir':
      return {
        ar:
          task.way > 0
            ? 'نَدُورُ مَعَ عَقَارِبِ السَّاعَةِ.'
            : 'نَدُورُ عَكْسَ عَقَارِبِ السَّاعَةِ.',
        en: task.way > 0 ? 'Go clockwise.' : 'Go anticlockwise.',
        action: 'Move one stop at a time. Come back to the start.',
        state: 'Spoon · ' + quarters[spoonAt(task, v)] + ' · ' + v + ' of 4 turns',
        miss: 'Check the direction. Go to the next point on the rim.',
      };
    case 'turn':
      return {
        ar: 'نَقْلِبُ الْقِطَعَ حَتَّى تَظْهَرَ النُّقَطُ كُلُّهَا.',
        en: 'Turn the pieces until all the dots show.',
        action: 'Each tap flips that piece and its immediate neighbours.',
        state:
          'Dots showing · ' +
          names(
            task,
            task.choices.flatMap((_, i) => (painted(v, i) ? [i] : []))
          ),
      };
    case 'cool':
    case 'fire':
      return {
        ar: 'مِنَ الْيَسَارِ إِلَى الْيَمِينِ، ' + task.goal.map(sight).join(' ثُمَّ ') + '.',
        en: 'From the left, ' + task.goal.join(' then ') + '.',
        action:
          'Add one ' +
          (kind === 'cool' ? 'ice cube' : 'coal') +
          ' to a bay. A fourth clears that bay.',
        state: dots(task, v),
      };
    case 'pour':
      return {
        ar: 'نَصِلُ إِلَى الْعَلَامَةِ ' + sight(task.goal) + '.',
        en: 'Fill to mark ' + task.goal + '.',
        action: 'Add a full scoop or return one measure. The jug holds nine.',
        state: 'Jug · ' + v + ' of 9',
        miss: 'That would take the jug past its limit. Try the other scoop or return one.',
      };
    case 'share':
      return {
        ar: 'نَجْعَلُ فِي كُلِّ وِعَاءٍ نَصِيبَيْنِ.',
        en: 'Put two portions in each bowl.',
        action: 'Send one portion to the right. The last bowl passes to the first.',
        state: dots(task, v),
        miss: 'Choose a bowl with food and space in the next one. Each holds four.',
      };
    case 'layer':
      return {
        ar: 'نَبْدَأُ مِنْ أَسْفَلُ وَنَضَعُ طَبَقَةً فَوْقَ طَبَقَةٍ.',
        en: 'Start at the bottom and add one layer at a time.',
        action: 'Read the stack from the base. Use each bowl once.',
        state:
          'Top to base · ' +
          [...task.order]
            .reverse()
            .map((i) => task.choices[i] + (checked(task, v, i) ? ' ready' : ''))
            .join(' / '),
        miss: 'Read from the base upwards. Use the lowest layer still missing.',
      };
    case 'place':
      return {
        ar: (v ? 'كُوبُ الْمَاءِ ' : 'الْمِنْدِيلُ ') + at[task.order[v]] + '.',
        en: 'Put the ' + (v ? 'water glass' : 'napkin') + ' at the ' + side(task, v) + '.',
        action: v ? 'Set down the glass.' : 'Lay out the napkin.',
        state: v ? 'Napkin · ' + side(task, 0) : 'Two rows · front is nearest to you',
        miss: 'Leave it on the tray for now. Check which row and which side.',
      };
  }
}

export function progressText(task, v) {
  if (!task) return 'Ready to serve';
  if (task.kind === 'gather') return sum(v) + ' of ' + sum(task.goal) + ' measures';
  return task.label + ' · Step ' + (task.i + 1) + ' of 6';
}
