import { inks } from './pixels.js';
const {
  ink,
  glint,
  edge,
  oak,
  sand,
  cream,
  gold,
  ochre,
  leaf,
  green,
  sea,
  air,
  water,
  jade,
  pine,
  blush,
  rust,
  red,
  violet,
  shade,
  linen,
} = inks;
const petals = {
  Rose: red,
  Lavender: violet,
  Herb: green,
  Clover: cream,
  Wildflower: blush,
  Sunflower: gold,
  Orchard: rust,
};
const panes = '#9be8e034',
  glass = '#d5fdf999',
  bright = '#caffd64d',
  dry = '#d4523d66';
function stream(t, across) {
  const { r, dot } = t;
  function mark(x, y, w, h, c) {
    if (across) r(x, 44 + y, w, h, c);
    else r(43 + y, x, h, w, c);
  }
  mark(0, 0, 48, 6, edge);
  mark(0, 0, 48, 1, linen);
  mark(0, 1, 48, 4, jade);
  mark(0, 2, 48, 2, water);
  for (let x = 4; x < 48; x += 13) {
    mark(x, 2, 5, 1, glint);
    mark(x + 4, 3, 5, 1, sea);
    mark(x, 0, 1, 1, oak);
  }
  if (!across) {
    mark(48, 0, 4, 6, edge);
    mark(48, 1, 4, 4, sea);
    mark(48, 2, 4, 2, air);
    dot(45, 51, glint);
  }
}
function coldFrame(t) {
  const { r, line } = t;
  r(3, 5, 42, 39, panes);
  for (const x of [3, 43]) {
    r(x, 7, 2, 35, pine);
    r(x, 8, 1, 31, air);
  }
  r(3, 5, 42, 3, jade);
  r(4, 5, 40, 1, glint);
  r(4, 14, 40, 1, glass);
  for (const x of [6, 19, 32]) {
    line(x, 13, x + 6, 7, glint);
    line(x + 3, 13, x + 9, 7, glass);
  }
  r(23, 6, 2, 9, jade);
}
function trellis(t, cell) {
  const { box, r, line, dot, oval } = t;
  for (const x of [8, 38]) {
    box(x, 22, 3, 20, ochre);
    r(x, 30, 3, 2, edge);
  }
  line(9, 25, 39, 25, oak);
  line(9, 34, 39, 34, sand);
  for (const x of [14, 30]) {
    line(23, 36, x, 27, pine);
    oval(x + 1, 27, 5, 3, leaf);
    oval(x, 26, 4, 2, green);
    if (cell.output) {
      oval(x, 27, 2, 2, ink);
      oval(x, 26, 2, 2, gold);
      dot(x - 1, 25, glint);
    }
  }
}
function colony(t, state, cell) {
  const { r, box, oval, gem, dot, line } = t;
  const hue = petals[state.nectar] || glint;
  for (const x of [7, 36]) {
    line(x + 2, 35, x + 2, 43, pine);
    oval(x, 38, 2, 1, leaf);
    oval(x + 4, 40, 2, 1, green);
    gem(x + 2, 35, hue);
    dot(x + 2, 35, cream);
  }
  box(17, 12, 14, 12, older(cell) ? gold : ochre);
  oval(24, 17, 4, 4, ink);
  oval(24, 17, 3, 3, hue);
  gem(24, 17, glint);
  for (let n = 0; n < 4; n++) {
    r(13 + n * 6, 27, 4, 4, edge);
    r(14 + n * 6, 28, 2, 2, n < (cell.output || 0) ? gold : oak);
  }
}
const older = (cell) => cell.output > 0;
function gate(t, vertical) {
  const { r, line, box, dot } = t;
  for (const x of [8, 31]) {
    box(x, 17, 9, 25, sand);
    r(x + 2, 18, 1, 20, oak);
    r(x + 5, 19, 1, 21, ochre);
    if (!vertical) {
      r(x, 24, 9, 10, jade);
      r(x, 25, 9, 8, water);
      r(x + 2, 26, 5, 1, glint);
    }
    dot(x + 3, 18, ink);
  }
  r(17, 34, 14, 9, jade);
  r(19, 35, 10, 9, water);
  for (const y of [36, 39]) r(21, y, 4, 1, glint);
  if (vertical) {
    r(22, 0, 4, 14, sea);
    r(23, 0, 2, 14, air);
    r(18, 43, 28, 5, jade);
    r(19, 44, 26, 3, water);
  }
  box(14, 8, 20, 15, edge);
  box(15, 8, 18, 12, jade);
  if (vertical) {
    r(23, 10, 2, 8, cream);
    line(20, 14, 23, 17, glint);
    line(24, 17, 27, 14, glint);
  } else {
    r(18, 13, 12, 2, glint);
    line(26, 10, 29, 13, glint);
    line(26, 17, 29, 14, glint);
  }
}
function nursery(t, vertical) {
  const { r, box, line, dot, gem } = t;
  for (const x of [5, 35]) {
    box(x, 34, 8, 8, rust);
    r(x + 1, 34, 6, 2, sand);
    t.sprig(x + 3, 34, 5);
    gem(x + 3, 27, blush);
  }
  box(16, 5, 16, 5, oak);
  for (const x of [20, 24, 28]) r(x, 6, 1, 3, sand);
  for (const x of [6, 34]) {
    line(x, 20, x + 7, 13, glint);
    line(x + 5, 19, x + 8, 16, water);
  }
  r(15, 41, 18, 3, edge);
  r(16, 41, 16, 1, cream);
  box(19, 17, 10, 8, pine);
  if (vertical) {
    r(23, 18, 2, 6, cream);
    dot(22, 19, cream);
    dot(25, 22, cream);
  } else {
    r(21, 20, 6, 2, cream);
    dot(22, 19, cream);
    dot(25, 22, cream);
  }
}
export function details(t, cell, state) {
  const { r, line, box, gem } = t;
  if (state.row) stream(t, true);
  if (state.column) stream(t, false);
  if (!cell) return;
  if (cell.crop) {
    if (state.protectedBed) coldFrame(t);
    if (cell.mulch) for (let n = 0; n < 7; n++) line(6 + n * 5, 40, 9 + n * 5, 39, linen);
    if (cell.bonus) {
      box(6, 33, 8, 8, edge);
      gem(10, 37, gold);
    }
    if (cell.screen) {
      r(6, 15, 36, 1, sand);
      r(8, 14, 1, 25, sand);
      r(40, 14, 1, 25, sand);
      for (let j = 0; j < 6; j++) r(10 + 5 * j, 16, 1, 22, glass);
    }
  }
  if (cell.item === 'Orchard' && cell.trellis) trellis(t, cell);
  if (cell.item === 'Hive') colony(t, state, cell);
  if (cell.item === 'Irrigation') gate(t, cell.axis === 'column');
  if (cell.item === 'Greenhouse') nursery(t, cell.axis !== 'row');
}
export function coverage(t, cell, view, report) {
  if (!view || view === 'Plots') return;
  const { r, box, line, oval, dot } = t;
  const yes = report.covered;
  if (!yes && !cell?.crop) {
    r(0, 0, 48, 52, shade);
    return;
  }
  const x = 7,
    y = 7,
    c = yes ? bright : dry;
  r(0, 0, 48, 52, c);
  box(1, 1, 13, 13, yes ? pine : red);
  if (!yes) {
    r(7, 3, 2, 6, cream);
    r(7, 10, 2, 2, cream);
  } else if (view === 'Water') {
    oval(x, y + 1, 3, 3, air);
    r(x, y - 3, 1, 4, water);
    dot(x - 1, y + 1, glint);
  } else if (view === 'Glass') {
    line(x - 4, y, x, y - 4, cream);
    line(x, y - 4, x + 4, y, cream);
    r(x - 3, y, 7, 4, water);
    r(x - 2, y + 1, 2, 2, glint);
  } else if (view === 'Bees') {
    oval(x - 1, y - 2, 1, 2, cream);
    oval(x + 2, y - 2, 1, 2, cream);
    r(x - 3, y, 7, 3, ink);
    r(x - 1, y, 2, 3, gold);
    dot(x + 2, y, gold);
  } else {
    line(x - 3, y, x - 1, y + 2, glint);
    line(x - 1, y + 2, x + 4, y - 3, glint);
  }
}
