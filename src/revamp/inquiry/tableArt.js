// Close-up work on Sadiqa's mat. Coordinates are source pixels on the 240 by 88 stage.
import { paintPromise } from './handshake.js';
import { paintCart } from './cart.js';
import { paintCord } from './cord.js';
import { paintDial } from './dial.js';
import { paintHem } from './hem.js';
import { paintDryWell } from './dryWell.js';
import { paintParcel } from './parcel.js';
import { paintRoses } from './roses.js';
import { paintPupil } from './pupil.js';
import { paintMaster } from './master.js';
import { paintDawnLoom } from './dawnLoom.js';
import { paintPan } from './pan.js';
import { paintPole } from './pole.js';
import { paintFare } from './fare.js';
import { paintThreshold } from './threshold.js';
import { paintSunThread } from './sunThread.js';
import { paintSixBells } from './sixBells.js';
import { paintFrame } from './emptyFrame.js';
import { paintWatch } from './nightWatch.js';
import { paintBlueCord } from './blueCord.js';
import { paintReaderSeat } from './readerSeat.js';
import { paintPastureBell } from './pastureBell.js';
import { paintOnionPans } from './onionPans.js';
import { paintWindPath } from './windPath.js';
import { paintAppleGate } from './appleGate.js';
import { paintHasanString } from './hasanString.js';
import { paintPaperFleet } from './paperFleet.js';
import { paintCampCloth } from './campCloth.js';
import { paintBlueCups } from './blueCups.js';
import { paintTwoSigns } from './twoSigns.js';
import { paintLostSea } from './lostSea.js';
import { paintWarmBread } from './warmBread.js';
import { paintPaperBoat } from './paperBoat.js';
import { paintFourthButton } from './fourthButton.js';
import { paintWax } from './wax.js';
import { paintPasture } from './pasture.js';
import { paintRib } from './rib.js';
import { paintRabab } from './rabab.js';
import { paintLastLight } from './lastLight.js';
import { paintBend } from './pearBend.js';
import { paintSailLine } from './sailLine.js';
import { paintSkyTile } from './aLittleSky.js';
import { paintPebbles } from './pebbles.js';
import { paintLastNod } from './lastNod.js';
import { paintRim } from './fields/rim.js';
import { paintMarkers } from './fields/markers.js';
import { paintLeaf } from './fields/leaf.js';
import { paintTeacher } from './fields/teacher.js';
import { paintFish } from './fields/fish.js';
import { paintSeal } from './fields/seal.js';
import { paintRecipe } from './fields/recipe.js';
import { paintContract } from './fields/contract.js';
import { paintFigs } from './figs.js';
import { paintPalms } from './palms.js';
import { studio, size } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
export { size };
export const wallHoles = [
  [125, 22],
  [125, 41],
  [134, 22],
  [134, 41],
  [134, 60],
  [143, 60],
  [141, 29],
  [129, 51],
  [139, 46],
];
export const boardCentre = [125, 134, 143];
export const matching = (n) =>
  wallHoles.filter(([x, y]) => x === boardCentre[n] && [22, 41, 60].includes(y)).length;

