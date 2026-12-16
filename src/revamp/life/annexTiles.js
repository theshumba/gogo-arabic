import { inks, swatch } from './pixels.js';
// Native threshold and floor textiles. Position is in half plots and
// remains stable in both the walkable room and the furnishing view.
const position = {
  House: [0, 3, 5, 3, 12],
  Bakery: [6, 3, 5, 4, 9],
  'Date palm': [5, 2, 5, 4, 0],
  'Date store': [1, 1, 4, 5, 13],
  'Fruit tree': [3, 3, 7, 3, 9],
  Well: [1, 1, 4, 5, 18],
  'Fruit stall': [2, 3, 7, 3, 0],
  Laundry: [1, 2, 6, 4, 13],
  'Garden hut': [0, 3, 4, 4, 7],
  Market: [1, 3, 7, 3, 9],
  'Spice shop': [1, 1, 6, 4, 0],
  'Weaving room': [0, 1, 5, 4, 13],
  Farmhouse: [0, 3, 6, 3, 10],
  Stable: [1, 2, 6, 3, 7],
  'Cloth stall': [2, 2, 7, 3, 15],
  Fountain: [2, 3, 7, 3, 12],
  'Honey stall': [3, 2, 6, 4, 9],
  'Tool shop': [0, 2, 4, 4, 6],
  'Tool shed': [2, 4, 6, 2, 12],
  'Farm kitchen': [1, 3, 7, 3, 9],
};
const { cream, gold, ink, linen, edge, shade, glint, deepShade } = inks;
export function textile(t, id, dx, dy) {
  const { r, gem, dot, line } = t;
  const [a, b, w, h, k] = position[id];
  const x = (a * dx) / 2 + 10,
    y = 48 + (b * dy) / 2 + 8,
    v = (w * dx) / 2 - 20,
    u = (h * dy) / 2 - 16;
  const c = swatch(k),
    fx = x + v - 1,
    fy = y + u - 1;
  r(x, y + 2, v + 2, u, shade);
  r(x, y, v, u, edge);
  r(x + 1, y + 1, v - 2, u - 2, c);
  r(x + 2, y + 2, v - 4, u - 4, linen);
  r(x + 3, y + 3, v - 6, u - 6, c);
  r(x + 8, y + 8, v - 16, u - 16, cream);
  r(x + 9, y + 9, v - 18, u - 18, c);
  for (let p = x + 6; p < fx - 4; p += 6) {
    for (const q of [y + 5, fy - 5]) {
      gem(p, q, gold);
      dot(p, q, edge);
    }
  }
  for (let q = y + 2; q < fy - 1; q += 3) {
    r(x - 3, q, 3, 1, linen);
    r(fx + 1, q, 3, 1, linen);
    dot(x - 2, q, glint);
    dot(fx + 2, q, glint);
    if (q % 2 === 0 && q > y + 4 && q < fy - 3) {
      gem(x + 5, q, gold);
      gem(fx - 5, q, gold);
    }
  }
  for (let p = x + 15; p < fx - 13; p += 12)
    for (let q = y + 15; q < fy - 13; q += 12) {
      line(p - 5, q, p, q - 5, shade);
      line(p, q - 5, p + 5, q, shade);
      line(p - 5, q, p, q + 5, shade);
      line(p, q + 5, p + 5, q, shade);
      gem(p, q, deepShade);
      dot(p, q, linen);
    }
  for (const centre of [dx, 3 * dx, 5 * dx]) {
    r(centre - 14, 55, 28, 7, shade);
    r(centre - 14, 54, 28, 7, ink);
    r(centre - 13, 55, 26, 5, c);
    for (let j = -9; j <= 9; j += 6) gem(centre + j, 57, linen);
  }
}
