// Close-up prep boards. Keep the 160×112 surface intact at every size.
import { tools, inks } from './pixels.js';
import { colours } from './mealPixels.js';
import { ready, stamped } from './trayWork.js';
const {
  ink,
  dark,
  edge,
  oak,
  ochre,
  sand,
  gold,
  cream,
  light,
  glint,
  stone,
  limestone,
  linen,
  shade,
  deepShade,
  grey,
  charcoal,
  red,
  rust,
  blush,
  jade,
  sea,
  water,
  air,
  pine,
  leaf,
  green,
  lime,
} = inks;
export const bench = { w: 160, h: 112 };
export function cellBounds(i) {
  return { x: 7 + 27 * (i % 4), y: 15 + 27 * Math.floor(i / 4), w: 27, h: 27 };
}
export function cupBounds(i) {
  return { x: 6 + i * 50, y: 17, w: 48, h: 79 };
}
function wood(t, y) {
  const { r, line, dot } = t;
  for (let j = y; j < 112; j += 14) {
    const h = Math.min(14, 112 - j);
    r(0, j, 160, h, ochre);
    r(0, j, 160, 1, sand);
    r(0, j + h - 1, 160, 1, oak);
    for (let k = 0; k < 5; k++) {
      const x = (37 * k + 29 * j) % 129;
      line(x, j + 4, x + 8, j + 4, sand);
      if (h < 10) continue;
      line(x + 3, j + 8, x + 23, j + 8, shade);
      if (k % 2 === 0) dot(x, j + 9, edge);
    }
  }
}
function rim(t, x, y, w, h, c) {
  t.r(x + 2, y, w - 4, h, c);
  t.r(x, y + 2, w, h - 4, c);
  t.r(x + 1, y + 1, w - 2, h - 2, c);
}
function fruit(t, x, y, palette, size = 4) {
  const { oval, dot, line } = t,
    [deep, tone, tint] = palette;
  oval(x, y, size + 1, size, deep);
  oval(x, y - 1, size, size - 1, tone);
  line(x - 2, y - 2, x - 1, y - 3, tint);
  dot(x - 2, y - 3, glint);
  line(x, y - size + 1, x + 1, y - size - 1, edge);
  line(x + 1, y - size, x + 4, y - size - 1, green);
}
function bowl(t, x, y, w, c) {
  const { oval } = t;
  oval(x + 2, y + 4, w, 6, shade);
  oval(x, y + 3, w, 6, ink);
  oval(x, y + 2, w - 1, 6, jade);
  oval(x - 1, y + 1, w - 2, 6, sea);
  oval(x, y, w, 6, ink);
  oval(x, y, w - 1, 5, glint);
  oval(x, y, w - 3, 4, c);
}
function garnish(t, x, y, type, palette, finished, k) {
  const { oval, r, line, dot } = t;
  const [base, tone, tint] = palette,
    crust = finished ? ochre : sand,
    body = finished ? sand : linen;
  const low = finished ? edge : oak;
  switch (type) {
    case 'Biscuit': {
      oval(x, y + 1, 10, 10, low);
      oval(x, y, 10, 9, crust);
      oval(x, y - 1, 9, 8, body);
      for (let a = 0; a < 8; a++) {
        const angle = ((a * 2 + k) * Math.PI) / 8;
        const u = x + Math.round(7 * Math.cos(angle)),
          v = y + Math.round(6 * Math.sin(angle)) - 1;
        r(u, v, 1, 2, low);
        dot(u - 1, v, light);
      }
      oval(x, y - 1, 4, 4, oak);
      oval(x, y, 3, 3, base);
      oval(x - 1, y - 2, 2, 2, tone);
      dot(x - 2, y - 3, glint);
      break;
    }
    case 'Pie': {
      oval(x, y + 1, 10, 10, low);
      oval(x, y, 10, 10, crust);
      oval(x, y, 8, 8, base);
      oval(x, y - 1, 7, 7, tone);
      for (let j = -7; j <= 7; j += 4) {
        const a = 7 - Math.floor(Math.abs(j) * 0.6);
        line(x + j, y - a, x + j, y + a, body);
        line(x + j + 1, y - a, x + j + 1, y + a, light);
        line(x - a, y + j, x + a, y + j, body);
        line(x - a, y + j + 1, x + a, y + j + 1, cream);
      }
      for (const [dx, dy] of [
        [-6, -7],
        [-2, -9],
        [2, -9],
        [6, -7],
        [-9, -3],
        [-9, 2],
        [-6, 7],
        [10, 0],
      ])
        r(x + dx, y + dy, 2, 2, cream);
      break;
    }
    case 'Cake': {
      rim(t, x - 10, y - 8, 20, 18, base);
      rim(t, x - 9, y - 6, 18, 15, crust);
      r(x - 9, y + 5, 18, 2, cream);
      rim(t, x - 10, y - 10, 20, 15, low);
      rim(t, x - 9, y - 9, 18, 13, glint);
      r(x - 7, y - 4, 13, 5, cream);
      fruit(t, x - 2, y - 2, palette);
      fruit(t, x + 3, y - 4, palette, 3);
      break;
    }
    case 'Dough': {
      for (let d = -9; d <= 9; d++) {
        const w = Math.floor((d + 9) / 2);
        r(x - w, y + d, w * 2 + 1, 2, low);
        r(x - w + 1, y + d, w * 2 - 1, 1, body);
      }
      for (let j = -5; j < 9; j += 3) {
        const w = Math.floor((j + 9) / 2);
        r(x - w + 1, y + j, 2, 1, light);
        dot(x + w - 1, y + j, oak);
      }
      line(x, y - 2, x, y + 3, base);
      line(x - 4, y + 6, x, y + 3, base);
      line(x + 3, y + 6, x, y + 3, base);
      dot(x, y + 4, tint);
      break;
    }
    case 'Flatbread': {
      oval(x, y + 2, 11, 9, low);
      oval(x, y, 11, 9, crust);
      oval(x, y - 1, 10, 8, body);
      for (let a = 0; a < 15; a++) {
        const u = x + ((k * 7 + a * 13) % 15) - 7,
          v = y + ((a * 7 + k * 5) % 10) - 6;
        oval(u, v, (a % 2) + 1, 1, a % 3 ? crust : base);
        dot(u, v + 1, light);
      }
      break;
    }
    default:
      oval(x, y + 1, 10, 9, low);
      oval(x, y - 1, 10, 9, crust);
      oval(x - 1, y - 2, 9, 8, body);
      for (let j = -6; j <= 6; j += 6) {
        line(x + j - 2, y + 2, x + j + 2, y - 5, low);
        line(x + j - 1, y + 2, x + j + 3, y - 5, crust);
        line(x + j - 3, y + 2, x + j + 1, y - 5, cream);
        dot(x + j - 1, y - 1, light);
      }
  }
}
function cutout(t, board, state, turn) {
  const { box, r, gem } = t;
  const next = stamped(board, state, turn);
  const left = Math.min(...next.map(([x]) => x)),
    top = Math.min(...next.map(([, y]) => y));
  const w = Math.max(...next.map(([x]) => x)) - left + 1,
    h = Math.max(...next.map(([, y]) => y)) - top + 1;
  box(121, 24, 38, 42, jade);
  box(122, 25, 36, 40, dark);
  const size = Math.min(13, Math.floor(32 / Math.max(1, w, h)));
  for (const [dx, dy] of next) {
    const x = Math.floor(140 + (dx - left - w / 2) * size),
      y = Math.floor(45 + (dy - top - h / 2) * size);
    r(x, y, size - 1, size - 1, sand);
    r(x, y, size - 2, size - 2, cream);
    if (!dx && !dy) {
      const z = Math.floor((size - 1) / 2);
      r(x, y, size - 1, size - 1, jade);
      gem(x + z, y + z, glint);
    }
  }
  if (!next.length) {
    for (let d = 0; d <= 6; d++) r(130 + d, 45 + d, 3, 3, gold);
    for (let d = 0; d < 11; d++) r(136 + d, 51 - d, 3, 3, gold);
    gem(145, 36, cream);
  }
}
function pastry(t, recipe, board, state, { turn = 0, preview = [], hint = false }) {
  const { box, r, line, oval, gem, dot, tile } = t;
  const palette = colours(recipe.ingredient),
    finished = ready(board, state);
  wood(t, 0);
  tile(0, 0, 160, 8, 0, red, sand);
  tile(0, 104, 160, 8, 0, red, sand);
  // A cloth, a bowl of filling and a rolling pin within reach of the parchment.
  tile(126, 71, 34, 33, 4, sea, water);
  r(125, 69, 35, 2, cream);
  for (let k = 0; k < 7; k++) r(124, 72 + 5 * k, 3, 2, light);
  bowl(t, 140, 83, 14, edge);
  fruit(t, 133, 81, palette);
  fruit(t, 143, 79, palette, 5);
  fruit(t, 140, 83, palette);
  fruit(t, 149, 83, palette, 3);
  for (let x = 129; x < 156; x += 4) dot(x, 98 + (x % 3), cream);
  oval(140, 17, 17, 4, shade);
  box(121, 13, 38, 5, oak);
  box(127, 10, 26, 11, ochre);
  r(129, 12, 22, 3, sand);
  line(130, 14, 148, 14, light);
  cutout(t, board, state, turn);
  rim(t, 5, 12, 116, 90, deepShade);
  rim(t, 2, 9, 118, 92, ink);
  rim(t, 3, 10, 116, 89, grey);
  rim(t, 4, 10, 114, 87, limestone);
  rim(t, 5, 12, 112, 86, charcoal);
  for (let k = 0; k < 8; k++) {
    const x = 11 + 14 * k;
    r(x, 11, 8, 1, glint);
    r(x, 98, 8, 1, stone);
  }
  for (let i = 0; i < 12; i++) {
    const { x, y } = cellBounds(i),
      s = state.slots[i],
      p = preview.includes(i);
    const paper = s < 0 ? grey : p ? sea : !s ? linen : [gold, water, blush, lime, sand][s - 1];
    rim(t, x, y, 26, 26, paper);
    if (s < 0) {
      for (let j = 0; j < 4; j++) line(x + 2 + j * 5, y + 4, x + 9 + j * 5, y + 19, charcoal);
      continue;
    }
    const u = x + 13,
      v = y + 13;
    if (s) {
      const right = i % 4 !== 3 && state.slots[i + 1] === s,
        below = state.slots[i + 4] === s;
      if (right) r(x + 23, y + 5, 7, 16, paper);
      if (below) r(x + 5, y + 23, 16, 7, paper);
      garnish(t, u, v, recipe.method, palette, finished, i);
      if (finished && (i % 4 === 1 || i === 3)) gem(x + 4, y + 4, glint);
      continue;
    }
    rim(t, x + 1, y + 1, 24, 24, p ? water : cream);
    for (let j = 3; j <= 21; j += 5) {
      r(x + j, y + 2, 3, 1, p ? light : limestone);
      r(x + j, y + 23, 3, 1, p ? light : limestone);
      r(x + 2, y + j, 1, 3, p ? light : limestone);
      r(x + 23, y + j, 1, 3, p ? light : limestone);
    }
    if (p && preview[0] === i) {
      oval(u, v, 5, 5, jade);
      gem(u, v, glint);
    } else if (p) oval(u, v, 3, 3, sea);
    else {
      gem(u, v, hint ? limestone : sand);
      dot(u - 3, v + 1, glint);
    }
  }
}
function backdrop(t, hot) {
  const { r, line, oval, gem, box, tile, sprig } = t;
  r(0, 0, 160, 68, limestone);
  for (let x = 1; x < 160; x += 8) {
    r(x, 0, 1, 68, sand);
    for (let y = 9; y < 67; y += 12) gem(x + 4, y, cream);
  }
  for (const [x, y] of [
    [17, 8],
    [111, 8],
  ]) {
    oval(x + 15, y + 14, 16, 14, edge);
    r(x - 1, y + 14, 33, 26, edge);
    oval(x + 15, y + 14, 13, 12, !hot ? air : blush);
    r(x + 2, y + 14, 27, 23, !hot ? air : blush);
    oval(x + 21, y + 9, 4, 4, light);
    for (let k = 0; k < 9; k++)
      oval(x + 4 + k * 3, y + 24 - ((k * 7) % 8), 2, 3, hot ? rust : green);
    r(x + 2, y + 24, 27, 12, hot ? rust : green);
    r(x + 14, y + 1, 2, 37, edge);
    line(x + 2, y + 16, x + 29, y + 16, edge);
    box(x - 4, y + 36, 39, 5, oak);
  }
  tile(0, 0, 160, 7, 0, jade, cream);
  box(0, 56, 160, 6, oak);
  wood(t, 62);
  tile(0, 102, 160, 10, 0, red, gold);
  box(5, 63, 150, 36, edge);
  tile(7, 65, 146, 31, 1, rust, sand);
  box(9, 66, 142, 27, jade);
  for (let j = 0; j < 4; j++) {
    sprig(4 + j * 3, 49 - (j % 2) * 5, 5);
    sprig(144 + j * 3, 50 - (j % 2) * 6, 6);
  }
  box(1, 49, 14, 9, rust);
  box(145, 50, 14, 10, rust);
}
function decanter(t, recipe, x, n, cap, target, active, k, done) {
  const { r, box, oval, line, gem, dot } = t;
  const tea = recipe.method === 'Tea',
    coffee = recipe.method === 'Coffee',
    hot = tea || coffee,
    milk = recipe.method === 'Shake';
  const palette = coffee
    ? [ink, dark, ochre]
    : tea
      ? [edge, ochre, gold]
      : colours(recipe.ingredient);
  const deep = palette[0],
    mid = milk ? linen : palette[1],
    tint = milk ? cream : palette[2];
  const w = 15 - k * 2,
    h = cap * 5,
    y = 81 - h,
    u = 81 - n * 5,
    v = 81 - target * 5;
  oval(x + 3, 85, w + 5, 4, deepShade);
  oval(x, 84, w + 4, 3, active ? gold : ink);
  oval(x, 83, w + 2, 2, active ? glint : sea);
  // The upper rim, pale glass and real fill level stay readable with each transfer.
  if (k < 2) {
    const outer = x + w + 1;
    box(outer - 1, y + 6, 9, 15, hot ? ochre : sea);
    r(outer, y + 9, 5, 9, hot ? oak : jade);
    r(outer + 1, y + 9, 4, 7, hot ? cream : air);
    r(outer + 6, y + 7, 1, 8, cream);
  }
  rim(t, x - w, y - 2, w * 2 + 1, h + 5, ink);
  rim(t, x + 1 - w, y - 1, w * 2 - 1, h + 3, sea);
  r(x + 2 - w, y, w * 2 - 3, h, air);
  r(x + 3 - w, y, w * 2 - 7, h, water);
  r(x + 5 - w, y, w * 2 - 11, h, air);
  if (n) {
    r(x + 2 - w, u, w * 2 - 3, n * 5, deep);
    r(x + 3 - w, u, w * 2 - 7, n * 5 - 1, mid);
    r(x + 4 - w, u, w * 2 - 10, 1, tint);
    if (!hot) {
      for (let b = 0; b < Math.min(6, n); b++) {
        const a = x + ((b * 7 + 2) % (2 * w - 9)) - w + 5;
        dot(a, 79 - b * 4, tint);
        if (b % 2 === 0) dot(a, 78 - b * 4, cream);
      }
      if (milk) r(x + 2 - w, u, w * 2 - 3, 2, glint);
    }
    if (n > 2) {
      r(x - 5, u + 3, 6, 1, tint);
      r(x - 5, u + 4, 2, 1, tint);
    }
  }
  r(x - w + 3, y + 2, 1, h - 4, glint);
  r(x - w + 5, y + 5, 1, 4, light);
  for (let a = 1; a < cap; a++) r(x + w - (a % 2 ? 4 : 6), 81 - a * 5, a % 2 ? 4 : 6, 1, ink);
  if (k === 0 && hot) {
    // A copper infuser caps the graduated glass.
    oval(x, y - 5, w - 1, 6, ink);
    oval(x - 1, y - 5, w - 3, 5, tea ? sea : ochre);
    oval(x - 5, y - 6, 4, 3, tea ? water : sand);
    r(x - 4, y - 13, 8, 4, ink);
    r(x - 3, y - 13, 6, 3, gold);
    box(x - w, y - 5, w * 2 + 1, 5, hot ? ochre : jade);
    for (let a = 0; a < 6; a++) {
      r(x - w - 5 + a, y - 4 + a, 6, 2, ink);
      r(x - w - 4 + a, y - 4 + a, 4, 1, sand);
    }
  } else {
    box(x - w - 1, y - 4, w * 2 + 3, 4, active ? gold : hot ? ochre : sea);
    if (!hot && k === 0) fruit(t, x - w + 4, y - 5, palette, 5);
  }
  if (n && hot) {
    for (let a = 0; a < 2; a++) {
      const ty = k === 0 ? y - 15 : y - 6;
      for (let j = 0; j < 8; j++)
        r(x - 5 + a * 8 + Math.round(1.4 * Math.sin(j * 0.86 + a)), ty - j, 2, 1, glint);
    }
  }
  for (const dx of [-w - 2, w + 2]) {
    r(x + dx - 1, v - 2, 3, 5, ink);
    r(x + dx - 1, v - 1, 3, 3, gold);
  }
  for (let d = 1 - w; d < w; d += 4) {
    r(x + d, v - 1, 2, 1, target === n ? lime : glint);
    r(x + d, v, 2, 1, target === n ? leaf : dark);
  }
  if (n === target) {
    oval(x, 90, 6, 4, pine);
    line(x - 3, 90, x - 1, 92, glint);
    line(x - 1, 92, x + 3, 88, glint);
  } else gem(x, 90, cream);
  if (active) {
    const a = Math.min(y - (k === 0 && hot ? 24 : 14), 14);
    for (let d = 0; d < 5; d++) r(x - 5 + d, a + d, 11 - 2 * d, 1, d === 4 ? dark : gold);
  }
  if (done) gem(x + w + 2, y, glint);
}
function drinks(t, recipe, board, state, { source = -1 }) {
  const hot = recipe.method === 'Coffee' || recipe.method === 'Tea';
  backdrop(t, hot);
  for (let j = 0; j < 3; j++) {
    decanter(
      t,
      recipe,
      30 + j * 50,
      state[j],
      board.cap[j],
      board.target[j],
      j === source,
      j,
      ready(board, state)
    );
  }
  const { r, line, oval, dot, sprig } = t;
  if (hot) {
    oval(25, 97, 14, 4, ink);
    oval(25, 96, 13, 4, cream);
    for (let n = 0; n < 3; n++) {
      const x = 17 + n * 8;
      oval(x, 95, 4, 3, edge);
      oval(x - 1, 94, 3, 2, oak);
      dot(x - 1, 93, glint);
    }
    line(133, 97, 152, 97, ink);
    r(134, 95, 15, 2, gold);
    oval(132, 96, 4, 2, ink);
    oval(132, 95, 3, 1, cream);
  } else {
    oval(137, 96, 14, 4, ink);
    oval(136, 95, 13, 4, cream);
    fruit(t, 132, 93, colours(recipe.ingredient));
    fruit(t, 140, 93, colours(recipe.ingredient), 5);
    sprig(23, 99, 6);
    sprig(29, 98, 5);
  }
}
export function drawPrep(g, recipe, board, state, props = {}) {
  const t = tools(g);
  if (board.kind === 'tray') pastry(t, recipe, board, state, props);
  else drinks(t, recipe, board, state, props);
}
