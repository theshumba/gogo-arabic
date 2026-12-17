// Eight bearings. The tall stand is keyed to the same north as the
// instrument below it, irrespective of the light over the gallery.
function foot(g, x, h) {
  const { r, row, oval, dot } = g;
  r(x - 5, h, 11, 116 - h, 'ink');
  r(x - 3, h, 7, 116 - h, 'burnt');
  r(x - 3, h, 2, 116 - h, 'gold');
  for (const y of [100, 108, 113]) {
    const width = y - 95;
    r(x - width, y, width * 2 + 1, 6, 'ink');
    r(x - width + 1, y + 1, width * 2 - 1, 3, 'clay');
    row(x - width + 1, y + 1, width * 2 - 1, 'gold');
    for (const j of [-1, 1]) dot(x + j * (width - 3), y + 2, 'paper');
  }
  oval(x, h, 6, 6, 'night');
  oval(x, h, 4, 4, 'gold');
}
export function rose(g, x, v) {
  const { oval, line, dot, polygon, r } = g;
  foot(g, x, 50);
  const y = 70;
  const at = (i, d) => [
    x + Math.round(Math.sin((Math.PI * i) / 4) * d),
    y - Math.round(Math.cos((Math.PI * i) / 4) * d),
  ];
  for (const [n, c] of [
    [34, 'ink'],
    [32, 'gold'],
    [29, 'burnt'],
    [28, 'sand'],
    [27, 'deep'],
    [24, 'paper'],
    [22, 'sand'],
    [17, 'peach'],
    [12, 'clay'],
    [7, 'burnt'],
  ])
    oval(x, y, n, n, c);
  for (let i = 0; i < 8; i++) {
    const [a, b] = at(i, 30);
    polygon([at(i - 0.5, 6), at(i, i % 2 ? 17 : 23), [x, y]], i % 2 ? 'clay' : 'earth');
    polygon([at(i + 0.5, 6), at(i, i % 2 ? 17 : 23), [x, y]], i % 2 ? 'chalk' : 'paper');
    oval(a, b, 3, 3, 'night');
    oval(a, b, 2, 2, i === 0 ? 'blue' : i % 2 ? 'peach' : 'gold');
    if (i === 0) dot(a, b - 1, 'white');
  }
  const point = at(v, 27),
    p = at(v, 20),
    q = at(v, -13);
  line(...q, ...p, 'ink', 5);
  line(...q, ...p, 'aqua', 2);
  polygon([point, at(v - 0.54, 14), at(v + 0.54, 14)], 'ink');
  polygon([at(v, 25), at(v - 0.36, 15), at(v + 0.36, 15)], 'red');
  line(...at(v, 18), ...at(v, 22), 'peach');
  oval(x, y, 5, 5, 'ink');
  oval(x, y, 4, 4, 'gold');
  oval(x, y, 2, 2, 'burnt');
  dot(x - 1, y - 1, 'white');
  const [a, b] = at(0, 34);
  r(a - 3, b - 5, 7, 6, 'ink');
  r(a - 1, b - 6, 3, 8, 'gold');
  dot(a, b - 6, 'white');
}
export function pennant(g, x, f, t, blue = false) {
  const { r, row, oval, line, polygon, dot } = g;
  const [dark, plain, pale] = blue ? ['bank', 'blue', 'aqua'] : g.fabric;
  const u = x - 18,
    y = 81 - Math.round(47 * f);
  foot(g, u, 27);
  oval(u, 26, 4, 4, 'ink');
  oval(u, 25, 3, 3, 'gold');
  dot(u - 1, 24, 'white');
  line(u - 2, 32, u - 12, 107, 'ink', 2);
  line(u - 2, 32, u - 12, 107, 'sand');
  line(u - 4, 84, u - 12, 107, 'gold', 2);
  const tail = y + Math.round(t * 5);
  polygon(
    [
      [u + 2, y - 2],
      [u + 25, y - 1],
      [u + 54, tail + 1],
      [u + 43, tail + 11],
      [u + 52, tail + 20],
      [u + 24, y + 17],
      [u + 2, y + 22],
    ],
    'ink'
  );
  polygon(
    [
      [u + 4, y],
      [u + 24, y],
      [u + 49, tail + 2],
      [u + 39, tail + 11],
      [u + 47, tail + 18],
      [u + 23, y + 15],
      [u + 4, y + 20],
    ],
    dark
  );
  polygon(
    [
      [u + 4, y],
      [u + 24, y],
      [u + 49, tail + 2],
      [u + 37, tail + 9],
      [u + 42, tail + 14],
      [u + 24, y + 13],
      [u + 4, y + 18],
    ],
    plain
  );
  line(u + 5, y + 1, u + 42, tail + 3, pale);
  line(u + 6, y + 16, u + 22, y + 12, pale);
  for (let j = 0; j < 3; j++) {
    const a = u + 13 + j * 8;
    polygon(
      [
        [a, y + 5],
        [a + 3, y + 8],
        [a, y + 11],
        [a - 3, y + 8],
      ],
      pale
    );
    dot(a, y + 8, 'paper');
  }
  if (blue) {
    r(x + 6, 103, 24, 16, 'ink');
    r(x + 8, 104, 20, 13, 'earth');
    r(x + 9, 103, 17, 10, 'paper');
    row(x + 11, 105, 12, 'clay');
    row(x + 11, 108, 7, 'burnt');
    oval(x + 22, 111, 3, 3, 'berry');
    dot(x + 22, 110, 'peach');
  }
}
export function fan(g, x, amount, t) {
  const { r, oval, line, polygon, dot } = g;
  foot(g, x, 61);
  const y = 68;
  const angle = (amount * Math.PI) / 4 + t * 0.1;
  const at = (a, n) => [x + Math.round(n * Math.sin(a)), y - Math.round(n * Math.cos(a))];
  oval(x, y, 35, 35, 'ink');
  oval(x, y, 33, 33, 'clay');
  oval(x, y, 31, 31, 'gold');
  oval(x, y, 29, 29, 'deep');
  for (let i = 0; i < 8; i++) {
    let a = (i * Math.PI) / 4 + angle;
    polygon(
      [at(a, 4), at(a - 0.29, 21), at(a - 0.15, 27), at(a + 0.21, 28), at(a + 0.28, 20)],
      'blue'
    );
    polygon([at(a, 5), at(a - 0.22, 21), at(a - 0.06, 26), at(a + 0.15, 26)], 'aqua');
    line(...at(a, 7), ...at(a + 0.13, 26), i ? 'gold' : 'red', 2);
    const [u, v] = at(a, 28);
    dot(u, v, 'white');
  }
  for (let i = 0; i < 8; i++) {
    const [a, b] = at((i * Math.PI) / 4, 32);
    r(a - 1, b - 1, 3, 3, 'earth');
    dot(a, b, 'chalk');
  }
  oval(x, y, 7, 7, 'night');
  oval(x, y, 6, 6, 'clay');
  oval(x, y, 5, 5, 'gold');
  oval(x, y, 3, 3, 'burnt');
  dot(x - 1, y - 1, 'white');
}
