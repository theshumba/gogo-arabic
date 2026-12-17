// The race committee sits on a quay facing the opposite bank. The row of
// empty hooks is measured in the same pixels as the captain and the cloth.
import { brush, paint as p, threads } from '../../art/craft/pixel.js';
import { post, flags, ochre, linen } from '../../art/craft/canvaswork.js';
import { braid, textile, letter } from '../../art/craft/details.js';
import { athletes } from '../athletes.js';
export const viewport = [320, 168];
export const fabrics = ['lagoon', 'mulberry', 'indigo', 'brick', 'azure', 'pine', 'plum', 'olive'];
const seasons = [
  [
    '97d8ca',
    'fff2b6',
    'f9ba7d',
    'ad7969',
    '734056',
    '27848c',
    '58bda3',
    'fffaba',
    'bb7850',
    'd99154',
    'ffc873',
    'ff9091',
  ],
  [
    '54b3d0',
    'ffdda0',
    'ff9a63',
    'c85753',
    '703950',
    '236d90',
    '1f9da4',
    'fff2b9',
    'bd633c',
    'ed9956',
    'ffde82',
    'ffe47c',
  ],
  [
    '562e65',
    'e36b71',
    'ffb46c',
    '8a3e5d',
    '4a294b',
    '303262',
    '82426c',
    'ffbd76',
    '7c4249',
    'bb6044',
    'efa85f',
    'f68e35',
  ],
  [
    '1c224a',
    '424079',
    'f49293',
    '47335f',
    '272547',
    '1b345b',
    '256386',
    'ffb49f',
    '36335c',
    '62517a',
    'ce87a2',
    'e3fbff',
  ],
].map((row) => row.map((hex) => '#' + hex));
const riverClients = ['Sash', 'Blossom', 'Map', 'Clock', 'Pitch', 'Bench', 'Mail', 'Dye'];
// Each crest is a stitched 9 by 9 motif in the fabric of its club.
const stitch = [
  [
    '.......##',
    '.##...##.',
    '##.#.##..',
    '..##.#...',
    '...###...',
    '...#.##..',
    '..##..#..',
    '.##...##.',
    '##.....##',
  ],
  [
    '...###...',
    '...#.#...',
    '##..#..##',
    '#.#...#.#',
    '..#.o.#..',
    '.##...##.',
    '##..#..##',
    '...#.#...',
    '...###...',
  ],
  [
    '.##...##.',
    '###...###',
    '#..###..#',
    '#...#...#',
    '#.o.#.o.#',
    '#...#...#',
    '####.####',
    '...#.#...',
    '....#....',
  ],
  [
    '.#######.',
    '....#....',
    '..#####..',
    '.#..#..#.',
    '#...#...#',
    '#...###.#',
    '#.......#',
    '.#.....#.',
    '..#####..',
  ],
  [
    '#########',
    '#...#...#',
    '#.o.#.o.#',
    '##..#..##',
    '#..#.#..#',
    '##..#..##',
    '#.o.#.o.#',
    '#...#...#',
    '#########',
  ],
  [
    '.#######.',
    '.#.....#.',
    '.#.....#.',
    '#########',
    '#.......#',
    '#########',
    '.#.....#.',
    '.#.....#.',
    '.#.....#.',
  ],
  [
    '.........',
    '#########',
    '#o.....o#',
    '#.#...#.#',
    '#..#.#..#',
    '#.#.#.#.#',
    '##.....##',
    '#########',
    '.........',
  ],
  [
    '....#....',
    '...###...',
    '...###...',
    '..##.##..',
    '.#.o..##.',
    '#..o...##',
    '#.....###',
    '.#...###.',
    '..#####..',
  ],
];
function sky(b, index, f) {
  const { r, l, d, oval, rand } = b;
  const [zenith, sky, haze, far, near, deep, water, glint] = seasons[index];
  r(0, 0, 320, 68, zenith);
  for (let y = 3; y <= 46; y++) {
    const wet = y > 22;
    const alpha = Math.min(1, (wet ? y - 22 : y - 3) / 19);
    if (wet) r(0, y, 320, 1, sky);
    r(0, y, 320, 1, wet ? haze : sky, Math.round(7 * alpha) / 7);
  }
  const sun = 220 - 29 * index;
  const line = 9 + index * 5;
  for (const [rad, alpha] of [
    [28, 0.07],
    [23, 0.11],
    [18, 0.16],
    [12, 0.35],
    [10, 1],
  ])
    oval(sun, line, rad, rad, p.ivory, alpha);
  for (let i = 0; i < 23; i++) {
    const x = rand(320),
      y = rand(28);
    if (index < 2) {
      r(x, y, 3 + rand(22), 1, p.ivory, 0.38);
      r(x + 3, y - 1, rand(8), 1, p.ivory, 0.4);
    } else d(x, y, p.ivory, 0.6);
  }
  for (let i = 0; i < 2; i++) {
    let y = 29 + i * 6;
    for (let x = -2; x < 320; x += 2) {
      const level =
        y +
        Math.round(
          5 * Math.sin(x / 33 + i * 9) + 3 * Math.sin(x / 11 + index * 2) + 2 * Math.sin(x / 6)
        ) +
        rand(2);
      r(x, level, 2, 54 - level, i ? near : far);
      if (index === 3 && !i) r(x, level, 2, 2, glint, 0.68);
    }
  }
  for (let x = -5; x < 320; ) {
    const w = 9 + rand(21),
      y = 35 + rand(10),
      high = 4 + rand(8);
    r(x, y, w, 51 - y, near);
    r(x, y, w, 1, haze, 0.65);
    if (high > 7) {
      r(x + 4, y - high, 6, high, near);
      r(x + 3, y - high, 8, 1, far);
      d(x + 5, y - high + 2, glint);
    }
    for (let j = 0; j < w - 4; j += 4) r(x + 2 + j, y + 3, 2, 2, rand(2) ? glint : far, 0.85);
    x += w + rand(3);
  }
  r(0, 50, 320, 24, deep);
  r(0, 52, 320, 13, water);
  for (let i = 0; i < 85; i++) {
    const x = rand(320),
      y = 50 + rand(18);
    r(x, y, rand(12) + 2, 1, y % 2 ? glint : deep, 0.5);
  }
  for (let y = 50; y < 67; y++) {
    const w = y - 49 + rand(12);
    r(
      sun - w + Math.round(Math.sin(f * 0.52 + y) * 4),
      y,
      w + rand(12),
      1,
      glint,
      rand(9) * 0.08 + 0.2
    );
  }
  const x = 155 + Math.round(Math.sin(f * 0.13) * 3),
    y = 54 + Math.round(Math.sin(f * 0.35));
  for (let i = 0; i < 4; i++) r(x + i, y + i, 20 - i * 2, 1, i === 1 ? p.oak : p.walnut);
  r(x + 10, y - 13, 1, 13, p.walnut);
  for (let i = 0; i < 10; i++) r(x + 9 - i, y - 11 + i, i + 1, 1, p.ivory);
  l(x + 11, y - 9, x + 16, y - 2, p.straw);
}
function streamer(b, id, x, y, earned, moving, frame) {
  const { r, d, gem } = b,
    t = threads[fabrics[id]];
  if (!earned) {
    r(x - 1, y - 1, 3, 6, p.ink);
    gem(x, y + 5, 3, t[0]);
    gem(x, y + 5, 2, t[2]);
    d(x, y + 5, p.ivory);
    return;
  }
  for (let u = -9; u <= 9; u++) {
    const a = Math.abs(u),
      height =
        25 +
        (6 - Math.round(a * 0.7)) +
        (moving ? Math.round(Math.sin(u * 0.31 - frame * 0.52)) : 0);
    r(x + u, y, 1, height + 1, p.ink);
    if (a > 8) continue;
    r(x + u, y, 1, height, a >= 7 ? p.straw : u < -3 ? t[3] : u > 4 ? t[1] : t[2]);
    d(x + u, y + height - 3, p.gilt);
    d(x + u, y + 2, p.walnut);
  }
  r(x - 11, y - 1, 23, 3, p.ink);
  r(x - 10, y, 21, 1, p.gilt);
  for (const [j, row] of stitch[id].entries())
    for (let i = 0; i < 9; i++) {
      const c = row[i];
      if (c !== '.') d(x + i - 4, y + j + 7, c === 'o' ? t[0] : p.ivory);
    }
}
function terrace(b, year, frame, mark) {
  const { r, d, rand, l, oval } = b;
  const pal = seasons[year],
    [dark, board, light] = pal.slice(8);
  r(0, 66, 320, 102, dark);
  for (let j = 0; j < 13; j++) {
    const y = 66 + j * 8;
    r(0, y, 320, 7, board);
    r(0, y, 320, 1, light, 0.84);
    for (let i = 0; i < 16; i++) {
      r(rand(320), y + 1 + rand(6), 3 + rand(15), 1, i % 2 ? dark : light, 0.35);
    }
    for (let x = (j % 3) * 29; x < 320; x += 84) {
      r(x, y, 1, 8, dark);
      d(x + 2, y + 2, p.ink, 0.55);
      d(x - 2, y + 2, p.ink, 0.55);
    }
  }
  for (let y of [59, 65]) {
    r(0, y, 320, 4, p.ink);
    r(0, y + 1, 320, 2, p.cedar);
    r(0, y + 1, 320, 1, year === 3 ? p.mist : p.straw);
  }
  for (let i = 0; i < 11; i++) post(b, i * 32, 55, 19, ochre);
  for (const x of [0, 273]) {
    r(x, 149, 47, 16, p.walnut);
    r(x + 1, 150, 45, 13, dark);
    r(x + 1, 151, 45, 3, p.cedar);
    r(x + 1, 155, 45, 2, light);
    r(x + 1, 158, 45, 4, board);
    for (let j = 0; j < 45; j += 7) r(x + j, 155, 1, 8, p.walnut);
    for (let i = 0; i < 7; i++) {
      const cx = x + 2 + i * 7,
        cy = 141 + rand(5);
      oval(cx, cy, 10, 8, threads.pine[0]);
      oval(cx, cy - 2, 9, 7, threads.pine[2]);
      for (let j = 0; j < 12; j++) {
        const k = cx + rand(16) - 7,
          m = cy - 6 + rand(9);
        r(k, m, 2, 1, threads.olive[3]);
        d(k + 1, m - 1, threads.pine[4]);
        if (j % 4 === 0) {
          r(k, m, 2, 2, pal[11]);
          d(k, m, p.ivory);
        }
      }
      if (year === 3) oval(cx, cy - 7, 8, 2, p.mist);
    }
    mark('Quayside flower bed', x, 131, 47, 37);
  }
  for (const x of [13, 307]) {
    post(b, x, 6, 86, linen);
    l(x, 17, x + (x < 50 ? 22 : -22), 40, p.walnut);
    l(x, 16, x + (x < 50 ? 22 : -22), 39, light);
    r(x - 6, 5, 13, 5, p.ink);
    r(x - 5, 6, 11, 2, p.straw);
    r(x - 3, 2, 7, 3, p.walnut);
    r(x - 2, 3, 5, 2, p.straw);
    mark('Flag post', x - 6, 2, 13, 90);
  }
  const shade = threads[['mulberry', 'lagoon', 'plum', 'indigo'][year]];
  flags(b, 13, 10, 294, 12, shade, threads.lagoon);
  for (const x of [26, 294]) {
    r(x, 14, 1, 22, p.ink);
    const w = 16 + Math.round(Math.sin(frame * 0.51));
    oval(x, 43, w, w, p.straw, 0.12);
    oval(x, 43, 10, 10, p.straw, 0.24);
    r(x - 4, 37, 9, 13, p.walnut);
    r(x - 3, 38, 7, 10, p.gilt);
    r(x - 2, 39, 5, 8, p.ivory);
    r(x - 5, 36, 11, 3, p.ink);
    r(x - 5, 47, 11, 2, p.ink);
    r(x - 4, 36, 9, 1, light);
    r(x - 1, 49, 3, 3, shade[2]);
    mark('Hanging lantern', x - 5, 36, 11, 16);
  }
}
function stand(b, x, y, w, t) {
  const { r } = b;
  r(x + 2, y + 7, w, 5, p.shade, 0.34);
  for (const dx of [3, w - 6]) {
    r(x + dx, y + 3, 4, 8, p.ink);
    r(x + dx + 1, y + 4, 2, 6, p.cedar);
    r(x + dx + 1, y + 9, 2, 1, t[3]);
  }
  r(x, y, w, 7, p.ink);
  r(x + 1, y + 1, w - 2, 5, p.cedar);
  r(x + 1, y + 1, w - 2, 3, p.oak);
  r(x + 1, y + 1, w - 2, 1, p.straw);
  r(x + 4, y + 4, w - 8, 1, p.walnut);
}
export function paintWharf(
  ctx,
  cast,
  { stop, won, cloth, gold, blue, phase = 0, queue = [], places = null },
  frame = 0,
  mark = () => {}
) {
  const year = Math.floor(stop / 2);
  const b = brush(ctx, 42 + year),
    { r, oval, rand, d } = b;
  const t = threads[fabrics[stop]],
    foil = threads[['indigo', 'lagoon', 'mulberry', 'brick'][year]];
  sky(b, year, frame);
  terrace(b, year, frame, mark);
  // The hooks stay put through the season. When accepted, a strip of the
  // opposing team's cloth flies here. The current one hangs at the table.
  for (let i = 0; i < 8; i++) {
    const x = 40 + 30 * i + (i >= 4 ? 30 : 0);
    post(b, x, 43, 40, ochre);
    const earned = cloth.includes(i);
    streamer(b, i, x, 48, earned, i === stop, frame);
    if (won.includes(i)) {
      b.gem(x, 41, 4, p.walnut);
      b.gem(x, 41, 3, p.gilt);
      d(x, 41, p.ivory);
    }
    mark((earned ? 'Flying ' : 'Hook for ') + riverClients[i], x - 11, 37, 23, 46);
  }
  const person = (id, x, y, dir) => {
    const who = athletes[id];
    if (!who) return;
    oval(x, y - 1, 9, 3, p.shade, 0.42);
    if (cast) {
      ctx.globalAlpha = 1;
      ctx.drawImage(cast, dir * 64, who.row * 24, 16, 24, x - 8, y - 24, 16, 24);
    }
    mark(who.name, x - 8, y - 24, 16, 24);
  };
  if (places) {
    supper(b, person, mark, places, frame);
  } else {
    for (const side of [0, 1]) {
      const x = side ? 225 : 15;
      stand(b, x, 110, 80, side ? t : foil);
      mark('Teammates’ bench', x, 110, 80, 11);
      const seats = queue[side] || [];
      for (let i = 0; i < seats.length; i++)
        person(seats[i], x + 40 - 10 * (seats.length - 1) + i * 20, 126, side ? 1 : 2);
    }
    textile(b, 102, 85, 117, 71, t, foil);
    mark('Runners’ rug', 100, 85, 121, 71);
    person(gold, 132, 119, 2);
    person(blue, 188, 119, 1);
    post(b, 160, 82, 43, linen);
    streamer(b, stop, 160, 86, true, true, frame);
    mark('Offered sash', 149, 82, 23, 43);
    stand(b, 129, 130, 63, t);
    r(129, 124, 63, 10, p.walnut);
    r(130, 125, 61, 8, p.oak);
    r(130, 126, 61, 1, p.straw);
    letter(b, 155, 125, t);
    for (let i = 0; i < 3; i++) {
      const x = 137 + i * 5;
      r(x, 127, 4, 4, p.walnut);
      r(x, 126, 3, 3, i < phase ? p.gilt : t[1]);
      d(x, 126, p.ivory);
    }
    for (let i = 0; i < 4; i++) {
      r(174 + i, 124 + i, 9, 3, i % 2 ? foil[1] : t[1]);
      r(174 + i, 124 + i, 9, 1, i % 2 ? foil[3] : t[3]);
    }
    braid(b, 129, 133, 63, t, linen);
    mark('Letter and three counters', 129, 123, 63, 19);
  }
  // Seasonal motion stays out of the middle of the receiving party.
  for (let i = 0; i < 26; i++) {
    const x = rand(320),
      y = (rand(153) + frame * ((i % 2) + 1)) % 154;
    if (y > 81 && x > 92 && x < 225) continue;
    const u = x + Math.round(Math.sin(frame * 0.26 + i) * 3);
    if (year === 1) {
      if (i % 2 === 0 && y < 52) r(u, y, 2, 1, p.ivory, 0.65);
    } else {
      r(u, y, year === 3 ? 1 : 2, 1, seasons[year][11], 0.87);
      if (year !== 3) d(u + 1, y - 1, p.ivory, 0.9);
    }
  }
  ctx.globalAlpha = 1;
}
// When the last knot opens, every row of the cloth has a place at the table.
function supper(b, person, mark, places, frame) {
  const { r, d, l, oval } = b;
  const t = threads.lagoon;
  textile(b, 19, 85, 282, 80, t, threads.plum);
  mark('The whole cloth', 17, 85, 286, 80);
  const guests = [7, 54, 8, 63, 36, 9, 183, 171];
  for (const [i, x] of [73, 131, 189, 247].entries()) person(guests[i], x, 110, 0);
  for (const x of [49, 263]) {
    r(x, 128, 8, 11, p.ink);
    r(x + 1, 128, 5, 10, p.oak);
    r(x + 5, 128, 1, 10, p.cedar);
  }
  r(44, 103, 232, 29, p.ink);
  r(45, 104, 230, 26, p.oak);
  for (let i = 0; i < 4; i++) {
    r(45, 104 + 6 * i, 230, 1, p.straw);
    r(45, 109 + 6 * i, 230, 1, p.cedar);
  }
  r(45, 127, 230, 4, p.walnut);
  braid(b, 44, 127, 232, threads.brick, linen);
  const set = [...places];
  for (let i = 0; i < 6; i++) {
    const x = 65 + i * 38;
    const sh = threads[fabrics[i + 1]];
    r(x - 12, 104, 25, 22, sh[0]);
    r(x - 11, 104, 23, 22, sh[2]);
    for (let u = 0; u < 3; u++) r(x - 6 + u, 119 + u, 13 - u * 2, 1, p.ivory);
    l(x, 113, x + 4, 117, p.gilt);
    r(x, 113, 1, 5, p.ivory);
    oval(x, 111, 9, 4, p.walnut);
    oval(x, 110, 9, 4, p.ivory);
    oval(x, 110, 7, 3, p.oak);
    oval(x, 109, 6, 2, p.gilt);
    mark('Boat ' + (i + 1), x - 12, 104, 25, 22);
    if (set.includes(i)) {
      for (let z = 0; z < 6; z++) {
        r(x + z - 5, 106 + z, 10 - z, 3, p.walnut);
        r(x + z - 5, 105 + z, 10 - z, 2, p.cedar);
        r(x + z - 5, 105 + z, 9 - z, 1, p.straw);
      }
      l(x - 4, 105, x + 1, 110, p.ivory);
      d(x, 106, p.oak);
      d(x + 1, 108, p.oak);
      if (set.at(-1) === i)
        for (let j = 0; j < 4; j++) d(x + 7 + (j % 2), 104 - ((frame + j) % 6), p.ivory, 0.73);
    }
  }
  for (const [i, x] of [73, 131, 189, 247].entries()) person(guests[i + 4], x, 156, 3);
}
