// The clerk’s long window faces the storeyard. The wheels in the room
// and in the arithmetic game are both measured from their contact point.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
function windowSeat(g) {
  const { r, row, oval, polygon, plant, record } = g;
  function arch(x, y, radius, h, tone) {
    for (let i = 0; i < radius; i++) {
      const span = Math.round(Math.sqrt(radius * radius - (radius - i) ** 2));
      row(x - span, y + i, span * 2 + 1, tone);
    }
    r(x - radius, y + radius, radius * 2 + 1, h - radius, tone);
  }
  arch(66, 2, 25, 37, 'deep');
  arch(66, 4, 23, 35, 'sand');
  arch(66, 5, 21, 34, 'earth');
  arch(66, 7, 19, 31, 'sky');
  r(47, 23, 39, 13, 'mid');
  row(51, 19, 10, 'spray');
  row(55, 18, 4, 'white');
  oval(76, 18, 4, 4, 'paper');
  polygon(
    [
      [47, 28],
      [57, 22],
      [65, 27],
      [72, 24],
      [85, 29],
      [85, 36],
      [47, 36],
    ],
    'far'
  );
  for (const [x, h, w] of [
    [47, 7, 6],
    [52, 10, 6],
    [57, 6, 9],
    [66, 8, 11],
    [77, 13, 5],
    [82, 6, 4],
  ]) {
    r(x, 36 - h, w, h, 'peach');
    r(x, 36 - h, Math.ceil(w * 0.56), h, 'chalk');
    row(x, 36 - h, w, 'paper');
    r(x + 1, 38 - h, 1, 2, 'earth');
  }
  for (let x of [56, 65, 74]) {
    r(x, 9 + (x === 65 ? -2 : 2), 2, 26, 'earth');
    r(x, 9 + (x === 65 ? -2 : 2), 1, 25, 'chalk');
  }
  row(48, 21, 37, 'deep');
  row(49, 20, 34, 'chalk');
  row(47, 28, 39, 'earth');
  r(42, 35, 49, 5, 'earth');
  row(42, 35, 49, 'chalk');
  row(43, 36, 46, 'peach');
  plant(49, 32, 11, 'pine', 'pear', true);
  r(46, 30, 7, 5, 'lake');
  r(47, 31, 4, 4, 'pool');
  row(45, 30, 9, 'aqua');
  record('Window on the salt yard', 41, 2, 51, 38);
}
function slips(g, x, y, w, strip = 'pool') {
  const { r, row, oval } = g;
  r(x + 1, y + 1, w, 9, 'earth');
  r(x, y, w, 9, 'chalk');
  r(x, y, w - 1, 7, 'paper');
  row(x + 3, y + 2, w - 6, strip);
  row(x + 5, y + 4, w - 8, 'clay');
  oval(x + 3, y + 6, 1, 1, 'red');
}
function archive(g, x, side) {
  const { r, row, dot, oval, record, rnd } = g;
  const w = side ? 60 : 32;
  r(x, 4, w, 41, 'night');
  r(x + 2, 5, w - 4, 37, 'deep');
  for (let y = 16; y <= 42; y += 13) {
    for (let u = x + 4; u < x + w - 7; u += 9) {
      if (rnd(3) !== 1) {
        const tone = ['cedar', 'lake', 'rock', 'clay'][rnd(4)];
        r(u, y - 9, 7, 10, 'ink');
        r(u + 1, y - 9, 5, 9, tone);
        r(u + 1, y - 9, 1, 9, 'peach');
        row(u + 1, y - 8, 5, 'sand');
        row(u + 2, y - 5, 3, 'paper');
        dot(u + 3, y - 3, 'chalk');
      } else {
        for (let j = 0; j < 3; j++) {
          const cx = u + 2 + ((3 * j) % 6),
            cy = y - (j === 2 ? 6 : 2);
          oval(cx + (j === 2 ? 1 : 0), cy, 2, 2, 'peach');
          oval(cx + (j === 2 ? 1 : 0), cy, 1, 1, 'paper');
          dot(cx + (j === 2 ? 1 : 0), cy, 'earth');
        }
      }
    }
    r(x, y, w, 3, 'earth');
    row(x + 1, y, w - 2, 'sand');
    row(x + 1, y + 1, w - 2, 'burnt');
  }
  for (const u of [x, x + w - 3]) {
    r(u, 4, 3, 41, 'earth');
    r(u, 4, 1, 40, 'peach');
    r(u, 35, 3, 2, 'gold');
  }
  record('Ledgers and rolls', x, 4, w, 41);
}
function hall(g) {
  const { r, row, dot, polygon, rnd, line, textile, lamp } = g;
  r(0, 0, 240, 88, 'earth');
  for (let y = 5; y < 33; y += 7)
    for (let x = (y % 2) * -10; x < 240; x += 20) {
      r(x, y, 19, 6, rnd(3) ? 'burnt' : 'clay');
      row(x, y, 19, 'peach');
      dot(x + 1 + rnd(12), y + 3, 'earth');
    }
  for (let x = 0; x < 240; x += 6) {
    r(x, 33, 5, 7, 'pine');
    row(x, 33, 5, 'blue');
    row(x + 1, 36, 3, 'pool');
    dot(x + 2, 36, 'gold');
  }
  r(0, 40, 240, 3, 'deep');
  row(0, 40, 240, 'sand');
  for (let y = 43; y < 88; y += 9)
    for (let x = (y % 2) * -13; x < 240; x += 26) {
      r(x, y, 25, 8, rnd(4) ? 'burnt' : 'clay');
      row(x, y, 25, 'peach');
      row(x + 1, y + 1, 3, 'peach');
      dot(x + 5 + rnd(11), y + 6, 'earth');
    }
  for (let x = 45; x < 79; x += 9) {
    polygon(
      [
        [x, 43],
        [x + 7, 43],
        [x + 38, 88],
        [x + 28, 88],
      ],
      'sand'
    );
    line(x, 43, x + 28, 87, 'chalk');
  }
  for (let y = 52; y < 88; y += 13) r(41, y, 75, 2, 'burnt');
  windowSeat(g);
  archive(g, 4, false);
  archive(g, 175, true);
  r(0, 0, 240, 5, 'night');
  row(0, 3, 240, 'clay');
  row(0, 2, 240, 'peach');
  for (let x of [38, 93, 169, 236]) {
    r(x, 3, 4, 40, 'deep');
    r(x, 4, 1, 39, 'peach');
    r(x - 1, 5, 6, 4, 'burnt');
    row(x - 1, 8, 6, 'gold');
  }
  textile(103, 5, 60, 15, 'bank', 'pool', 'sand');
  lamp(100, 2, 11);
  lamp(166, 2, 11);
  r(77, 48, 98, 35, 'night');
  r(76, 47, 98, 35, 'red');
  r(78, 49, 94, 31, 'berry');
  r(81, 50, 88, 27, 'rock');
  textile(79, 63, 92, 15, 'berry', 'red', 'sand');
}
function toy(g, x, y, kind = 'grain') {
  const { r, row, oval, dot } = g;
  row(x - 1, y, 17, 'deep');
  const salt = kind === 'salt';
  if (kind !== 'bare')
    for (const i of [1, 4, 7, 10]) {
      oval(x + i, y - 7, 2, 3, salt ? 'pool' : 'burnt');
      oval(x + i, y - 8, 1, 2, salt ? 'frost' : 'gold');
      dot(x + i, y - 10, salt ? 'aqua' : 'red');
    }
  r(x - 1, y - 7, 14, 5, 'deep');
  r(x, y - 6, 12, 3, salt ? 'pool' : 'clay');
  row(x - 1, y - 7, 13, 'chalk');
  row(x + 11, y - 4, 7, 'earth');
  row(x + 14, y - 5, 5, 'peach');
  for (const u of [x + 2, x + 9]) {
    oval(u, y - 2, 2, 2, 'ink');
    dot(u, y - 2, 'gold');
    row(u - 1, y - 4, 3, 'earth');
  }
}
function furniture(g, step) {
  const { r, row, oval, dot, rnd, line, record } = g;
  oval(126, 64, 53, 4, 'deep');
  for (const x of [81, 161]) {
    r(x, 48, 7, 19, 'night');
    r(x + 1, 51, 4, 14, 'earth');
    r(x + 1, 52, 1, 12, 'peach');
    row(x + 1, 60, 5, 'sand');
    row(x + 1, 61, 5, 'burnt');
  }
  r(77, 44, 95, 16, 'night');
  r(77, 44, 95, 13, 'earth');
  r(78, 44, 91, 10, 'peach');
  for (let j = 0; j < 62; j++) row(78 + rnd(84), 45 + rnd(9), rnd(5) + 1, j % 4 ? 'sand' : 'clay');
  row(77, 44, 94, 'chalk');
  row(78, 54, 91, 'sand');
  row(78, 58, 92, 'burnt');
  for (let i = 85; i < 169; i += 10) {
    dot(i, 56, 'gold');
    dot(i, 57, 'clay');
  }
  record('Table for two copies', 77, 44, 95, 16);
  if (step === 0 || step === 1 || step === 5 || step === 6) {
    toy(g, 82, 52);
    toy(g, 101, 52);
    for (let i = 0; i < 4; i++) {
      const x = 121 + 6 * i;
      oval(x, 51, 2, 2, 'earth');
      oval(x, 50, 2, 2, 'bank');
      row(x - 1, 49, 3, 'aqua');
    }
    slips(g, 143, 45, 17);
  } else if (step === 2 || step === 4) {
    for (let k = 0; k < 4; k++) toy(g, 81 + k * 20, 52, k === 0 || step === 4 ? 'salt' : 'bare');
  } else {
    for (const [i, x] of [81, 101, 121, 141].entries())
      slips(g, x, 45, 17, step === 3 ? ['red', 'pool', 'pine', 'red'][i] : 'lake');
    if (step === 7) for (let i = 0; i < 4; i++) r(86 + i * 20, 41, 5, 4, 'aqua');
  }
  oval(164, 49, 4, 2, 'night');
  r(161, 45, 6, 4, 'bank');
  row(161, 45, 6, 'aqua');
  r(162, 46, 2, 2, 'sky');
  line(164, 45, 170, 36, 'ink');
  line(164, 44, 169, 36, 'sand');
  line(168, 38, 172, 34, 'paper', 2);
}
function storage(g, phase) {
  const { r, row, line, dot, oval, plant, record } = g;
  for (const [x, y] of [
    [7, 56],
    [28, 62],
    [3, 72],
    [207, 62],
    [188, 73],
    [216, 75],
  ]) {
    r(x + 2, y + 1, 20, 14, 'deep');
    r(x, y, 19, 13, 'night');
    r(x + 1, y, 17, 11, 'earth');
    row(x + 1, y, 17, 'peach');
    row(x + 1, y + 4, 16, 'deep');
    r(x + 8, y + 3, 3, 4, 'gold');
    dot(x + 9, y + 5, 'burnt');
    for (const dx of [2, 15]) r(x + dx, y + 1, 2, 10, 'burnt');
  }
  plant(224, 56, 20, 'pine', 'pear', true);
  r(218, 53, 12, 8, 'pine');
  r(219, 54, 6, 7, 'pool');
  row(217, 53, 14, 'aqua');
  row(220, 58, 5, 'gold');
  slips(g, 29, 56, 16);
  slips(g, 190, 68, 15, 'red');
  if (phase >= 4) {
    toy(g, 45, 79, 'salt');
    toy(g, 64, 79, phase === 6 ? 'bare' : 'salt');
    record('Salt carts', 43, 68, 40, 12);
  }
  if (phase === 6) {
    for (let i = 0; i < 4; i++) oval(27 + i * 5, 81, 2, 1, 'aqua');
  }
  if (phase === 7) {
    for (let i = 0; i < 4; i++) {
      line(181 + i * 8, 78, 181 + i * 8, 82, 'earth');
      row(180 + i * 8, 78, 3, 'chalk');
    }
    row(179, 82, 29, 'gold');
  }
}
export function paintContractRoom(plot, phase, actor, take, player = 0) {
  const g = chisels(studio(plot, 'market', take));
  hall(g);
  function stand(id, dir, x, y, name) {
    g.oval(x + 8, y + 23, 10, 2, 'earth');
    actor(id, dir, x, y);
    g.record(name, x, y, 16, 24);
  }
  stand(97, 0, 117, 22, 'Rim');
  if (phase === 0 || phase === 3 || phase >= 5) stand(99, 2, 56, 32, 'Tahir');
  if (phase === 1 || phase === 3 || phase === 5) stand(94, 1, 140, 22, 'Fadila');
  if (phase === 2 || phase >= 4) stand(98, 1, 176, 36, 'Suhayl');
  if (phase === 4 || phase >= 6) stand(100, 2, 80, 22, 'Naim');
  furniture(g, phase);
  storage(g, phase);
  stand(player, 3, 113, 63, 'You');
}

