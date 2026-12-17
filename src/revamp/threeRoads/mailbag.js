// The last letter in the bag. Original close-ups for the existing stops.
// Footsteps use the same passage as the other two roads. The previous
// interpreter's clothes, cast rows and hands are retained throughout.
import { inks, swatch } from '../life/pixels.js';
import {
  studio,
  paving,
  post,
  lamp,
  tree,
  mat,
  deck,
  window as light,
  sign,
  basket,
} from './arcades.js';
import { spots } from './bread.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  limestone,
  linen,
  stone,
  rust,
  red,
  plum,
  dark,
  gold,
  leaf,
  lime,
  green,
  jade,
  sea,
  water,
  air,
  night,
  shade,
  ray,
  blush,
  violet,
  charcoal,
} = inks;
const blue = swatch(12),
  navy = swatch(13);
function awning(t, x, c) {
  const { r, box, place, oval } = t;
  for (const u of [x - 34, x + 34]) post(t, u, 62, 50);
  box(x - 35, 16, 71, 40, dark);
  r(x - 31, 22, 63, 28, edge);
  for (let i = 0; i < 9; i++) {
    const a = x - 36 + i * 8,
      k = i % 2 ? cream : c;
    oval(a + 4, 22, 4, 4, ink);
    oval(a + 4, 21, 4, 4, k);
    r(a, 9, 8, 13, k);
    r(a, 13, 8, 4, ray);
    r(a, 21, 8, 3, shade);
    r(a + 2, 21, 4, 1, cream);
  }
  box(x - 36, 6, 74, 5, ochre);
  for (let i = -1; i < 2; i++) basket(t, x + i * 22, 53, 6, i === 0 ? lime : c);
  box(x - 34, 52, 69, 9, oak);
  r(x - 33, 53, 66, 2, sand);
  place('Striped fruit canopy', 'stall', x - 36, 6, 74, 55);
}
function fountain(t) {
  const { r, box, oval, line, dot, tile, place, frame } = t;
  r(7, 3, 306, 55, limestone);
  for (let j = 0; j < 6; j++)
    for (let a = 8 + (j % 2) * 6; a < 300; a += 16) {
      r(a, 3 + j * 9, 15, 8, (a + j) % 3 ? linen : cream);
      dot(a + 10, 8 + j * 9, shade);
    }
  tile(8, 47, 304, 9, 5, jade, water);
  for (const x of [77, 243]) awning(t, x, x === 77 ? rust : jade);
  for (const x of [32, 287]) tree(t, x, 72, 45, true);
  for (const x of [126, 194]) light(t, x, 44, 18, 37, ochre, edge);
  oval(163, 58, 40, 12, shade);
  for (const [n, c] of [edge, sand, glint, sea, jade, water].entries()) {
    const v = n < 2 ? 56 - n : 51;
    oval(160, v, 36 - (n > 1 ? n - 2 : 0) * 2, n >= 3 ? 9 : 11, c);
  }
  for (let j = 0; j < 12; j++)
    r(132 + j * 5, 54 + Math.round(Math.sin((Math.PI * j) / 11) * 7), 2, 3, shade);
  box(154, 25, 13, 28, ochre);
  oval(160, 36, 18, 7, edge);
  oval(160, 33, 18, 6, cream);
  oval(160, 33, 16, 4, sea);
  oval(160, 32, 13, 3, air);
  r(157, 15, 7, 18, cream);
  r(161, 14, 3, 17, sand);
  for (const x of [145, 152, 166, 173]) {
    const off = Math.floor(Math.sin(frame * 0.25 + x));
    r(x, 34, 4, 18, jade);
    r(x, 34, 3, 18, water);
    for (let j = 0; j < 3; j++) r(x + off + 1, 34 + ((j * 6 + frame) % 16), 1, 4, glint);
    oval(x + 1, 52, 4, 1, cream);
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j <= 11; j++) {
      const x = 160 + j * side;
      const y = 12 + Math.floor((j - 3) ** 2 * 0.29);
      line(x, y, x, y + 4, sea);
      dot(x, y, glint);
      if (j === 11) dot(x + side, y + (frame % 4), glint);
    }
  }
  oval(160, 16, 5, 5, edge);
  oval(159, 15, 4, 4, gold);
  dot(158, 13, glint);
  place('Two-tier water jet', 'fountain', 124, 10, 74, 58);
}
function ridge(t, n, base, c, high) {
  const { r } = t;
  for (let x = 7; x < 313; x++) {
    const y =
      base +
      Math.round((Math.sin(x / 21 + n) + 0.45 * Math.cos(x / 13 - n) + Math.sin(x / 51)) * high);
    r(x, y, 1, 57 - y, c);
    r(x, y, 1, 2, ray);
  }
}
function tent(t, x, y, w, c) {
  const { box, place, r, line } = t;
  const h = Math.round(w * 0.72);
  for (let a = -w; a <= w; a++) {
    const u = Math.abs(a),
      v = y - h + Math.floor(h * 0.52 * (u / w) ** 0.68);
    r(x + a, v, 1, y - v, a < 0 ? linen : c);
    r(x + a, v, 1, 2, cream);
    if (u % 7 === 2) r(x + a, v + 3, 1, y - v - 3, shade);
    if (u < w * 0.42)
      r(x + a, y - Math.floor((w * 0.45 - u) * 1.1), 1, Math.floor((w * 0.45 - u) * 1.1), ink);
  }
  for (const d of [-1, 1]) {
    box(x + w * d - 1, y - 7, 3, 8, oak);
    line(x, y - h, x + d * w, y - 3, edge);
  }
  place('Travellers’ tent', 'house', x - w - 1, y - h, 2 * w + 3, h + 1);
}
function chart(t) {
  const { box, r, line, place, frame, tile, dot } = t;
  r(7, 3, 306, 55, air);
  ridge(t, 1, 24, blush, 6);
  ridge(t, 8, 38, sand, 6);
  tent(t, 132, 49, 14, rust);
  tent(t, 183, 42, 11, jade);
  for (let i = 0; i < 19; i++) r(143 + ((i * 17 + frame) % 20), 37 + i, 4, 1, cream);
  for (let j = 0; j < 2; j++) {
    const x = j ? 227 : 8;
    box(x, 5, 85, 54, edge);
    tile(x + 5, 15, 75, 36, 2, j ? rust : plum, shade);
    box(x + 11, 12, 62, 40, oak);
    r(x + 13, 14, 58, 35, cream);
    for (let a = 1; a < 20; a++) {
      const y = 29 + Math.round(8 * Math.cos(a * 0.34 + j));
      r(x + 11 + a * 3, y, 2, 1, edge);
      if (a % 6 === 0) t.gem(x + 11 + a * 3, y, red);
      if (a < 17) r(x + 14 + a * 3, 38 + Math.round(5 * Math.sin(a * 0.34)), 3, 2, jade);
    }
    for (const u of [x + 15, x + 68]) for (const v of [16, 46]) dot(u, v, edge);
    place('Two routes on Siham’s chart', 'map', x + 11, 12, 62, 40);
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i <= 50; i++) {
      const w = 35 - Math.floor(16 * Math.sin(i * 0.05));
      const x = d < 0 ? 88 : 232 - w;
      r(x, i + 4, w, 1, red);
      r(x + (d < 0 ? 3 : w - 8), i + 4, 5, 1, blush);
      r(x + (d < 0 ? w - 4 : 1), i + 4, 2, 1, gold);
    }
    const x = 160 + d * 66;
    post(t, x, 62, 59);
    line(x, 7, 160 + d * 12, 3, edge);
    lamp(t, x - d * 10, 28, 6);
  }
  for (let x = 8; x < 311; x += 8) {
    const y = 4 + Math.round(Math.sin(((x - 8) * Math.PI) / 304) * 6);
    r(x, 3, 7, y, plum);
    r(x, y + 2, 7, 1, gold);
    if (x % 16 === 0) t.gem(x + 3, y + 6, sand);
  }
  place('Tent flaps and route gap', 'scenery', 84, 3, 155, 56);
}
function signs(t) {
  const { r, box, gem, dot, place, line, frame, shadow } = t;
  r(7, 3, 306, 57, violet);
  r(7, 13, 306, 24, blush);
  for (let i = 0; i < 31; i++) dot(9 + ((i * 31) % 300), 4 + (i % 8), i % 2 ? glint : cream);
  t.oval(226, 17, 9, 9, gold);
  ridge(t, 1, 30, plum, 6);
  ridge(t, 5, 48, stone, 4);
  for (const [x, y, w] of [
    [35, 51, 26],
    [79, 53, 17],
    [263, 46, 14],
    [290, 53, 18],
  ])
    tent(t, x, y, w, ochre);
  for (const x of [118, 196]) {
    shadow(x - 5, 56, 16, 3);
    post(t, x, 57, 46);
  }
  box(114, 8, 88, 7, edge);
  box(121, 16, 72, 34, oak);
  box(125, 19, 64, 27, charcoal);
  line(129, 41, 146, 24, glint);
  line(146, 24, 155, 33, glint);
  line(155, 33, 164, 24, glint);
  line(164, 24, 181, 41, glint);
  for (let j = 0; j < 6; j++) if (t.kit > j) gem(136 + 8 * j, 41 - gemHeight(j), gold);
  function gemHeight(j) {
    return [0, 4, 5, 3, 6, 2][j];
  }
  box(143, 45, 8, 3, cream);
  r(164, 45, 10, 2, glint);
  place('Slate and chalk ridge', 'sign', 114, 8, 88, 48);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 19; j++) {
      const y = 18 + Math.round(Math.sin(j / 4 + frame / 3) * 2);
      const x = d === -1 ? 118 - j : 196 + j;
      r(x, y, 1, 7, j % 5 ? red : gold);
    }
    lamp(t, d === 1 ? 206 : 108, 32, 17);
  }
}

