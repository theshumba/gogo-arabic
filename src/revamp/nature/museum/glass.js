import { workshop, hallView } from './window.js';
import { bugPicture } from '../insects.js';

export const positions = [24, 72, 120, 168, 216];
export const shelf = 76;
const back = ['earth', 'bank', 'cedar', 'burnt', 'forest'];
const edge = ['sand', 'blue', 'pear', 'peach', 'lime'];
// The six field rubbings are marks in stone, based on the existing stamps.
export function printStone(g, x, y, id) {
  const { r, row, dot, line, oval, polygon } = g;
  polygon(
    [
      [x - 10, y - 8],
      [x + 6, y - 10],
      [x + 11, y - 4],
      [x + 11, y + 7],
      [x + 7, y + 11],
      [x - 7, y + 11],
      [x - 11, y + 6],
    ],
    'night'
  );
  polygon(
    [
      [x - 9, y - 8],
      [x + 6, y - 9],
      [x + 10, y - 4],
      [x + 9, y + 6],
      [x + 6, y + 9],
      [x - 7, y + 9],
      [x - 10, y + 6],
    ],
    'peach'
  );
  row(x - 6, y - 8, 10, 'chalk');
  line(x - 9, y - 7, x - 9, y + 4, 'sand');
  dot(x + 7, y + 7, 'earth');
  const cut = (a, b, c, d) => {
    line(x + a, y + b + 1, x + c, y + d + 1, 'chalk');
    line(x + a, y + b, x + c, y + d, 'deep');
  };
  if (id === 0) {
    for (let k = 0; k < 80; k++) {
      const point = (i) => [
        Math.round((1 + i / 12) * Math.cos(i / 7)),
        Math.round((1 + i / 12) * Math.sin(i / 7)),
      ];
      cut(...point(k), ...point(k + 1));
    }
  } else if (id === 1) {
    oval(x, y, 6, 7, 'earth');
    oval(x, y - 1, 5, 6, 'sand');
    for (let dy = -3; dy < 6; dy += 3) cut(-5, dy, 5, dy);
    cut(-1, -6, -1, 6);
    cut(1, -6, 1, 6);
  } else if (id === 2) {
    for (let j = -6; j <= 6; j += 3) cut(0, -6, j, 6 - Math.abs(j) / 3);
    cut(-6, 4, -2, 6);
    cut(2, 6, 6, 4);
  } else if (id === 3) {
    for (let j = -1; j <= 1; j++) cut(0, 0, j * 6, j === 0 ? -7 : -5);
    for (let j of [-1, 1]) {
      cut(j * 3, -3, j * 3, -6);
      cut(0, 1, j * 6, -1);
      cut(0, 6, j * 3, 6);
    }
    cut(0, 0, 0, 6);
  } else if (id === 4) {
    oval(x, y, 7, 7, 'earth');
    oval(x, y, 6, 6, 'sand');
    for (let k = 0; k < 5; k++) {
      const a = (k * 2 * Math.PI) / 5;
      cut(0, 0, 5 * Math.sin(a), -5 * Math.cos(a));
    }
  } else {
    cut(0, 7, 0, -7);
    for (let j of [-1, 1])
      for (let t = 0; t < 2; t++) {
        let a = 6 - 2 * t,
          b = 4 - 5 * t;
        cut(0, b, j * a, b - 3);
        cut(j * a, b - 3, j * a, b - 6);
      }
  }
  for (let i of [-6, 5]) r(x + i, y + 8, 2, 3, 'deep');
}
function card(g, x, y, group) {
  const { r, row, line, oval, dot } = g;
  r(x - 10, y - 11, 22, 24, 'night');
  r(x - 9, y - 10, 20, 22, 'paper');
  row(x - 8, y - 9, 18, 'sand');
  line(x - 3, y + 8, x + 1, y - 8, 'cedar');
  for (let j = 0; j < 4; j++) {
    let u = x - 3 + j,
      b = y + 5 - 3 * j,
      a = u + (j % 2 ? 4 : -4);
    oval(a, b - 1, group === 2 ? 2 : 3, group === 4 ? 3 : 2, 'leaf');
    line(u, b, a, b - 2, 'forest');
    dot(a, b - 2, 'pear');
  }
  const stamps = ['berry', 'saffron', 'leaf', 'burnt', 'cedar', 'plum'];
  oval(x + 2, y - 6, 3, 3, stamps[group]);
  row(x + 1, y - 8, 3, 'peach');
  dot(x + 1, y - 7, 'white');
  r(x - 2, y - 11, 5, 3, 'gold');
  row(x - 1, y - 11, 3, 'peach');
}
function shoot(g, x, y, i) {
  const { r, oval, line, row, dot } = g;
  for (let k = 0; k < 3; k++) {
    r(x - 10 + k, y + 2 + k * 3, 21 - 2 * k, 3, 'deep');
    row(x - 9 + k, y + 2 + k * 3, 19 - 2 * k, ['clay', 'burnt', 'earth'][k]);
    row(x - 7 + k, y + 4 + k * 3, 7 - k, 'burnt');
    dot(x + 4, y + 3 + k * 3, 'gold');
  }
  r(x - 11, y, 23, 3, 'saffron');
  row(x - 11, y, 23, 'paper');
  row(x - 11, y + 2, 23, 'warm');
  line(x, y - 1, x, y - 10, 'forest', 2);
  for (let n = 0; n < 3; n++) {
    const dx = n % 2 ? -5 : 5,
      b = y - 4 - 3 * n;
    oval(x + dx, b, 4, 2, 'leaf');
    line(x, b + 1, x + dx + Math.sign(dx) * 3, b - 1, 'pear');
  }
  if (i === 2) {
    oval(x, y - 9, 5, 4, 'gold');
    oval(x, y - 9, 3, 2, 'earth');
    dot(x, y - 10, 'peach');
  } else {
    oval(x - 1, y - 10, 2, 2, 'lime');
    dot(x, y - 11, 'paper');
  }
}
function marker(g, x, y, i) {
  const { row, r } = g;
  const codes = [
    '010110010010111',
    '110001010100111',
    '110001010001110',
    '101101111001001',
    '111100110001110',
  ];
  r(x - 5, y, 11, 8, 'ink');
  r(x - 4, y, 9, 7, 'peach');
  row(x - 4, y, 9, 'gold');
  [...codes[i]].forEach((d, k) => {
    if (d === '1') r(x - 1 + (k % 3), y + 1 + Math.floor(k / 3), 1, 1, 'ink');
  });
}
function show(g, ctx, images, x, index, v, frame) {
  const { r, row, line, dot, oval, record } = g;
  const { kind, id, selected } = v,
    y = shelf + 15;
  const mounted = Number.isInteger(id);
  oval(x + 3, 125, 21, 4, 'plum');
  r(x - 17, 107, 35, 18, 'night');
  r(x - 16, 108, 33, 16, 'earth');
  r(x - 14, 109, 29, 13, 'burnt');
  r(x - 12, 111, 25, 10, 'deep');
  r(x - 11, 112, 23, 8, selected ? 'peach' : 'clay');
  for (let dx of [-10, 8]) {
    r(x + dx, 114, 2, 2, 'sand');
    dot(x + dx, 117, 'night');
  }
  for (let dx of [-17, 13]) {
    r(x + dx, 123, 4, 5, 'ink');
    r(x + dx + 1, 123, 2, 4, 'clay');
  }
  r(x - 20, 104, 41, 7, 'ink');
  r(x - 19, 104, 39, 5, 'burnt');
  row(x - 19, 104, 39, 'paper');
  row(x - 19, 105, 39, 'gold');
  marker(g, x, 112, index);
  r(x - 18, y - 14, 37, 27, 'ink');
  r(x - 15, y - 17, 31, 3, 'ink');
  r(x - 17, y - 13, 35, 26, mounted ? back[kind] : 'deep');
  r(x - 14, y - 16, 29, 4, mounted ? back[kind] : 'deep');
  const trim = selected ? 'white' : mounted ? 'aqua' : 'peach';
  for (let dx of [-16, 16]) {
    r(x + dx, y - 13, 1, 26, trim);
    line(x + dx, y - 13, x + dx - Math.sign(dx) * 3, y - 16, trim);
    dot(x + dx - Math.sign(dx), y - 11, 'chalk');
  }
  row(x - 13, y - 16, 27, trim);
  line(x - 13, y - 7, x - 9, y - 12, trim);
  line(x - 13, y - 4, x - 10, y - 7, trim);
  row(x - 14, y + 12, 29, 'gold');
  row(x - 14, y + 11, 29, edge[kind]);
  if (selected) {
    r(x - 6, y - 20, 13, 3, 'burnt');
    row(x - 6, y - 20, 13, 'gold');
    r(x - 1, y - 21, 3, 3, 'white');
    for (let dx of [-20, 20]) r(x + dx, y + 12, 1, 8, 'gold');
  }
  if (!mounted) {
    oval(x, y + 7, 10, 2, 'night');
    row(x - 7, y + 5, 15, 'plum');
    row(x - 4, y + 4, 9, 'earth');
    for (let dx of [-3, 0, 3]) dot(x + dx, y - 3, trim);
  } else if (kind === 0) printStone(g, x, y, id);
  else if (kind === 1 || kind === 2) {
    const fish = kind === 1;
    const a = fish ? 'spring-fish' : bugPicture(id);
    const w = a === 'butterfly' ? 8 : 16;
    if (fish) {
      r(x - 15, y - 5, 31, 16, 'aqua');
      r(x - 15, y + 5, 31, 6, 'blue');
      row(x - 15, y - 6, 31, 'blue');
      row(x - 12, y - 6, 4, 'paper');
      oval(x - 9, y + 9, 5, 2, 'sand');
      oval(x + 8, y + 9, 7, 1, 'aqua');
      for (let i = 0; i < 3; i++) {
        line(x + 7 + 3 * i, y + 8, x + 6 + i * 3, y + 2 - i, 'pear');
        dot(x - 9 + (i % 2) * 2, y + 6 - 4 * i, 'aqua');
      }
    } else {
      r(x - 10, y - 12, 21, 23, 'earth');
      r(x - 9, y - 11, 19, 21, 'paper');
      row(x - 4, y + 8, 9, 'peach');
      r(x - 1, y - 11, 3, 2, 'gold');
    }
    const asset = images?.[a];
    if (asset)
      ctx.drawImage(
        asset,
        0,
        w === 8 ? (id % 8) * 8 : 0,
        w,
        w,
        x - w / 2 + (fish ? -4 + Math.round(4 * Math.sin((frame * Math.PI) / 16)) : 0),
        y - w / 2 + (fish ? 4 : 0),
        w,
        w
      );
    else {
      r(x - 4, y - 3, 8, 7, 'sand');
      row(x - 2, y - 1, 4, 'earth');
      row(x - 2, y + 1, 4, 'earth');
    }
  } else if (kind === 3) card(g, x, y, v.site ?? 0);
  else shoot(g, x, y, id);
  record(
    mounted
      ? ['Rubbing', 'Fish record', 'Insect record', 'Botanical print', 'Garden return'][kind]
      : 'Empty cabinet ' + (index + 1),
    x - 20,
    70,
    41,
    58
  );
}
export function paintHall(ctx, images, view, take) {
  const { site, light, frame = 0, items, visit = false } = view;
  const g = workshop(ctx, light, take);
  const { r, row, dot, lamp, record } = g;
  hallView(g, site, light, frame);
  r(0, 71, 240, 73, 'deep');
  r(0, 76, 240, 66, 'earth');
  for (let y = 75; y < 144; y += 9) {
    r(0, y, 240, 8, 'burnt');
    row(0, y, 240, 'clay');
    for (let x = (y % 2) * 13; x < 240; x += 33) {
      r(x, y, 1, 9, 'earth');
      dot(x + 2, y + 1, 'peach');
      row(x + 3, y + 4, 16, 'earth');
    }
  }
  g.textile(0, 118, 240, 22, 'bank', 'pool', 'sand');
  positions.forEach((x, i) => show(g, ctx, images, x, i, { ...items[i], site }, frame));
  if (visit) {
    for (let [x, n] of [
      [42, 78],
      [198, 161],
    ]) {
      g.tether(Math.min(x, n), 4, Math.max(x, n), 4, 7, 'gold', (a, b) => {
        if (a % 6 === 2) r(a, b + 1, 3, 5, a % 12 === 2 ? 'berry' : 'aqua');
      });
      lamp(x, 3, 15);
    }
    record('Bunting for the school visit', 40, 2, 160, 24);
  }
}
