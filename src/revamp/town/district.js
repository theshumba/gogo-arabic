// Each row describes a plan from north west to south east. The landmarks
// are attached to the physical corners so daily rotas cannot move them.
const plans = [
  // Lane, order of the four squares, offset in tiles, paving, shade, local work
  ['Acacia', '0123', [0, 1, -2, 2], 'commons', 'pine', 'shade bench pergola hive', 'steps'],
  ['Amber', '2130', [-2, -1, 3, -2], 'fan', 'oak', 'lantern cabinet hive cart', 'terrace'],
  ['Apricot', '1302', [2, -3, 1, 3], 'grove', 'clay', 'press trees trays pergola', 'terrace'],
  ['Blue Tile', '3210', [-2, 2, 2, -2], 'pool', 'blue', 'mosaic well bath tiles', 'canal'],
  ['Bread', '0231', [1, -2, -1, 3], 'cross', 'brick', 'oven grain trays cart', 'steps'],
  ['Caravan', '1023', [-3, 3, -3, 2], 'commons', 'wood', 'cart canopy water chest', 'court'],
  ['Cedar', '3021', [3, 2, 1, -1], 'grove', 'pine', 'saw bench library shade', 'steps'],
  ['Clay', '3201', [2, 2, -3, -2], 'pool', 'clay', 'jugs bath kiln well', 'canal'],
  ['Copper', '2013', [0, -3, 2, 0], 'fan', 'brick', 'lantern trays cabinet canopy', 'court'],
  ['Date', '1032', [-2, 3, 2, -2], 'grove', 'oak', 'dates cart water trees', 'court'],
  ['Dove', '3012', [1, -3, -2, 1], 'cross', 'navy', 'post shade cart water', 'steps'],
  ['Fig', '1320', [2, 1, -2, -3], 'commons', 'plum', 'trees oven jars press', 'terrace'],
  ['Garden', '3120', [-2, 0, 2, 1], 'pool', 'leaf', 'glass pergola hive well', 'canal'],
  ['Indigo', '2301', [3, -3, 0, -1], 'cross', 'navy', 'loom dye bath canopy', 'canal'],
  ['Jasmine', '0312', [2, 3, -2, -2], 'grove', 'turquoise', 'pergola jugs shade glass', 'terrace'],
  ['Lemon', '3102', [-3, 1, 1, -2], 'fan', 'pine', 'citrus press tea jars', 'steps'],
  ['Mint', '1203', [-1, -2, 2, 3], 'pool', 'turquoise', 'tea glass bath shade', 'canal'],
  ['Olive', '2031', [3, 2, 1, -3], 'cross', 'pine', 'jars trees press cart', 'court'],
  ['Orange', '1230', [-2, 3, 3, -3], 'grove', 'brick', 'trays tea citrus pergola', 'court'],
  ['Palm', '0132', [-3, -1, 2, 1], 'commons', 'leaf', 'bench dates saw shade', 'canal'],
  ['Paper', '2103', [1, -2, -1, 2], 'cross', 'plum', 'library post cabinet chest', 'steps'],
  ['Reed', '0321', [0, 3, 0, -3], 'pool', 'blue', 'water loom well bath', 'canal'],
  ['Rose', '2310', [2, -1, -3, 3], 'fan', 'rose', 'hive glass jars shade', 'terrace'],
  ['Salt', '3210', [3, -3, -2, 2], 'commons', 'navy', 'salt cart trays well', 'court'],
  ['Silk', '0213', [-1, 2, -1, 3], 'fan', 'plum', 'canopy loom dye mosaic', 'steps'],
];
export const districts = plans.map(([name, order, offsets, paving, tone, marks, grade]) => ({
  name,
  order,
  offsets,
  paving,
  tone,
  marks: marks.split(' '),
  grade,
}));
export const squareOf = (spot, lane = 0) => {
  const { order, offsets } = districts[lane];
  const n = order.indexOf(String(spot));
  return [18 + 41 * (n % 2) + offsets[n], 13 + 20 * Math.floor(n / 2) + Number(offsets[n] < 0)];
};
export function doors(i, district) {
  const k = i % 5;
  const { grade } = district;
  const front = {
    steps: [0, -1, 0, -1, 0],
    court: [1, 0, -1, 0, 1],
    canal: [-1, 0, 1, 0, -1],
    terrace: [1, 1, 0, -1, -1],
  }[grade];
  const projected = i % 10 >= 5;
  return [1 + 7 * k + (projected ? 41 : 0), (i < 10 ? 7 : 27) + front[projected ? 4 - k : k]];
}
export function water(x, y, plan) {
  if (plan.grade !== 'canal' || x < 39 || x > 40) return null;
  if ([4, 5, 12, 13, 14, 23, 24, 29, 30, 34, 35, 36, 41].includes(y)) return 'bridge';
  if (y >= 16 && y <= 21) return 'square';
  return 'channel';
}
export const partyPositions = [
  [
    [-5, 1],
    [-2, 3],
    [2, 2],
    [5, 4],
    [8, 1],
  ],
  [
    [-7, 3],
    [-4, 1],
    [-2, 4],
    [3, 1],
    [6, 3],
  ],
  [
    [-8, 2],
    [-3, 2],
    [2, 4],
    [4, 2],
    [7, 1],
  ],
  [
    [-5, 3],
    [-2, 1],
    [2, 2],
    [5, 1],
    [8, 3],
  ],
];