function copper(g, x, y, w, c) {
  const { oval, r, row } = g;
  oval(x + 3, y + 1, w + 2, 2, 'deep');
  for (let i = 0; i < w + 1; i++) {
    const a = Math.floor(w * 0.64 + i * 0.3);
    row(x - a, y - i, 2 * a + 1, 'ink');
    if (i > 0) row(x - a + 1, y - i, 2 * a - 2, 'earth');
    if (i > 1) row(x - a + 1, y - i, a + 2, c);
    if (i > 2) row(x - a + 3, y - i, 2, 'peach');
  }
  r(x - w, y - w - 2, w * 2 + 1, 4, 'ink');
  r(x - w + 1, y - w - 1, w * 2 - 1, 2, 'clay');
  row(x - w + 1, y - w - 1, w + 1, 'chalk');
  row(x + 1, y - w - 1, w - 1, 'peach');
  oval(x, y - w - 2, w, 2, 'deep');
  oval(x, y - w - 2, w - 1, 1, 'night');
}
function blossom(g, x, y) {
  const { dot, row, r } = g;
  r(x - 2, y, 5, 2, 'berry');
  r(x - 1, y - 1, 3, 4, 'berry');
  row(x - 1, y - 1, 3, 'pink');
  row(x - 2, y, 3, 'pink');
  dot(x, y, 'chalk');
  dot(x + 1, y + 1, 'red');
}
function wall(g, part, pos) {
  const { dot, r, row, line, rnd, oval, plant, record } = g;
  const dusk = pos === 2 && !part;
  const light = dusk ? 'sand' : 'chalk';
  g.sky(31);
  oval(dusk ? 79 : 21 + pos * 9, 10, 6, 6, 'paper');
  g.ridge(
    31,
    [
      [0, 18],
      [14, 16],
      [31, 22],
      [53, 13],
      [70, 19],
      [89, 15],
      [110, 26],
      [137, 17],
      [239, 23],
    ],
    'far',
    'cloud'
  );
  g.rampart(31, 'clay', 'sand', 'earth', 'paper');
  for (const x of [8, 51, 71]) g.palm(x, 35, 16 + (x % 9), x % 2 ? 4 : -3, 10);
  r(0, 30, 240, 46, 'earth');
  r(0, 31, 89, 41, dusk ? 'peach' : 'sand');
  r(0, 34, 89, 28, dusk ? 'sand' : 'chalk');
  r(86, 8, 95, 65, 'earth');
  r(87, 11, 90, 60, dusk ? 'peach' : 'sand');
  r(88, 16, 87, 52, dusk ? 'sand' : 'chalk');
  r(132, 16, 42, 53, 'blue');
  r(116, 17, 16, 44, 'pool');
  const shadow = part ? 157 : [116, 119, 122][pos];
  if (!part) {
    r(shadow, 15, 172 - shadow, 51, 'lake');
    r(116, 60, 16, 6, 'peach');
    r(shadow, 60, 132 - shadow, 6, 'clay');
  } else {
    r(116, 17, 41, 43, 'blue');
    r(157, 17, 15, 49, 'pool');
  }
  for (let i = 0; i < 210; i++) {
    const x = rnd(164),
      y = 18 + rnd(46);
    if (x < 86 && y < 35) continue;
    row(x, y, 1 + rnd(3), x >= 117 ? (x >= shadow ? 'pool' : 'aqua') : rnd(2) ? 'sand' : light);
  }
  for (const [x, y, w] of [
    [-3, 29, 90],
    [85, 9, 97],
  ]) {
    r(x, y, w, 6, 'earth');
    row(x, y, w, 'ink');
    row(x, y + 1, w, 'peach');
    for (let k = x; k < x + w - 6; k += 7) {
      r(k + 1, y - 1, 6, 4, 'clay');
      r(k + 1, y - 1, 5, 2, 'peach');
      row(k + 1, y - 1, 4, 'sand');
      r(k + 1, y + 3, 4, 1, 'burnt');
    }
  }
  for (let k = 0; k < 5; k++) {
    r(93, 18 + k * 9, 2, 7, 'sand');
    r(92, 18 + k * 9, 1, 7, 'peach');
  }
  for (let x = 0; x < 239; x += 8) {
    r(x, 64, 8, 6, 'bank');
    r(x + 1, 65, 7, 4, 'pool');
    r(x + 3, 65, 2, 4, 'paper');
    r(x + 2, 66, 4, 2, 'chalk');
    dot(x + 3, 66, 'leaf');
  }
  row(0, 63, 240, 'clay');
  row(0, 70, 240, 'burnt');
  // A blue door with two panelled leaves and star-shaped brass roses.
  r(166, 0, 74, 75, 'night');
  r(169, 1, 69, 72, 'earth');
  for (let x = 170; x < 235; x += 7) {
    r(x, 1, 6, 70, 'clay');
    r(x, 1, 1, 70, 'sand');
  }
  r(173, 2, 59, 70, 'deep');
  for (const x of [175, 203]) {
    r(x, 3, 27, 68, 'pine');
    r(x + 1, 4, 24, 65, 'lake');
    r(x + 1, 4, 23, 2, 'aqua');
    for (let i = 0; i < 2; i++) {
      const y = 9 + i * 30;
      r(x + 3, y, 21, 26, 'ink');
      r(x + 4, y + 1, 19, 24, 'pool');
      r(x + 5, y + 1, 1, 23, 'aqua');
      row(x + 4, y + 1, 19, 'blue');
      for (let j = 0; j < 4; j++) {
        r(x + 7 + j * 4, y + 3, 1, 20, 'lake');
        r(x + 8 + j * 4, y + 4, 1, 18, 'blue');
      }
      for (const [s, t] of [
        [9, 7],
        [5, 4],
        [2, 2],
      ]) {
        const color = s === 9 ? 'bank' : s === 5 ? 'gold' : 'earth';
        for (let a = -t; a <= t; a++) {
          const w = Math.floor(((t - Math.abs(a)) * s) / t);
          row(x + 13 - w, y + 13 + a, 2 * w + 1, color);
        }
      }
    }
    for (let y = 7; y < 71; y += 8) {
      r(x, y, 2, 2, 'gold');
      dot(x, y, 'chalk');
    }
  }
  r(172, 32, 61, 6, 'deep');
  row(173, 33, 60, 'peach');
  for (let i = 175; i < 232; i += 7) {
    r(i, 34, 2, 2, 'clay');
    dot(i, 34, 'chalk');
  }
  for (const x of [197, 207]) {
    oval(x, 36, 3, 4, 'gold');
    oval(x, 36, 2, 3, 'earth');
    dot(x - 1, 33, 'paper');
  }
  record('Blue gate', 166, 0, 74, 73);
  // Stone yard. Open joints in the paving radiate from the far wall.
  for (let i = 0; i < 4; i++) {
    const y = 72 + i * 5;
    r(0, y, 240, 5, 'peach');
    row(0, y, 240, 'earth');
    for (let x = i % 2 ? -20 : 0; x < 240; x += 37) {
      r(x, y + 1, 35, 3, 'sand');
      row(x + 1, y + 1, 33, light);
      r(x + 35, y, 1, 5, 'clay');
    }
  }
  const awning = dusk ? 'berry' : 'red';
  g.awning(7, 29, 5, 13, 7, awning, 'red', 'chalk');
  g.textile(1, 41, 53, 28, 'berry', 'warm', 'chalk');
  r(12, 46, 30, 16, 'earth');
  g.textile(14, 47, 26, 13, 'bank', 'pool', 'gold');
  r(2, 36, 2, 36, 'earth');
  r(59, 36, 2, 36, 'earth');
  row(57, 64, 5, 'chalk');
  for (const [x, y, v] of [
    [13, 79, 11],
    [28, 81, 7],
    [43, 77, 10],
    [69, 78, 13],
    [85, 80, 8],
  ]) {
    copper(g, x, y, v, 'clay');
    plant(x, y - v - 1, 9, 'cedar', 'pear', true);
  }
  for (let b = 0; b < 2; b++) {
    const x = b ? 237 : 164;
    for (let i = 0; i < 43; i++) {
      const y = rnd(b ? 50 : 28),
        dx = rnd(12) - 8;
      oval(x + dx, y, 2, 3, 'forest');
      oval(x + dx - 1, y - 2, 2, 2, rnd(3) ? 'cedar' : 'leaf');
      if (!rnd(3)) blossom(g, x + dx, y - 3);
    }
  }
  // Nine holes. Only three have the same horizontal position at all the heights of the board.
  for (const [x, y] of wallHoles) {
    oval(x, y + 1, 1, 1, 'aqua');
    oval(x, y, 1, 1, 'night');
  }
  if (part) {
    const x = boardCentre[pos];
    r(x - 9, 13, 19, 54, 'ink');
    r(x - 8, 14, 17, 52, 'earth');
    for (let k = -8; k <= 4; k += 4) {
      r(x + k, 14, 3, 51, 'clay');
      r(x + k, 15, 1, 50, 'peach');
    }
    r(x - 8, 14, 1, 51, 'chalk');
    row(x - 8, 14, 17, 'sand');
    for (const y of [22, 41, 60]) {
      const match = wallHoles.some(([u, v]) => x === u && y === v);
      oval(x, y, 4, 4, 'earth');
      oval(x, y, 3, 3, match ? 'lime' : 'chalk');
      oval(x, y, 2, 2, match ? 'ink' : 'blue');
      if (!match) line(x - 1, y + 1, x + 1, y - 1, 'paper');
    }
    record('Board with three open holes', x - 9, 13, 19, 54);
  } else {
    r(115, 14, 3, 3, 'ink');
    r(115, 14, 2, 2, 'paper');
    r(115, 17, 2, 39, 'burnt');
    r(116, 16, 1, 41, 'white');
    line(116, 55, 113, 60, 'ink');
    line(116, 55, 119, 60, 'ink');
    oval(116, 60, 3, 2, 'rock');
    row(115, 59, 3, 'chalk');
    record('Plumb line', 113, 14, 7, 49);
  }
  copper(g, 116, 84, 15, 'burnt');
  plant(108, 66, 6, 'pine', 'pear');
  plant(121, 67, 4, 'pine', 'lime');
  oval(116, 69, 2, 2, 'gold');
  dot(115, 68, 'paper');
  record('Mint and the old drop of paint', 100, 57, 33, 28);
  if (!part) {
    for (let y = 68; y < 83; y++) {
      const width = 12 - Math.floor((y - 68) / 4);
      row(shadow, y, width - (shadow - 116) + 1, y === 68 ? 'earth' : y === 73 ? 'clay' : 'earth');
    }
    r(116, 68, 1, 3, shadow === 116 ? 'warm' : 'gold');
  }
  copper(g, 208, 85, 10, 'clay');
  plant(209, 72, 10, 'pine', 'pear');
  blossom(g, 212, 62);
  copper(g, 226, 83, 14, 'peach');
  plant(225, 69, 10, 'cedar', 'lime');
  blossom(g, 226, 56);
}
export function stillEvidence(plot, id, part, position, take) {
  if (id === 'HRG-05') return paintPromise(plot, part, position, take);
  if (id === 'HRG-06') return paintCart(plot, part, position, take);
  if (id === 'HRG-07') return paintCord(plot, part, position, take);
  if (id === 'HRG-08') return paintDial(plot, part, position, take);
  if (id === 'HRG-09') return paintHem(plot, part, position, take);
  if (id === 'HRG-10') return paintDryWell(plot, part, position, take);
  if (id === 'HRG-11') return paintParcel(plot, part, position, take);
  if (id === 'HRG-12') return paintRoses(plot, part, position, take);
  if (id === 'HRG-13') return paintPupil(plot, part, position, take);
  if (id === 'HRG-14') return paintMaster(plot, part, position, take);
  if (id === 'HRG-15') return paintDawnLoom(plot, part, position, take);
  if (id === 'HRG-16') return paintPan(plot, part, position, take);
  if (id === 'HRG-17') return paintPole(plot, part, position, take);
  if (id === 'HRG-18') return paintFare(plot, part, position, take);
  if (id === 'HRG-19') return paintThreshold(plot, part, position, take);
  if (id === 'HRG-20') return paintSunThread(plot, part, position, take);
  if (id === 'HRG-21') return paintSixBells(plot, part, position, take);
  if (id === 'HRG-22') return paintFrame(plot, part, position, take);
  if (id === 'HRG-23') return paintWatch(plot, part, position, take);
  if (id === 'HRG-24') return paintBlueCord(plot, part, position, take);
  if (id === 'HRG-25') return paintReaderSeat(plot, part, position, take);
  if (id === 'HRG-26') return paintPastureBell(plot, part, position, take);
  if (id === 'HRG-27') return paintOnionPans(plot, part, position, take);
  if (id === 'HRG-28') return paintWindPath(plot, part, position, take);
  if (id === 'HRG-29') return paintAppleGate(plot, part, position, take);
  if (id === 'HRG-30') return paintHasanString(plot, part, position, take);
  if (id === 'HRG-31') return paintPaperFleet(plot, part, position, take);
  if (id === 'HRG-32') return paintCampCloth(plot, part, position, take);
  if (id === 'HRG-33') return paintBlueCups(plot, part, position, take);
  if (id === 'HRG-34') return paintTwoSigns(plot, part, position, take);
  if (id === 'HRG-35') return paintLostSea(plot, part, position, take);
  if (id === 'HRG-36') return paintWarmBread(plot, part, position, take);
  if (id === 'HRG-37') return paintPaperBoat(plot, part, position, take);
  if (id === 'HRG-38') return paintFourthButton(plot, part, position, take);
  if (id === 'HRG-39') return paintWax(plot, part, position, take);
  if (id === 'HRG-40') return paintPasture(plot, part, position, take);
  if (id === 'HRG-41') return paintRib(plot, part, position, take);
  if (id === 'HRG-42') return paintRabab(plot, part, position, take);
  if (id === 'HRG-43') return paintLastLight(plot, part, position, take);
  if (id === 'HRG-44') return paintBend(plot, part, position, take);
  if (id === 'HRG-45') return paintSailLine(plot, part, position, take);
  if (id === 'HRG-46') return paintSkyTile(plot, part, position, take);
  if (id === 'HRG-47') return paintPebbles(plot, part, position, take);
  if (id === 'HRG-48') return paintLastNod(plot, part, position, take);
  if (id === 'INQ-02') return paintRim(plot, part, position, take);
  if (id === 'INQ-03') return paintMarkers(plot, part, position, take);
  if (id === 'INQ-04') return paintLeaf(plot, part, position, take);
  if (id === 'INQ-05') return paintTeacher(plot, part, position, take);
  if (id === 'INQ-06') return paintFish(plot, part, position, take);
  if (id === 'INQ-07') return paintSeal(plot, part, position, take);
  if (id === 'INQ-08') return paintRecipe(plot, part, position, take);
  if (id === 'INQ-09') return paintContract(plot, part, position, take);
  if (id === 'HRG-04') return paintFigs(plot, part, position, take);
  if (id === 'INQ-01') return paintPalms(plot, part, position, take);
  const g = chisels(studio(plot, id === 'HRG-02' ? 'oasis' : 'market', take));
  if (id === 'HRG-02') wall(g, part, position);
  if (id === 'HRG-01') (part ? booklet : alley)(g, position);
  if (id === 'HRG-03') (part ? imprint : pan)(g, position);
}
function basket(g, x, y, w) {
  const { r, row, line } = g;
  r(x - w, y - w, w * 2 + 1, w + 2, 'deep');
  for (let i = 0; i < w; i++) {
    const a = w - Math.floor(i / 4);
    row(x - a, y - w + i, a * 2 + 1, i % 2 ? 'saffron' : 'clay');
    row(x - a, y - w + i, a + 2, i % 2 ? 'peach' : 'gold');
    for (let j = x - a + 1 + (i % 2) * 2; j < x + a; j += 4)
      row(j, y - w + i, 2, i % 2 ? 'earth' : 'sand');
  }
  r(x - w - 1, y - w - 2, w * 2 + 3, 2, 'earth');
  row(x - w - 1, y - w - 2, w * 2 + 2, 'chalk');
  for (let i = 0; i <= 2; i++) {
    line(x - 5 + i, y - w - 2, x - 4 + i, y - w - 6, i ? 'sand' : 'deep');
    row(x - 4 + i, y - w - 7, 7, i ? 'peach' : 'deep');
    line(x + 3 + i, y - w - 7, x + 3 + i, y - w - 2, i ? 'peach' : 'deep');
  }
}
function bowl(g, x, y, w, food = false) {
  const { r, row, oval, dot } = g;
  oval(x + 3, y, w, 2, 'earth');
  r(x - w + 2, y - 4, 2 * w - 3, 5, 'ink');
  r(x - w + 3, y - 3, 2 * w - 5, 3, 'chalk');
  r(x - w + 5, y - 3, Math.ceil(w * 0.6), 3, 'paper');
  r(x + 2, y - 3, Math.ceil(w * 0.4), 3, 'peach');
  r(x - w, y - 6, w * 2 + 1, 3, 'lake');
  row(x - w + 1, y - 4, w * 2 - 1, 'aqua');
  oval(x, y - 6, w, 2, 'ink');
  oval(x, y - 6, w - 1, 1, food ? 'burnt' : 'blue');
  if (food) {
    for (let i = -w + 2; i <= w - 2; i += 2)
      r(x + i, y - 7 - Math.abs(i % 3), 2, 2, i % 4 ? 'sand' : 'clay');
  } else row(x - w + 3, y - 7, w - 2, 'spray');
  dot(x - w + 2, y - 5, 'white');
}
function alley(g, pos) {
  const { r, row, dot, oval, line, plant, record } = g;
  g.sky(34);
  oval(130, 9, 6, 6, 'chalk');
  g.ridge(
    32,
    [
      [0, 15],
      [83, 23],
      [110, 14],
      [135, 26],
      [154, 13],
      [195, 22],
      [239, 13],
    ],
    'far',
    'cloud'
  );
  g.rampart(36, 'peach', 'sand', 'clay', 'chalk');
  g.palm(146, 39, 26, 3, 10);
  r(0, 36, 240, 53, 'sand');
  g.polygon(
    [
      [103, 36],
      [141, 36],
      [200, 88],
      [42, 88],
    ],
    'chalk'
  );
  g.polygon(
    [
      [11, 46],
      [90, 45],
      [114, 64],
      [0, 66],
    ],
    'clay'
  );
  g.polygon(
    [
      [161, 41],
      [239, 33],
      [240, 71],
      [176, 68],
    ],
    'peach'
  );
  for (let i = 0; i < 62; i++)
    row(g.rnd(240), 41 + g.rnd(45), 1 + g.rnd(4), i % 3 ? 'sand' : 'peach');
  // Reed store. The bowl is always at the same spot, behind the cart in just one reconstruction.
  r(0, 3, 85, 48, 'deep');
  r(0, 5, 82, 39, 'earth');
  for (let x = 0; x < 82; x += 6) {
    r(x, 5, 5, 38, 'burnt');
    r(x + 1, 5, 1, 38, 'clay');
  }
  r(3, 20, 69, 28, 'night');
  r(8, 23, 60, 21, 'deep');
  g.textile(10, 22, 58, 13, 'berry', 'clay', 'gold');
  r(9, 39, 57, 5, 'earth');
  row(9, 39, 57, 'peach');
  for (const [x, y, w] of [
    [17, 44, 7],
    [37, 44, 9],
    [53, 44, 6],
    [24, 36, 7],
    [42, 36, 6],
  ])
    basket(g, x, y, w);
  for (const x of [4, 75]) {
    r(x, 11, 6, 46, 'night');
    r(x + 1, 12, 4, 43, 'burnt');
    r(x + 1, 12, 1, 43, 'sand');
    r(x, 42, 6, 3, 'clay');
    row(x, 42, 6, 'gold');
  }
  g.awning(2, 6, 8, 11, 9, 'earth', 'peach', 'sand');
  bowl(g, 65, 54, 8, true);
  record('Bowl under the shelter', 57, 45, 17, 11);
  r(154, 6, 86, 51, 'clay');
  r(155, 8, 85, 44, 'sand');
  for (let x = 157; x < 240; x += 7) {
    r(x, 4, 6, 7, 'burnt');
    r(x, 5, 5, 3, 'peach');
    row(x, 4, 6, 'chalk');
  }
  g.arch(194, 26, 20, 30, 'earth');
  g.arch(194, 27, 17, 28, 'bank');
  for (let j = 0; j < 7; j++) {
    r(179 + j * 5, 22, 4, 32, 'lake');
    r(179 + j * 5, 22, 1, 32, 'pool');
  }
  for (const y of [24, 43]) {
    r(177, y, 35, 3, 'pine');
    row(177, y, 35, 'aqua');
  }
  r(194, 18, 2, 37, 'ink');
  for (const x of [189, 200]) {
    oval(x, 34, 2, 2, 'gold');
    dot(x, 34, 'bank');
    dot(x - 1, 33, 'white');
  }
  r(169, 54, 51, 4, 'earth');
  row(169, 54, 51, 'chalk');
  for (const x of [163, 222, 234]) {
    copper(g, x, 57, x === 222 ? 9 : 6, 'clay');
    plant(x, 49, 13, 'leaf', 'pear', true);
  }
  g.textile(169, 58, 51, 13, 'bank', 'pool', 'aqua');
  bowl(g, 175, 67, 8);
  record('Water on the blue rug', 167, 59, 17, 10);
  for (let i = 0; i < 32; i++) {
    const x = 239 - g.rnd(16),
      y = g.rnd(32);
    oval(x, y, 4, 3, i % 2 ? 'cedar' : 'forest');
    oval(x - 1, y - 2, 3, 2, 'leaf');
    if (!(i % 4)) blossom(g, x - 3, y);
  }
  for (let j = 0; j < 6; j++) {
    const x = 76 + j * 15,
      y = Math.round(57 + 9 * Math.sin(j * 0.55) + (j % 2) * 4);
    oval(x, y, 2, 1, 'clay');
    dot(x + 1, y - 3, 'clay');
    dot(x + 3, y - 2, 'clay');
    dot(x + 4, y, 'clay');
  }
  const x = [129, 97, 52][pos],
    y = 53;
  oval(x + 4, 69, 30, 4, 'clay');
  r(x - 25, y - 1, 65, 4, 'earth');
  row(x - 25, y - 1, 65, 'chalk');
  for (let i = 0; i < 3; i++) {
    r(x - 23, 43 + 3 * i, 48, 3, 'earth');
    row(x - 23, 43 + 3 * i, 48, 'clay');
    row(x - 23, 44 + 3 * i, 48, 'peach');
  }
  for (const [a, b, v] of [
    [-13, -12, 9],
    [8, -12, 10],
    [-4, -21, 9],
    [15, -21, 7],
  ])
    basket(g, x + a, y + b, v);
  for (const a of [x - 22, x + 22]) {
    r(a, 35, 3, 20, 'deep');
    r(a, 35, 1, 19, 'clay');
    row(a, 35, 3, 'sand');
  }
  r(x - 21, 50, 44, 6, 'burnt');
  row(x - 21, 51, 44, 'peach');
  for (const a of [x - 10, x + 13]) {
    oval(a, y + 6, 10, 10, 'deep');
    oval(a, y + 6, 8, 8, 'peach');
    oval(a, y + 6, 7, 7, 'earth');
    oval(a, y + 6, 6, 6, 'night');
    for (let i = 0; i < 8; i++)
      line(
        a,
        y + 6,
        a + Math.round(8 * Math.cos((i * Math.PI) / 4)),
        y + 6 + Math.round(8 * Math.sin((i * Math.PI) / 4)),
        'sand'
      );
    oval(a, y + 6, 3, 3, 'burnt');
    oval(a, y + 5, 2, 2, 'gold');
  }
  record('Cart full of baskets', x - 25, 18, 64, 52);
  // The witness stands at the well, in the near foreground.
  oval(11, 86, 27, 14, 'earth');
  oval(11, 86, 26, 13, 'sand');
  oval(11, 86, 21, 10, 'deep');
  oval(11, 89, 19, 8, 'lake');
  row(3, 84, 18, 'blue');
  row(18, 85, 7, 'spray');
  r(9, 59, 2, 24, 'burnt');
  r(5, 80, 10, 6, 'deep');
  for (const y0 of [80, 84]) row(5, y0, 10, 'gold');
  row(6, 81, 8, 'clay');
}
function cloth(g) {
  const { r, row, rnd } = g;
  r(0, 0, 240, 88, 'deep');
  for (let i = 0; i < 6; i++) {
    const y = i * 15;
    r(0, y, 240, 14, 'earth');
    row(0, y, 240, 'peach');
    row(0, y + 1, 240, 'clay');
    for (let j = 0; j < 15; j++)
      row(rnd(240), y + 3 + rnd(10), 1 + rnd(12), j % 3 ? 'burnt' : 'clay');
  }
  g.textile(13, 0, 214, 87, 'bank', 'pool', 'aqua');
  for (let y = 10; y < 79; y += 9)
    for (const x of [20, 217]) {
      for (let j = -3; j <= 3; j++) row(x - 3 + Math.abs(j), y + j, 7 - 2 * Math.abs(j), 'blue');
      r(x - 1, y - 1, 3, 3, 'pool');
    }
}
function page(g, x, y, w, h) {
  const { r, row } = g;
  r(x + 4, y + 4, w, h, 'ink');
  r(x, y, w, h, 'deep');
  r(x + 1, y + 1, w - 2, h - 2, 'peach');
  r(x + 1, y + 1, w - 3, h - 3, 'chalk');
  r(x + 2, y + 2, w - 6, h - 6, 'paper');
  row(x + 5, y + 4, w - 11, 'sand');
  row(x + 5, y + h - 6, w - 11, 'sand');
}
function booklet(g, pos) {
  const { r, row, oval, line, record } = g;
  cloth(g);
  page(g, 51, 6, 138, 74);
  r(118, 8, 1, 68, 'sand');
  r(119, 8, 2, 68, 'chalk');
  for (const [x, v] of [
    [85, 12],
    [151, 7],
  ]) {
    oval(x, 23, v, v - 4, 'bank');
    oval(x, 23, v - 2, v - 6, 'paper');
    for (const y of [43, 55, 67]) {
      row(x - 24, y, 46, 'peach');
      r(x - 25, y - 1, 2, 2, 'earth');
      r(x + 21, y - 1, 2, 2, 'earth');
      if (y !== 55) {
        line(x - 6, y - 5, x + 2, y - 7, 'earth');
        row(x + 6, y - 5, 5, 'burnt');
      }
    }
    const marked = pos === 1 || (x === 85 ? pos === 0 : pos === 2);
    if (marked) {
      line(x - 6, 50, x + 6, 47, 'pine', 2);
      line(x - 5, 51, x + 3, 48, 'cedar');
    }
    record(x === 85 ? 'Water column' : 'Food column', x - 25, 12, 48, 58);
  }
  for (const [x, y] of [
    [58, 50],
    [173, 50],
  ]) {
    const d = x > 100 ? -1 : 1;
    for (let k = 0; k < 5; k++) r(x + k * d, y - 4 + k, 1, 9 - 2 * k, 'red');
  }
  oval(42, 36, 14, 20, 'deep');
  oval(40, 35, 13, 19, 'rock');
  oval(38, 32, 11, 14, 'smoke');
  oval(39, 35, 10, 12, 'plum');
  oval(36, 29, 9, 10, 'rock');
  row(33, 23, 7, 'smoke');
  bowl(g, 38, 74, 13);
  bowl(g, 201, 73, 10, true);
  line(199, 46, 214, 10, 'deep', 3);
  line(198, 46, 213, 9, 'gold', 2);
  line(197, 46, 202, 34, 'chalk');
  r(191, 47, 12, 6, 'deep');
  r(192, 43, 10, 8, 'pine');
  row(192, 44, 10, 'aqua');
}
// The outer two positions are the pupil’s first efforts.
// The middle spoon leaves a steady ribbon of batter.
function pan(g, pos) {
  const { r, row, oval, line, dot, rnd, record } = g;
  cloth(g);
  g.textile(4, 3, 229, 82, 'berry', 'burnt', 'chalk');
  r(18, 11, 206, 66, 'earth');
  for (let k = 0; k < 4; k++) {
    r(18, 12 + k * 16, 206, 15, 'peach');
    row(18, 12 + k * 16, 206, 'chalk');
    for (let i = 0; i < 13; i++)
      row(18 + rnd(176), 14 + k * 16 + rnd(12), 3 + rnd(28), i % 2 ? 'sand' : 'clay');
  }
  for (let i = 0; i < 18; i++) {
    const x = 28 + rnd(65),
      y = 24 + rnd(45);
    oval(x, y + 1, 2, 2, 'burnt');
    oval(x, y, 2, 1, 'gold');
    dot(x - 1, y - 1, 'chalk');
  }
  // Eight finished cakes arranged on a blue platter.
  const cx = 57,
    cy = 41;
  for (const [rad, c] of [
    [34, 'deep'],
    [33, 'earth'],
    [32, 'chalk'],
    [31, 'lake'],
    [29, 'blue'],
    [27, 'bank'],
    [26, 'pool'],
  ])
    oval(cx, cy, rad, rad - 3, c);
  for (let i = 0; i < 40; i++) {
    const angle = (i * Math.PI) / 20;
    r(cx + 30 * Math.cos(angle) - 1, cy + 27 * Math.sin(angle) - 1, 2, 2, i % 2 ? 'paper' : 'gold');
  }
  for (let i = 0; i <= 7; i++) {
    const a = (i * 2 * Math.PI) / 7;
    const x = i === 7 ? cx : Math.round(cx + 17 * Math.cos(a)),
      y = i === 7 ? cy : Math.round(cy + 15 * Math.sin(a));
    oval(x + 1, y + 2, 7, 6, 'bank');
    oval(x, y, 7, 6, 'earth');
    oval(x, y - 1, 6, 5, 'saffron');
    oval(x - 1, y - 2, 5, 4, 'gold');
    for (let j = 0; j < 8; j++)
      row(x - 4 + rnd(7), y - 4 + rnd(6), 2, ['peach', 'sand', 'burnt', 'chalk'][j % 4]);
  }
  record('Eight lentil cakes', 22, 10, 70, 63);
  // Deep kitchen bowl and ladle.
  oval(141, 63, 43, 12, 'burnt');
  for (let j = 0; j < 32; j++) {
    const w = 39 - Math.round((j * j) / 65);
    row(137 - w, 44 + j, 2 * w + 1, 'ink');
    row(138 - w, 44 + j, 2 * w - 1, 'berry');
    row(138 - w, 44 + j, w + 9, 'burnt');
    row(139 - w, 44 + j, 17, 'clay');
    row(140 - w, 44 + j, 4, 'peach');
    if ([14, 17, 26].includes(j)) row(138 - w, 44 + j, 2 * w - 1, 'gold');
  }
  for (let i = 0; i < 7; i++) oval(113 + i * 8, 65, 2, 2, 'sand');
  oval(137, 44, 39, 14, 'ink');
  oval(137, 44, 38, 13, 'peach');
  oval(137, 43, 36, 11, 'earth');
  oval(137, 45, 35, 9, 'saffron');
  oval(137, 46, 34, 7, 'gold');
  for (let j = 0; j < 18; j++) row(111 + rnd(47), 43 + rnd(7), 1 + rnd(3), 'sand');
  const x = 135;
  line(x + 7, 17, 202, 5, 'deep', 5);
  line(x + 7, 17, 202, 5, 'peach', 3);
  line(x + 7, 16, 202, 4, 'chalk');
  for (const [w, c] of [
    [18, 'deep'],
    [17, 'earth'],
    [15, 'peach'],
    [13, 'saffron'],
  ])
    oval(x, 19, w, w - 10, c);
  oval(x, 18, 11, pos === 0 ? 5 : 3, 'gold');
  row(x - 7, 16, 11, 'chalk');
  if (pos === 0) {
    oval(x - 4, 24, 8, 6, 'saffron');
    oval(x - 5, 24, 7, 5, 'gold');
    row(x - 8, 26, 4, 'chalk');
  } else if (pos === 1) {
    for (let y = 20; y < 46; y++) {
      const w = y < 28 ? 5 - Math.floor((y - 20) / 3) : y < 40 ? 2 : 4;
      row(x - w - 2, y, w * 2 + 1, 'saffron');
      row(x - w - 2, y, w + 1, 'gold');
      dot(x - w - 1, y, 'chalk');
    }
    oval(x - 2, 46, 10, 2, 'sand');
    oval(x - 2, 45, 7, 2, 'gold');
  } else {
    for (let j = 0; j < 3; j++) {
      const u = x - 6 + j * 6,
        v = 32 + ((j + 1) % 3) * 5;
      line(u, 22, u - 1, v - 7, 'saffron');
      oval(u - 1, v, 1, 2, 'gold');
      dot(u - 1, v - 1, 'chalk');
    }
    for (const y of [43, 48]) {
      row(122, y, 7, 'paper');
      row(142, y, 5, 'paper');
    }
  }
  record('Spoon over the mixing bowl', 97, 4, 111, 72);
  copper(g, 203, 58, 14, 'clay');
  g.plant(202, 42, 10, 'forest', 'pear');
  for (let k = 0; k < 3; k++) {
    const x = 186 + 13 * k,
      y = 67 + 3 * (k % 2);
    oval(x + 1, y + 3, 7, 5, 'earth');
    oval(x, y, 7, 6, 'berry');
    oval(x - 1, y - 1, 6, 5, 'pink');
    oval(x, y - 2, 4, 4, 'paper');
    oval(x, y - 2, 3, 2, 'sand');
  }
}
function imprint(g, pos) {
  const { r, row, oval, dot, line, record } = g;
  cloth(g);
  const top = [-7, 23, 8][pos];
  r(37, 0, 168, 88, 'ink');
  r(40, 1, 162, 86, 'earth');
  r(44, 0, 154, 88, 'deep');
  page(g, 61, top, 121, 71);
  // The round pan and the two contributors' seals fit between heavy rails.
  const mark = (x, y, col) => {
    oval(x, y, 6, 5, 'earth');
    oval(x, y - 1, 5, 4, col);
    line(x - 2, y - 1, x, y - 3, 'paper');
    line(x, y - 3, x + 2, y - 1, 'paper');
    row(x - 2, y, 5, 'paper');
  };
  mark(156, top + 10, 'red');
  mark(85, top + 59, 'pine');
  for (const y of [top + 9, top + 58]) {
    const x = y === top + 9 ? 91 : 99;
    for (let i = 0; i < 4; i++) {
      const u = x + i * 12;
      row(u, y, 10, 'earth');
      row(u + 4, y - 1, 3, 'clay');
      r(u + 2, y - 3, 1, 4, 'burnt');
      dot(u + 6, y + 2, 'earth');
    }
  }
  line(135, top + 26, 157, top + 19, 'deep', 3);
  line(137, top + 26, 157, top + 19, 'rock');
  oval(119, top + 26, 21, 9, 'deep');
  oval(119, top + 25, 20, 8, 'plum');
  oval(119, top + 25, 18, 7, 'night');
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    oval(119 + Math.round(12 * Math.cos(a)), top + 25 + Math.round(5 * Math.sin(a)), 3, 1, 'gold');
  }
  for (let i = 0; i < 3; i++) {
    const x = 89 + i * 28,
      y = top + 46;
    line(x + 4, y, x + 13, y - 7, 'plum', 2);
    oval(x, y, 6, 4, 'earth');
    oval(x - 1, y - 1, 4, 2, 'sand');
  }
  const sx = 166,
    sy = top + 43;
  for (let a = -5; a <= 5; a++) {
    let v = 5 - Math.abs(a);
    row(sx - v, sy + a, v * 2 + 1, 'red');
  }
  r(sx - 3, sy - 3, 7, 7, 'red');
  oval(sx, sy, 2, 2, 'gold');
  dot(sx, sy, 'paper');
  for (const y of [0, 74]) {
    r(37, y, 168, 14, 'night');
    r(38, y + 1, 166, 11, 'earth');
    r(38, y + 2, 166, 5, 'clay');
    row(39, y + 1, 164, 'peach');
    row(39, y + 8, 164, 'burnt');
    for (let x = 47; x < 203; x += 37) {
      oval(x, y + 6, 3, 3, 'deep');
      oval(x, y + 5, 2, 2, 'gold');
      dot(x - 1, y + 4, 'white');
    }
  }
  for (const x of [48, 192]) {
    r(x, 11, 7, 67, 'ink');
    r(x + 1, 11, 5, 65, 'burnt');
    r(x + 1, 11, 2, 65, 'peach');
    for (const y of [14, 66]) {
      r(x - 1, y, 9, 6, 'clay');
      r(x - 1, y + 1, 9, 2, 'gold');
    }
  }
  record('Printer’s window', 36, 0, 169, 88);
}
