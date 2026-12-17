// Workpieces for the small benches. Their silhouettes change with the work,
// as well as the two readings beneath the bench.
export function lens(g, x, f) {
  const { r, oval, row, line, dot } = g;
  r(x - 27, 105, 54, 13, 'night');
  r(x - 24, 106, 48, 10, 'burnt');
  row(x - 20, 106, 40, 'chalk');
  row(x - 19, 111, 38, 'gold');
  for (let i = -20; i <= 20; i += 5) r(x + i, 107, 1, i % 10 ? 3 : 6, 'peach');
  const u = x + Math.round(f * 20) - 10,
    v = 69 - Math.round(f * 9);
  line(u, v + 7, x, 109, 'ink', 11);
  line(u, v + 7, x, 109, 'earth', 8);
  line(u - 1, v + 8, x - 1, 107, 'gold', 2);
  const k = 19 + Math.round(f * 7);
  for (const [d, c] of [
    [0, 'ink'],
    [1, 'gold'],
    [3, 'clay'],
    [5, 'deep'],
    [6, 'blue'],
    [8, 'pool'],
    [11, 'aqua'],
  ])
    oval(u, v, k - d, k - d, c);
  for (const a of [0, Math.round(5 * f)]) line(u + a - 6, v + 7, u + a + 5, v - 7, 'bank', 2);
  for (let j = 0; j < 3; j++)
    line(u - k + 6 + j * 4, v - 1, u - 2, v - k + 6 + j * 4, 'chalk', j === 1 ? 2 : 1);
  dot(u + 3, v + k - 3, 'white');
  dot(u - 8, v - k + 4, 'white');
  oval(x, 105, 5, 5, 'ink');
  oval(x, 105, 4, 4, 'peach');
  oval(x, 105, 2, 2, 'burnt');
}
export function beds(g, x, f) {
  const { r, row, line, oval, dot } = g;
  r(x - 31, 92, 62, 26, 'ink');
  r(x - 29, 95, 58, 21, 'burnt');
  r(x - 27, 96, 49, 17, 'clay');
  row(x - 28, 96, 53, 'peach');
  r(x - 29, 102, 58, 8, 'earth');
  r(x - 26, 103, 52, 6, 'deep');
  r(x - 26, 103, Math.round(f * 52), 6, 'blue');
  row(x - 26, 104, Math.round(f * 52), 'aqua');
  oval(x, 91, 34, 8, 'ink');
  oval(x, 90, 32, 7, 'peach');
  oval(x, 90, 29, 5, 'earth');
  for (let j = 0; j < 5; j++) {
    const a = x + (j - 2) * 10,
      top = 68 + Math.abs(j - 2) * 5 - Math.round(f * 26),
      frond = j * 2 + 1;
    line(a, 90, a, top, 'forest', 3);
    line(a, 88, a, top, 'leaf');
    for (let y = top + 7; y < 87; y += 10) {
      for (const k of [-1, 1]) {
        const b = a + k * 6;
        line(a, y, b, y - 5, 'forest', 3);
        oval(b, y - 5 + (frond % 3), 6, 4, 'pine');
        oval(b, y - 6, 5, 3, j <= f * 5 ? 'leaf' : 'forest');
        line(a + k, y, b + k * 3, y - 7, 'lime');
        dot(b + k, y - 8, 'chalk');
      }
    }
    oval(a, top, 3, 5, 'forest');
    oval(a, top - 1, 2, 3, 'lime');
  }
}
export function moulds(g, x, f) {
  const { r, row, oval, dot } = g;
  r(x - 26, 39, 52, 77, 'ink');
  r(x - 24, 41, 48, 72, 'clay');
  r(x - 27, 111, 54, 7, 'deep');
  row(x - 25, 112, 50, 'peach');
  for (let j = 0; j < 5; j++) {
    const y = 95 - j * 13;
    r(x - 22, y, 44, 13, 'burnt');
    r(x - 20, y + 2, 40, 10, 'night');
    row(x - 22, y, 44, 'sand');
    if (j >= Math.round(f * 5)) continue;
    r(x - 18, y + 2, 36, 9, 'sand');
    r(x - 16, y + 2, 32, 7, 'paper');
    row(x - 12, y + 2, 24, 'white');
    oval(x, y + 5, 4, 3, 'peach');
    oval(x, y + 5, 2, 2, 'saffron');
    dot(x, y + 4, 'white');
  }
}
export function trolley(g, x, f, key) {
  const { r, row, line, oval, dot } = g;
  const tone = key === 'redcart' ? 'red' : 'blue',
    shade = key === 'redcart' ? 'berry' : 'bank';
  line(x - 26, 81, x - 38, 74, 'night', 4);
  line(x - 26, 80, x - 38, 73, 'gold');
  r(x - 29, 64, 58, 40, 'ink');
  r(x - 26, 66, 52, 33, shade);
  for (let j = 0; j < 5; j++) {
    r(x - 25 + 10 * j, 66, 9, 31, tone);
    row(x - 25 + 10 * j, 67, 7, 'peach');
  }
  for (const y of [69, 94]) {
    r(x - 31, y, 62, 6, 'ink');
    r(x - 29, y + 1, 58, 3, 'burnt');
    row(x - 28, y + 1, 56, 'gold');
    for (const i of [-23, -11, 11, 23]) dot(x + i, y + 3, 'sand');
  }
  r(x - 8, 42, 16, 57, 'ink');
  r(x - 6, 44, 12, 53, 'deep');
  const h = Math.round(50 * f);
  r(x - 5, 95 - h, 10, h, 'pool');
  row(x - 5, 95 - h, 10, 'white');
  r(x - 4, 96 - h, 2, h, 'aqua');
  for (const dx of [-17, 17]) {
    oval(x + dx, 107, 11, 11, 'night');
    oval(x + dx, 107, 9, 9, 'gold');
    oval(x + dx, 107, 7, 7, 'earth');
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + f * Math.PI;
      line(
        x + dx,
        107,
        x + dx + Math.round(7 * Math.cos(a)),
        107 + Math.round(7 * Math.sin(a)),
        'peach'
      );
    }
    oval(x + dx, 107, 3, 3, 'ink');
    dot(x + dx, 106, 'white');
  }
}