// The table turns into a felt counting board. The cart wheels meet the
// same line even when one of the carriers uses a longer bed.
function felt(g, pale = false) {
  const { r, row, dot, rnd } = g;
  r(0, 0, 240, 88, 'night');
  for (let x = -8; x < 240; x += 27) {
    r(x, 0, 26, 88, 'earth');
    r(x + 1, 0, 24, 88, 'burnt');
    r(x + 2, 0, 1, 88, 'peach');
    for (let k = 0; k < 18; k++)
      r(x + 5 + rnd(18), rnd(87), 1, rnd(13) + 2, k % 4 ? 'earth' : 'clay');
  }
  const dark = pale ? 'earth' : 'forest',
    bright = pale ? 'sand' : 'pool',
    middle = pale ? 'chalk' : 'pine';
  r(10, 7, 222, 78, 'deep');
  r(8, 4, 222, 78, dark);
  r(9, 5, 220, 74, bright);
  r(11, 7, 216, 70, middle);
  for (const x of [13, 225])
    for (let y = 9; y < 78; y += 7) {
      row(x - 1, y + 1, 3, dark);
      r(x, y, 1, 3, dark);
      dot(x, y + 1, 'chalk');
    }
  for (const y of [9, 75]) for (let x = 18; x < 225; x += 6) row(x, y, 4, bright);
  for (let x = 10; x < 228; x += 4) r(x, 80, 1, 4, x % 8 === 2 ? middle : bright);
}
function wheel(g, u, y) {
  const { oval, line, dot } = g;
  oval(u, y - 6, 7, 7, 'night');
  oval(u, y - 6, 6, 6, 'earth');
  oval(u, y - 6, 4, 4, 'deep');
  for (let t = 0; t < 4; t++) {
    const a = (t * Math.PI) / 4;
    line(
      u - 5 * Math.cos(a),
      y - 6 - 5 * Math.sin(a),
      u + 5 * Math.cos(a),
      y - 6 + 5 * Math.sin(a),
      'clay'
    );
  }
  oval(u, y - 6, 2, 2, 'burnt');
  dot(u, y - 7, 'gold');
}
function saltBag(g, x, y, kind = 'salt') {
  const { oval, polygon, r, row, dot } = g;
  const [line, shade, lit, band] =
    kind === 'salt' ? ['bank', 'blue', 'frost', 'pool'] : ['earth', 'peach', 'chalk', 'warm'];
  oval(x, y - 5, 5, 7, line);
  oval(x, y - 6, 4, 6, shade);
  oval(x - 1, y - 7, 3, 5, lit);
  polygon(
    [
      [x - 3, y - 15],
      [x + 3, y - 15],
      [x + 1, y - 11],
      [x - 1, y - 11],
    ],
    lit
  );
  row(x - 2, y - 12, 5, 'deep');
  row(x - 1, y - 11, 4, 'burnt');
  r(x - 4, y - 6, 9, 2, band);
  row(x - 3, y - 6, 2, 'sand');
  dot(x + 1, y - 4, band);
}
function wagon(g, x, y, load, capacity = 4, kind = 'salt') {
  const { r, row, oval, dot, record } = g;
  const w = capacity * 11 + 4;
  oval(x + Math.floor(w / 2) + 3, y, Math.floor(w / 2) + 7, 3, 'forest');
  r(x - 1, y - 16, w + 2, 7, 'deep');
  r(x + 1, y - 14, w - 2, 4, 'earth');
  r(x + w - 2, y - 12, 12, 3, 'deep');
  row(x + w - 1, y - 12, 11, 'sand');
  r(x + w + 8, y - 14, 3, 6, 'earth');
  row(x + w + 8, y - 14, 3, 'peach');
  for (let k = 0; k < load; k++) saltBag(g, x + 7 + k * 11, y - 16, kind);
  r(x - 1, y - 18, w + 1, 8, 'deep');
  r(x, y - 17, w - 2, 6, 'clay');
  row(x, y - 17, w - 2, 'sand');
  row(x, y - 14, w - 2, 'earth');
  for (let u = 0; u <= capacity; u++) {
    r(x + u * 11, y - 20, 3, 10, 'earth');
    r(x + u * 11, y - 20, 1, 9, 'peach');
    dot(x + u * 11 + 1, y - 16, 'chalk');
  }
  wheel(g, x + 8, y - 1);
  wheel(g, x + w - 10, y - 1);
  record('Cart with ' + load + ' of ' + capacity + ' places filled', x - 1, y - 31, w + 12, 33);
}
function pebbles(g, pos) {
  const { oval, row, r, dot, record } = g;
  wagon(g, 23, 38, 4, 4, 'grain');
  wagon(g, 23, 71, 4, 4, 'grain');
  r(89, 15, 3, 56, 'bank');
  r(89, 15, 1, 56, 'aqua');
  for (let j = 0; j < 4; j++) {
    const x = 123 + 57 * (j % 2),
      y = 33 + 31 * Math.floor(j / 2);
    if (pos === 0) {
      wagon(g, x - 18, y + 3, 0, 3);
      continue;
    }
    if (pos === 2) {
      saltBag(g, x, y);
      continue;
    }
    oval(x + 2, y, 12, 3, 'forest');
    oval(x, y - 5, 10, 7, 'night');
    oval(x, y - 6, 9, 6, 'lake');
    oval(x - 2, y - 8, 6, 4, 'blue');
    row(x - 6, y - 10, 6, 'spray');
    dot(x + 1, y - 11, 'white');
    record('One counting stone', x - 10, y - 13, 21, 13);
  }
}
function sheet(g, x, y, w, h, n = 5) {
  const { r, row, rnd, dot } = g;
  r(x + 3, y + 3, w, h, 'earth');
  r(x, y, w, h, 'sand');
  r(x + 1, y + 1, w - 3, h - 4, 'paper');
  row(x + 1, y + 1, w - 3, 'white');
  for (let j = 0; j < n; j++) {
    const k = 5 + j * 6;
    for (let a = w - 7; a > 11; ) {
      const span = 4 + rnd(6);
      row(x + a - span, y + k, span, j ? 'clay' : 'lake');
      if (rnd(2)) dot(x + a - 2, y + k - 1, 'earth');
      a -= span + 2 + rnd(5);
    }
  }
}
function ring(g, x, y, pressed) {
  const { oval, row, line, dot } = g;
  oval(x + 2, y + 3, 14, 10, 'berry');
  oval(x, y, 14, 11, 'red');
  oval(x - 2, y - 2, 11, 8, 'clay');
  row(x - 7, y - 8, 8, 'pink');
  dot(x - 10, y - 6, 'paper');
  if (!pressed) return;
  oval(x, y, 10, 8, 'berry');
  oval(x, y, 9, 7, 'red');
  for (let i of [-1, 1]) {
    line(x - 6, y, x, y + 5 * i, 'berry', 2);
    line(x, y + 5 * i, x + 6, y, 'berry', 2);
    line(x - 6, y - 1, x, y - 1 + 5 * i, 'pink');
    line(x, y - 1 + 5 * i, x + 6, y - 1, 'pink');
  }
  dot(x, y, 'gold');
}
function seal(g, pos) {
  const { r, row, oval, line, dot, record } = g;
  sheet(g, 32, 16, 124, 54, 5);
  const x = pos === 1 ? 120 : 178,
    y = 53;
  if (pos === 0) ring(g, 122, y, true);
  if (pos === 1) ring(g, x, y, false);
  if (pos === 2) ring(g, 196, 55, false);
  if (pos !== 1) {
    oval(177, 27, 17, 10, 'earth');
    oval(176, 25, 17, 10, 'deep');
    oval(176, 24, 14, 8, 'peach');
    oval(176, 24, 12, 7, 'gold');
    oval(176, 24, 9, 5, 'ink');
    for (let u = 162; u < 191; u += 6) dot(u, 31, 'sand');
    for (const i of [1, -1]) {
      line(169, 24, 176, 24 + 4 * i, 'gold');
      line(176, 24 + 4 * i, 183, 24, 'gold');
    }
    dot(176, 24, 'chalk');
  } else {
    oval(x, y, 14, 8, 'night');
    oval(x, y - 3, 14, 7, 'earth');
    oval(x, y - 4, 12, 5, 'gold');
    r(x - 5, y - 23, 10, 19, 'deep');
    r(x - 4, y - 23, 7, 19, 'burnt');
    r(x - 3, y - 23, 2, 18, 'peach');
    oval(x, y - 24, 12, 10, 'deep');
    oval(x - 1, y - 25, 10, 8, 'earth');
    oval(x - 4, y - 28, 4, 4, 'clay');
    row(x - 6, y - 30, 4, 'chalk');
  }
  for (let j = 0; j < 2; j++) {
    const a = 51 + 18 * j;
    oval(a, 56, 7, 6, 'earth');
    oval(a - 1, 55, 6, 5, 'lake');
    row(a - 4, 53, 4, 'aqua');
  }
  record('The two stones holding down the paper', 43, 49, 33, 14);
  record(
    pos === 0 ? 'Seal in the wax' : pos === 1 ? 'Stamp on the letter' : 'Wax still on the board',
    pos === 2 ? 181 : 104,
    39,
    30,
    27
  );
}
function yard(g, pos) {
  const { r, row, rnd, sky, rampart, polygon, dot } = g;
  sky(23);
  rampart(24, 'far', 'peach', 'rock', 'gold');
  r(0, 24, 240, 64, 'sand');
  r(0, 24, 240, 4, 'earth');
  row(0, 28, 240, 'peach');
  for (let i = 0; i < 160; i++) row(rnd(240), 29 + rnd(59), 1 + rnd(5), i % 3 ? 'peach' : 'chalk');
  for (let i = 0; i < 4; i++) {
    const x = 5 + 119 * (i % 2),
      y = 42 + 39 * Math.floor(i / 2);
    polygon(
      [
        [x, y - 3],
        [x + 108, y - 3],
        [x + 111, y + 3],
        [x + 4, y + 3],
      ],
      'burnt'
    );
    row(x - 2, y + 3, 112, 'chalk');
    row(x - 2, y + 4, 112, 'earth');
    for (let k = 0; k < 4; k++) {
      r(x + 79 + k * 6, y - 2, 4, 4, i ? 'earth' : 'clay');
      dot(x + 80 + k * 6, y - 2, 'gold');
    }
    wagon(g, x + 10, y - 1, pos === 0 ? 1 : pos === 1 ? 4 : i ? 0 : 4);
  }
}

