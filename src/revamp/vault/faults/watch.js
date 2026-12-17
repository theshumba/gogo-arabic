// Lanterns hang off a timber spar, with an unlit pane where each
// additional light will appear. A row of five still fits between the posts.
function spar(g, x) {
  const { r, row, dot, oval } = g;
  for (let u of [x - 32, x + 26]) {
    r(u, 31, 7, 86, 'ink');
    r(u + 1, 32, 5, 82, 'burnt');
    r(u + 1, 32, 3, 82, 'clay');
    r(u + 1, 33, 1, 81, 'sand');
    for (const y of [39, 84, 106]) {
      r(u - 1, y, 9, 6, 'night');
      row(u, y + 1, 7, 'gold');
      dot(u + 3, y + 3, 'peach');
    }
    oval(u + 3, 31, 6, 6, 'ink');
    oval(u + 3, 31, 5, 5, 'clay');
    oval(u + 3, 31, 3, 3, 'gold');
    dot(u + 2, 30, 'white');
    r(u - 3, 111, 13, 7, 'ink');
    r(u - 2, 112, 11, 4, 'earth');
    row(u - 2, 112, 11, 'peach');
  }
  r(x - 36, 35, 73, 6, 'ink');
  r(x - 34, 36, 69, 3, 'clay');
  row(x - 34, 36, 69, 'peach');
  r(x - 25, 104, 51, 14, 'night');
  r(x - 23, 106, 46, 9, 'deep');
  for (let j = 0; j < 4; j++) {
    row(x - 22, 106 + 2 * j, 45, j % 2 === 0 ? 'blue' : 'bank');
    row(x - 21 + j * 9, 107 + 2 * j, 10, 'pool');
  }
}
export function bar(g, x, n, max, t) {
  spar(g, x);
  const { r, row, dot, oval, polygon } = g;
  const w = max > 3 ? 5 : max === 3 ? 7 : 9;
  for (let i = 0; i < max; i++) {
    const a = x + Math.round((i - (max - 1) / 2) * (max > 3 ? 46 / (max - 1) : 20));
    const y = 73 + (i % 2 ? 10 : -3),
      lit = i < Math.round(n);
    r(a - 1, 39, 3, y - 43, 'night');
    r(a, 40, 1, y - 43, 'gold');
    if (lit) {
      oval(a, y, w + 5, w + 7, 'warm');
      oval(a, y, w + 3, w + 5, 'saffron');
      row(a - w + 2, 106, w * 2 - 3, 'peach');
      row(a - 2, 109, 5, 'gold');
      dot(a, 111, 'chalk');
    }
    const H = w + 5;
    oval(a, y - H - 2, 4, 4, 'ink');
    oval(a, y - H - 2, 3, 3, 'gold');
    oval(a, y - H - 2, 2, 2, 'earth');
    r(a - w, y - H, w * 2 + 1, H * 2, 'ink');
    r(a - w + 2, y - H + 2, w * 2 - 3, H * 2 - 4, lit ? 'red' : 'deep');
    polygon(
      [
        [a - w, y - H],
        [a, y - H - 5],
        [a + w, y - H],
      ],
      'night'
    );
    row(a - w, y - H, w * 2 + 1, 'gold');
    row(a - w + 1, y - H + 1, w * 2 - 1, 'clay');
    row(a - w + 1, y + H - 3, w * 2 - 1, 'peach');
    row(a - w + 1, y + H - 2, w * 2 - 1, 'earth');
    if (lit) {
      const glow = Math.round(t * 2);
      oval(a, y + 2, w - 2, H - 5, 'saffron');
      oval(a, y, w - 3, H - 5 + glow, 'gold');
      oval(a, y + 2, w - 4, 4, 'paper');
      dot(a - 1, y - 4, 'white');
    } else {
      row(a - w + 2, y - H + 3, w * 2 - 3, 'blue');
      r(a - 1, y - 2, 2, 5, 'bank');
      dot(a - 1, y - 3, 'aqua');
    }
    r(a - 1, y + H, 3, 3, 'ink');
    dot(a, y + H + 1, 'gold');
  }
}
export function ledgerPage(g, x, n, max) {
  const { r, row, dot, oval } = g;
  r(x - 25, 48, 52, 68, 'ink');
  r(x - 22, 50, 46, 64, 'burnt');
  r(x - 29, 44, 57, 65, 'night');
  r(x - 26, 46, 52, 61, 'clay');
  r(x - 22, 46, 44, 59, 'sand');
  r(x - 21, 47, 40, 54, 'paper');
  for (const v of [35, 100]) {
    r(x - 30, v, 60, 10, 'ink');
    r(x - 28, v + 1, 56, 8, 'burnt');
    r(x - 27, v + 1, 53, 5, 'clay');
    row(x - 25, v + 2, 52, 'peach');
    for (const u of [x - 27, x + 27]) {
      oval(u, v + 4, 5, 6, 'ink');
      oval(u, v + 4, 4, 5, 'gold');
      oval(u, v + 4, 2, 3, 'earth');
      dot(u, v + 3, 'chalk');
    }
  }
  row(x - 14, 50, 29, 'clay');
  row(x - 9, 52, 18, 'peach');
  for (let i = 0; i < max; i++) {
    const y = 56 + Math.floor(39 / max) * i;
    row(x - 15, y + 3, 30, 'peach');
    if (i < n) {
      for (const u of [7, 0, -6]) r(x + u, y, 4, 2, 'earth');
      oval(x - 12, y + 1, 2, 2, 'red');
      dot(x - 13, y, 'peach');
    }
  }
  r(x - 21, 111, 43, 8, 'ink');
  r(x - 18, 112, 37, 5, 'clay');
  row(x - 16, 112, 33, 'gold');
}
