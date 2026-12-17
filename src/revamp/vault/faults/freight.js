// The clevis and rope move together. The free end carries a small
// brass weight when the hook is idle.
export function pulley(g, x, f, showHook = false) {
  const { r, row, dot, line, oval } = g;
  const [dark, paint, trim] = g.fabric;
  for (const a of [x - 32, x + 25]) {
    r(a, 36, 8, 82, 'ink');
    r(a + 1, 38, 6, 77, 'burnt');
    r(a + 2, 37, 3, 77, 'clay');
    r(a + 1, 37, 1, 77, 'gold');
    for (const v of [49, 77, 108]) {
      r(a - 1, v, 10, 6, 'deep');
      row(a, v + 1, 8, 'peach');
      dot(a + 5, v + 3, 'sand');
    }
  }
  r(x - 35, 28, 71, 13, 'ink');
  r(x - 33, 30, 67, 8, 'burnt');
  r(x - 30, 30, 56, 5, 'clay');
  row(x - 30, 30, 56, 'gold');
  for (let i = -28; i < 32; i += 8) row(x + i, 32, 4, 'sand');
  oval(x, 37, 15, 15, 'ink');
  oval(x, 37, 13, 13, 'clay');
  oval(x, 37, 12, 12, 'gold');
  oval(x, 37, 10, 10, 'earth');
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + f * Math.PI;
    line(x, 37, x + Math.round(10 * Math.cos(a)), 37 + Math.round(10 * Math.sin(a)), 'sand', 2);
  }
  oval(x, 37, 5, 5, 'deep');
  oval(x, 37, 3, 3, 'peach');
  dot(x - 1, 36, 'white');
  const v = 86 - Math.round(29 * f);
  for (const a of [x - 13, x + 13]) {
    r(a - 1, 39, 3, v - 39, 'ink');
    r(a, 39, 1, v - 39, 'gold');
    for (let i = 44; i < v; i += 5) dot(a, i, 'paper');
    oval(a, v, 4, 4, 'ink');
    oval(a, v, 2, 2, 'peach');
  }
  if (showHook) {
    line(x - 13, v, x, v + 6, 'ink', 4);
    line(x + 13, v, x, v + 6, 'ink', 4);
    for (let j = 0; j < 2; j++) line(x + (j ? 1 : -1) * 13, v, x, v + 6, 'peach');
    r(x - 3, v + 5, 6, 9, 'deep');
    oval(x, v + 17, 9, 9, 'ink');
    oval(x, v + 17, 8, 8, showHook && f < 0.5 ? 'burnt' : 'gold');
    oval(x, v + 16, 5, 5, 'deep');
    r(x + 3, v + 7, 7, 9, 'bank');
    dot(x - 5, v + 13, 'white');
  } else {
    r(x - 20, v, 41, 26, 'ink');
    r(x - 18, v + 2, 37, 22, dark);
    r(x - 16, v + 3, 31, 18, paint);
    line(x - 17, v + 21, x + 15, v + 3, dark, 4);
    line(x - 16, v + 21, x + 16, v + 3, trim);
    for (const y of [v + 1, v + 19]) {
      r(x - 21, y, 43, 6, 'night');
      r(x - 20, y + 1, 41, 3, 'earth');
      row(x - 19, y + 1, 39, 'peach');
    }
    for (const a of [-14, 14]) for (const i of [3, 21]) dot(x + a, v + i, 'paper');
  }
  r(x - 38, 113, 76, 6, 'ink');
  row(x - 36, 114, 72, 'gold');
  row(x - 34, 116, 68, 'clay');
}
export function weights(g, x, n, max) {
  const { r, row, line, oval, dot } = g;
  const y = 87 + Math.round((16 * n) / max);
  const h = Math.min(8, Math.floor(39 / max));
  r(x - 4, 27, 9, 89, 'deep');
  r(x - 2, 27, 4, 89, 'clay');
  r(x - 2, 28, 1, 85, 'sand');
  for (let j = 0; j < 6; j++) row(x - 3, 34 + j * 11, 6, 'gold');
  r(x - 24, 110, 49, 9, 'ink');
  r(x - 22, 111, 45, 5, 'burnt');
  row(x - 22, 111, 45, 'peach');
  for (const dx of [-1, 1]) {
    line(x, 32, x + 30 * dx, y, 'night', 3);
    line(x, 32, x + 30 * dx, y, 'gold');
  }
  oval(x, 31, 9, 9, 'ink');
  oval(x, 31, 7, 7, 'gold');
  oval(x, 31, 5, 5, 'burnt');
  oval(x, 31, 2, 2, 'peach');
  for (let i = 0; i < Math.round(n); i++) {
    const b = y - i * h,
      w = 18 - i;
    oval(x, b, w, h - 1, 'ink');
    oval(x, b - 1, w - 1, h - 2, 'earth');
    oval(x, b - 3, w - 1, h - 3, 'saffron');
    row(x - w + 4, b - 4, w * 2 - 8, 'gold');
    dot(x - 6, b - 5, 'white');
  }
  oval(x, y + 1, 32, 7, 'ink');
  oval(x, y + 1, 30, 5, 'burnt');
  row(x - 29, y, 59, 'gold');
  row(x - 27, y + 1, 38, 'sand');
}
