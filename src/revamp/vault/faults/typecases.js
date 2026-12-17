// Watch the press descend on each impression. A stack of sheets
// matches the count on the ticket, including the last unprinted sheet.
export function tympan(g, x, f, t) {
  const { r, row, dot, line, oval } = g;
  for (const u of [x - 29, x + 20]) {
    r(u, 49, 10, 69, 'night');
    r(u + 1, 51, 8, 65, 'burnt');
    r(u + 2, 51, 5, 63, 'clay');
    r(u + 2, 53, 1, 62, 'peach');
    for (const y of [58, 96, 111]) {
      r(u - 2, y, 14, 6, 'deep');
      row(u - 1, y + 1, 12, 'gold');
      dot(u + 4, y + 3, 'paper');
    }
  }
  r(x - 34, 104, 69, 15, 'ink');
  r(x - 32, 106, 65, 9, 'earth');
  row(x - 32, 106, 65, 'gold');
  r(x - 19, 97, 38, 8, 'burnt');
  r(x - 23, 96, 46, 7, 'sand');
  row(x - 21, 96, 42, 'paper');
  for (let i = 0; i < Math.round(f * 4); i++) r(x - 17 + i * 9, 97, 6, 3, 'ink');
  const u = Math.round(t * 16);
  r(x - 5, 30 + u, 11, 49, 'ink');
  r(x - 4, 30 + u, 8, 49, 'clay');
  for (let j = 0; j < 9; j++) {
    const y = j * 5 + 31 + u;
    line(x - 5, y + 3, x + 5, y, 'earth', 2);
    line(x - 5, y + 2, x + 5, y - 1, 'gold');
  }
  const offset = Math.round((f - 0.5) * 20);
  r(x - 22 + offset, 28 + u, 44, 5, 'ink');
  row(x - 22 + offset, 29 + u, 44, 'sand');
  for (const v of [-22, 22]) {
    oval(x + v + offset, 30 + u, 5, 5, 'ink');
    oval(x + v + offset, 30 + u, 4, 4, 'berry');
    oval(x + v + offset - 1, 29 + u, 2, 2, 'red');
    dot(x + v + offset - 2, 28 + u, 'peach');
  }
  r(x - 34, 47, 69, 14, 'night');
  r(x - 32, 49, 65, 10, 'earth');
  r(x - 31, 49, 55, 6, 'clay');
  row(x - 32, 49, 65, 'gold');
  row(x - 30, 50, 54, 'peach');
  for (const j of [-27, -12, 12, 27]) {
    oval(x + j, 54, 2, 2, 'deep');
    dot(x + j, 53, 'gold');
  }
  oval(x, 53, 7, 7, 'ink');
  oval(x, 53, 5, 5, 'clay');
  oval(x, 53, 3, 3, 'gold');
  dot(x - 1, 52, 'white');
  r(x - 18, 69 + u, 36, 12, 'ink');
  r(x - 17, 70 + u, 34, 7, 'earth');
  row(x - 16, 71 + u, 32, 'gold');
  row(x - 15, 77 + u, 30, 'bank');
}
export function folios(g, x, n, max, bound = false) {
  const { r, row, dot, oval, line } = g;
  const [shade, cover, ribbon] = g.fabric;
  r(x - 31, 103, 62, 16, 'night');
  r(x - 29, 105, 58, 11, 'earth');
  row(x - 28, 105, 56, 'sand');
  for (const k of [-25, 21]) {
    r(x + k - 2, 39, 7, 70, 'ink');
    r(x + k - 1, 40, 5, 65, 'burnt');
    r(x + k, 40, 2, 64, 'gold');
    row(x + k - 3, 39, 9, 'sand');
  }
  const unit = Math.min(15, Math.floor(61 / max));
  for (let i = 0; i < max; i++) {
    const top = 104 - (i + 1) * unit;
    if (i >= n) {
      for (const k of [-21, 14]) row(x + k, top + unit - 3, 6, 'peach');
      continue;
    }
    const u = x - 21 + (i % 3);
    r(u - 2, top, 46, unit, 'ink');
    r(u, top + 1, 42, unit - 3, shade);
    r(u, top + 1, 40, unit - 4, cover);
    row(u, top + 1, 39, ribbon);
    r(u + 6, top + 3, 34, unit - 6, 'sand');
    row(u + 6, top + 3, 34, 'paper');
    if (unit >= 12) row(u + 11, top + 6, 27, 'peach');
    if (bound) {
      r(u + 26, top + 1, 5, unit - 2, 'berry');
      row(u + 26, top + 1, 5, 'red');
    }
    dot(u + 2, top + 3, 'white');
  }
  if (n > 0) {
    const y = 104 - n * unit;
    const a = x - 17 + ((n - 1) % 3);
    r(a, y - 5, 35, 6, 'paper');
    row(a + 2, y - 4, 29, 'peach');
    row(a + 9, y - 2, 16, 'clay');
    if (bound) {
      oval(a + 25, y, 5, 4, 'berry');
      oval(a + 24, y - 1, 4, 3, 'red');
      line(a + 23, y - 1, a + 26, y - 1, 'gold');
      dot(a + 22, y - 2, 'white');
    }
  }
}
export function typeblock(g, x, n) {
  const { r, row, dot, oval, line } = g;
  const [edge, colour, light] = g.fabric;
  r(x - 26, 52, 53, 65, 'night');
  r(x - 23, 55, 47, 60, 'burnt');
  r(x - 27, 111, 55, 8, 'ink');
  row(x - 24, 113, 49, 'peach');
  r(x - 29, 42, 58, 59, 'ink');
  r(x - 27, 44, 54, 55, 'clay');
  r(x - 24, 46, 48, 49, 'gold');
  r(x - 21, 48, 42, 45, 'earth');
  r(x - 20, 49, 40, 43, edge);
  r(x - 18, 51, 36, 39, colour);
  for (const a of [-24, 24])
    for (const b of [46, 96]) {
      oval(x + a, b, 2, 2, 'ink');
      dot(x + a, b - 1, 'white');
    }
  // The ornaments are punches on the metal back. The reading face
  // appears in live type below so a reader can enlarge it.
  const count = Math.max(1, Math.round(n));
  for (let i = 0; i < count; i++) {
    const a = x + 11 * i - 5 * (count - 1),
      y = 69;
    line(a, y - 9, a, y + 10, edge, 6);
    line(a, y - 10, a, y + 9, light, 4);
    dot(a - 1, y - 8, 'white');
  }
  row(x - 15, 54, 30, light);
  row(x - 15, 86, 30, light);
}