function ship(t) {
  const { r, box, gem, oval, line, place, frame, dot } = t;
  r(7, 4, 306, 22, night);
  r(7, 20, 306, 35, navy);
  r(7, 34, 306, 18, blue);
  for (let j = 0; j < 56; j++) {
    const x = 9 + ((j * 29) % 299),
      y = 5 + ((j * 7) % 16);
    if (j % 13 === 1) gem(x, y, cream);
    else dot(x, y, (j + frame) % 7 === 0 ? gold : limestone);
  }
  oval(244, 15, 8, 8, cream);
  oval(247, 13, 8, 7, night);
  for (let j = 0; j < 145; j++) {
    const x = 8 + ((j * 17 + Math.floor(frame / 4)) % 298),
      y = 23 + ((j * 31) % 27);
    r(x, y, 1 + (j % 5), 1, x > 232 && x < 254 ? glint : j % 2 ? sea : navy);
  }
  for (const [x, y] of [
    [49, 26],
    [257, 31],
    [126, 36],
  ]) {
    line(x, y - 15, x, y, night);
    for (let j = 0; j < 13; j++) {
      const w = Math.floor(j * 0.6);
      if (w > 0) r(x - w, y - 14 + j, w, 1, j % 4 ? stone : limestone);
    }
    for (let k = 0; k < 4; k++) r(x - 11 + k, y + k, 23 - k * 2, 1, night);
    gem(x + 5, y, gold);
    r(x + 5, y + 5, 2, 1, gold);
    place('Lantern on the water', 'boat', x - 11, y - 15, 23, 21);
  }
  for (const x of [10, 29, 62, 94, 131, 160, 189, 226, 258, 291, 309]) box(x - 3, 43, 7, 17, dark);
  box(5, 45, 310, 8, edge);
  r(6, 47, 308, 2, stone);
  box(5, 57, 310, 4, oak);
  for (const [x, y] of [
    [76, 12],
    [203, 16],
  ]) {
    box(x - 6, 1, 13, 65, oak);
    r(x + 1, 2, 4, 59, shade);
    for (const u of [x - 61, x + 70]) {
      line(x, 2, u, 48, night);
      line(x, 3, u, 49, stone);
    }
    for (let j = 0; j < 5; j++) r(x - 6, 18 + 2 * j, 13, 1, sand);
    for (let j = 0; j < 5; j++) {
      const x0 = x + 12 + j * 6;
      line(x0, 4, x0 + 22, 46, dark);
      line(x0 + 1, 4, x0 + 23, 46, stone);
    }
    for (let j = 0; j < 10; j++) line(x + 12 + j * 2, 4 + j * 4, x + 37 + j * 2, 4 + j * 4, dark);
    for (let a = -40; a <= 39; a++) {
      const h = y + Math.floor(Math.sin((Math.PI * (a + 40)) / 80) * 4);
      r(x + a, 2, 1, h, navy);
      r(x + a, h, 1, 3, stone);
      r(x + a, h + 3, 1, 2, charcoal);
      if (a % 9 === 0) r(x + a, 3, 1, h, blue);
    }
    box(x - 43, y + 4, 87, 4, edge);
    place('Reefed sail and rope ladder', 'mast', x - 61, 1, 133, 65);
  }
  for (const x of [32, 284]) lamp(t, x, 31, 12);
  for (const x of [9, 302]) {
    box(x, 57, 9, 155, edge);
    for (let j = 0; j < 11; j++) {
      box(x - 1, 61 + j * 14, 11, 7, dark);
      dot(x + 3, 63 + j * 14, sand);
    }
    place('Raised deck rail', 'rail', x - 1, 57, 11, 155);
  }
}
function house(t, x, c) {
  const { box, r, line, place } = t;
  box(x - 31, 20, 63, 36, limestone);
  r(x - 30, 23, 61, 5, shade);
  for (let n = 0; n < 9; n++) {
    const u = x - 34 + n * 8;
    box(u, 12, 6, 11, c);
  }
  box(x - 36, 19, 73, 6, c);
  r(x - 34, 21, 69, 2, cream);
  light(t, x, 56, 18, 27, c, edge);
  for (const u of [x - 20, x + 20]) {
    box(u - 5, 33, 11, 13, dark);
    line(u, 34, u, 44, cream);
    r(u - 7, 45, 15, 1, oak);
  }
  place('Village above the well', 'house', x - 36, 12, 73, 45);
}
function twin(t) {
  const { r, shadow, box, oval, line, place, frame, sprig, dot } = t;
  r(7, 3, 306, 55, air);
  ridge(t, 8, 30, leaf, 5);
  ridge(t, 6, 37, green, 6);
  for (let i = 0; i < 112; i++) {
    const x = 9 + ((i * 29) % 297),
      y = 40 + ((i * 13) % 16);
    sprig(x, y, 3);
    dot(x, y - 4, i % 2 ? lime : cream);
  }
  house(t, 79, leaf);
  house(t, 241, rust);
  for (const x of [32, 287]) tree(t, x, 61, 31);
  shadow(139, 57, 46, 6);
  oval(160, 53, 24, 8, dark);
  r(137, 38, 47, 15, stone);
  for (let a = 0; a < 3; a++)
    for (let j = 0; j < 6; j++) {
      const x = 135 + j * 8 + (a % 2) * 3;
      box(x, 40 + a * 5, 9, 6, limestone);
      r(x + 1, 42 + a * 5, 4, 1, cream);
    }
  oval(160, 39, 26, 8, ink);
  oval(160, 38, 25, 7, cream);
  oval(160, 38, 21, 5, jade);
  oval(160, 40, 17, 3, water);
  for (const x of [140, 180]) post(t, x, 40, 32);
  box(136, 18, 49, 6, edge);
  box(152, 14, 17, 11, ochre);
  for (let j = 0; j < 5; j++) r(154 + j * 3, 15, 1, 9, sand);
  const v = 33 + Math.floor(Math.sin(frame * 0.15) * 5);
  line(160, 22, 160, v, ink);
  box(154, v, 13, 8, oak);
  r(155, v + 5, 11, 1, charcoal);
  r(155, v + 1, 11, 2, air);
  for (let j = 0; j < 13; j++) {
    const w = 30 - 2 * j;
    r(160 - w, 15 - j, 2 * w + 1, 2, j % 3 === 0 ? rust : red);
    r(160 - w, 15 - j, w, 2, j % 3 === 1 ? blush : rust);
  }
  place('Roofed field well and bucket', 'well', 130, 3, 61, 59);
}
function brass(t) {
  const { r, box, place, dot, frame, tile, line } = t;
  r(7, 3, 306, 55, linen);
  tile(7, 6, 306, 11, 0, plum, sand);
  for (const x of [16, 108, 210, 302]) post(t, x, 60, 55);
  for (const x of [62, 256]) {
    box(x - 34, 16, 69, 42, oak);
    for (let a = 0; a < 5; a++)
      for (let b = 0; b < 3; b++) {
        const u = x - 31 + a * 13,
          v = 20 + b * 12;
        r(u, v, 11, 10, dark);
        if ((b * 3 + a + x) % 5) {
          for (let j = 0; j < ((b + x + a) % 3) + 1; j++) {
            r(u + 1, v + 7 - j * 2, 9, 1, j % 2 === 0 ? cream : limestone);
          }
          dot(u + 4, v + 7, red);
        } else {
          box(u, v, 11, 10, ochre);
          r(u + 4, v + 4, 3, 2, gold);
        }
      }
    box(x - 35, 14, 71, 5, sand);
    place('Letter sorting boxes', 'shelf', x - 35, 14, 71, 45);
  }
  light(t, 160, 58, 56, 55, ochre, night);
  for (let j = -1; j <= 1; j += 2) {
    const x = 160 + 11 * j;
    box(x - 10, 27, 21, 30, edge);
    box(x - 8, 31, 17, 22, oak);
    const u = 160 + j * 5;
    t.oval(u, 42, 3, 4, gold);
    t.oval(u, 43, 2, 2, dark);
    line(x - 6, 34, x + 6, 34, ochre);
    line(x - 6, 48, x + 6, 48, ochre);
    lamp(t, 160 + 35 * j, 29, 5);
  }
  const open = t.kit === 6;
  if (open) {
    r(153, 26, 15, 30, glint);
    r(154, 29, 10, 18, air);
    r(154, 43, 10, 12, green);
    for (let i = 0; i < 12; i++) r(159 - Math.floor(i / 3), 44 + i, 2 + Math.floor(i / 2), 1, sand);
  } else {
    for (let x = -5; x <= 5; x++) r(160 + x, 21 + (x % 2), 1, 1, (x + frame) % 2 ? cream : gold);
  }
  place(open ? 'Answer delivered' : 'The door past the last map', 'door', 131, 3, 59, 56);
}
function parcel(t, x, y, c) {
  const { r, box, place, line } = t;
  box(x - 14, y - 18, 29, 18, oak);
  r(x - 13, y - 17, 27, 9, sand);
  r(x - 4, y - 18, 7, 18, c);
  r(x - 13, y - 13, 27, 2, c);
  r(x - 1, y - 18, 1, 18, cream);
  for (const d of [-1, 1]) {
    line(x, y - 13, x + 3 * d, y - 16, ink);
    line(x + 3 * d, y - 16, x + 4 * d, y - 14, cream);
    line(x + 4 * d, y - 14, x, y - 13, edge);
  }
  place('Tied parcel', 'supply', x - 14, y - 18, 29, 18);
}
function loadCart(t, x, y, goods, c) {
  const { r, box, place, line, oval, put } = t;
  t.shadow(x - 21, y - 1, 42, 4);
  box(x - 20, y - 22, 41, 16, edge);
  r(x - 18, y - 20, 37, 12, dark);
  for (let i = 0; i < 3; i++) put(goods[i], x - 12 + i * 12, y - 15, c);
  box(x - 21, y - 14, 43, 8, ochre);
  for (const q of [x - 14, x + 14]) {
    oval(q, y - 7, 8, 8, ink);
    oval(q, y - 7, 6, 6, sand);
    for (const d of [-1, 1]) line(q - 4, y - 7 - 4 * d, q + 4, y - 7 + 4 * d, edge);
    oval(q, y - 7, 3, 3, oak);
    t.dot(q, y - 8, cream);
  }
  place('Short handcart', 'cart', x - 22, y - 24, 45, 27);
}
function tea(t, x, y, c, goods) {
  mat(t, x - 22, y - 21, 44, 25, c, cream, 1);
  t.oval(x, y - 10, 18, 7, ink);
  t.oval(x, y - 12, 18, 7, sand);
  t.oval(x, y - 12, 15, 5, ochre);
  for (let i = 0; i < 3; i++) t.put(goods[i], x - 11 + 11 * i, y - 11 - (i % 2) * 4, c);
}
function sketch(t, x, y, n) {
  const { r, box, place, line, gem } = t;
  box(x - 18, y - 23, 37, 23, oak);
  r(x - 16, y - 21, 33, 15, linen);
  for (const q of [-1, 1]) {
    line(x - 14, y - 8, x - 8, y - 16, edge);
    line(x - 8, y - 16, x - 2, y - 8, edge);
    r(x - 6, y - 14, 16, 2, sea);
    if (q === 1) r(x + 7, y - 19, 4, 11, oak);
  }
  for (let j = 0; j < 4; j++) gem(x + 12 - 5 * j, y - (j === n ? 8 : 10), j === n ? red : cream);
  box(x - 18, y - 6, 37, 5, ochre);
  place('Model of the crossing', 'ridge', x - 18, y - 23, 37, 23);
}

