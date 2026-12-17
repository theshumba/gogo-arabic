// The direction can be read without colour. The square, the raised nose
// of the arrow and the small mark above north all share a fixed frame.
export function arrow(g, x, n) {
  const { r, row, oval, polygon, dot } = g;
  r(x - 23, 105, 46, 14, 'ink');
  r(x - 19, 107, 38, 10, 'burnt');
  for (const j of [-1, 1]) r(x + j * 11 - 3, 101, 7, 15, 'gold');
  r(x - 34, 38, 69, 70, 'ink');
  r(x - 32, 40, 65, 66, 'burnt');
  r(x - 31, 41, 63, 61, 'gold');
  r(x - 29, 43, 59, 57, 'deep');
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 7; j++) {
      const a = x - 27 + i * 8,
        b = 45 + j * 8;
      r(a, b, 7, 7, (i + j) % 2 ? 'earth' : 'clay');
      row(a, b, 7, 'peach');
      if (i === 3 || j === 3) r(a + 1, b + 1, 5, 5, 'paper');
    }
  for (const j of [-1, 1])
    for (const k of [-1, 1]) {
      const a = x + j * 24,
        b = 72 + k * 24;
      oval(a, b, 3, 3, 'ink');
      oval(a, b, 2, 2, 'gold');
      dot(a, b - 1, 'white');
    }
  oval(x, 72, 21, 21, 'ink');
  oval(x, 72, 19, 19, 'sand');
  oval(x, 72, 16, 16, 'deep');
  polygon(
    [
      [x - 5, 39],
      [x, 32],
      [x + 5, 39],
    ],
    'ink'
  );
  polygon(
    [
      [x - 3, 38],
      [x, 34],
      [x + 3, 38],
    ],
    'gold'
  );
  const a = (n * Math.PI) / 2;
  const point = (h, w) => [
    x + Math.round(Math.sin(a) * h + Math.cos(a) * w),
    72 + Math.round(-Math.cos(a) * h + Math.sin(a) * w),
  ];
  for (const [d, w, c] of [
    [22, 11, 'ink'],
    [20, 9, 'aqua'],
  ]) {
    polygon(
      [
        point(d, 0),
        point(4, -w),
        point(4, 3 - w),
        point(-13, 3 - w),
        point(-13, w - 3),
        point(4, w - 3),
        point(4, w),
      ],
      c
    );
  }
  polygon([point(20, 0), point(4, -9), point(4, 0)], 'white');
  oval(x, 72, 4, 4, 'ink');
  oval(x, 72, 2, 2, 'gold');
  dot(x - 1, 71, 'white');
}
// Four separate branches fill in the same order as the caretaker's calls.
export function wards(g, x, n) {
  const { r, row, line, oval, polygon, dot } = g;
  r(x - 36, 104, 73, 14, 'ink');
  r(x - 34, 106, 69, 8, 'clay');
  row(x - 32, 107, 65, 'gold');
  r(x - 5, 53, 11, 58, 'ink');
  r(x - 3, 54, 7, 56, 'burnt');
  line(x - 24, 72, x + 24, 72, 'ink', 8);
  for (const [index, [s, h]] of [
    [-1, 53],
    [1, 53],
    [-1, 91],
    [1, 91],
  ].entries()) {
    const a = x + s * 24,
      lit = index < Math.round(n);
    const flow = lit ? 'aqua' : 'bank';
    line(a, 72, a, h, 'ink', 8);
    line(a, 72, a, h, flow, 4);
    line(x, 72, a, 72, Math.round(n) > index % 2 ? 'aqua' : 'bank', 4);
    r(a - 10, h - 8, 21, 19, 'ink');
    r(a - 8, h - 7, 17, 16, 'sand');
    polygon(
      [
        [a - 13, h - 7],
        [a - 2, h - 18],
        [a + 2, h - 18],
        [a + 13, h - 7],
      ],
      'ink'
    );
    polygon(
      [
        [a - 10, h - 8],
        [a, h - 16],
        [a + 10, h - 8],
      ],
      lit ? 'blue' : 'clay'
    );
    row(a - 7, h - 6, 15, 'earth');
    r(a - 4, h, 9, 9, 'deep');
    oval(a, h, 4, 4, 'deep');
    if (lit) {
      r(a - 3, h, 7, 9, flow);
      oval(a, h, 3, 3, 'gold');
      dot(a, h - 1, 'white');
      row(a - 2, h + 7, 4, 'white');
    } else row(a - 3, h + 6, 7, 'bank');
  }
  for (const [d, c] of [
    [13, 'ink'],
    [11, 'gold'],
    [9, 'burnt'],
    [7, 'deep'],
    [5, n > 0 ? 'aqua' : 'bank'],
  ])
    oval(x, 72, d, d, c);
  row(x - 3, 69, 4, 'white');
}
