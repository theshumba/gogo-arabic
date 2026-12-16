import { tools, inks, ornament } from './pixels.js';
import { colours } from './mealPixels.js';
import { stationFor } from './hearth.js';

const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  night,
  charcoal,
  grey,
  limestone,
  leaf,
  lime,
  jade,
  sea,
  water,
  air,
  light,
  shade,
  blush,
  deepShade,
  ray,
  stone,
  dark,
} = inks;

function dials({ r, box, dot, line, gem, oval, tile }, state, target) {
  box(85, 5, 40, 76, edge);
  box(86, 6, 38, 73, ochre);
  box(88, 8, 34, 64, night);
  tile(89, 9, 32, 6, 0, jade, sea);
  // The round dial drives the lagging square vessel. A brass bracket
  // indicates the current target even with no colour perception.
  for (const [j, value] of [state.dial, state.vessel].entries()) {
    const x = 96 + j * 18;
    r(x - 3, 16, 7, 53, charcoal);
    r(x, 17, 1, 51, grey);
    for (let i = 0; i < 7; i++) {
      const y = 66 - i * 8;
      r(x - 5, y, 11, 1, stone);
      if (i === target) {
        for (const s of [-4, 4]) r(x - 6, y + s, 13, 1, cream);
        r(x - 6, y - 3, 1, 7, gold);
        r(x + 6, y - 3, 1, 7, gold);
      }
    }
    const y = 66 - value * 8,
      tone = j ? water : gold;
    r(x - 1, y, 3, 67 - y, tone);
    if (!j) {
      oval(x, y, 4, 4, ink);
      oval(x, y, 3, 3, tone);
      line(x - 2, y - 1, x, y - 2, glint);
      dot(x + 1, y + 2, rust);
    } else box(x - 3, y - 3, 7, 7, tone);
    gem(x, 12, tone);
  }
  for (let i = 0; i < 3; i++) {
    box(93 + i * 9, 72, 6, 5, state.stage > i ? lime : oak);
    if (i < state.stage) dot(95 + i * 9, 74, glint);
  }
}
function fire({ r, oval, gem, line }, state, x, y) {
  r(x - 26, y - 12, 53, 13, night);
  r(x - 25, y - 7, 51, 8, dark);
  for (let i = -3; i <= 3; i++) {
    const xx = x + i * 7;
    const h = state.dial ? 1 + state.dial + ((i + 4 + state.vessel) % 4) : 0;
    if (h) {
      oval(xx, y - 2, 4, 2, red);
      r(xx - 2, y - h, 5, h, rust);
      line(xx, y - h - 1, xx + 1, y - h - 2, blush);
      r(xx - 1, y - h + 3, 3, h - 3, gold);
      gem(xx, y - 2, cream);
    }
    r(xx - 3, y - 1, 7, 2, oak);
    r(xx - 3, y - 1, 5, 1, h ? blush : ochre);
    r(xx + 2, y - 3, 2, 5, ink);
  }
}
function oven(t, recipe, state) {
  const { r, box, oval, gem, tile, dot, line } = t;
  const [a, b, c] = colours(recipe.ingredient);
  // A brick arch, brass door and a separate firebox below the stone.
  box(9, 24, 70, 51, red);
  for (let i = 0; i < 6; i++) {
    const w = [0, 2, 5, 9, 16, 24][i];
    box(9 + w, 25 - i * 3, 70 - 2 * w, 7, rust);
  }
  r(10, 26, 68, 30, rust);
  for (let j = 0; j < 6; j++) {
    const y = 28 + 6 * j;
    r(10, y, 68, 1, edge);
    for (let x = 15 + (j % 2) * 6; x < 78; x += 12) r(x, y - 5, 1, 5, edge);
  }
  tile(12, 20, 64, 6, 0, jade, cream);
  box(36, 11, 16, 13, ochre);
  gem(44, 17, cream);
  gem(40, 17, red);
  gem(48, 17, red);
  box(15, 27, 58, 31, oak);
  r(17, 29, 54, 25, night);
  r(19, 31, 50, 20, dark);
  r(20, 35, 48, 15, edge);
  if (state.vessel > 2) r(19, 37, 50, 15, ray);
  box(18, 49, 52, 4, stone);
  const baked = state.stage >= 2,
    browning = state.stage > 2;
  const crust = browning ? ochre : baked ? sand : cream;
  if (recipe.method === 'Pie' || recipe.method === 'Cake') {
    const y = 43 - state.stage * 2;
    box(25, y, 38, 49 - y, red);
    r(26, y + 1, 36, 3, crust);
    r(25, y, 38, 2, crust);
    r(28, y, 32, 2, b);
    for (let i = 28; i < 60; i += 5) {
      dot(i, y - 1, a);
      r(i + 1, y, 2, 1, c);
      if (recipe.method === 'Pie') line(i + 1, y - 1, i + 4, y + 2, gold);
      else gem(i + 2, y - 2, browning ? a : glint);
    }
  } else {
    const small = recipe.method === 'Biscuit' || recipe.method === 'Dough';
    for (const x of small ? [31, 44, 57] : [44]) {
      const w = small ? 6 : 18,
        h = recipe.method === 'Flatbread' ? 2 : small ? 3 : 3 + state.stage * 2;
      oval(x, 47 - h, w, h + 1, ink);
      oval(x, 47 - h, w - 1, h, crust);
      r(x - w, 47, 2 * w, 1, baked ? oak : sand);
      if (small) {
        gem(x - 1, 46 - h, a);
        dot(x + 2, 47 - h, b);
      } else {
        for (let j = -1; j <= 1; j++) {
          const tx = x + 8 * j,
            ty = 47 - 2 * h + Math.abs(j);
          line(tx - 1, ty + 3, tx + 2, ty, browning ? edge : ochre);
          line(tx, ty + 3, tx + 2, ty + 1, light);
          dot(tx + 4, ty + 2, a);
        }
      }
    }
  }
  r(22, 31, 2, 10, ray);
  r(26, 31, 1, 14, ray);
  box(31, 54, 26, 3, ink);
  r(33, 55, 22, 1, gold);
  box(14, 58, 60, 18, grey);
  fire(t, state, 44, 72);
}
function kettle(t, recipe, state) {
  const { r, box, oval, gem, line } = t;
  const coffee = recipe.method === 'Coffee';
  const enamel = coffee ? ochre : jade,
    shine = coffee ? sand : sea;
  box(13, 56, 62, 20, oak);
  fire(t, state, 44, 72);
  box(10, 54, 68, 5, grey);
  box(53, 28, 18, 19, ink);
  r(56, 31, 12, 13, limestone);
  box(55, 27, 15, 5, oak);
  box(56, 43, 14, 5, oak);
  // Long spout with highlights.
  for (let i = 0; i < 15; i++) {
    r(16 + i, 27 + i, 7, 4 + Math.floor(i / 2), ink);
    r(17 + i, 28 + i, 5, 2 + Math.floor(i / 2), enamel);
    r(19 + i, 28 + i, 3, 1, shine);
  }
  r(14, 26, 10, 2, ink);
  r(15, 26, 8, 1, gold);
  const h = coffee ? 16 : 13,
    w = coffee ? 14 : 18;
  oval(44, 53 - h, w, h + 1, ink);
  oval(44, 53 - h, w - 1, h, enamel);
  oval(42, 51 - h, w - 5, h - 3, shine);
  r(33, 51, 22, 2, ink);
  r(35, 51, 18, 1, gold);
  if (coffee) {
    r(36, 20, 16, 18, ink);
    r(37, 21, 14, 17, ochre);
    r(39, 21, 3, 13, gold);
  }
  const y = coffee ? 20 : 27;
  box(33, y, 23, 4, gold);
  r(36, y - 2, 17, 3, enamel);
  gem(44, y - 4, ink);
  r(42, y - 3, 5, 2, gold);
  r(44 - w + 2, 40, w * 2 - 3, 6, jade);
  for (let i = -1; i <= 1; i++) gem(44 + i * 6, 43, gold);
  line(44 - w + 4, 38, 44 - w + 7, 33, glint);
  if (state.vessel > 1) {
    for (let i = 0; i < 2; i++) {
      const x = 17 + i * 5;
      for (let j = 0; j < state.vessel * 2; j++)
        r(
          x + Math.floor(2 * Math.sin((j + state.dial) * 0.6)),
          23 - j,
          2,
          1,
          j < 6 ? glint : cream
        );
    }
  }
  ornament(t, 'Teacup', 74, 52);
}
function press(t, recipe, state) {
  const { r, box, oval, line, gem, dot, sprig } = t;
  const [a, b, c] = colours(recipe.ingredient);
  box(10, 65, 69, 10, oak);
  for (const x of [16, 65]) {
    box(x, 20, 6, 46, ochre);
    box(x - 2, 57, 10, 10, oak);
    box(x - 2, 22, 10, 7, oak);
    gem(x + 2, 25, gold);
  }
  box(12, 17, 63, 7, edge);
  r(14, 19, 59, 2, sand);
  box(41, 8, 6, 35, grey);
  for (let i = 9; i < 38; i += 3) line(42, i + 2, 45, i, limestone);
  const y = 10 + Math.floor(state.dial / 2);
  box(26, y, 36, 4, oak);
  box(23, y - 1, 6, 6, rust);
  box(59, y - 1, 6, 6, rust);
  box(28, 32, 32, 34, jade);
  r(29, 33, 30, 30, air);
  r(30, 34, 28, 27, cream);
  const level = 58 - state.stage * 4 - state.vessel;
  r(30, level, 28, 62 - level, b);
  r(30, level, 28, 2, c);
  const lid = 30 + state.vessel;
  for (let i = 0; i < 4; i++) {
    const x = 33 + i * 7;
    oval(x, lid + 8, 3, 4, a);
    oval(x - 1, lid + 7, 2, 2, b);
    dot(x - 1, lid + 6, glint);
    if (i % 2 === 0) line(x, lid + 5, x + 2, lid + 3, leaf);
    if (state.stage > 0) gem(x, 54 + (i % 2) * 3, c);
  }
  box(26, lid, 36, 6, grey);
  r(29, lid + 3, 30, 1, gold);
  r(32, lid + 7, 2, 53 - lid, glint);
  r(35, lid + 7, 1, 51 - lid, glint);
  r(55, lid + 7, 1, 57 - lid, light);
  sprig(15, 65, 7);
}
export function drawStove(g, recipe, state) {
  const t = tools(g),
    { r, box, tile, gem, shadow } = t;
  const station = stationFor(recipe);
  r(0, 0, 128, 86, limestone);
  for (let x = 0; x < 125; x += 8) {
    r(x, 0, 1, 60, stone);
    gem(x + 4, 15, cream);
    gem(x + 4, 47, cream);
  }
  tile(0, 0, 128, 8, 0, jade, cream);
  box(0, 53, 128, 6, oak);
  for (let y = 59; y < 86; y += 9) {
    r(0, y, 128, 9, sand);
    r(0, y + 7, 128, 1, shade);
    r(0, y + 8, 128, 1, oak);
  }
  shadow(7, 74, 73, 4);
  r(15, 76, 58, 1, deepShade);
  if (station.kind === 'oven') oven(t, recipe, state);
  else if (station.kind === 'kettle') kettle(t, recipe, state);
  else press(t, recipe, state);
  tile(0, 79, 84, 7, 0, jade, air);
  dials(t, state, station.steps[state.stage]?.mark);
}
