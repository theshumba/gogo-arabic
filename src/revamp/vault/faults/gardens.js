export function lemon(g, x, f) {
  const { r, oval, row, line, dot } = g;
  r(x - 29, 96, 58, 22, 'ink');
  r(x - 26, 98, 53, 18, 'burnt');
  for (let i = 0; i < 3; i++) r(x - 23 + i * 15, 99, 14, 16, 'clay');
  r(x - 31, 91, 63, 11, 'night');
  r(x - 29, 93, 58, 6, 'earth');
  row(x - 28, 93, 56, 'peach');
  r(x - 21, 103, 43, 10, 'deep');
  r(x - 20, 104, Math.round(41 * f), 7, 'pool');
  row(x - 20, 104, Math.round(41 * f), 'white');
  row(x - 20, 107, Math.round(36 * f), 'aqua');
  for (let i = 0; i < 5; i++) r(x - 17 + 8 * i, 110, 2, 4, 'gold');
  for (const dx of [-17, 0, 17]) {
    line(x, 90, x + dx, 53 + Math.abs(dx), 'night', 8);
    line(x - 1, 90, x + dx, 53 + Math.abs(dx), 'earth', 6);
    line(x - 2, 90, x + dx - 1, 53 + Math.abs(dx), 'clay', 3);
  }
  const tree = [
    [0, 45],
    [-15, 51],
    [14, 51],
    [-21, 62],
    [0, 62],
    [21, 62],
    [-11, 68],
    [10, 68],
  ];
  for (const [u, v] of tree) oval(x + u, v, 14, 14, 'night');
  for (const [i, [u, v]] of tree.entries()) {
    const b = x + u;
    oval(b, v, 13, 12, 'forest');
    oval(b, v - 3, 12, 9, 'leaf');
    oval(b - 3, v - 6, 8, 5, 'lime');
    for (const [m, n] of [
      [1, 3],
      [-8, 0],
      [2, 8],
      [6, 2],
    ]) {
      row(b + m, v + n, 3, 'pine');
      dot(b + m, v + n - 2, 'lime');
    }
    if (i % 2 === 1 || i <= Math.round(f * 7)) {
      const c = b + (i % 2 ? 4 : -3);
      oval(c, v, 5, 6, 'forest');
      oval(c, v, 4, 5, 'saffron');
      oval(c - 1, v - 1, 3, 4, 'gold');
      dot(c - 2, v - 3, 'white');
      dot(c, v + 5, 'peach');
    }
  }
}
export function trough(g, x, f, t) {
  const { r, row, oval, dot, line } = g;
  for (const j of [-23, 23]) {
    r(x + j - 5, 36, 10, 76, 'ink');
    r(x + j - 4, 38, 8, 72, 'earth');
    r(x + j - 3, 38, 5, 71, 'clay');
    r(x + j - 3, 39, 2, 71, 'peach');
    for (let y = 50; y < 110; y += 14) row(x + j - 4, y, 8, 'burnt');
  }
  r(x - 32, 36, 64, 11, 'night');
  r(x - 30, 37, 60, 8, 'clay');
  row(x - 30, 37, 60, 'sand');
  oval(x, 41, 11, 10, 'ink');
  oval(x, 41, 10, 9, 'peach');
  oval(x, 41, 8, 7, 'burnt');
  oval(x, 42, 6, 5, 'deep');
  if (t > 0 && f > 0) {
    for (let y = 44; y < 103 - 35 * f; y++) {
      row(x - 4, y, 8, 'pool');
      row(x + Math.round(Math.cos(y * 0.5 + t * 6)), y, 2, 'aqua');
      if (y % 6 === 0) dot(x - 3, y, 'white');
    }
  }
  r(x - 30, 71, 60, 46, 'ink');
  r(x - 28, 73, 56, 42, 'bank');
  r(x - 26, 75, 52, 38, 'night');
  const level = 111 - Math.round(f * 35);
  r(x - 26, level, 52, 112 - level, 'blue');
  row(x - 26, level, 52, 'aqua');
  for (let j = level + 2; j < 111; j += 4) {
    const u = x - 22 + ((j * 7) % 34);
    row(u, j, 9, 'pool');
    row(u + 3, j, 2, 'paper');
  }
  for (let j = 0; j < 5; j++) row(x - 25, 79 + j * 7, 6, 'sand');
  for (let i of [-32, 25]) {
    r(x + i, 69, 8, 50, 'ink');
    r(x + i + 1, 71, 6, 45, 'earth');
    for (let y = 71; y < 115; y += 10) {
      r(x + i + 2, y, 4, 9, 'clay');
      row(x + i + 2, y, 4, 'sand');
    }
  }
  line(x - 32, 114, x + 31, 114, 'ink', 3);
  row(x - 30, 115, 60, 'clay');
  row(x - 30, 116, 60, 'peach');
}
