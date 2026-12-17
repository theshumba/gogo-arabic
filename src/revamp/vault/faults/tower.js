// A brick clock tower for the ferry, school and the evening gate. The
// pivot is fixed, so even a single minute is visible on the long hand.
export function clock(g, x, n, step, partner) {
  const { r, row, polygon, oval, dot, line } = g;
  const [low, glaze, bright] = g.fabric;
  const y = 76;
  r(x - 27, 42, 55, 76, 'ink');
  r(x - 25, 42, 51, 74, 'earth');
  r(x - 23, 42, 42, 72, 'clay');
  for (let a = 0; a < 9; a++) {
    const v = 52 + 7 * a;
    row(x - 25, v, 50, 'burnt');
    row(x - 21, v + 1, 31, 'peach');
    for (let u = x - 24 + (a % 2) * 6; u < x + 24; u += 12) r(u, v - 6, 1, 6, 'burnt');
  }
  for (const u of [x - 27, x + 20]) {
    r(u, 39, 8, 76, 'night');
    r(u + 1, 39, 6, 76, 'burnt');
    r(u + 2, 39, 2, 76, 'gold');
    for (let j = 0; j < 3; j++) {
      r(u - 2, 55 + j * 23, 12, 5, 'deep');
      r(u - 1, 56 + j * 23, 10, 2, 'peach');
      dot(u + 2, 56 + j * 23, 'white');
    }
  }
  r(x - 2, 17, 5, 17, 'night');
  r(x - 1, 18, 2, 17, 'peach');
  oval(x, 16, 3, 3, 'ink');
  oval(x, 16, 2, 2, 'gold');
  dot(x, 15, 'white');
  polygon(
    [
      [x, 22],
      [x - 34, 43],
      [x + 34, 43],
    ],
    'ink'
  );
  polygon(
    [
      [x, 24],
      [x - 31, 43],
      [x + 31, 43],
    ],
    low
  );
  polygon(
    [
      [x, 24],
      [x - 31, 43],
      [x + 6, 42],
    ],
    glaze
  );
  for (let j = 0; j < 3; j++) {
    const dx = 7 + j * 7,
      v = 29 + j * 5;
    row(x - dx, v, dx * 2 + 1, low);
    for (let a = x - dx + 2; a < x + dx; a += 5) row(a, v + 1, 3, bright);
  }
  line(x - 27, 41, x, 24, 'gold');
  line(x + 29, 41, x, 24, 'clay');
  r(x - 34, 41, 69, 9, 'ink');
  r(x - 32, 42, 65, 5, 'earth');
  row(x - 32, 42, 65, 'gold');
  for (let u = x - 29; u <= x + 29; u += 6) {
    r(u, 43, 4, 4, glaze);
    row(u, 43, 4, bright);
  }
  r(x - 30, 112, 61, 6, 'night');
  r(x - 29, 113, 59, 4, 'earth');
  row(x - 28, 113, 57, 'gold');
  for (let a = x - 15; a < x + 16; a += 10) {
    r(a - 3, 102, 7, 11, 'night');
    r(a - 2, 103, 5, 9, 'bank');
    r(a - 1, 103, 2, 8, bright);
  }
  for (const [d, c] of [
    [29, 'ink'],
    [27, 'peach'],
    [26, 'gold'],
    [24, 'earth'],
    [23, 'sand'],
    [21, 'paper'],
  ])
    oval(x, y, d, d, c);
  const at = (v, d) => [x + Math.round(d * Math.sin(v)), y - Math.round(d * Math.cos(v))];
  for (let i = 0; i < 60; i++) {
    const v = (Math.PI * i) / 30;
    const [u, b] = at(v, 20);
    if (i % 5 === 0) line(u, b, ...at(v, i % 15 === 0 ? 14 : 17), i % 15 ? 'burnt' : 'berry', 2);
    else dot(u, b, 'clay');
  }
  const hours = step === 12;
  const turn = n + (hours && partner != null ? partner / 4 : 0);
  const angle = (turn * Math.PI * 2) / step;
  if (hours) line(x, y, ...at(((partner ?? 0) * Math.PI) / 2, 19), 'burnt', 2);
  else if (partner != null) line(x, y, ...at(((partner + n / 4) * Math.PI) / 6, 12), 'earth', 3);
  const d = hours ? 15 : 20;
  line(...at(angle, -4), ...at(angle, d), 'deep', 4);
  line(...at(angle, -2), ...at(angle, d - 1), 'blue', 2);
  const [u, b] = at(angle, d);
  oval(u, b, 2, 2, 'berry');
  dot(u, b - 1, 'peach');
  oval(x, y, 4, 4, 'ink');
  oval(x, y, 3, 3, 'gold');
  oval(x, y, 1, 1, 'burnt');
  dot(x - 1, y - 1, 'white');
}
export function hourglass(g, x, f, t) {
  const { r, row, dot, polygon } = g;
  for (const u of [x - 26, x + 20]) {
    r(u, 34, 6, 80, 'ink');
    r(u + 1, 34, 4, 80, 'clay');
    r(u + 1, 34, 1, 80, 'peach');
    for (const v of [48, 71, 95]) {
      r(u - 2, v, 10, 4, 'night');
      row(u - 1, v, 8, 'gold');
    }
  }
  for (const a of [-1, 1]) {
    const y = 74,
      d = a === 1 ? 1 - f : f;
    const p = (i, c) =>
      polygon(
        [
          [x - i, y + a * 34],
          [x + i, y + a * 34],
          [x + 3, y + a * 4],
          [x - 3, y + a * 4],
        ],
        c
      );
    p(20, 'ink');
    p(18, 'blue');
    p(16, 'aqua');
    p(14, 'bank');
    const w = 2 + Math.round(12 * (a === 1 ? Math.sqrt(1 - d) : Math.sqrt(d)));
    const v = y + a * (5 + Math.round(29 * (a === 1 ? Math.sqrt(1 - d) : Math.sqrt(d))));
    if (d > 0) {
      const u = a === 1 ? 14 : 2,
        b = a === 1 ? y + 34 : y - 4;
      polygon(
        [
          [x - w, v],
          [x + w, v],
          [x + u, b],
          [x - u, b],
        ],
        'saffron'
      );
      row(x - w, v, w * 2, 'paper');
      for (let j = 1; j <= 3; j++) dot(x + j - 2, v + 1, 'gold');
    }
  }
  r(x - 3, 69, 7, 10, 'deep');
  r(x - 2, 69, 5, 10, 'pool');
  if (f > 0 && t > 0)
    for (let j = 0; j < 7; j++) dot(x, ((j * 5 + Math.floor(t * 5)) % 30) + 70, 'sand');
  for (const y of [29, 108]) {
    r(x - 32, y, 65, 11, 'ink');
    r(x - 30, y + 1, 61, 8, 'burnt');
    r(x - 30, y + 2, 58, 4, 'clay');
    row(x - 29, y + 1, 59, 'gold');
    for (let i = -25; i <= 25; i += 10) row(x + i, y + 3, 3, 'peach');
  }
}
