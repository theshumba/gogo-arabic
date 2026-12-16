import { draw, dyes, ink } from './tailor.js';
const studio = {
  ink,
  wood: dyes[12][1],
  trim: dyes[12][2],
  case: dyes[13][1],
  shadow: dyes[13][2],
  rail: dyes[4][1],
  wall: dyes[13][3],
  light: dyes[3][3],
  floor: '#cb935b',
  shade: '#a16841',
  edge: '#ebbb80',
  brick: dyes[1][2],
};
const colour = (c) => studio[c] ?? c;
export function portrait(g, w, dir = 'down', pose = 'idle', phase = 0) {
  const box = (x, y, width, height, c) => {
    g.fillStyle = colour(c);
    g.fillRect(x, y, width, height);
  };
  const edge = (x, y, width, height, c) => {
    box(x, y, width, height, 'trim');
    box(x + 1, y + 1, width - 2, height - 2, c);
  };
  const length = 56;
  box(0, 0, length, 46, 'wall');
  box(0, 0, length, 5, 'case');
  box(0, 2, length, 1, 'shadow');
  box(0, 30, length, 3, 'wood');
  for (let y = 33; y < 46; y += 4) {
    box(0, y, length, 4, 'shade');
    box(0, y, length, 3, 'floor');
    box(0, y, length, 1, 'edge');
    for (let x = (y % 8) * 2; x < 56; x += 19) box(x, y, 1, 3, 'shade');
  }
  for (const side of [0, 1]) {
    const x = side ? 47 : 0;
    edge(x, 4, 9, 32, 'wood');
    box(x + 1, 6, 7, 24, 'shadow');
    for (let j = 0; j < 3; j++) {
      edge(x + 1, 9 + j * 8, 7, 7, 'trim');
      box(x + 2, 11 + j * 8, 5, 4, dyes[[0, 1, 5, 7, 2, 8][side * 3 + j]][1]);
      box(x + 4, 11 + j * 8, 1, 4, 'wall');
    }
    edge(x, 5, 9, 3, 'rail');
    const z = side ? 41 : 12;
    box(z, 4, 1, 4, 'wood');
    edge(z - 2, 7, 5, 6, 'rail');
    box(z - 1, 8, 2, 3, 'light');
    box(z, 13, 1, 1, 'wood');
  }
  edge(17, 0, 22, 5, 'case');
  box(19, 1, 18, 1, 'light');
  for (let i = 0; i < 7; i++) box(18 + i * 3, 4, 2, 1, 'rail');
  for (let x = 9; x < 47; x += 3) {
    box(x, 35, 1, 7, 'light');
  }
  edge(10, 35, 36, 7, 'brick');
  box(12, 36, 32, 1, 'rail');
  box(12, 40, 32, 1, 'rail');
  box(20, 37, 16, 2, 'trim');
  const face =
    pose === 'idle' && w.idle === 3 && phase === 2
      ? { left: 'down', right: 'down', down: 'left', up: 'right' }[dir]
      : dir;
  draw(g, w, 20, 14, face, phase, pose, phase);
}
