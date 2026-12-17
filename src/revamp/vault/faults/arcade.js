// A view from the last walkway. The archways look out over the same
// water as the court. Every fitting sits at y=119 on a stone or a rail.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
export const view = [320, 176];
export function engraving(ctx, id, take) {
  const plot = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  const g = chisels(
    studio(
      plot,
      ['farm', 'market', 'oasis', 'coast', 'mountain', 'library', 'palace', 'camp'][
        Math.floor(id / 10) % 8
      ],
      take,
      view
    )
  );
  let seed = (id + 1) * 8111;
  g.rand = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed * n) / 4294967296);
  };
  g.fabric = [
    ['pine', 'blue', 'chalk'],
    ['berry', 'red', 'gold'],
    ['earth', 'saffron', 'paper'],
    ['bank', 'pool', 'aqua'],
    ['forest', 'leaf', 'lime'],
  ][Math.floor(id / 10) % 5];
  return g;
}
function pillars(g) {
  const { r, row, dot, oval } = g;
  for (let x = -13; x < 336; x += 86) {
    for (const [i, w, c] of [
      [0, 10, 'night'],
      [0, 9, 'earth'],
      [-2, 7, 'clay'],
      [-4, 3, 'peach'],
      [-5, 1, 'sand'],
    ])
      r(x + i - w, 0, w * 2 + 1, 108, c);
    for (const b of [12, 28, 82, 97]) {
      r(x - 12, b - 1, 25, 10, 'night');
      r(x - 11, b, 23, 7, 'earth');
      r(x - 10, b, 16, 6, 'clay');
      row(x - 11, b, 23, 'gold');
      row(x - 8, b + 1, 13, 'chalk');
      r(x - 4, b + 2, 9, 3, 'deep');
      dot(x, b + 3, 'white');
      for (const j of [-7, 7]) r(x + j - 1, b + 3, 2, 2, 'sand');
    }
    for (let y = 45; y < 79; y += 7) {
      oval(x - 1, y, 2, 3, 'burnt');
      dot(x - 2, y, 'chalk');
      dot(x + 1, y - 1, 'peach');
    }
  }
}
function outflow(g, t) {
  const { r, row, arch, rand, dot, oval, line } = g;
  r(0, 0, 320, 176, 'ink');
  for (let x = -56; x < 389; x += 86) {
    arch(x, 6, 37, 100, 'deep');
    arch(x, 8, 36, 98, 'saffron');
    arch(x, 9, 35, 97, 'gold');
    arch(x, 11, 34, 96, 'earth');
    arch(x, 15, 33, 92, 'night');
    arch(x, 18, 30, 89, 'bank');
    arch(x, 21, 27, 85, 'sky');
    for (let i = 0; i < 16; i++) {
      const dx = x - 18 + rand(35),
        y = 32 + rand(18);
      row(dx, y, 2 + rand(4), 'mid');
    }
    if (x === 202) {
      oval(x + 8, 39, 11, 11, 'gold');
      oval(x + 7, 38, 10, 10, 'paper');
    }
    r(x - 27, 49, 55, 33, 'mid');
    r(x - 27, 56, 55, 22, 'low');
    // A distant line of roofs, half in the early sun. The soft dome
    // catches the light first, then the wash houses beside the water.
    for (let k = 0; k < 3; k++) {
      const left = x - 27 + k * 18,
        top = 53 + rand(9);
      r(left, top, 18, 72 - top, 'far');
      r(left, top, 12, 72 - top, 'haze');
      row(left, top, 18, 'rock');
      row(left + 1, top - 1, 12, 'chalk');
      for (let w = 0; w < 2; w++) {
        r(left + 2 + w * 6, top + 4, 3, 6, 'far');
        row(left + 2 + w * 6, top + 4, 3, 'rock');
      }
    }
    const u = x - 9 + rand(12);
    oval(u, 57, 8, 7, 'far');
    oval(u - 1, 57, 7, 6, 'haze');
    line(u, 48, u, 50, 'chalk');
    dot(u, 47, 'paper');
    row(u - 4, 52, 3, 'low');
    r(u - 9, 57, 19, 13, 'rock');
    r(u - 9, 58, 13, 12, 'peach');
    arch(u - 3, 61, 3, 9, 'far');
    arch(u - 3, 62, 2, 8, 'rock');
    for (let v = 0; v < 10; v++) {
      const a = x - 24 + 5 * v;
      oval(a, 70, 3, 2 + rand(3), 'pine');
      row(a - 2, 68, 3, 'cedar');
    }
    row(x - 27, 71, 54, 'steep');
    r(x - 27, 72, 55, 36, 'pool');
    row(x - 27, 72, 55, 'aqua');
    for (let i = 0; i < 32; i++) {
      const y = 74 + rand(28),
        u = x - 25 + rand(46) + Math.round(1.5 * Math.sin(t * 2 + i));
      row(u, y, 1 + rand(4), i % 2 ? 'blue' : 'aqua');
    }
    for (const dx of [-27, 26]) {
      line(x + dx, 47, x + dx, 103, 'deep', 2);
      for (let i = 0; i < 8; i++) r(x + dx, 48 + i * 6, 1, 4, 'clay');
    }
  }
  pillars(g);
  g.textile(0, 0, 320, 10, ...g.fabric);
  row(0, 1, 320, 'clay');
  for (const x of [22, 116, 204, 298]) {
    g.lamp(x, 4, 13 + Math.floor(Math.abs(160 - x) / 16));
  }
}
function deck(g, t) {
  const { r, row, rand, dot, line } = g;
  for (let i = 0; i < 8; i++) {
    const y = 102 + i * 10;
    r(0, y, 320, 10, 'ink');
    r(0, y + 1, 320, 8, i % 2 ? 'earth' : 'burnt');
    row(0, y + 1, 320, 'peach');
    row(0, y + 2, 320, 'clay');
    for (let j = 0; j < 45; j++)
      row(rand(320), y + 3 + rand(6), 2 + rand(13), ['burnt', 'earth', 'clay'][rand(3)]);
    for (let x = (i * 31) % 56; x < 320; x += 56) {
      line(x, y, x + 1, y + 8, 'deep');
      dot(x - 3, y + 5, 'sand');
      dot(x + 4, y + 5, 'deep');
    }
  }
  r(0, 143, 320, 33, 'night');
  r(0, 149, 320, 27, 'lake');
  for (let y = 149; y < 176; y++)
    for (let n = 0; n < 9; n++)
      row(
        rand(320) + Math.round(3 * Math.sin(1.8 * t + y + n)),
        y,
        1 + rand(11),
        ['blue', 'pool', 'bank'][rand(3)]
      );
  r(0, 138, 320, 8, 'ink');
  r(0, 139, 320, 5, 'burnt');
  row(0, 139, 320, 'chalk');
  row(0, 143, 320, 'earth');
  for (let x = 0; x < 326; x += 8) {
    r(x, 140, 5, 2, 'clay');
    dot(x + 1, 140, 'gold');
  }
}
export function plinth(g, x) {
  const { r, row, oval, dot } = g;
  for (const [z, y, a, b, c] of [
    [3, 127, 45, 11, 'night'],
    [0, 122, 39, 8, 'deep'],
    [0, 120, 37, 7, 'burnt'],
    [0, 117, 37, 7, 'gold'],
    [0, 116, 35, 6, 'clay'],
    [0, 115, 34, 6, 'deep'],
    [0, 114, 30, 5, 'night'],
  ])
    oval(x + z, y, a, b, c);
  r(x - 39, 132, 78, 39, 'ink');
  r(x - 38, 133, 76, 36, 'earth');
  r(x - 36, 134, 72, 31, 'clay');
  r(x - 35, 135, 70, 28, 'deep');
  r(x - 34, 136, 68, 25, 'night');
  for (const dx of [-37, 37]) {
    r(x + dx - 3, 132, 7, 37, 'deep');
    r(x + dx - 2, 133, 5, 34, 'saffron');
    r(x + dx - 1, 133, 1, 32, 'gold');
    for (const y of [136, 161]) {
      r(x + dx - 2, y, 5, 4, 'earth');
      dot(x + dx - 1, y, 'chalk');
    }
  }
  row(x - 35, 134, 70, 'sand');
  row(x - 35, 164, 70, 'peach');
}
export function room(g, t) {
  outflow(g, t);
  deck(g, t);
}
