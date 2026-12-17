// The picture is one woodcut. Every brush works at a single source pixel.
// Light travels from the left. Solids share the same ink and paper.
export const size = [240, 88];
const base = {
  ink: '#201b32',
  night: '#2e2237',
  deep: '#41283a',
  plum: '#674056',
  earth: '#82463e',
  burnt: '#a3513c',
  clay: '#c46c47',
  peach: '#e49059',
  sand: '#f6b975',
  chalk: '#ffda9a',
  paper: '#fff3cb',
  white: '#fffbe1',
  gold: '#ffc450',
  flame: '#ff9234',
  saffron: '#da7b25',
  warm: '#b95328',
  red: '#9d3830',
  berry: '#742d36',
  pink: '#ff9477',
  forest: '#173e43',
  pine: '#175252',
  cedar: '#287059',
  leaf: '#4c8b50',
  pear: '#93ae4d',
  lime: '#d5ce61',
  bank: '#144358',
  lake: '#21647a',
  pool: '#308795',
  blue: '#49b4af',
  aqua: '#88dac1',
  spray: '#c8ecd5',
  cloud: '#ffe2ac',
  haze: '#fdaa6b',
  far: '#c56c54',
  rock: '#844652',
  frost: '#edf9f0',
  smoke: '#b2b9b5',
  steep: '#663c4a',
};
const schemes = {
  oasis: { sky: '#62afbe', mid: '#8cc6bc', low: '#efcf97' },
  library: {
    sky: '#193756',
    mid: '#345877',
    low: '#8586a0',
    haze: '#c29191',
    cloud: '#917389',
    far: '#846385',
    rock: '#514470',
    steep: '#323057',
    earth: '#653756',
    burnt: '#865671',
    clay: '#a9757e',
    peach: '#d69279',
    sand: '#eda571',
    chalk: '#facc89',
    pine: '#1f4754',
    cedar: '#2c5d62',
    leaf: '#4d8380',
    pear: '#92b69a',
  },
  market: {
    sky: '#578fa6',
    mid: '#93b6b4',
    low: '#f4c28a',
    clay: '#b34d3c',
    peach: '#dc7140',
    sand: '#f4a95f',
    chalk: '#fdd899',
    far: '#ce8066',
  },
  farm: {
    sky: '#5bb4ca',
    mid: '#a2dbcf',
    low: '#e9deb0',
    haze: '#d5ca89',
    cloud: '#fff0c5',
    far: '#93aa80',
    rock: '#5c8b73',
    steep: '#356d61',
  },
  camp: {
    sky: '#221b3c',
    mid: '#493966',
    low: '#a3536e',
    haze: '#ef8056',
    cloud: '#97506e',
    far: '#993f54',
    rock: '#5a304c',
    steep: '#39253d',
    sand: '#e69a5f',
    peach: '#ad5949',
    clay: '#924155',
    earth: '#5a2e42',
    burnt: '#773549',
  },
  mountain: {
    sky: '#4d819f',
    mid: '#87b0c2',
    low: '#e4ccbf',
    haze: '#f1bcb1',
    cloud: '#f7cebb',
    far: '#a082a1',
    rock: '#555d86',
    steep: '#363960',
    forest: '#142b43',
    pine: '#223f55',
    cedar: '#345874',
    leaf: '#6389a0',
    pear: '#b2ccc9',
    lime: '#fff0ce',
  },
  coast: {
    sky: '#4fa5b8',
    mid: '#82d1c9',
    low: '#fbde9c',
    cloud: '#fff7d4',
    haze: '#fabe78',
    far: '#c08268',
    rock: '#764957',
    steep: '#414362',
    bank: '#123c55',
    lake: '#135570',
    pool: '#237f90',
    blue: '#30a3ad',
    aqua: '#92dbca',
  },
  palace: {
    sky: '#422d5a',
    mid: '#8e506b',
    low: '#ee865e',
    cloud: '#d56966',
    haze: '#ffc573',
    far: '#d5815c',
    rock: '#9c5351',
    steep: '#66344d',
    forest: '#1e263c',
    pine: '#204251',
    cedar: '#32636c',
    leaf: '#638976',
    pear: '#a7ad6e',
    lime: '#f9d36e',
    sand: '#f7b07a',
    peach: '#e58055',
    clay: '#b35543',
    burnt: '#893941',
    earth: '#662d43',
  },
};
export const places = Object.keys(schemes);
export function studio(plot, id, take, frame = size) {
  const p = { ...base, ...schemes[id] };
  const [w, h] = frame;
  const r = (x, y, a, b, c) => {
    x = Math.round(x);
    y = Math.round(y);
    a = Math.min(w - x, Math.round(a));
    b = Math.min(h - y, Math.round(b));
    if (x < 0) {
      a += x;
      x = 0;
    }
    if (y < 0) {
      b += y;
      y = 0;
    }
    if (a > 0 && b > 0) plot(x, y, a, b, p[c]);
  };
  const dot = (x, y, c) => r(x, y, 1, 1, c);
  const line = (x, y, u, v, c, z = 1) => {
    const n = Math.max(1, Math.abs(x - u), Math.abs(y - v));
    for (let j = 0; j <= n; j++) r(x + ((u - x) * j) / n, y + ((v - y) * j) / n, z, z, c);
  };
  const oval = (x, y, a, b, c) => {
    for (let j = -b; j <= b; j++) {
      const l = Math.round(a * Math.sqrt(1 - (j / (b + 0.15)) ** 2));
      r(x - l, y + j, l * 2 + 1, 1, c);
    }
  };
  let s = 209713 * places.indexOf(id) + 7123;
  const rnd = (n) =>
    Math.floor(n * ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296));
  const record = (label, x, y, width, height) => take?.({ label, x, y, width, height });
  return { id, r, dot, line, oval, rnd, record, p };
}
