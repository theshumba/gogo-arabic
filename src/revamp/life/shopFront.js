// The counter is a close view of the same 16px lane, with the same 16×24
// residents and props. Interactive zones stay fixed while the market works.
import { drawPerson } from '../character/traveller.js';
import { inks, tools } from './pixels.js';
import { byRecipe, seedBank } from './catalog.js';
import { colours } from './mealPixels.js';
import { foodGroup } from './nursery.js';
const {
  ink,
  dark,
  edge,
  oak,
  ochre,
  sand,
  cream,
  light,
  glint,
  gold,
  rust,
  red,
  blush,
  pine,
  leaf,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  linen,
  limestone,
  charcoal,
  violet,
  plum,
  shade,
  deepShade,
} = inks;
const awnings = [
  [red, rust, blush],
  [jade, sea, water],
  [oak, ochre, gold],
  [charcoal, violet, plum],
];
export const stallSprites =
  'ground-eveningsquare house-blue house-arch house-tall stall-orange palm people evening-lantern-post date-basket pot flower'.split(
    ' '
  );
export const frontage = { w: 320, h: 156 };
export const trayLeft = (i) => 76 + i * 28;
const sky = [blush, water, gold, air];
function prop(g, art, index, x, y) {
  const img = art[index];
  g.drawImage(img, 0, 0, img.width, img.height, x, y, img.width, img.height);
}
function person(g, t, art, row, x, y, pose = 0) {
  t.oval(x + 1, y + 22, 9, 3, shade);
  drawPerson(g, art[6], row, x - 8, y, pose / 64);
}
function outlines(t, x, y, w, h, colour) {
  t.r(x + 1, y, w - 2, h, ink);
  t.r(x, y + 1, w, h - 2, ink);
  t.r(x + 1, y + 1, w - 2, h - 2, colour);
  t.r(x + 1, y + 1, w - 2, 1, cream);
  t.r(x + 1, y + h - 2, w - 2, 1, shade);
}
function grain(t, x, y) {
  const { r, line } = t;
  for (let i = -2; i <= 2; i++) {
    line(x, y + 3, x + i * 2, y - 5 - (i % 2), edge);
    line(x + 1, y + 3, x + i * 2, y - 6 - (i % 2), gold);
    r(x + i * 2, y - 5 - (i % 2), 1, 3, cream);
  }
  r(x - 2, y, 6, 2, rust);
  r(x - 2, y, 4, 1, blush);
}
function fruit(t, x, y, name, kind) {
  const { r, line, oval, dot } = t;
  const [a, b, c] = /carrot/i.test(name) ? [red, rust, gold] : colours(name);
  if (kind === 'Grain' || name === 'Wheat') {
    grain(t, x, y);
    return;
  }
  if (kind === 'Herbs' || kind === 'Leaves') {
    oval(x, y + 1, 4, 2, pine);
    t.sprig(x, y + 2, 3);
    t.sprig(x - 2, y + 3, 3);
    return;
  }
  if (kind === 'Roots' && /carrot|radish|beet/i.test(name)) {
    line(x - 3, y + 3, x + 1, y - 2, a);
    r(x - 2, y + 1, 3, 2, b);
    r(x - 1, y - 1, 4, 2, b);
    r(x, y - 2, 3, 2, c);
    line(x + 1, y - 2, x + 3, y - 5, leaf);
    r(x + 2, y - 4, 3, 1, green);
    return;
  }
  oval(x, y + 1, 4, 3, a);
  oval(x - 1, y, 3, 3, b);
  r(x - 2, y - 2, 2, 1, c);
  dot(x - 2, y - 2, light);
  if (kind && !['Pulses', 'Nuts and seeds'].includes(kind)) {
    line(x, y - 2, x + 1, y - 4, edge);
    r(x + 1, y - 4, 3, 1, leaf);
  }
}
function bottle(t, x, y, c, b = jade) {
  const { box, r } = t;
  outlines(t, x - 3, y - 7, 7, 9, c);
  box(x - 2, y - 10, 5, 4, c);
  r(x - 2, y - 11, 5, 2, b);
  r(x - 2, y - 5, 5, 3, cream);
  r(x - 1, y - 4, 2, 1, b);
  r(x - 2, y - 6, 1, 6, glint);
}
function platter(t, x, y, p, style) {
  const { oval, r, dot, line } = t;
  oval(x, y + 2, 9, 4, ink);
  oval(x, y + 1, 8, 4, sea);
  oval(x, y, 8, 3, glint);
  if (style === 'Bakery') {
    for (let i = 0; i < 2; i++) {
      const u = x - 2 + 4 * i,
        v = y - 4 + 3 * i;
      oval(u, v, 5, 3, edge);
      oval(u, v - 1, 5, 3, ochre);
      oval(u, v - 2, 4, 2, sand);
      for (let j = -2; j <= 2; j += 2) line(u + j - 1, v - 1, u + j, v - 3, cream);
    }
  } else if (style === 'Dessert') {
    outlines(t, x - 5, y - 6, 11, 8, oak);
    r(x - 4, y - 3, 9, 2, cream);
    r(x - 4, y - 6, 9, 2, p[2]);
    oval(x, y - 7, 2, 2, p[0]);
    dot(x - 1, y - 8, cream);
  } else {
    oval(x, y - 1, 7, 4, p[0]);
    oval(x - 1, y - 2, 6, 3, p[1]);
    r(x - 3, y - 4, 3, 2, p[2]);
    r(x + 2, y - 2, 3, 2, green);
    dot(x - 2, y - 2, light);
    dot(x + 1, y - 3, lime);
  }
}
export function displayGoods(t, item, x, y, phase = 0) {
  const recipe = item?.kind === 'dishes' && byRecipe[item.name],
    name = recipe ? recipe.ingredient : item.name;
  const { r, line } = t,
    base = foodGroup(name),
    family = seedBank[name]?.family;
  const c = colours(base),
    preserve = recipe && recipe.category === 'Preserves';
  if (
    preserve ||
    (!recipe && ['Milk', 'Honey', 'Oil', 'Tomato paste', 'Date syrup'].includes(base))
  ) {
    if (item.count > 1) bottle(t, x - 5, y - 2, c[2]);
    bottle(t, x + (item.count > 1 ? 4 : 0), y, c[1], base === 'Honey' ? gold : rust);
    return;
  }
  if (recipe && recipe.category === 'Drinks') {
    for (const j of [-4, 4]) {
      outlines(t, x + j - 3, y - 8, 7, 10, water);
      r(x + j - 2, y - 6, 5, 6, c[1]);
      r(x + j - 2, y - 6, 1, 5, cream);
      r(x + j - 1, y - 7, 3, 1, c[2]);
      if (['Coffee', 'Tea'].includes(recipe.method)) {
        line(x + j, y - 10, x + j + (phase % 2 ? 1 : -1), y - 12, glint);
      } else line(x + j, y - 6, x + j + 2, y - 11, rust);
    }
    return;
  }
  if (recipe || base === 'Bread') {
    platter(t, x, y, c, recipe?.category || 'Bakery');
    return;
  }
  if (base === 'Flour' || base === 'Salt' || base === 'Sugar') {
    outlines(t, x - 5, y - 7, 11, 10, linen);
    r(x - 3, y - 9, 7, 2, edge);
    r(x - 4, y - 11, 9, 3, cream);
    r(x - 3, y - 4, 7, 3, jade);
    return;
  }
  if (item.count > 2) fruit(t, x, y - 4, name, family);
  if (item.count > 1) fruit(t, x - 5, y, name, family);
  fruit(t, x + (item.count > 1 ? 5 : 0), y, name, family);
}
function rail(t, x, y, w, wood = ochre) {
  t.box(x, y, w, 5, wood);
  t.r(x + 1, y + 3, w - 2, 1, oak);
  for (let u = x + 4; u < x + w - 2; u += 12) t.dot(u, y + 2, dark);
}
function stall(t, x, y, w, choice, pattern, goldEdge = false) {
  const { r, line, box, gem } = t;
  const [low, med, high] = choice;
  const cap = Math.floor(w / 2);
  for (const u of [x + 7, x + w - 13]) {
    box(u, y + 6, 6, 58, oak);
    r(u + 1, y + 11, 1, 51, sand);
    r(u + 4, y + 8, 1, 51, edge);
    r(u - 1, y + 36, 8, 2, ink);
    r(u, y + 36, 6, 1, gold);
  }
  rail(t, x + 4, y + 18, w - 8, low);
  r(x + 2, y + 20, w - 2, 9, shade);
  for (let j = 0; j < 16; j++) {
    const offset = 8 - Math.ceil(j / 2);
    r(x + offset, y + j, w - offset * 2, 1, ink);
    if (j === 0 || j === 15) continue;
    for (let n = 0; n < w - 2 * offset - 2; n++) {
      const c = x + offset + n + 1;
      const p = Math.floor(((n + 1) * (w / 10)) / (w - offset * 2));
      const lightStripe = p % 2 === 0;
      const fill = lightStripe
        ? j < 5
          ? glint
          : j < 12
            ? cream
            : linen
        : j < 5
          ? high
          : j < 12
            ? med
            : low;
      r(c, y + j, 1, 1, fill);
    }
  }
  for (let u = 0; u < w; u += 10) {
    const a = x + u,
      b = u % 20 === 0;
    r(a, y + 15, 10, 4, ink);
    r(a + 1, y + 18, 8, 2, ink);
    r(a + 2, y + 20, 6, 1, ink);
    r(a + 1, y + 15, 8, 4, b ? linen : low);
    r(a + 2, y + 19, 6, 1, b ? sand : low);
    r(a + 1, y + 15, 8, 1, b ? light : high);
    if (!b) gem(a + 5, y + 17, goldEdge ? gold : pattern);
  }
  rail(t, x + 7, y - 3, w - 14, low);
  line(x + 9, y - 2, x + w - 10, y - 2, goldEdge ? gold : sand);
  if (w > 90) {
    for (const dx of [-38, 38]) {
      box(x + cap + dx - 3, y - 6, 7, 6, low);
      gem(x + cap + dx, y - 4, gold);
    }
    outlines(t, x + cap - 20, y - 5, 41, 14, ink);
    r(x + cap - 19, y - 4, 39, 12, low);
    r(x + cap - 17, y - 3, 35, 10, med);
    for (const dx of [-11, 11]) gem(x + cap + dx, y + 1, gold);
    t.oval(x + cap, y + 2, 7, 4, ink);
    t.oval(x + cap, y + 1, 6, 4, jade);
    t.oval(x + cap, y, 5, 3, water);
    t.oval(x + cap, y - 1, 4, 2, light);
  }
}
function shelf(t, m, focus, phase) {
  const { r, line, box } = t;
  const [low, med, high] = awnings[m.colour] || awnings[0];
  box(69, 90, 182, 22, edge);
  r(70, 93, 180, 9, oak);
  for (let j = 0; j < 6; j++) {
    const x = trayLeft(j),
      item = m.trays[j];
    const selected = j === focus;
    outlines(t, x, 78, 27, 18, selected ? gold : linen);
    r(x + 2, 80, 23, 13, selected ? ochre : oak);
    r(x + 3, 82, 21, 10, selected ? cream : sand);
    if (item) displayGoods(t, item, x + 13, 87, phase);
    else for (let u = 0; u < 3; u++) line(x + 5 + u * 6, 85, x + 8 + u * 6, 88, ochre);
    box(x, 93, 27, 15, low);
    r(x + 1, 95, 25, 7, med);
    r(x + 2, 95, 1, 7, high);
    r(x + 24, 95, 1, 7, shade);
    r(x + 3, 103, 21, 1, shade);
    r(x + 5, 105, 17, 1, high);
    outlines(t, x + 7, 95, 13, 9, selected ? glint : item ? cream : low);
    if (item) {
      for (let n = 0; n <= item.rate; n++)
        r(x + 11 + 3 * n - item.rate, 98, 2, 4, selected ? red : edge);
    } else {
      r(x + 10, 98, 7, 2, dark);
      r(x + 11, 100, 5, 1, med);
    }
    if (selected) {
      r(x + 9, 68, 9, 3, ink);
      r(x + 10, 68, 7, 2, gold);
      r(x + 11, 71, 5, 2, ink);
      r(x + 12, 70, 3, 2, gold);
      r(x + 13, 72, 1, 2, gold);
    }
  }
  rail(t, 68, 107, 184, ochre);
}
function scales(t, x, y) {
  const { r, oval, line } = t;
  outlines(t, x - 8, y - 2, 17, 5, oak);
  r(x - 1, y - 19, 3, 18, ink);
  r(x, y - 19, 1, 16, gold);
  line(x - 9, y - 15, x + 9, y - 15, dark);
  line(x - 9, y - 16, x + 9, y - 16, gold);
  for (const b of [-8, 8]) {
    line(x + b, y - 15, x + b - 4, y - 8, edge);
    line(x + b, y - 15, x + b + 4, y - 8, edge);
    oval(x + b, y - 7, 5, 2, dark);
    oval(x + b, y - 8, 4, 1, gold);
  }
  t.gem(x, y - 18, light);
}
function wagon(t, x, y, m, phase) {
  const { oval, r, line, box } = t;
  line(x + 32, y - 3, x + 50, y - 8, dark);
  line(x + 32, y - 4, x + 49, y - 9, sand);
  box(x, y - 13, 39, 14, oak);
  r(x + 2, y - 8, 35, 3, ochre);
  for (let j = 0; j < 4; j++) r(x + 3 + j * 10, y - 13, 2, 12, sand);
  for (const u of [x + 7, x + 31]) {
    oval(u, y + 1, 5, 5, ink);
    oval(u, y + 1, 4, 4, oak);
    r(u - 1, y, 3, 3, gold);
  }
  if (!m.shipments?.length) {
    grain(t, x + 9, y - 14);
    bottle(t, x + 21, y - 11, water);
  } else
    m.shipments.slice(0, 3).forEach((v, i) => displayGoods(t, v, x + 8 + i * 12, y - 13, phase));
}
function waterPot(t, x, y) {
  const { r, oval } = t;
  oval(x + 1, y + 1, 9, 2, deepShade);
  oval(x, y - 6, 7, 8, ink);
  oval(x, y - 7, 6, 7, jade);
  oval(x - 1, y - 7, 5, 6, sea);
  r(x - 3, y - 10, 2, 5, water);
  t.box(x - 5, y - 17, 11, 5, jade);
  t.gem(x + 2, y - 6, light);
}
function lamp(t, x, y, phase) {
  const { r, box, dot } = t;
  r(x, y, 1, 8, edge);
  box(x - 3, y + 5, 7, 9, ochre);
  r(x - 1, y + 6, 3, 6, gold);
  r(x, y + 6 + (phase % 2), 1, 4, light);
  r(x - 2, y + 14, 5, 1, dark);
  dot(x, y + 15, sand);
}
function lane(t, g, art, d, phase) {
  const { r, oval, line, gem } = t;
  const kind = Math.floor((d.day - 1) / 7) % 4,
    c = sky[kind],
    evening = d.period === 2;
  g.drawImage(art[0], 188, 157, 320, 156, 0, 0, 320, 156);
  for (const [i, x] of [
    [1, -9],
    [2, 49],
    [3, 161],
    [1, 247],
  ]) {
    oval(x + 41, 53, 45, 7, shade);
    prop(g, art, i, x, 56 - art[i].height);
  }
  for (const x of [-13, 38, 231, 282]) prop(g, art, 5, x, 3);
  r(0, 0, 320, 61, shade);
  let last = 5;
  for (let i = 0; i < 24; i++) {
    const x = i * 14 - 2,
      y = Math.round(5 + 9 * Math.abs(Math.sin((Math.PI * x) / 160)));
    line(x - 14, last, x, y, ink);
    last = y;
    for (let j = 0; j < 4; j++) r(x - 3 + j, y + j + 1, 7 - j * 2, 1, i % 2 ? gold : c);
  }
  const n = d.day % 13;
  for (let k = 0; k < 56; k++) {
    const x = (k * 79 + n) % 319,
      y = 74 + ((k * 17 + n) % 80);
    line(x, y, Math.min(319, x + 3), y, shade);
    if (kind !== 1) t.dot(x, y - 1, c);
  }
  if (kind === 3 || d.rain) {
    for (let k = 0; k < 26; k++) {
      const x = (k * 43 + 17) % 320,
        y = (k * 89 + phase * 7) % 155;
      line(x, y, x - 1, y + 3, air);
    }
  }
  if (evening) for (let i = 0; i < 10; i++) gem(6 + 32 * i, 12 + ((i * 7) % 9), glint);
}
function booth(g, t, art, d, v, i, phase) {
  const x = i ? 260 : 0;
  t.oval(x + 30, 89, 27, 4, shade);
  outlines(t, x + 9, 55, 42, 25, oak);
  person(g, t, art, v.row, x + 29, 48);
  stall(t, x, 27, 60, awnings[i ? 0 : 1], cream);
  t.box(x + 6, 65, 48, 21, oak);
  rail(t, x + 5, 68, 50);
  for (let j = 0; j < 3; j++)
    displayGoods(t, { name: v.offers[j], kind: 'crops', count: 3 }, x + 14 + j * 15, 68, phase);
  stallPanel(t, x + 8, 74, i ? rust : jade);
  prop(g, art, 10, i ? 248 : 53, 71);
}
function stallPanel(t, x, y, c) {
  t.tile(x, y, 44, 8, 0, c, linen);
  t.r(x, y + 8, 44, 1, edge);
}
export function drawStall(g, art, d, phase = 0) {
  const t = tools(g),
    { r, oval, box, tile, line, gem } = t;
  const m = d.market,
    fixtures = m.fixtures || [],
    tone = awnings[m.colour] || awnings[0];
  lane(t, g, art, d, phase);
  d.vendors.forEach((v, i) => booth(g, t, art, d, v, i, phase));
  // The service counter, a shaded back shelf and folded delivery bags.
  oval(164, 110, 97, 7, shade);
  r(72, 60, 176, 30, deepShade);
  box(72, 45, 176, 33, edge);
  tile(75, 48, 170, 19, 1, oak, edge);
  for (let j = 0; j < 2; j++) {
    rail(t, 77, 61 + j * 12, 165);
    for (let k = 0; k < 15; k++) {
      if (k >= 5 && k <= 9) continue;
      if ((k + j) % 4 === 0) grain(t, 83 + k * 11, 58 + j * 12);
      else bottle(t, 83 + k * 11, 60 + j * 12, [rust, water, sand, limestone][(j + k) % 4]);
    }
  }
  stall(t, 60, 23, 200, tone, gold, fixtures.includes('weigh'));
  if (fixtures.includes('cool')) {
    box(198, 49, 41, 27, jade);
    box(200, 51, 37, 22, sea);
    for (let j = 0; j < 3; j++) bottle(t, 206 + 12 * j, 68, air);
    r(201, 54, 35, 2, water);
    line(214, 52, 220, 70, light);
    t.gem(228, 57, glint);
  }
  for (const x of [76, 125, 194, 242]) lamp(t, x, 42, phase);
  person(g, t, art, d.keeper ?? 5, 161, 59);
  if (fixtures.includes('weigh')) scales(t, 104, 72);
  if (fixtures.includes('bench')) {
    box(265, 93, 49, 14, oak);
    rail(t, 262, 99, 55);
    for (const u of [269, 300]) r(u, 107, 3, 5, dark);
    tile(274, 95, 28, 6, 0, red, cream);
    waterPot(t, 261, 107);
  }
  if (fixtures.includes('cart')) wagon(t, 6, 130, m, phase);
  else {
    prop(g, art, 8, 11, 114);
    prop(g, art, 8, 21, 112);
    t.box(3, 121, 40, 13, oak);
    r(4, 125, 38, 3, ochre);
    for (let j = 0; j < 4; j++) r(5 + 11 * j, 122, 2, 11, sand);
  }
  for (const x of [53, 251]) {
    oval(x + 8, 123, 10, 3, shade);
    prop(g, art, 7, x, 91);
  }
  shelf(t, m, d.focus, phase);
  if (!d.visitor) {
    for (let j = 0; j < 24; j++) {
      const x = 76 + j * 7;
      box(x, 47, 8, 49, j % 2 ? oak : ochre);
    }
    rail(t, 75, 55, 170);
    rail(t, 75, 84, 170);
    outlines(t, 151, 65, 19, 14, edge);
    t.gem(160, 72, gold);
  }
  if (d.visitor) {
    tile(131, 113, 58, 34, 0, tone[0], gold);
    r(135, 117, 50, 25, tone[1]);
    for (let j = 0; j < 7; j++) gem(139 + j * 7, 139, linen);
    person(g, t, art, d.visitor.row, 161, 114, 192);
    r(157, 106, 9, 3, ink);
    r(158, 106, 7, 2, gold);
    r(160, 109, 3, 2, gold);
    if (d.focus >= 0 && m.trays[d.focus]) {
      const q = m.trays[d.focus];
      outlines(t, 169, 116, 25, 12, ochre);
      displayGoods(t, q, 181, 120, phase);
    }
  }
  for (const [j, p] of (d.queue || []).entries()) {
    const x = [111, 213, 88, 236, 287][j],
      y = [112, 119, 126, 114, 121][j];
    person(g, t, art, p.row, x, y, j % 2 ? 64 : 128);
  }
  for (const [x, y] of [
    [-32, 86],
    [281, 109],
  ]) {
    if (x > 0 && d.queue?.length >= 5) continue;
    prop(g, art, 5, x, y);
  }
  for (let j = 0; j < 3; j++) {
    prop(g, art, 10, 19 + 21 * j, 140);
    prop(g, art, 10, 223 + j * 21, 140);
  }
  if (d.period === 2) {
    r(0, 0, 320, 156, deepShade);
    for (const x of [76, 125, 194, 242]) {
      oval(x, 52, 11, 12, inks.ray);
      r(x - 1, 49, 3, 5, gold);
      line(x, 49, x, 52, light);
    }
  }
}