function stub(g, pos) {
  const { r, row, dot, record } = g;
  // Each leaf and its receipt have a running prick through both edges.
  const boundary = 116;
  sheet(g, 28, 17, 85, 52, 6);
  for (let j = 0; j < 52; j++) {
    const v = j + 17;
    const q = j < 9 ? 0 : j < 14 ? 4 : j < 31 ? 1 : j < 42 ? 6 : 0;
    row(boundary - 6, v, 6 + q, 'paper');
    dot(boundary + q - 1, v, 'sand');
  }
  const pattern = [
    [2, 1, 0],
    [1, 2, 0],
    [0, 1, 2],
  ][pos];
  const cuts = [20, 37, 54];
  for (let j = 0; j < 52; j++) {
    const v = j + 17;
    const q = j < 9 ? 0 : j < 14 ? 4 : j < 31 ? 1 : j < 42 ? 6 : 0;
    row(boundary + q + 3, v, 92 - q, 'paper');
    dot(boundary + q + 3, v, 'chalk');
  }
  for (let k = 0; k < 3; k++) {
    const y = cuts[k] + 3;
    const b = pattern[k];
    for (let i = 0; i < [1, 2, 3][k]; i++) {
      r(104, y + i * 3, 10, 2, 'lake');
      row(102, y + i * 3, 2, 'lake');
    }
    for (let i = 0; i < b + 1; i++) r(124, y + i * 3, 13, 2, 'lake');
  }
  // The matching ticket has one, two and three short lines at its edge.

  for (let k = 0; k < 4; k++) saltBag(g, 153 + 13 * k, 43);
  toy(g, 167, 62, 'bare');
  row(26, 71, 89, 'sand');
  row(120, 71, 92, 'sand');
  record('Warehouse counterfoil', 28, 17, 86, 53);
  record('Carrier’s slip', 119, 17, 92, 53);
}
function sizes(g, pos) {
  const { r, row, sky, rampart, oval, record, plant, dot } = g;
  sky(30);
  rampart(29, 'far', 'peach', 'rock', 'gold');
  r(0, 27, 240, 61, 'sand');
  r(0, 29, 240, 3, 'burnt');
  row(0, 27, 240, 'paper');
  for (let x = 0; x < 240; x += 9) {
    r(x, 32, 4, 2, 'peach');
    dot(x + 1, 33, 'earth');
  }
  for (let x of [5, 109, 223]) {
    plant(x, 47, 15);
    r(x - 4, 44, 9, 7, 'clay');
    row(x - 5, 44, 11, 'red');
    row(x - 3, 48, 7, 'sand');
  }
  for (const [k, x] of [19, 132].entries()) {
    const cap = [
      [4, 4],
      [4, 6],
      [6, 4],
    ][pos][k];
    const u = x + Math.round((66 - cap * 11) / 2);
    oval(x + 37, 66, 46, 7, 'peach');
    wagon(g, u, 61, cap, cap);
    r(u + 1, 71, cap * 11 + 3, 6, 'deep');
    r(u + 2, 72, cap * 11, 4, 'earth');
    row(u + 1, 71, cap * 11 + 3, 'chalk');
    for (let i = 0; i <= cap; i++) {
      r(u + 1 + 11 * i, 72, 2, 4, 'sand');
      if (i < cap) row(u + 5 + 11 * i, 73, 5, 'peach');
    }
    record(k ? 'Farm measure' : 'Market measure', u, 71, cap * 11 + 3, 6);
  }
}
function account(g, pos) {
  const { r, row, oval, dot, record } = g;
  sheet(g, 26, 14, 188, 54, 0);
  for (let i = 0; i < 4; i++) {
    const u = 31 + i * 45;
    const marked = i < [1, 4, 3][pos];
    r(u, 19, 41, 40, 'sand');
    r(u + 1, 20, 39, 38, 'chalk');
    row(u + 1, 21, 39, 'peach');
    for (let j = 0; j < 4; j++) {
      const x = u + 12 + (j % 2) * 17,
        y = 38 + 18 * Math.floor(j / 2);
      saltBag(g, x, y);
    }
    if (marked) {
      r(u + 1, 37, 39, 6, 'bank');
      r(u + 2, 38, 37, 3, 'blue');
      row(u + 2, 38, 37, 'aqua');
      oval(u + 20, 39, 6, 5, 'red');
      oval(u + 20, 39, 4, 3, 'clay');
      dot(u + 19, 38, 'paper');
    }
    record(marked ? 'Receipt attached' : 'Open order', u, 19, 41, 40);
  }
}
export function paintContract(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  if (part === 2) return yard(g, pos);
  if (part === 4) return sizes(g, pos);
  felt(g, part === 1);
  if (part === 0) return pebbles(g, pos);
  if (part === 1) return seal(g, pos);
  if (part === 3) return stub(g, pos);
  return account(g, pos);
}

