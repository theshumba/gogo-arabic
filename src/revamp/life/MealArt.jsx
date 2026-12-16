import { useEffect, useRef } from 'react';
import { tools, inks, ornament, swatch } from './pixels.js';
import { seedBank } from './catalog.js';

const {
  ink,
  oak,
  sand,
  edge,
  cream,
  glint,
  gold,
  rust,
  red,
  stone,
  limestone,
  green,
  lime,
  leaf,
  sea,
  jade,
  air,
  light,
  shade,
  blush,
} = inks;
function colours(name) {
  const family = seedBank[name]?.family;
  if (/cherry|berry|plum|beet|tomato|red pepper|pomegranate|cranberry/i.test(name))
    return [red, rust, blush];
  if (/cocoa|coffee|date|fig|bean|chocolate|black|raisin/i.test(name)) return [edge, oak, sand];
  if (
    /spinach|cucumber|mint|parsley|lettuce|basil|pea|lime|broccoli/i.test(name) ||
    family === 'Herbs' ||
    family === 'Leaves'
  )
    return [leaf, green, lime];
  if (/lemon|corn|banana|pineapple|honey/i.test(name)) return [sand, gold, cream];
  if (/milk|cream|egg|sugar|rice|cheese|flour|yoghurt/i.test(name))
    return [stone, limestone, glint];
  return [rust, sand, gold];
}
function drawTable(g, recipe, stage) {
  const t = tools(g);
  const { r, gem, box, oval, line, sprig, tile, dot, shadow } = t;
  const key = recipe.name.length;
  const [base, tone, tint] = colours(recipe.ingredient),
    accent = swatch(8 + (key % 7));
  const items = Object.keys(recipe.ingredients);
  g.clearRect(0, 0, 128, 86);
  r(0, 0, 128, 86, cream);
  for (let x = 0; x < 128; x += 8) {
    r(x, 0, 1, 30, sand);
    gem(x + 4, 15, limestone);
  }
  tile(0, 0, 128, 8, 0, jade, cream);
  box(0, 29, 128, 4, oak);
  for (let i = 0; i < 7; i++) {
    const y = 33 + i * 8;
    r(0, y, 128, 8, sand);
    r(0, y + 6, 128, 1, shade);
    r(0, y + 7, 128, 1, oak);
    r((i * 41) % 128, y + 3, 19, 1, shade);
  }
  box(1, 38, 126, 44, oak);
  tile(3, 40, 122, 40, 0, accent, sand);
  r(7, 43, 114, 34, cream);
  for (let k = 0; k < items.length; k++) {
    const x = 17 + Math.floor((k * 97) / Math.max(1, items.length - 1));
    const [a, b] = colours(items[k]);
    box(x - 3, 19, 7, 11, b);
    r(x - 3, 17, 7, 3, edge);
    r(x - 2, 24, 5, 3, glint);
    dot(x, 25, a);
  }
  ornament(t, 'Water jug', 17, 60, jade);
  ornament(t, 'Teacup', 24, 64);
  ornament(t, 'Leaf pot', 112, 54, sea);
  box(100, 61, 15, 11, limestone);
  ornament(t, 'Date plate', 107, 68);
  const cut = (x, y, i) => {
    const colour = colours(items[i % items.length]);
    oval(x, y, 3, 2, colour[0]);
    oval(x, y - 1, 2, 1, colour[1]);
    dot(x - 1, y - 1, colour[2]);
  };
  if (stage === 0) {
    box(35, 43, 56, 27, oak);
    box(38, 46, 50, 20, sand);
    for (let n = 0; n < 12; n++) cut(43 + (n % 6) * 7, 52 + Math.floor(n / 6) * 8, n);
    box(39, 37, 48, 4, limestone);
    box(47, 36, 32, 6, oak);
    return;
  }
  if (stage < 4) {
    if (recipe.category === 'Bakery') {
      oval(64, 59, 27, 12, edge);
      oval(64, 57, 26, 11, glint);
      oval(64, 57, 23, 9, limestone);
      for (let i = 0; i < stage * 3; i++) cut(48 + ((i * 15) % 33), 54 + (i % 3) * 4, i);
      line(64, 56, 75, 28, edge);
      line(65, 56, 76, 28, oak);
      oval(75, 29, 2, 4, sand);
    } else {
      shadow(41, 67, 46, 4);
      for (const x of [32, 87]) box(x, 48, 9, 6, stone);
      box(38, 45, 52, 22, ink);
      r(40, 50, 48, 13, stone);
      r(44, 60, 5, 2, glint);
      oval(64, 46, 26, 9, ink);
      oval(64, 46, 24, 8, cream);
      oval(64, 46, 22, 7, tone);
      for (let j = 0; j < 8; j++) cut(49 + ((j * 13) % 31), 44 + (j % 3) * 3, j);
      for (let j = 0; j < stage; j++)
        for (let i = 0; i < 8; i++) dot(51 + j * 11 + Math.sin(i), 38 - i, glint);
      line(75, 49, 92, 29, edge);
      line(76, 49, 93, 29, oak);
    }
    return;
  }
  shadow(38, 66, 53, 5);
  oval(64, 57, 33, 16, ink);
  oval(64, 55, 32, 16, cream);
  oval(64, 55, 29, 14, accent);
  oval(64, 55, 27, 13, glint);
  if (recipe.category === 'Drinks') {
    const hot = ['Tea', 'Coffee'].includes(recipe.method);
    if (hot) {
      box(75, 39, 12, 15, edge);
      box(77, 41, 8, 10, cream);
      box(48, 36, 31, 27, accent);
      tile(50, 43, 27, 9, 3, accent, cream);
      oval(63, 36, 15, 5, ink);
      oval(63, 36, 14, 4, light);
      oval(63, 36, 13, 3, base);
    } else {
      box(54, 31, 21, 33, air);
      r(56, 35, 17, 25, tone);
      r(58, 35, 2, 22, glint);
      for (let i = 0; i < 3; i++) box(63 + (i % 2) * 5, 38 + i * 6, 5, 5, light);
      oval(74, 32, 5, 5, sand);
      oval(74, 32, 4, 4, tint);
      line(74, 27, 73, 35, cream);
    }
    sprig(43, 56, 5);
  } else if (['Bread', 'Cake', 'Flatbread', 'Dough', 'Pie', 'Toast'].includes(recipe.method)) {
    const height = recipe.method === 'Cake' ? 13 : recipe.method === 'Bread' ? 9 : 4;
    for (let j = 0; j < height; j++) oval(64, 54 - j, 21, 9, oak);
    oval(64, 53 - height, 21, 9, sand);
    oval(64, 52 - height, 20, 8, recipe.method === 'Cake' ? tint : cream);
    for (let i = 0; i < 9; i++) cut(50 + ((i * 13) % 30), 48 - height + (i % 3) * 4, i);
  } else if (['Biscuit', 'Roll', 'Pancake', 'Sandwich'].includes(recipe.method)) {
    for (let j = 0; j < 6; j++) {
      const x = 48 + (j % 3) * 15,
        y = 49 + Math.floor(j / 3) * 10;
      oval(x, y, 7, 5, edge);
      oval(x, y - 1, 6, 4, sand);
      gem(x, y - 2, tone);
      dot(x + 2, y - 3, glint);
    }
  } else {
    if (
      ['Soup', 'Pot', 'Sweet', 'Braise', 'Dip', 'Mash', 'Jam', 'Chutney', 'Syrup'].includes(
        recipe.method
      )
    ) {
      oval(64, 55, 23, 10, oak);
      oval(64, 53, 22, 9, tone);
      oval(64, 52, 17, 6, tint);
      oval(64, 51, 14, 5, tone);
    }
    for (let n = 0; n < 14; n++) cut(46 + ((n * 13) % 36), 49 + Math.floor(n / 5) * 5, n);
    sprig(70, 50, 5);
  }
}
export function MealArt({ recipe, stage = 4 }) {
  const ref = useRef(null);
  useEffect(() => drawTable(ref.current.getContext('2d'), recipe, stage), [recipe, stage]);
  return <canvas className="hs-meal" width={128} height={86} ref={ref} aria-hidden="true" />;
}