function mail(t, x, y, c) {
  const { box, r, dot, line, place, shadow } = t;
  shadow(x - 7, y, 15);
  box(x - 7, y - 9, 15, 10, cream);
  r(x - 5, y - 6, 11, 5, linen);
  for (const d of [-1, 1]) {
    line(x + d * 6, y - 8, x, y - 4, oak);
    line(x + d * 5, y - 8, x, y - 5, glint);
  }
  box(x - 1, y - 6, 4, 4, c);
  dot(x, y - 5, gold);
  place('Folded and sealed', 'letter', x - 7, y - 9, 15, 10);
}
function bag(t, x, y, c) {
  const { r, box, oval, place, line, shadow } = t;
  shadow(x - 11, y - 1, 24, 5);
  oval(x, y - 14, 9, 10, ink);
  oval(x, y - 14, 8, 9, sand);
  oval(x, y - 14, 7, 7, c);
  box(x - 12, y - 13, 25, 14, edge);
  r(x - 10, y - 10, 21, 7, oak);
  box(x - 12, y - 16, 25, 10, ochre);
  for (let j = -9; j < 11; j += 4) r(x + j, y - 10, 2, 1, cream);
  for (const d of [-1, 1]) {
    r(x + 7 * d - 1, y - 15, 3, 13, dark);
    box(x + 7 * d - 2, y - 8, 5, 4, gold);
    line(x + 10 * d, y - 14, x + 7 * d, y - 20, edge);
  }
  r(x - 3, y - 16, 6, 1, glint);
  place('Adil’s courier bag', 'case', x - 12, y - 24, 25, 25);
}
function chartboard(t, x, y, slate) {
  const { r, line, box, dot, place } = t;
  box(x - 16, y - 15, 33, 18, slate ? ochre : linen);
  r(x - 14, y - 13, 29, 14, slate ? charcoal : glint);
  for (let i = 0; i < 14; i++) {
    const u = x - 13 + i * 2,
      v = y - 7 + Math.floor(Math.cos(i * 0.58) * 3);
    if (slate) {
      if (i < 8) line(u, v, u + 2, y - 7 + Math.floor(Math.cos((i + 1) * 0.58) * 3), glint);
    } else {
      dot(u, v, rust);
      if (i % 4 === 0) t.gem(u, v, leaf);
    }
  }
  if (slate) {
    for (let j = 0; j < 3; j++) r(x + 6 + j * 3, y - 9, 1, 5, cream);
    r(x - 10, y, 6, 2, glint);
  } else for (const d of [-1, 1]) box(x + d * 15 - 2, y - 16, 4, 20, cream);
  place(slate ? 'Pass slate' : 'Road roll', slate ? 'slate' : 'map', x - 18, y - 16, 37, 20);
}
function cask(t, x, y) {
  const { box, oval, r, place, shadow } = t;
  shadow(x - 9, y, 19, 3);
  oval(x, y - 3, 9, 4, ink);
  box(x - 9, y - 18, 19, 18, oak);
  for (let i = 0; i < 6; i++) r(x - 8 + i * 3, y - 16, 1, 15, i < 3 ? sand : edge);
  oval(x, y - 17, 9, 4, dark);
  oval(x, y - 17, 7, 3, ochre);
  for (let j = 0; j < 2; j++) {
    r(x - 9, y - 12 + j * 8, 19, 2, navy);
    r(x - 6, y - 12 + j * 8, 9, 1, stone);
  }
  place('Water cask', 'supply', x - 9, y - 21, 19, 23);
}
function helm(t, x, y) {
  const { r, place, box, line, oval, shadow } = t;
  shadow(x - 17, y, 34, 4);
  box(x - 15, y - 6, 31, 7, edge);
  box(x - 5, y - 21, 11, 20, oak);
  oval(x, y - 18, 14, 14, ink);
  oval(x, y - 18, 13, 13, ochre);
  oval(x, y - 18, 11, 11, edge);
  oval(x, y - 18, 10, 10, dark);
  for (let j = 0; j < 8; j++) {
    const a = (Math.PI * j) / 4,
      u = x + Math.round(Math.cos(a) * 18),
      v = y - 18 + Math.round(Math.sin(a) * 18);
    line(x, y - 18, u, v, ink);
    line(x + 1, y - 18, u + 1, v, sand);
    oval(u, v, 2, 2, edge);
    r(u - 1, v - 1, 2, 2, gold);
  }
  oval(x, y - 18, 5, 5, ink);
  oval(x, y - 18, 4, 4, gold);
  oval(x - 1, y - 19, 2, 2, cream);
  place('Ship’s wheel', 'helm', x - 20, y - 38, 41, 41);
}
function ways(t, k) {
  const { r, box, place, gem, line, oval, tile, frame, sprig } = t;
  if (k === 3) {
    for (const y of [116, 147]) {
      r(19, y, 282, 1, dark);
      r(19, y + 1, 282, 1, sand);
      for (let j = 0; j < 12; j++) r(20 + j * 24, y, 3, 2, charcoal);
    }
    for (const x of [28, 292])
      for (const y of [98, 194]) {
        if (y === 98 && x === 28) continue;
        cask(t, x, y);
      }
  } else if (k === 4) {
    box(7, 114, 306, 34, stone);
    r(8, 116, 304, 30, jade);
    r(8, 119, 304, 24, sea);
    for (let i = 0; i < 80; i++) {
      const x = 12 + ((i * 47 + frame) % 290),
        y = 120 + ((i * 31) % 22);
      r(x, y, 2 + (i % 7), 1, i % 3 ? water : air);
    }
    for (let i = 0; i < 18; i++) {
      const x = 53 + i * 12;
      box(x, 112, 12, 38, ochre);
      r(x + 2, 121, 2, 18, sand);
      r(x + 7, 115, 2, 2, ink);
      r(x + 7, 144, 2, 2, ink);
    }
    for (const x of [9, 279])
      for (const y of [107, 165]) {
        t.shadow(x, y, 31);
        for (let j = 0; j < 5; j++) {
          sprig(x + 5 + j * 5, y, 6 + (j % 3));
          gem(x + 6 + j * 5, y - 6 - (j % 3), j % 2 ? glint : gold);
        }
      }
    place('Footbridge across the irrigation canal', 'bridge', 52, 112, 217, 38);
  } else if (k === 1 || k === 2) {
    const c = k === 1 ? rust : navy;
    mat(t, 14, 109, 292, 43, c, sand, 2 + k);
    r(19, 118, 282, 26, c);
    for (const x of [20, 291]) {
      tile(x, 114, 9, 32, 2, plum, sand);
      for (const y of [92, 198])
        if (y > 95 || x > 20) basket(t, x + 3, y, 6, k === 1 ? rust : green);
    }
    for (let i = 0; i < 53; i++) {
      const x = 31 + i * 5,
        y = 131 + Math.round(Math.sin(i * 0.3) * 6);
      r(x, y, 2, 1, k === 2 ? stone : sand);
      if (i % 9 === 0) gem(x, y, gold);
    }
  } else {
    const c = k === 0 ? jade : red;
    for (const y of [109, 144]) {
      tile(9, y, 302, 8, 5, c, cream);
      r(10, y + 1, 300, 1, ray);
    }
    if (k === 5) {
      r(8, 117, 304, 27, plum);
      r(8, 120, 304, 21, red);
      for (let i = 0; i < 21; i++) t.gem(10 + i * 14, 129, i % 2 ? shade : rust);
    } else {
      for (const u of [21, 291]) basket(t, u, 145, 8, lime);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = spots[i].x + (i < 3 ? -20 : 20),
      y = i < 3 ? 114 : 146;
    if (k === 3) {
      box(x - 4, y - 5, 9, 11, dark);
      box(x - 3, y - 4, 7, 8, i < t.kit ? gold : navy);
      if (i < t.kit) t.aureole(x, y, 9, gold);
    } else if (k === 2) {
      line(x - 4, y + 2, x, y - 3, night);
      line(x, y - 3, x + 4, y + 2, night);
      if (i < t.kit) r(x - 1, y - 1, 3, 4, gold);
    } else {
      oval(x, y, 5, 4, ink);
      oval(x, y, 4, 3, i < t.kit ? gold : stone);
      gem(x, y, i < t.kit ? glint : dark);
    }
    place(i < t.kit ? 'Work carried' : 'Work waiting', 'marker', x - 5, y - 5, 11, 11);
  }
}
const guests = [
  [['Adil', 28], ['Maryam', 12], null, ['Sahl', 16], ['Rashida', 15], null],
  [
    ['Siham', 164],
    ['First account', 152],
    ['Second account', 154],
    ['Third account', 159],
    ['Fourth account', 161],
    ['Last account', 166],
  ],
  [['Burhan', 157], ['Guide', 169], null, null, ['Guide', 169], null],
  [['Safiya', 249], null, ['Zaki', 250], ['Bassam', 252], null, null],
  [
    ['Naim', 100],
    ['Hajar', 101],
    null,
    ['Courier for the fields', 97],
    ['Mill neighbour', 110],
    null,
  ],
  [
    ['Raif', 265],
    ['Older hand', 297],
    ['Sakina', 298],
    null,
    ['Address keeper', 295],
    ['Waiting at home', 293],
  ],
];
function stop(t, k, j, s) {
  const { box, r, place, put, person } = t;
  const top = j < 3,
    x = spots[j].x,
    y = top ? 95 : 195;
  const c = [jade, plum, navy, blue, leaf, red][k],
    carried = t.kit > j;
  const guest = guests[k][j];
  const direction = x === 64 ? 1 : -1;
  if (guest && (k !== 2 || (j === 1 && s.current < 3) || (j === 4 && s.current >= 3))) {
    const d = top && x === 64 ? -1 : direction;
    person(x + 33 * d, y - (top ? 11 : 4), ...guest, d === -1 ? 'right' : 'left');
  }
  if (k === 3 && j === 0) helm(t, x + 5, y);
  else if ((k === 0 && j === 5) || (k === 4 && j === 1) || (k === 1 && j === 4)) {
    loadCart(
      t,
      x,
      y,
      k === 0
        ? ['Scroll', 'Letter', 'Ink pot']
        : k === 4
          ? ['Leaf pot', 'Loaf', 'Leaf pot']
          : ['Water jug', 'Cloth roll', 'Loaf'],
      c
    );
    if (carried) mail(t, x + 2, y - 13, c);
  } else if (
    (k === 5 && j === 4) ||
    (k === 2 && j === 5) ||
    (k === 1 && j === 1) ||
    (k === 4 && j === 3)
  ) {
    parcel(t, x, y - 4, c);
    if (carried) mail(t, x + 12, y, c);
  } else if ((k === 2 && j === 2) || (k === 1 && j === 3)) {
    sketch(t, x, y, k);
    if (carried) mail(t, x + 13, y, c);
  } else if (
    (k === 4 && j === 5) ||
    (k === 0 && j === 2) ||
    (k === 2 && j === 0) ||
    (k === 1 && j === 5)
  ) {
    tea(
      t,
      x,
      y,
      c,
      k === 2
        ? ['Ink pot', 'Book', 'Candle']
        : k === 4
          ? ['Teacup', 'Teapot', 'Teacup']
          : ['Thread', 'Cloth roll', 'Ink pot']
    );
    if (carried) mail(t, x + 15, y, c);
  } else if ((k === 0 && j === 0) || (k === 5 && j === 3)) {
    mat(t, x - 22, y - 22, 44, 25, c, cream, 1);
    bag(t, x - 4, y, ink);
    if (carried) mail(t, x + 14, y, sand);
  } else if (k === 3 && j === 2) {
    cask(t, x - 8, y);
    cask(t, x + 9, y - 8);
    if (carried) mail(t, x + 4, y - 6, red);
  } else if (k === 4 && j === 2) {
    basket(t, x - 12, y, 7, lime);
    basket(t, x + 10, y - 7, 8, gold);
    if (carried) mail(t, x + 6, y - 16, leaf);
  } else if (k === 5 && j === 5) {
    mat(t, x - 22, y - 22, 44, 24, rust, cream, 5);
    deck(t, x - 18, y, 36, 22, c);
    put('Teapot', x - 7, y - 15);
    put('Teacup', x + 1, y - 13);
    put('Teacup', x + 11, y - 14);
    if (carried) mail(t, x, y - 5, c);
  } else if ((k === 1 && j === 2) || (k === 2 && j === 3)) {
    mat(t, x - 24, y - 22, 48, 25, c, gold, 2);
    chartboard(t, x, y - 8, k === 2);
    if (carried) mail(t, x + 13, y, c);
  } else {
    const cloth = k === 3 ? [dark, edge, oak] : undefined;
    deck(t, x - 23, y, 46, 26, c, cloth);
    if (k === 5 && j === 2) {
      bag(t, x - 8, y - 11, dark);
      put('Letter', x + 12, y - 14);
    } else if (k === 0 && j === 1) {
      for (let a = 0; a < 8; a++) {
        const u = x - 17 + (a % 4) * 10,
          v = y - 20 + Math.floor(a / 4) * 8;
        put('Letter', u, v, a < 5 ? jade : rust);
      }
    } else if (k === 1 || k === 2 || (k === 3 && j === 4)) {
      chartboard(t, x - 2, y - 15, k !== 1);
      if (k === 1 && j === 0) put('Pebble tray', x + 17, y - 12);
    } else if (k === 3) {
      const lit = carried || s.current === j;
      box(x - 6, y - 33, 13, 19, dark);
      r(x - 4, y - 30, 9, 12, lit ? gold : navy);
      for (let a = -1; a <= 1; a++) r(x + 3 * a, y - 30, 1, 12, lit ? glint : stone);
      r(x - 8, y - 33, 17, 3, ink);
      if (lit) t.aureole(x, y - 22, 17, gold);
      place('Message lamp', 'lamp', x - 8, y - 33, 17, 19);
      put('Scroll', x + 15, y - 14);
      put('Shell', x - 15, y - 13);
    } else if (k === 4) {
      mail(t, x - 9, y - 14, j % 2 ? rust : jade);
      put(
        j === 0 ? 'Water jug' : j === 1 ? 'Loaf' : j === 5 ? 'Teapot' : 'Pebble tray',
        x + 9,
        y - 14
      );
    } else if (k === 5) {
      put(j === 1 ? 'Scroll' : 'Book', x - 15, y - 14);
      mail(t, x, y - 15, j === 2 ? gold : plum);
      put(j === 0 ? 'Ink pot' : 'Candle', x + 14, y - 16);
    } else {
      put(j === 3 ? 'Honey jar' : 'Ink pot', x + 12, y - 15);
      mail(t, x - 7, y - 15, c);
    }
    if (carried) mail(t, x + 12, y - 8, gold);
  }
}
export function mailbag(g, people, s = {}, frame = 0) {
  const { index: k = 0, current = 0, done = 0, actor = spots[current], fit, look = 0 } = s;
  const t = studio(g, people, frame, done);
  paving(
    t,
    k === 3 || k === 2 ? 'board' : 'stone',
    [linen, sand, oak, charcoal, linen, cream][k],
    [limestone, linen, edge, dark, cream, limestone][k]
  );
  [fountain, chart, signs, ship, twin, brass][k](t);
  ways(t, k);
  for (let i = 0; i < 3; i++) stop(t, k, i, s);
  t.person(actor.x, actor.y, 'Traveller', look, actor.dir, actor.step || 0, fit);
  for (let i = 3; i < 6; i++) stop(t, k, i, s);
  sign(t, spots[current].x - 14, current < 3 ? 63 : 161);
  return t.things;
}
