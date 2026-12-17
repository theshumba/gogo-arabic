// The small lifting racks carry two kinds of screen. The dark side
// grooves stay fixed. A full opening winds the slats into the drum above.
export function shutter(g, x, fill, fabric = false) {
  const { r, oval, row, line, dot } = g;
  const [shade, cloth, sun] = g.fabric;
  const top = 46,
    foot = 113;
  const length = Math.round(60 * (1 - fill)) + 6;
  const base = top + length;
  r(x - 31, top - 8, 62, 81, 'ink');
  r(x - 27, top - 2, 54, 71, 'deep');
  r(x - 26, top, 52, 63, 'bank');
  for (const [height, hue] of [
    [53, 'blue'],
    [40, 'pool'],
    [21, 'aqua'],
  ]) {
    r(x - 23, foot - height, 46, height, hue);
  }
  for (let i = 0; i < 6; i++) {
    const u = x - 22 + i * 8;
    r(u, top, 6, 58, 'deep');
    r(u, top + 3, 1, 54, 'blue');
    row(u, foot - (i % 3) - 3, 5, 'chalk');
  }
  for (let i = 0; i < 5; i++) row(x - 22 + i * 9, 109 + (i % 3), 6, 'paper');
  for (const i of [-29, 29]) {
    const a = x + i;
    r(a - 3, 38, 7, 81, 'ink');
    r(a - 2, 39, 5, 78, 'earth');
    r(a - 2, 40, 3, 75, 'clay');
    r(a - 2, 40, 1, 73, 'peach');
    for (const y of [47, 74, 104]) {
      r(a - 4, y, 9, 7, 'night');
      r(a - 3, y + 1, 7, 4, 'burnt');
      row(a - 3, y + 1, 7, 'gold');
      dot(a, y + 3, 'paper');
    }
    r(a - 6, 113, 13, 6, 'ink');
    r(a - 5, 114, 11, 3, 'clay');
    row(a - 4, 114, 9, 'chalk');
  }
  if (fabric) {
    r(x - 24, top, 48, length, 'night');
    for (let j = 0; j < 6; j++) {
      let a = x - 24 + j * 8;
      r(a, top, 8, length - 3, j % 2 ? sun : cloth);
      r(a + 6, top, 2, length - 3, j % 2 ? 'sand' : shade);
      r(a, top, 1, length - 3, j % 2 ? 'white' : sun);
      for (let y = base - 10; y > top + 1; y -= 13) {
        dot(a + 2, y, j % 2 ? shade : sun);
        dot(a + 4, y, j % 2 ? shade : sun);
        dot(a + 3, y - 1, j % 2 ? shade : sun);
        dot(a + 3, y + 1, j % 2 ? shade : sun);
      }
    }
  } else {
    for (let a = x - 24; a < x + 24; a += 8) {
      r(a, top, 8, length, 'burnt');
      r(a, top, 7, length, 'clay');
      r(a, top, 1, length, 'peach');
      r(a + 4, top, 1, length, 'earth');
    }
    if (length > 28) {
      line(x - 21, base - 8, x + 21, top + 2, 'earth', 4);
      line(x - 21, base - 9, x + 21, top + 1, 'gold');
    }
    for (let v = base - 16; v > top + 2; v -= 21) {
      r(x - 25, v, 50, 5, 'night');
      row(x - 24, v + 1, 48, 'peach');
      row(x - 24, v + 2, 48, 'burnt');
      for (const dx of [-21, -10, 10, 21]) dot(x + dx, v + 2, 'white');
    }
  }
  r(x - 26, base - 5, 52, 6, 'ink');
  r(x - 25, base - 4, 50, 3, shade);
  row(x - 24, base - 4, 48, sun);
  row(x - 22, base - 2, 44, cloth);
  if (length > 18) {
    oval(x, base - 11, 5, 5, 'earth');
    oval(x, base - 12, 4, 4, 'gold');
    oval(x, base - 12, 2, 2, 'night');
    dot(x - 1, base - 15, 'white');
  }
  r(x - 36, 30, 72, 14, 'night');
  r(x - 34, 32, 68, 10, 'burnt');
  row(x - 34, 32, 68, 'gold');
  row(x - 31, 33, 62, 'chalk');
  for (let a = x - 23; a <= x + 23; a += 4) {
    r(a, 34, 3, 8, a % 3 ? 'clay' : 'peach');
    dot(a + 1, 35, 'sand');
  }
  for (const a of [x - 29, x + 29]) {
    oval(a, 37, 8, 8, 'ink');
    oval(a, 37, 7, 7, 'gold');
    oval(a, 37, 5, 5, 'earth');
    oval(a, 37, 3, 3, shade);
    dot(a, 36, 'white');
    const theta = fill * 7;
    line(a, 37, a + Math.round(Math.sin(theta) * 5), 37 + Math.round(Math.cos(theta) * 5), 'peach');
  }
}

