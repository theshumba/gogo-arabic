// Four-tile stalls. Each drawing uses the same 16px scale as the town kit.
export function landmark(b, x, y, mark, tone, period, season, frame) {
  const { box, line, edge, disc, shade, sprite, smallPlant, books, tray, arch } = b;
  const dark = period === 2;
  const produce = season === 3 ? 'pink' : season === 0 ? 'rose' : 'orange';
  shade(x + 32, y + 12, 30);
  const top = y - 22;
  function table() {
    for (const col of [x + 6, x + 52]) edge(col, y, 6, 14, 'wood');
    edge(x + 3, y - 4, 58, 12, 'wood');
    edge(x + 1, y - 5, 62, 6, 'woodLight');
    for (let i = 0; i < 6; i++) box(x + 6 + i * 9, y + 2, 3, 2, 'gold');
  }
  function vessel(u, v, c) {
    disc(u, v, 6, 7, 'outline');
    disc(u, v, 5, 6, c);
    line(u - 5, v, 11, 'gold');
    line(u - 4, v + 1, 9, 'paper');
    edge(u - 3, v - 9, 7, 6, c);
    line(u - 3, v - 7, 7, 'paper');
    box(u - 3, v - 3, 2, 2, 'linen');
  }
  function parasol(tint, w = 57) {
    const u = x + 32 - Math.floor(w / 2);
    edge(u - 2, top - 5, w + 4, 9, tint);
    box(u, top - 3, w, 2, 'pale');
    for (let i = 0; i < 7; i++) {
      const left = u + i * 8;
      edge(left, top + 2, 9, 8, i % 2 ? 'paper' : tint);
      box(left + 1, top + 8, 7, 3, i % 2 ? 'pale' : tint);
    }
  }
  function shrub(u, v, fruit) {
    edge(u - 3, v - 15, 7, 16, 'wood');
    box(u - 1, v - 14, 2, 12, 'woodLight');
    for (const [dx, dy] of [
      [0, -17],
      [-6, -21],
      [6, -21],
      [-1, -27],
    ]) {
      disc(u + dx, v + dy, 9, 8, 'pine');
      disc(u + dx, v + dy - 2, 8, 6, 'leaf');
      disc(u + dx - 2, v + dy - 4, 5, 3, 'green');
      if (fruit) {
        disc(u + dx, v + dy - 1, 2, 2, fruit);
        box(u + dx - 1, v + dy - 2, 1, 1, 'paper');
      }
    }
  }
  function waterline(u, v, w) {
    edge(u, v, w, 12, 'stone');
    edge(u + 1, v - 3, w - 2, 10, 'pale');
    box(u + 3, v - 1, w - 6, 6, 'blue');
    box(u + 4, v, w - 8, 4, 'turquoise');
    for (let i = 0; i < 3; i++) line(u + 6 + i * 10 + ((frame + i) % 4), v + i, 5, 'foam');
  }
  switch (mark) {
    case 'shade':
    case 'pergola':
    case 'canopy':
      arch(x + 4, top, 56, tone);
      if (mark === 'shade') {
        smallPlant(x + 13, y + 9, 13);
        smallPlant(x + 49, y + 9, 10);
        edge(x + 18, y - 2, 28, 14, 'woodLight');
        edge(x + 16, y + 3, 32, 6, 'paper');
      } else if (mark === 'pergola') {
        for (let i = 0; i < 8; i++) {
          const u = x + i * 8 + 4;
          disc(u, top - 5, 6, 4, 'pine');
          disc(u, top - 7, 5, 3, 'green');
          disc(u, top - 4 + (i % 3), 2, 2, produce);
          box(u - 1, top, 2, 4 + (i % 4), 'leaf');
        }
        smallPlant(x + 10, y + 10, 9);
        smallPlant(x + 54, y + 10, 14);
        edge(x + 20, y - 4, 24, 15, tone);
        edge(x + 22, y - 2, 20, 10, 'paper');
        sprite(10, x + 23, y - 16);
      } else {
        parasol(tone);
        for (let i = 0; i < 4; i++)
          edge(x + 11 + i * 9, top + 11, 10, 15 + (i % 2) * 4, [tone, 'rose', 'blue', 'orange'][i]);
      }
      return;
    case 'trees':
    case 'citrus':
    case 'dates':
      edge(x + 1, y + 3, 62, 11, 'woodLight');
      box(x + 4, y + 5, 56, 3, 'wood');
      if (mark === 'dates') {
        sprite(5, x - 3, y - 38);
        sprite(5, x + 19, y - 38);
        for (const k of [13, 22, 35, 43]) {
          disc(x + k, y - 13, 3, 5, 'umber');
          disc(x + k, y - 15, 2, 2, 'clay');
        }
        sprite(8, x + 21, y - 3);
      } else {
        const fruit =
          mark === 'citrus' ? 'gold' : tone === 'plum' ? 'plum' : tone === 'pine' ? false : produce;
        shrub(x + 17, y + 6, fruit);
        shrub(x + 46, y + 3, fruit);
        tray(x + 22, y + 4, fruit || 'leaf');
      }
      return;
    case 'jars':
    case 'jugs':
    case 'tea':
    case 'trays':
      table();
      if (mark === 'tea') {
        vessel(x + 20, y - 11, 'turquoise');
        for (const u of [31, 41, 51]) {
          edge(x + u, y - 11, 7, 8, 'linen');
          line(x + u + 1, y - 9, 5, tone);
        }
        smallPlant(x + 5, y + 9, 11);
      } else if (mark === 'trays') {
        for (let j = 0; j < 3; j++)
          tray(x + 4 + j * 17, y - 10 + (j % 2), ['gold', 'orange', 'rose'][j]);
        sprite(8, x + 50, y - 3);
      } else {
        for (let i = 0; i < 4; i++)
          vessel(
            x + 11 + 14 * i,
            y - 10 - (i % 2) * 3,
            mark === 'jugs' ? 'clay' : i % 2 ? 'gold' : tone
          );
        sprite(9, x + 47, y - 2);
      }
      return;
    case 'well':
    case 'water':
    case 'bath':
      if (mark === 'well') {
        arch(x + 9, top - 2, 46, 'brick');
        edge(x + 14, y - 15, 37, 4, 'oak');
        box(x + 31, y - 13, 2, 14, 'wood');
        edge(x + 27, y - 10, 10, 9, 'woodLight');
        waterline(x + 9, y, 46);
      } else {
        const small = mark === 'water';
        waterline(x + 2, y, small ? 41 : 60);
        edge(x + 9, y - 16, 6, 16, 'oak');
        edge(x + 8, y - 16, 17, 6, 'woodLight');
        box(x + 21, y - 10, 2, 13, 'sky');
        if (small) vessel(x + 52, y + 4, 'clay');
        else smallPlant(x + 53, y + 9, 9);
      }
      return;
    case 'mosaic':
    case 'tiles':
    case 'loom':
      edge(x + 7, top - 6, 50, 39, 'wood');
      edge(x + 10, top - 3, 44, 31, 'paper');
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 8; i++) {
          const diff = Math.abs(j - 2) + Math.floor(Math.abs(i - 3.5));
          const colour =
            mark === 'loom'
              ? [tone, 'gold', 'rose', 'navy', 'gold'][j]
              : mark === 'mosaic'
                ? [tone, 'gold', 'turquoise', 'navy', 'sky', 'blue'][diff]
                : [tone, 'foam'][(i + j) % 2];
          box(x + 12 + i * 5, top + j * 5, 4, 4, colour);
        }
      if (mark === 'loom') {
        for (let j = 0; j < 2; j++) edge(x + 4, y - 28 + 34 * j, 56, 6, 'woodLight');
        for (let i = 0; i < 11; i++) box(x + 11 + i * 4, y + 11, 1, 3, 'linen');
      } else for (const u of [5, 51]) edge(x + u, y + 6, 9, 8, 'woodLight');
      return;
    case 'bench':
    case 'saw':
      if (mark === 'bench') {
        edge(x + 6, y - 12, 52, 18, 'wood');
        for (let i = 0; i < 3; i++) edge(x + 4, y - 11 + i * 5, 56, 6, 'oak');
      }
      table();
      if (mark === 'saw') {
        for (let i = 0; i < 3; i++) edge(x + 4 + i * 2, y - 19 + i * 5, 44 - i, 6, 'woodLight');
        edge(x + 36, y - 18, 6, 13, 'wood');
        edge(x + 29, y - 22, 20, 7, 'oak');
        for (const u of [44, 55]) disc(x + u, y + 9, 5, 5, 'pale');
      } else sprite(8, x + 36, y - 15);
      return;
    case 'grain':
    case 'salt':
      for (const i of [0, 1, 2]) {
        const u = x + 13 + i * 18,
          v = y + 4 - (i % 2) * 8,
          c = mark === 'grain' ? 'gold' : 'linen';
        edge(u - 10, v - 9, 20, 18, 'oak');
        for (let j = 0; j < 3; j++) line(u - 9, v - 6 + 5 * j, 18, 'pale');
        disc(u, v - 10, 10, 4, 'umber');
        disc(u, v - 11, 8, 4, c);
        disc(u, v - 13, 5, 4, c);
        box(u - 3, v - 16, 2, 2, 'paper');
        box(u + 2, v - 13, 2, 2, 'pale');
      }
      return;
    case 'oven':
    case 'kiln':
      disc(x + 23, y - 8, 19, 18, 'outline');
      disc(x + 23, y - 8, 18, 17, 'clay');
      edge(x + 3, y - 8, 41, 19, 'clay');
      line(x + 4, y - 7, 39, 'woodLight');
      disc(x + 23, y - 5, 10, 9, 'wood');
      disc(x + 23, y - 5, 8, 7, 'ink');
      box(x + 15, y - 5, 17, 9, 'ink');
      box(x + 16, y - 1, 14, 4, 'orange');
      box(x + 19, y - 3, 8, 6, 'gold');
      edge(x + 1, y + 5, 45, 8, 'oak');
      if (mark === 'oven') tray(x + 40, y + 4, 'gold');
      else vessel(x + 52, y + 3, 'clay');
      return;
    case 'cart':
    case 'press':
      table();
      if (mark === 'cart') {
        edge(x + 5, y - 14, 53, 13, 'woodLight');
        for (let u = 0; u < 6; u++)
          edge(x + 6 + u * 8, y - 19 - (u % 3), 10, 6, u % 2 ? 'clay' : tone);
        for (const u of [13, 47]) {
          disc(x + u, y + 6, 9, 9, 'outline');
          disc(x + u, y + 6, 8, 8, 'wood');
          disc(x + u, y + 6, 6, 6, 'pale');
          box(x + u - 7, y + 5, 15, 2, 'wood');
          box(x + u - 1, y - 1, 2, 15, 'wood');
          disc(x + u, y + 6, 2, 2, 'gold');
        }
      } else {
        edge(x + 6, y - 15, 30, 12, 'oak');
        edge(x + 11, y - 29, 5, 16, 'wood');
        edge(x + 6, y - 29, 42, 6, 'woodLight');
        edge(x + 22, y - 25, 8, 12, 'wood');
        sprite(9, x + 40, y - 19);
      }
      return;
    case 'hive':
    case 'dye':
      for (let i = 0; i < 2; i++) {
        const u = x + 18 + 28 * i,
          v = y + 7 - i * 6;
        edge(u - 12, v - 18, 25, 23, 'wood');
        for (let j = 0; j < 4; j++)
          edge(u - 11, v - 17 + j * 5, 23, 6, mark === 'dye' ? 'oak' : 'gold');
        if (mark === 'dye') {
          disc(u, v - 16, 12, 4, 'outline');
          disc(u, v - 16, 10, 3, i ? 'rose' : 'blue');
          box(u - 4, v - 16, 10, 12, i ? 'pink' : 'sky');
          line(u - 4, v - 7, 10, 'linen');
        } else {
          edge(u - 14, v - 20, 29, 6, 'clay');
          box(u - 4, v - 2, 9, 4, 'umber');
          sprite(10, u + 3, v - 9);
        }
      }
      return;
    case 'library':
    case 'post':
    case 'cabinet':
      edge(x + 6, y - 25, 52, 36, 'wood');
      edge(x + 4, y - 27, 56, 6, 'woodLight');
      for (let j = 0; j < 2; j++) {
        const v = y - 20 + j * 14;
        edge(x + 8, v, 48, 14, 'umber');
        if (mark === 'library') books(x + 11, v + 12, 10);
        else
          for (let i = 0; i < 4; i++) {
            const u = x + 10 + i * 11;
            if (mark === 'post') {
              edge(u, v + 3, 11, 9, 'linen');
              box(u + 4, v + 5, 3, 3, 'brick');
            } else {
              edge(u, v + 1, 12, 12, i % 2 ? tone : 'oak');
              box(u + 5, v + 6, 3, 2, 'gold');
            }
          }
      }
      sprite(mark === 'post' ? 8 : 9, x + 43, y - 2);
      return;
    case 'glass':
      edge(x + 5, y - 20, 54, 31, 'sky');
      edge(x + 4, y - 23, 56, 6, 'pine');
      for (let i = 0; i < 8; i++) {
        box(x + 9 + i * 6, y - 18, 2, 26, 'foam');
        if (i % 2 === 0) box(x + 8 + i * 6, y - 18, 2, 28, 'pine');
      }
      for (let i = 0; i < 3; i++) smallPlant(x + 16 + i * 15, y + 7, 6 + (i % 2) * 3);
      edge(x + 2, y + 6, 60, 7, 'oak');
      return;
    case 'lantern':
      arch(x + 4, top - 5, 56, tone);
      for (let i = 0; i < 3; i++) {
        const u = x + 16 + i * 16,
          v = y - 16 - (i % 2) * 6;
        box(u, y - 27, 1, 14, 'umber');
        edge(u - 6, v, 13, 18, 'wood');
        edge(u - 5, v + 1, 11, 13, dark ? 'yellow' : 'gold');
        box(u - 1, v + 1, 3, 12, dark ? 'linen' : 'paper');
        box(u - 1, v + 17, 3, 5, 'brick');
      }
      return;
    case 'chest':
      edge(x + 8, y - 19, 48, 33, 'wood');
      edge(x + 6, y - 19, 52, 13, 'woodLight');
      for (const u of [13, 45]) edge(x + u, y - 18, 5, 31, 'gold');
      edge(x + 26, y - 10, 11, 12, 'gold');
      box(x + 30, y - 6, 3, 5, 'wood');
      sprite(8, x + 46, y - 3);
  }
}

const digits = [31599, 11415, 29671, 29647, 23497, 31183, 31215, 29257, 31727, 31695];
export function plaque(b, x, y, door, tone) {
  const n = String(door);
  b.edge(x, y, 13, 9, tone);
  b.line(x + 1, y + 1, 11, 'oak');
  for (let k = 0; k < n.length; k++) {
    const bits = digits[n[k]];
    for (let j = 0; j < 15; j++)
      if (bits & (1 << (14 - j)))
        b.box(
          x + (n.length === 1 ? 5 : 3) + k * 4 + (j % 3),
          y + 2 + Math.floor(j / 3),
          1,
          1,
          'linen'
        );
  }
}
