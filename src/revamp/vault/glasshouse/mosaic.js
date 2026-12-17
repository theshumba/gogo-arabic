import { add, bells, hub } from './floor.js';
import { xy } from './sunroom.js';
import { phase } from './round.js';

function water(g, floor, n, x, y, t) {
  const { r, row, dot, line } = g;
  r(x - 10, y - 10, 20, 20, 'lake');
  r(x - 10, y - 9, 20, 17, 'pool');
  const empty = (a, b) => !'wp'.includes(floor[add(n, a, b)]);
  if (empty(0, -1)) {
    r(x - 10, y - 10, 20, 4, 'ink');
    r(x - 10, y - 9, 20, 2, 'bank');
    row(x - 10, y - 6, 20, 'blue');
  }
  if (empty(-1, 0)) {
    r(x - 10, y - 10, 3, 20, 'bank');
    r(x - 7, y - 9, 1, 19, 'blue');
  }
  if (empty(1, 0)) r(x + 8, y - 10, 2, 20, 'bank');
  if (empty(0, 1)) {
    row(x - 10, y + 9, 20, 'beamShade');
    row(x - 8, y + 8, 16, 'blue');
  }
  for (let k = 0; k < 3; k++) {
    const a = x - 6 + ((n * 11 + k * 7 + Math.floor(t / 4)) % 9),
      b = y - 4 + k * 5;
    row(a, b, 3 + ((n + k) % 3), k === 1 ? 'blue' : 'aqua');
    dot(a - 2, b + 1, 'blue');
  }
  if (floor[n] === 'p') {
    g.oval(x, y + 2, 6, 4, 'bank');
    r(x - 4, y - 6, 9, 11, 'ink');
    r(x - 3, y - 5, 7, 9, 'burnt');
    r(x - 3, y - 5, 2, 9, 'gold');
    r(x - 5, y - 8, 11, 5, 'ink');
    r(x - 4, y - 7, 9, 3, 'sand');
    row(x - 4, y - 7, 8, 'chalk');
    line(x, y - 3, x - 2, y, 'gold');
    row(x - 2, y, 4, 'gold');
    line(x + 1, y, x, y + 2, 'paper');
  }
}
function leaf(g, x, y, n) {
  const { r, line, dot } = g;
  r(x - 10, y - 10, 20, 20, 'forest');
  r(x - 9, y - 9, 18, 18, 'cedar');
  for (let i = 0; i < 12; i++) {
    const a = x - 7 + (i % 4) * 4,
      b = y + 2 + Math.floor(i / 4) * 4;
    const s = (n + i) % 2 ? 1 : -1;
    const h = b - 5 - ((i * n + 2) % 6);
    line(a, b - 1, a + s * 2, h, 'leafDark', 2);
    line(a, b - 2, a + s * 2, h - 1, 'leafLight');
    line(a, b - 2, a - s, h - 2, i % 3 ? 'pear' : 'gold');
    dot(a - s, h - 2, 'lime');
  }
}
function pillar(g, x, y, fence) {
  const { r, row, oval, dot } = g;
  const h = fence ? 9 : 19,
    b = y + 8 - h;
  oval(x, y + 7, 10, 3, 'groove');
  r(x - 9, b, 18, h, 'ink');
  r(x - 8, b + 1, 16, h - 2, 'earth');
  r(x - 7, b + 1, 12, h - 3, 'burnt');
  if (!fence) {
    r(x - 5, b + 1, 3, h - 2, 'clay');
    row(x - 7, y + 4, 14, 'peach');
    oval(x, b + 9, 4, 4, 'deep');
    oval(x, b + 9, 2, 2, 'gold');
    dot(x, b + 8, 'paper');
  }
  r(x - 10, b - 2, 20, 6, 'ink');
  r(x - 9, b - 1, 18, 4, 'sand');
  row(x - 8, b - 1, 16, 'paper');
  row(x - 9, b + 2, 18, 'clay');
  if (fence) for (let j = 0; j < 5; j++) r(x - 8 + j * 4, b + 3, 2, 4, 'night');
}
function fresh(g, x, y) {
  const { r, oval, line, row, dot } = g;
  oval(x, y + 4, 9, 5, 'ink');
  oval(x, y + 3, 8, 4, 'sand');
  oval(x, y + 2, 7, 3, 'chalk');
  oval(x, y + 2, 6, 2, 'blue');
  line(x - 4, y - 2, x, y - 5, 'aqua');
  line(x + 4, y - 2, x, y - 5, 'ice');
  r(x - 1, y - 8, 3, 11, 'bank');
  r(x, y - 6, 1, 8, 'white');
  dot(x, y + 3, 'aqua');
  row(x - 3, y - 9, 7, 'pin');
  r(x - 1, y - 11, 3, 5, 'pin');
}
export function ground(g, r, t) {
  const { row, line, polygon, dot } = g;
  for (let n = 0; n < r.floor.length; n++) {
    const kind = r.floor[n];
    if (kind === '.' || kind === '#' || kind === ':') continue;
    const [x, y] = xy(n);
    if (kind === 'g') leaf(g, x, y, n);
    if (kind === 'p' || kind === 'w') water(g, r.floor, n, x, y, t);
    if (kind === '+') fresh(g, x, y);
    if (kind === 'i') {
      g.r(x - 10, y - 10, 20, 20, 'floe');
      g.r(x - 9, y - 9, 18, 17, 'ice');
      polygon(
        [
          [x - 9, y + 3],
          [x + 4, y - 9],
          [x + 9, y - 9],
          [x + 6, y + 2],
          [x + 1, y + 7],
          [x - 8, y + 7],
        ],
        'aqua'
      );
      line(x - 7, y + 3, x + 3, y - 7, 'wind', 2);
      line(x + 2, y + 6, x + 7, y + 1, 'wind');
      row(x - 8, y + 6, 5, 'spray');
      dot(x - 7, y - 6, 'white');
      dot(x - 6, y - 5, 'white');
    }
    if (kind === 't') {
      g.r(x - 10, y - 10, 20, 20, 'night');
      g.r(x - 9, y - 9, 18, 18, 'red');
      for (let k = 0; k < 3; k++) {
        const h = y - 5 + k * 5;
        line(x - 7, h, x - 3, h - 2, 'flame', 2);
        line(x - 3, h - 2, x + 2, h + 1, 'saffron', 2);
        line(x + 2, h + 1, x + 6, h - 1, 'gold', 2);
        dot(x - 4 + ((Math.floor(t / 6) + k) % 8), h, 'white');
      }
    }
    if (kind === '_') {
      g.r(x - 9, y - 9, 18, 18, 'base');
      for (let k = 0; k < 5; k++)
        row(x - 6 + ((n + k * 7) % 9), y - 6 + k * 3, 3, k % 2 ? 'groove' : 'earth');
    }
  }
}
export function brackets(g, n, tone = 'pin', scale = 9) {
  const [x, y] = xy(n);
  for (const u of [-1, 1])
    for (const v of [-1, 1]) {
      const a = x + u * scale,
        b = y + v * scale;
      g.line(a - 4 * u - 1, b - 1, a - 1, b - 1, 'ink', 3);
      g.line(a - 1, b - v * 4 - 1, a - 1, b - 1, 'ink', 3);
      g.line(a - u * 4, b, a, b, tone);
      g.line(a, b - v * 4, a, b, tone);
      g.dot(a, b, 'white');
    }
}
function bell(g, n, r, t) {
  const { r: rect, row, line, dot, oval } = g;
  const [x, y] = xy(n),
    rung = r.sounded.includes(n);
  const a = x + (rung ? Math.round(Math.sin(t / 3)) : 0);
  oval(x, y + 6, 9, 4, 'groove');
  for (const u of [-1, 1]) {
    const b = x + u * 8;
    rect(b - 1, y - 10, 3, 17, 'ink');
    rect(b, y - 9, 1, 15, 'burnt');
    row(b - 2, y + 5, 5, 'ink');
    row(b - 1, y + 5, 3, 'gold');
  }
  rect(x - 10, y - 11, 21, 4, 'ink');
  row(x - 9, y - 10, 19, 'peach');
  line(x, y - 9, a, y - 6, 'ink', 2);
  oval(a, y - 2, 6, 6, 'ink');
  rect(a - 6, y - 2, 13, 6, 'ink');
  oval(a, y - 2, 5, 5, rung ? 'blue' : 'saffron');
  rect(a - 5, y - 2, 11, 6, rung ? 'blue' : 'saffron');
  rect(a - 3, y - 4, 2, 7, rung ? 'aqua' : 'gold');
  dot(a - 3, y - 5, 'white');
  rect(a - 7, y + 3, 15, 3, 'ink');
  row(a - 6, y + 4, 13, rung ? 'aqua' : 'gold');
  oval(a, y + 6, 2, 2, 'ink');
  dot(a, y + 6, 'gold');
  if (rung) {
    line(x - 3, y - 2, x, y + 1, 'paper');
    line(x, y + 1, x + 4, y - 4, 'paper');
  }
  g.record('Bell ' + (bells.indexOf(n) + 1), x - 10, y - 11, 20, 21);
}
function wheel(g, r, t) {
  const [x, y] = xy(hub),
    opening = phase(r) === 'wheel',
    fixed = r.done === 'restored';
  const { r: rect, oval, line, row, dot } = g;
  oval(x, y + 5, 13, 7, 'groove');
  rect(x - 10, y - 9, 21, 18, 'ink');
  rect(x - 8, y - 8, 17, 16, 'burnt');
  const angle = (fixed ? 0.085 : r.stagger ? 0 : opening ? 0.045 : 0.012) * t;
  for (let k = 0; k < 8; k++) {
    const a = x + Math.round(11 * Math.cos(angle + (k * Math.PI) / 4)),
      b = y - 3 + Math.round(11 * Math.sin(angle + (k * Math.PI) / 4));
    rect(a - 2, b - 2, 5, 5, 'ink');
    rect(a - 1, b - 1, 3, 3, 'gold');
  }
  for (const [size, c] of [
    [11, 'ink'],
    [10, 'burnt'],
    [9, 'gold'],
    [8, 'earth'],
    [7, 'night'],
  ])
    oval(x, y - 3, size, size, c);
  for (let j = 0; j < 6; j++) {
    const a = x + Math.round(7 * Math.cos(angle + (j * Math.PI) / 3)),
      b = y - 3 + Math.round(7 * Math.sin(angle + (j * Math.PI) / 3));
    line(x, y - 3, a, b, opening ? 'aqua' : 'clay', 2);
    dot(a, b, 'chalk');
  }
  oval(x, y - 3, 4, 4, 'ink');
  oval(x, y - 3, 3, 3, opening ? 'blue' : 'saffron');
  dot(x - 1, y - 4, 'white');
  if (!opening)
    for (const a of [-6, 4]) {
      rect(x + a, y - 14, 4, 22, 'ink');
      rect(x + a + 1, y - 13, 2, 20, 'clay');
      row(x + a + 1, y - 10, 2, 'gold');
      row(x + a + 1, y + 4, 2, 'gold');
    }
  g.record('Shuttered wheel', x - 13, y - 16, 27, 26);
}
export function raised(g, r, t) {
  for (let n = 0; n < r.floor.length; n++) {
    const c = r.floor[n];
    if (c === '#' || c === ':') pillar(g, ...xy(n), c === ':');
  }
  for (const n of bells) bell(g, n, r, t);
  wheel(g, r, t);
  for (const n of r.pending) {
    brackets(g, n);
    const [x, y] = xy(n);
    g.record('Unrepaired floor', x - 10, y - 10, 20, 20);
  }
}