export function skiff(g, x, fill, t) {
  const { r, row, oval, dot, line, polygon } = g;
  const [shade, cloth, sun] = g.fabric;
  const u = x - 12 + Math.round(fill * 24),
    y = 94 - Math.round(2 * t);
  for (const d of [-1, 1]) {
    const a = x + 32 * d;
    r(a - 3, 69, 7, 48, 'ink');
    r(a - 2, 70, 5, 47, 'earth');
    row(a - 2, 70, 5, 'gold');
    r(a - 2, 71, 1, 38, 'clay');
    for (const k of [76, 78, 80, 93, 95]) row(a - 2, k, 5, 'peach');
  }
  r(x - 36, 98, 73, 21, 'night');
  r(x - 34, 99, 69, 18, 'bank');
  for (let j = 0; j < 6; j++) {
    row(x - 34, 99 + j * 3, 69, j % 2 ? 'pool' : 'blue');
    const p = x - 32 + ((j * 29 + Math.floor(t * 3)) % 49);
    row(p, 99 + j * 3, 10, 'aqua');
    row(p + 5, 99 + j * 3, 4, 'white');
  }
  r(u - 7, y - 58, 3, 55, 'night');
  r(u - 6, y - 57, 1, 54, 'peach');
  polygon(
    [
      [u - 4, y - 54],
      [u + 17, y - 39],
      [u - 4, y - 32],
    ],
    shade
  );
  polygon(
    [
      [u - 4, y - 55],
      [u + 14, y - 40],
      [u - 4, y - 35],
    ],
    cloth
  );
  line(u - 3, y - 54, u + 12, y - 41, sun);
  line(u - 2, y - 43, u + 4, y - 42, sun, 2);
  oval(u - 6, y - 57, 2, 2, 'gold');
  r(u - 9, y - 16, 25, 14, 'ink');
  r(u - 7, y - 14, 21, 12, 'sand');
  r(u - 7, y - 14, 19, 10, 'paper');
  line(u - 7, y - 14, u + 3, y - 7, 'clay');
  line(u + 13, y - 14, u + 3, y - 7, 'clay');
  oval(u + 3, y - 7, 2, 2, 'berry');
  dot(u + 3, y - 8, 'red');
  polygon(
    [
      [u - 23, y - 6],
      [u - 17, y - 3],
      [u + 17, y - 3],
      [u + 24, y - 8],
      [u + 18, y + 6],
      [u - 15, y + 6],
    ],
    'ink'
  );
  r(u - 17, y - 2, 36, 6, 'earth');
  r(u - 16, y, 32, 4, 'clay');
  row(u - 19, y - 2, 39, 'peach');
  row(u - 13, y + 4, 26, 'burnt');
  for (let j = -12; j <= 12; j += 6) dot(u + j, y + 1, 'gold');
  row(u - 17, y + 7, 32, 'aqua');
  row(u - 12, y + 7, 9, 'paper');
}
