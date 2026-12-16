import { plates as palacePlates, drawPalace } from '../art/files/palace.js';
import { plates as coastPlates, drawCoast } from '../art/files/coast.js';
import { plates as mountainPlates, drawMountain } from '../art/files/mountain.js';
import { plates as campPlates, drawCamp } from '../art/files/camp.js';
import { plates as farmPlates, drawFarm } from '../art/files/farm.js';
import { plates as marketPlates, drawMarket } from '../art/files/market.js';
import { plates as libraryPlates, drawLibrary } from '../art/files/library.js';
import { plates, drawEvidence } from '../art/files/oasis.js';
// Original 192 x 64 linocut for the top of a file. Everything sits on one
// of three ground lines. Keep the graphic separate from the answer order.
const palette = {
  sky: '#75c6cb',
  sun: '#fff3bd',
  haze: '#f4d2a3',
  sand: '#e8a464',
  light: '#ffd98e',
  road: '#e9b474',
  wall: '#ca794e',
  porch: '#974936',
  shade: '#ad5a43',
  tile: '#853d35',
  night: '#322439',
  bead: '#b64f36',
  plaster: '#ffdfad',
  cloth: '#f0bb5b',
  cloud: '#ffeaba',
  frame: '#522937',
  wood: '#90452c',
  bark: '#642b26',
  coir: '#d77f40',
  leaves: '#34715b',
  fronds: '#23615d',
  mint: '#77ad59',
  tips: '#d7d667',
  tide: '#387987',
  pool: '#4aada9',
  foam: '#b8ebc7',
  ink: '#263748',
  plum: '#69415a',
  purple: '#936072',
  gold: '#f8ae49',
  paper: '#fff3d5',
};
export function drawFile(paint, scene = 'ladder', turn = 0, chosen = null) {
  if (Object.prototype.hasOwnProperty.call(palacePlates,scene)) return drawPalace(paint, scene, null, turn, chosen);
  if (Object.prototype.hasOwnProperty.call(coastPlates, scene))
    return drawCoast(paint, scene, null, turn, chosen);
  if (Object.prototype.hasOwnProperty.call(mountainPlates, scene))
    return drawMountain(paint, scene, null, turn, chosen);
  if (Object.prototype.hasOwnProperty.call(campPlates, scene))
    return drawCamp(paint, scene, null, turn, chosen);
  if (Object.prototype.hasOwnProperty.call(farmPlates, scene))
    return drawFarm(paint, scene, null, turn, chosen);
  if (Object.prototype.hasOwnProperty.call(marketPlates, scene))
    return drawMarket(paint, scene, null, turn, chosen);
  if (Object.prototype.hasOwnProperty.call(libraryPlates, scene))
    return drawLibrary(paint, scene, null, turn, chosen);
  if (Object.prototype.hasOwnProperty.call(plates, scene))
    return drawEvidence(paint, scene, null, turn, chosen);
  const R = (x, y, w, h, c) => paint(x | 0, y | 0, w | 0, h | 0, palette[c]);
  const L = (x, y, dx, dy, n, c, w = 1, h = 1) => {
    for (let i = 0; i < n; i++) R(x + i * dx, y + i * dy, w, h, c);
  };
  const shadow = (x, y, w) => {
    R(x + 1, y, w, 2, 'shade');
    R(x + 4, y + 2, w - 5, 1, 'wall');
  };
  function windowAt(x, y, w = 6) {
    R(x - 1, y - 1, w + 2, 10, 'light');
    R(x, y, w, 9, 'porch');
    R(x + 1, y + 1, w - 2, 8, 'ink');
    R(x + 2, y + 2, 1, 6, 'cloth');
    R(x + w - 3, y + 2, 1, 6, 'cloth');
    R(x - 2, y + 8, w + 4, 2, 'tile');
    R(x - 2, y + 8, w + 4, 1, 'plaster');
  }
  function house(x, y, w, h, side = false) {
    R(x, y, w, h, 'wall');
    R(x + 2, y, w - 5, h, 'road');
    R(x + 3, y + 4, w - 7, h - 6, 'light');
    R(x, y, w, 2, 'wood');
    R(x + 1, y - 2, w - 2, 3, 'sand');
    R(x + 1, y - 2, w - 2, 1, 'plaster');
    R(x + 1, y + 1, w - 2, 1, 'coir');
    if (side) {
      R(x + w - 11, y + 2, 8, h - 2, 'shade');
      R(x + w - 10, y + 3, 6, h - 3, 'porch');
      for (let i = 0; i < 3; i++) R(x + 3 + i * 4, y - 5, 3, 4, 'road');
    }
    if (w > 25) windowAt(x + 6, y + 6);
    for (let i = 1; i <= 3; i++) R(x + w - 9 - i * 2, y + h - 3 - i * 4, 2, 1, 'sand');
  }
  function door(x, y) {
    R(x, y - 17, 13, 17, 'coir');
    R(x + 2, y - 19, 9, 2, 'coir');
    R(x + 4, y - 20, 5, 1, 'bark');
    R(x + 1, y - 16, 11, 16, 'frame');
    R(x + 3, y - 18, 7, 2, 'frame');
    R(x + 5, y - 19, 3, 1, 'frame');
    R(x + 2, y - 14, 9, 14, 'wood');
    R(x + 3, y - 15, 7, 1, 'wood');
    L(x + 3, y - 14, 3, 0, 3, 'bark', 1, 14);
    R(x + 1, y - 4, 11, 1, 'frame');
    R(x + 1, y - 12, 11, 1, 'frame');
    R(x + 7, y - 8, 2, 2, 'gold');
    R(x - 1, y - 1, 15, 2, 'porch');
    R(x - 1, y - 1, 15, 1, 'plaster');
  }
  function palm(x, y, h) {
    shadow(x - 7, y, 16);
    for (let i = 0; i < h; i++) {
      const u = x + Math.floor(Math.sin((i / h) * Math.PI) * 3);
      R(u - 1, y - i, 4, 1, 'bark');
      R(u, y - i, 2, 1, i % 4 ? 'wall' : 'wood');
      if (i % 4 === 0) R(u + 1, y - i, 2, 1, 'coir');
    }
    for (const s of [-1, 1])
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 14 - j * 2; i++) {
          const tx = x + s * i,
            ty = y - h + Math.floor((i - 6) ** 2 / 6 - 6 - j * 3 + i * j * 0.16) + 4;
          R(tx, ty, 1, 4 + (i % 3), j ? 'fronds' : 'leaves');
          R(tx, ty, 1, 2, j === 2 ? 'tips' : 'mint');
        }
    for (let j = -1; j < 2; j++) {
      R(x + j * 3, y - h + 1, 2, 5, 'wood');
      R(x + j * 3, y - h + 1, 2, 3, 'gold');
    }
  }
  function pot(x, y, garden = false) {
    shadow(x - 4, y, 10);
    R(x - 3, y - 6, 7, 6, 'wood');
    R(x - 4, y - 5, 9, 4, 'wood');
    R(x - 3, y - 5, 6, 4, 'coir');
    R(x - 2, y - 5, 1, 3, 'light');
    R(x - 4, y - 7, 9, 2, 'tile');
    R(x - 3, y - 7, 7, 1, 'sand');
    if (garden) {
      L(x, y - 9, 1, -1, 4, 'leaves', 3, 2);
      L(x - 2, y - 9, -1, -1, 4, 'mint', 2, 2);
      R(x, y - 15, 2, 8, 'fronds');
    }
  }
  function sail(x, y, w, n) {
    R(x + 1, y, w - 2, 1, 'wood');
    L(x + 1, y, 1, -1, 4, 'wood', w - 4, 1);
    for (let i = 0; i < n; i++) {
      const tx = x + i * 4;
      R(tx, y, 4, 6, i % 2 ? 'sun' : 'tide');
      R(tx, y + 6, 4, 2, i % 2 ? 'cloth' : 'fronds');
      R(tx + 1, y + 8, 2, 1, 'wood');
      R(tx + 1, y + 1, 1, 4, i % 2 ? 'paper' : 'pool');
    }
  }
  function ladder(x, y) {
    shadow(x - 1, y, 18);
    for (let i = 0; i < 33; i++) {
      const t = x + Math.floor(i / 4);
      if (i % 5 === 2) {
        R(t + 2, y - i, 9, 2, 'bark');
        R(t + 2, y - i - 1, 9, 1, 'coir');
      }
      for (let j = 0; j <= 10; j += 10) {
        R(t + j, y - i, 3, 1, 'frame');
        R(t + j + 1, y - i, 1, 1, 'gold');
      }
    }
    if (chosen === 1) {
      R(x + 6, y - 21, 5, 5, 'paper');
      R(x + 7, y - 20, 3, 1, 'tile');
    }
  }
  const port = scene === 'letter' || scene === 'coast';
  R(0, 0, 192, 64, 'sky');
  R(0, 10, 192, 13, 'haze');
  R(0, 19, 192, 8, 'light');
  R(123, 3, 10, 12, 'sun');
  R(122, 5, 12, 8, 'sun');
  R(125, 2, 6, 14, 'sun');
  for (const [x, y, w] of [
    [11, 4, 20],
    [56, 6, 18],
    [92, 11, 13],
    [142, 3, 19],
  ]) {
    R(x, y, w, 2, 'cloud');
    R(x + 4, y - 2, 6, 2, 'cloud');
    R(x - 2, y + 1, 3, 1, 'sun');
  }
  for (let i = 0; i < 32; i++) {
    const h = 4 + ((i * 7) % 9);
    R(i * 7 - 3, 28 - h, 8, h, 'sand');
    R(i * 7 - 2, 28 - h, 5, h, 'road');
  }
  R(0, 26, 192, 38, 'road');
  for (let i = 0; i < 140; i++)
    R((i * 71) % 192, 34 + ((i * 23) % 30), (i % 4) + 1, 1, i % 3 ? 'sand' : 'light');
  if (port) {
    R(0, 21, 192, 22, 'tide');
    R(0, 24, 192, 16, 'pool');
    for (let i = 0; i < 74; i++)
      R((i * 39 + turn * 2) % 192, 23 + ((i * 17) % 18), 3 + (i % 5), 1, i % 3 ? 'tide' : 'foam');
    R(99, 6, 1, 24, 'bark');
    for (let i = 0; i < 18; i++) {
      R(100, 8 + i, i + 1, 1, 'paper');
      R(98 - i / 2, 8 + i, Math.floor(i / 2), 1, 'cloth');
    }
    for (let i = 0; i < 5; i++) R(82 + i, 28 + i, 41 - 2 * i, 1, i === 1 ? 'gold' : 'wood');
    R(0, 41, 192, 2, 'wood');
    R(0, 40, 192, 1, 'plaster');
    house(-2, 9, 36, 34, true);
    door(14, 42);
    palm(47, 42, 26);
  } else {
    house(7, 18, 41, 23, true);
    house(53, 10, 28, 22);
    house(69, 21, 32, 20, true);
    house(116, 17, 38, 23);
    house(159, 6, 37, 33, true);
    door(26, 41);
    door(133, 40);
    sail(60, 24, 32, 8);
    palm(52, 44, 28);
    palm(108, 37, 18);
    pot(19, 42, true);
    pot(72, 43);
    pot(81, 43, true);
    R(101, 43, 17, 1, 'light');
    R(105, 46, 22, 1, 'light');
  }
  palm(175, 49, 33);
  pot(162, 47, true);
  if (scene === 'ladder') ladder(turn >= 6 ? 92 : 122, 49);
  if (scene === 'nest') {
    for (let x = 100; x <= 144; x += 9) {
      R(x, 36, 4, 12, 'bark');
      R(x, 37, 3, 9, 'coir');
    }
    R(98, 38, 52, 3, 'wood');
    R(98, 43, 52, 2, 'wood');
    for (let i = 0; i < 3; i++) {
      R(120 + i * 6, 47, 5, 6, 'paper');
      R(121 + i * 6, 46, 3, 1, 'paper');
    }
    R(117, 51, 24, 4, 'wood');
    L(117, 50, 2, 0, 12, 'gold', 1, 3);
  }
  if (scene === 'key') {
    house(104, 9, 50, 35);
    door(111, 44);
    door(133, 44);
    R(111, 17, 13, 5, 'tide');
    R(133, 17, 13, 5, 'bead');
    L(114, 19, 3, 0, 3, 'sun', 2, 1);
    L(136, 19, 3, 0, 3, 'sun', 2, 1);
    R(91, 40, 21, 13, 'wood');
    R(92, 41, 19, 9, 'sand');
    R(94, 42, 7, 7, 'frame');
    R(95, 43, 5, 5, 'gold');
    R(96, 44, 3, 3, 'sand');
    R(100, 44, 9, 3, 'frame');
    R(100, 45, 8, 1, 'gold');
    R(105, 46, 1, 2, 'tile');
    R(108, 46, 1, 2, 'tile');
    L(103, 41, 1, -1, 5, 'mint', 3, 2);
    if (chosen === 1) L(97, 42, -1, -1, 5, 'bead', 2, 2);
  }
  if (scene === 'soap') {
    R(89, 20, 2, 27, 'bark');
    R(132, 20, 2, 27, 'bark');
    sail(85, 15, 52, 13);
    R(88, 40, 48, 9, 'tile');
    R(89, 41, 46, 7, 'wood');
    R(87, 39, 50, 2, 'bark');
    R(87, 39, 50, 1, 'cloth');
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4 - i; j++) {
        const x = 91 + j * 7 + i * 3,
          y = 36 - i * 3;
        R(x, y, 6, 3, 'fronds');
        R(x, y, 5, 2, i % 2 ? 'mint' : 'tips');
        R(x, y, 2, 1, 'paper');
      }
    R(119, 33, 14, 6, 'cloth');
    R(118, 32, 16, 2, 'bark');
    L(120, 31, 3, 0, 4, 'tile', 2, 2);
    L(121, 30, 3, 0, 3, 'bead', 2, 2);
    pot(141, 49, true);
  }
  // Near sill, ink, reed, worn papers and seal.
  R(0, 54, 192, 10, 'bark');
  R(0, 55, 192, 7, 'wood');
  R(0, 54, 192, 1, 'plaster');
  R(0, 59, 192, 1, 'tile');
  L(3, 58, 21, 0, 9, 'coir', 8, 1);
  R(14, 51, 40, 9, 'night');
  R(16, 49, 35, 9, 'cloth');
  R(16, 48, 37, 9, 'paper');
  R(15, 49, 1, 7, 'haze');
  L(22, 50, 0, 2, 3, 'wall', 11, 1);
  R(37, 50, 9, 1, 'coir');
  R(41, 53, 4, 4, 'bead');
  R(42, 52, 2, 6, 'bead');
  R(57, 50, 8, 7, 'night');
  R(58, 48, 6, 3, 'tide');
  R(59, 51, 2, 4, 'pool');
  L(62, 49, 1, -1, 12, 'wood', 2, 1);
  L(67, 43, 1, -1, 7, 'cloth', 2, 2);
  R(143, 53, 22, 7, 'tile');
  R(145, 53, 20, 5, 'bead');
  R(145, 54, 18, 3, 'paper');
  R(147, 49, 23, 5, 'ink');
  R(148, 50, 21, 2, 'haze');
  R(147, 48, 23, 2, 'leaves');
  if (chosen === 0) {
    R(88, 47, 25, 12, 'wood');
    R(89, 48, 23, 10, 'fronds');
    L(91, 50, 0, 3, 2, 'haze', 14, 1);
  }
}
