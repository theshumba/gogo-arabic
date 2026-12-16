import { findPiece, designFor } from './furnishings.js';
import { tools, inks, ornament, swatch } from './pixels.js';
// Linked stock fittings gather into counters. Only an intact pair in its
// original slots links. A chair and table turn towards one another.
// Edits, unrelated pieces and personal rooms always keep their own spacing.
export const pairings = {
  House: [
    [0, 'letters'],
    [3, 'books'],
    [12, 'seat'],
    [22, 'flowers'],
  ],
  Bakery: [
    [0, 'rolls'],
    [1, 'flour'],
    [4, 'china'],
    [18, 'rolls'],
    [21, 'seat'],
    [10, 'order'],
  ],
  'Date palm': [
    [0, 'herbs'],
    [10, 'flowers'],
    [22, 'flour'],
  ],
  'Date store': [
    [0, 'dates'],
    [1, 'fruit'],
    [4, 'order'],
    [9, 'seat'],
    [12, 'seat'],
  ],
  'Fruit tree': [
    [0, 'fruit'],
    [1, 'bottle'],
    [2, 'jars'],
    [9, 'jars'],
    [16, 'seat'],
  ],
  Well: [
    [0, 'repairs'],
    [9, 'seat'],
    [10, 'water'],
  ],
  'Fruit stall': [
    [0, 'fruit'],
    [1, 'bottle'],
    [4, 'fruit'],
    [8, 'fruit'],
    [13, 'seat'],
    [14, 'seat'],
  ],
  Laundry: [
    [0, 'wash'],
    [3, 'water'],
    [4, 'wash'],
    [16, 'linen'],
  ],
  'Garden hut': [
    [0, 'herbs'],
    [1, 'flowers'],
    [4, 'flowers'],
    [18, 'herbs'],
  ],
  Market: [
    [2, 'letters'],
    [4, 'books'],
    [6, 'china'],
    [10, 'order'],
    [13, 'seat'],
    [14, 'seat'],
    [18, 'linen'],
  ],
  'Spice shop': [
    [0, 'spices'],
    [3, 'spices'],
    [4, 'water'],
    [12, 'seat'],
    [22, 'tea'],
  ],
  'Weaving room': [
    [0, 'linen'],
    [6, 'thread'],
    [16, 'linen'],
    [20, 'seat'],
  ],
  Farmhouse: [
    [0, 'china'],
    [3, 'rolls'],
    [4, 'china'],
    [12, 'seat'],
    [13, 'seat'],
    [22, 'shade'],
  ],
  Stable: [
    [0, 'repairs'],
    [1, 'linen'],
    [4, 'linen'],
    [18, 'water'],
  ],
  'Cloth stall': [
    [0, 'linen'],
    [10, 'thread'],
    [18, 'order'],
  ],
  Fountain: [
    [0, 'flowers'],
    [10, 'water'],
    [13, 'seat'],
    [14, 'seat'],
  ],
  'Honey stall': [
    [0, 'jars'],
    [1, 'flowers'],
    [4, 'herbs'],
    [22, 'jars'],
  ],
  'Tool shop': [
    [0, 'repairs'],
    [3, 'repairs'],
    [4, 'order'],
  ],
  'Tool shed': [
    [0, 'repairs'],
    [1, 'repairs'],
    [4, 'linen'],
    [8, 'seat'],
    [15, 'seat'],
    [20, 'seat'],
  ],
  'Farm kitchen': [
    [2, 'spices'],
    [3, 'china'],
    [4, 'order'],
    [6, 'herbs'],
    [13, 'seat'],
    [14, 'seat'],
    [22, 'tea'],
  ],
};
const {
  oak,
  ochre,
  sand,
  ink,
  edge,
  green,
  lime,
  leaf,
  cream,
  gold,
  rust,
  glint,
  blush,
  linen,
  plum,
  jade,
  water,
  sea,
  stone,
  shade,
} = inks;
const props = {
  letters: ['Book', 'Ink pot', 'Letter'],
  books: ['Scroll', 'Book', 'Candle'],
  rolls: ['Loaf', 'Loaf', 'Loaf'],
  flour: ['Loaf', 'Spice box', 'Water jug'],
  china: ['Teacup', 'Teapot', 'Teacup'],
  flowers: ['Leaf pot', 'Cut roses', 'Leaf pot'],
  order: ['Letter', 'Ink pot', 'Scroll'],
  herbs: ['Leaf pot', 'Leaf pot', 'Blossom'],
  shade: ['Water jug', 'Teacup', 'Leaf pot'],
  dates: ['Date plate', 'Date plate', 'Date plate'],
  fruit: ['Fruit bowl', 'Fruit bowl', 'Fruit bowl'],
  bottle: ['Water jug', 'Glass flask', 'Blue vase'],
  jars: ['Honey jar', 'Honey jar', 'Honey jar'],
  water: ['Water jug', 'Teacup', 'Blue vase'],
  spices: ['Spice box', 'Honey jar', 'Spice box'],
  tea: ['Teacup', 'Coffee pot', 'Teacup'],
  thread: ['Thread', 'Thread', 'Thread'],
};
export function groupRoom(plan, pieces, enabled = true) {
  if (!enabled) return { pieces, groups: [] };
  const touched = {},
    groups = [];
  const sits = (i) => ['Seating', 'Textiles'].includes(designFor(plan.shapes[i])?.group);
  const original = (i) => pieces[i]?.loan && findPiece(pieces[i].item)?.s === plan.shapes[i];
  for (const [at, kind] of pairings[plan.item]) {
    if (!original(at) || !original(at + 1)) continue;
    const pair = [at, at + 1];
    for (const index of pair) touched[index] ||= { ...pieces[index] };
    if (kind === 'seat') {
      for (const [n, i] of pair.entries()) {
        const piece = touched[i],
          dir = n === 0 ? 1 : -1;
        if (sits(i)) {
          piece.shift = dir * 8;
          if (piece.turn == null && designFor(plan.shapes[i]).rotates) piece.turn = n === 0 ? 1 : 3;
        } else if (!piece.railLeft && !piece.railRight) piece.shift = (piece.shift || 0) + dir * 6;
      }
      continue;
    }
    if (pieces[at].turn || pieces[at + 1].turn) continue;
    touched[at].railRight = true;
    touched[at + 1].railLeft = true;
    touched[at].shift = touched[at + 1].shift = 0;
    groups.push({ at, kind, x: ((at % 6) + 1) * 64, y: Math.floor(at / 6) * 64 + 54 });
  }
  return { pieces: { ...pieces, ...touched }, groups };
}
function service(t, x, y, k, colour, ready) {
  const { r, box, dot, line, shadow, oval } = t;
  const wet = k === 'water' || k === 'wash';
  const dry = k === 'linen' || k === 'thread';
  const stall = k === 'fruit' || k === 'dates' || k === 'rolls';
  const paper = k === 'letters' || k === 'books' || k === 'order';
  const repairs = k === 'repairs';
  const high = k === 'wash' || k === 'linen';
  const pot = k === 'flowers' || k === 'herbs';
  const top = y + (high ? 31 : pot ? 28 : dry ? 27 : stall ? 22 : paper ? 21 : wet ? 25 : 26);
  const span = stall || dry ? 36 : 32;
  const start = x - span / 2;
  shadow(start, y + 41, span);
  if (high) {
    for (const a of [-16, 14]) {
      r(x + a, y + 6, 3, 35, ink);
      r(x + a + 1, y + 7, 1, 33, ochre);
    }
    r(x - 16, y + 8, 32, 2, edge);
    for (let i = 0; i < 3; i++) {
      const a = x - 14 + 10 * i,
        h = i === 1 ? 15 : 11;
      box(a, y + 8, 9, h, [colour, linen, jade][i]);
      r(a + 1, y + 10, 7, 1, sand);
      r(a + 1, y + h + 5, 7, 1, cream);
      r(a + 3, y + 7, 2, 3, oak);
      if (k === 'linen') for (let j = 0; j < 3; j++) r(a + j * 3 + 1, y + 11, 1, h - 6, shade);
    }
  }
  if (pot) {
    r(x - 14, top - 12, 28, 3, oak);
    r(x - 12, top - 7, 24, 2, oak);
    for (let a = -12; a < 15; a += 6) r(x + a, top - 14, 2, 17, edge);
    for (let j = 0; j < 9; j++) {
      const xx = x - 12 + 3 * j;
      t.sprig(xx, top + 1, 5 + ((j * 5) % 8));
      if (k === 'flowers') t.gem(xx, top - 6 - ((j * 5) % 8), j % 3 ? cream : blush);
      else {
        dot(xx - 1, top - 8, lime);
        r(xx - 2, top - 5, 3, 1, leaf);
      }
    }
  } else if (repairs) {
    box(x - 12, y + 7, 24, 16, oak);
    r(x - 11, y + 10, 22, 2, edge);
    for (let k = -9; k < 10; k += 5) {
      r(x + k, y + 10, 2, k === 1 ? 10 : 8, ink);
      r(x + k, y + 10, 2, 3, sand);
      r(x + k - 1, y + 15, 4, 2, stone);
    }
  }
  if (wet) {
    box(start, top, span, 42 + y - top, stone);
    box(start - 1, top - 3, span + 2, 8, sea);
    r(start + 3, top - 1, span - 6, 3, water);
    for (let a = 0; a < 3; a++) r(x - 10 + a * 7, top, 4, 1, glint);
    r(start + 2, top + 6, span - 4, 2, cream);
    if (!high) ornament(t, 'Water jug', x + 7, top, colour);
    return;
  }
  box(start, top, span, 41 + y - top, oak);
  box(start - 1, top - 2, span + 2, 6, sand);
  for (const side of [start + 1, start + span - 4]) r(side, top + 4, 3, y + 36 - top, ochre);
  if (y + 40 - top >= 15) {
    for (const u of [start + 5, x + 1]) {
      box(u, top + 5, span / 2 - 6, y + 34 - top, paper ? ochre : colour, edge);
      dot(u + 4, top + 7, gold);
    }
  } else r(start + 4, top + 5, span - 8, 2, edge);
  if (high) {
    for (let a = 0; a < 3; a++) box(x - 10 + a, top - 3 * a - 2, 20, 4, [linen, rust, colour][a]);
  } else if (repairs) {
    for (const j of [-5, -2, 1]) {
      r(x + j, top - 4, 9, 2, edge);
      r(x + j, top - 4, 6, 1, sand);
    }
    line(x - 5, top - 8, x + 3, top - 5, inks.grey);
  } else if (!pot) {
    for (const [i, name] of props[k].entries()) {
      const xx = x + (i - 1) * 10;
      if (stall) {
        box(xx - 5, top - 7, 11, 7, edge);
        for (let row = 0; row < 2; row++)
          for (let a = 0; a < 3; a++) {
            const color = k === 'rolls' ? gold : k === 'fruit' ? [rust, lime, blush][i] : ochre;
            const cx = xx - 3 + a * 3 + row,
              cy = top - 7 + row * 3;
            oval(cx, cy, 1, 2, color);
            dot(cx, cy - 1, cream);
          }
        r(xx - 5, top - 2, 10, 2, ochre);
      } else ornament(t, name, xx, top - 1 + (i % 2), [jade, plum, rust][i]);
    }
  }
  if (ready) ornament(t, 'Letter', x + 8, top + 2, green);
}

export function counters(g, groups, finish, complete) {
  const t = tools(g),
    colour = swatch(finish);
  for (const [n, p] of groups.entries()) service(t, p.x, p.y, p.kind, colour, complete && n === 0);
}