// Rim's ledger has a sewn pocket for each slip. The marks are also
// spelt out on the buttons so distinguishing colours is never necessary.
export function paintPockets(plot, choices, selected, take) {
  const g = chisels(studio(plot, 'market', take));
  const { r, row, oval, line, polygon, dot, record } = g;
  felt(g);
  for (let i = 0; i < 4; i++) {
    const x = 181 - i * 47;
    const chosen = selected === i;
    const st = choices[i],
      high = st === 1;
    const y = chosen ? 14 : 19;
    const hide = st === 0;
    r(x + 1, 33, 40, 37, 'night');
    r(x - 1, 31, 40, 37, 'earth');
    r(x, 32, 37, 34, 'burnt');
    row(x, 31, 38, 'sand');
    if (chosen) {
      polygon(
        [
          [x + 13, 6],
          [x + 24, 6],
          [x + 19, 13],
        ],
        'gold'
      );
      row(x + 15, 7, 7, 'white');
    }
    const top = hide ? y + 8 : y;
    sheet(g, x + 3, top, 32, 36, 3);
    for (let n = 0; n <= i; n++) {
      const a = x + 18 + 6 * n - 3 * i;
      oval(a, top + 4, 2, 2, 'bank');
      dot(a, top + 4, 'aqua');
    }
    if (high) {
      r(x + 19, top + 7, 9, 22, 'red');
      r(x + 20, top + 8, 3, 21, 'pink');
      r(x + 25, top + 8, 1, 21, 'sand');
    }
    polygon(
      [
        [x - 1, 36],
        [x + 18, 45],
        [x + 38, 36],
        [x + 38, 66],
        [x - 1, 66],
      ],
      'earth'
    );
    polygon(
      [
        [x, 38],
        [x + 18, 47],
        [x + 36, 38],
        [x + 36, 65],
        [x, 65],
      ],
      chosen ? 'peach' : 'clay'
    );
    for (let j = 0; j < 9; j++) {
      row(x + 1 + 2 * j, 39 + j, 2, 'chalk');
      row(x + 34 - j * 2, 39 + j, 2, 'sand');
    }
    for (let j = 0; j < 9; j++) row(x + 1 + 4 * j, 63, 2, 'sand');
    for (let j = 0; j < 6; j++) {
      dot(x + 1, 42 + 3 * j, 'chalk');
      dot(x + 35, 42 + 3 * j, 'sand');
    }
    if (high) ring(g, x + 18, 50, true);
    if (hide) {
      line(x + 9, 54, x + 27, 54, 'deep', 2);
      row(x + 11, 53, 17, 'chalk');
    }
    if (!high && !hide) {
      oval(x + 18, 55, 4, 4, 'earth');
      oval(x + 18, 55, 3, 3, 'sand');
      dot(x + 17, 53, 'paper');
      dot(x + 18, 55, 'deep');
    }
    record(
      (chosen ? 'Current · ' : '') +
        (high ? 'Recorded' : hide ? 'Set aside' : 'To read') +
        ' · ' +
        (i + 1),
      x - 1,
      top,
      41,
      70 - top
    );
  }
}
