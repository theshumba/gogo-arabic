// Two views of the same yard. Pin each clue in the original plan before rotating it.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function paper(g) {
  const { r, row } = g;
  r(0, 0, 240, 88, 'deep');
  for (let j = 0; j < 8; j++) {
    const y = j * 12;
    r(0, y, 240, 11, 'earth');
    row(0, y, 240, 'clay');
    g.strata(0, y, 240, 10, 'burnt', 'deep', 83);
  }
  for (const x of [0, 232]) {
    r(x, 0, 8, 88, 'pine');
    r(x + 2, 0, 3, 88, 'lake');
    for (let y = 0; y < 88; y += 8) g.oval(x + 3, y, 2, 2, 'gold');
  }
}
function yard(g, cx, turn, recent) {
  const { r, row, oval, line, record } = g;
  const to = (a, b) => [cx + [a, -b, -a][turn], 44 + [b, a, -b][turn]];
  r(cx - 52, 3, 106, 83, 'night');
  r(cx - 53, 1, 106, 83, recent ? 'chalk' : 'peach');
  r(cx - 51, 2, 102, 80, recent ? 'white' : 'paper');
  r(cx - 46, 8, 92, 72, 'burnt');
  r(cx - 44, 10, 88, 68, 'sand');
  r(cx - 43, 11, 86, 66, 'chalk');
  g.strata(cx - 41, 12, 82, 63, 'paper', 'sand', 144);
  for (const y of [4, 78])
    for (const x of [cx - 49, cx + 48]) {
      r(x - 1, y - 2, 4, 5, 'red');
      r(x, y - 1, 2, 2, 'gold');
    }
  for (const u of [-1, 1]) {
    const [x, y] = to(0, u * 33);
    r(
      x - (turn === 1 ? 2 : 10),
      y - (turn === 1 ? 10 : 3),
      turn === 1 ? 5 : 21,
      turn === 1 ? 21 : 6,
      'earth'
    );
    r(
      x - (turn === 1 ? 1 : 9),
      y - (turn === 1 ? 9 : 2),
      turn === 1 ? 3 : 19,
      turn === 1 ? 19 : 4,
      'clay'
    );
  }
  // Key above the kitchen.
  {
    const [x, y] = to(0, turn === 1 ? 27 : 25);
    line(x - 1, y, x + 9, y, 'deep', 4);
    line(x - 1, y - 1, x + 8, y - 1, 'gold');
    oval(x - 5, y, 6, 6, 'deep');
    oval(x - 5, y, 5, 5, 'gold');
    oval(x - 5, y, 3, 3, 'deep');
    oval(x - 5, y, 2, 2, 'chalk');
    for (const i of [4, 8]) {
      r(x + i - 1, y, 3, 5, 'deep');
      r(x + i, y, 1, 4, 'gold');
    }
    record('Key on ' + (recent ? 'the street view' : 'the older plan'), x - 11, y - 6, 21, 12);
  }
  // Blue frame and ladder on opposite walls.
  {
    const [x, y] = to(turn === 1 ? -31 : -36, 0);
    r(x - 7, y - 8, 15, 17, 'ink');
    r(x - 6, y - 7, 13, 14, 'bank');
    for (const d of [-5, 1]) {
      r(x + d, y - 6, 5, 12, 'pool');
      r(x + d, y - 5, 4, 4, 'aqua');
      r(x + d, y + 1, 4, 4, 'blue');
    }
    row(x - 8, y + 7, 17, 'lake');
  }
  {
    const [x, y] = to(turn === 1 ? 29 : 36, 0);
    if (turn === 1) {
      for (const d of [-4, 4]) {
        r(x - 12, y + d - 1, 25, 3, 'earth');
        row(x - 12, y + d, 24, 'peach');
      }
      for (let k = -9; k < 12; k += 5) {
        r(x + k, y - 4, 2, 9, 'deep');
        r(x + k, y - 4, 1, 9, 'burnt');
      }
    } else {
      for (const d of [-4, 4]) {
        r(x + d - 1, y - 12, 3, 25, 'earth');
        r(x + d, y - 12, 1, 24, 'peach');
      }
      for (let k = -9; k < 12; k += 5) {
        r(x - 4, y + k, 9, 2, 'deep');
        row(x - 4, y + k, 9, 'burnt');
      }
    }
  }
  for (const d of [-1, 1]) {
    const [x, y] = to(d * (turn === 1 ? 12 : 20), 0);
    oval(x, y, 10, 11, 'pine');
    oval(x, y - 1, 9, 10, 'cedar');
    for (const [xx, yy] of [
      [-5, 2],
      [1, -6],
      [5, 3],
    ]) {
      oval(x + xx, y + yy, 5, 4, 'leaf');
      oval(x + xx - 1, y + yy - 1, 3, 2, 'pear');
      if (d === 1) {
        oval(x + xx, y + yy + 1, 2, 2, 'berry');
        row(x + xx - 1, y + yy, 3, 'pink');
      }
    }
  }
  const [x, y] = to(turn === 1 ? -12 : -20, 17);
  oval(x, y, 8, 7, 'deep');
  oval(x, y, 7, 6, recent ? 'clay' : 'red');
  oval(x, y, 5, 4, recent ? 'night' : 'chalk');
  if (recent) {
    for (let i = -3; i <= 3; i += 6) row(x + i - 1, y - 5, 3, 'gold');
    row(x - 3, y + 5, 5, 'peach');
  } else {
    oval(x, y, 1, 1, 'berry');
  }
  record(recent ? 'Well on the new sheet' : 'Ink circle on the old sheet', x - 8, y - 7, 17, 15);
}
function account(g, pos) {
  const { r, oval, row, line, record } = g;
  r(10, 2, 220, 82, 'ink');
  r(11, 3, 218, 80, 'pine');
  r(14, 5, 212, 75, 'forest');
  for (let x = 14; x < 220; x += 8) {
    row(x, 6, 4, 'blue');
    row(x, 78, 4, 'pool');
  }
  const count = [3, 8, 5][pos];
  const token = (x, y, pay) => {
    oval(x, y + 1, 8, 8, 'deep');
    oval(x, y, 7, 7, pay === 'paid' ? 'bank' : pay ? 'saffron' : 'earth');
    oval(x, y - 1, 6, 6, pay === 'paid' ? 'ink' : pay ? 'gold' : 'burnt');
    if (pay === 'paid') oval(x, y - 1, 3, 3, 'bank');
    else if (pay) {
      oval(x, y - 1, 4, 4, 'peach');
      oval(x, y - 2, 3, 3, 'gold');
      row(x - 3, y - 6, 6, 'white');
      row(x - 1, y - 3, 3, 'paper');
    } else {
      row(x - 3, y + 4, 7, 'clay');
    }
  };
  r(9, 24, 222, 5, 'deep');
  r(9, 24, 222, 2, 'peach');
  for (let j = 0; j < 4; j++) {
    const x = 42 + j * 52;
    r(x - 23, 10, 46, 34, 'night');
    r(x - 22, 11, 44, 31, 'clay');
    r(x - 20, 12, 40, 27, 'sand');
    row(x - 20, 12, 40, 'paper');
    for (const k of [-3, 3]) {
      oval(x + k, 16, 2, 2, 'deep');
    }
    r(x - 3, 14, 7, 3, 'burnt');
    row(x - 3, 14, 7, 'gold');
    for (const k of [0, 1]) {
      const i = j * 2 + k;
      token(x - 10 + k * 20, 28, i < 3 ? 'paid' : i - 3 < count);
    }
  }
  record('Three ink marks and five spaces across four tokens', 19, 10, 202, 34);
  for (let j = 0; j < 3; j++) {
    const x = 47 + j * 73;
    line(x - 26, 47, x - 26, 56, 'sand');
    row(x - 27, 46, 3, 'gold');
    g.polygon(
      [
        [x + 1, 59],
        [x + 16, 49],
        [x + 13, 60],
        [x + 16, 71],
      ],
      'aqua'
    );
    oval(x - 10, 60, 17, 9, 'bank');
    oval(x - 10, 59, 16, 8, 'blue');
    oval(x - 14, 57, 10, 4, 'aqua');
    for (let k = 0; k < 3; k++) line(x - 10 + k * 4, 55, x - 13 + k * 4, 63, 'pool', 2);
    line(x - 13, 65, x - 3, 64, 'spray', 2);
    token(x + 24, 60, count > 5 + j);
  }
  record('The girls’ drawings of three fish', 18, 47, 202, 26);
}
export function paintDryWell(plot, part, pos, take) {
  const g = chisels(studio(plot, 'farm', take));
  paper(g);
  if (part) account(g, pos);
  else {
    yard(g, 64, pos, false);
    yard(g, 176, 2, true);
  }
}
