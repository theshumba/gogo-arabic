// The glasshouse has fifteen by nine stepping stones. There is a clear
// lane along each outside wall. An upper-case tile is a broken connection
// that must be repaired before the three bells can carry a message.
export const wide = 15,
  high = 9;
export const cell = (x, y) =>
  Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < wide && y >= 0 && y < high
    ? y * wide + x
    : -1;
export const point = (n) => [n % wide, Math.floor(n / wide)];
export const valid = (n) => Number.isInteger(n) && n >= 0 && n < wide * high;
export const origin = cell(7, 7),
  hub = cell(7, 4),
  bells = [cell(2, 1), cell(7, 1), cell(12, 1)];
export const dirs = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
export function add(n, dx, dy) {
  const [x, y] = point(n);
  return valid(n) ? cell(x + dx, y + dy) : -1;
}
export function nextTo(n) {
  return Object.values(dirs)
    .map(([x, y]) => add(n, x, y))
    .filter(valid);
}
export const gap = (a, b) =>
  Math.max(
    Math.abs((a % wide) - (b % wide)),
    Math.abs(Math.floor(a / wide) - Math.floor(b / wide))
  );
export function side(a, b) {
  const [x, y] = point(a),
    [u, v] = point(b);
  return Math.abs(x - u) > Math.abs(y - v) ? (u > x ? 'right' : 'left') : v > y ? 'down' : 'up';
}
// Each garden has its own permanent walkways. Even an enthusiastic use
// of heat can be reversed by changing sleeves at no cost.
const plans = [
  [
    // Water from the Oasis. Learn one material at a time.
    '...............',
    '....g.....g....',
    '..#..g...g..#..',
    '..#.........#..',
    '...............',
    '......gGg......',
    '...+.......+...',
  ],
  [
    '.w...........w.',
    '.w....###....w.',
    '.ww.........ww.',
    '...:.......:...',
    '...www...www...',
    '.....wwWww.....',
    '...+.......+...',
  ],
  [
    '....:.....:....',
    '.iii.......iii.',
    '...i..###..i...',
    '.+.i.......i.+.',
    '...i...I...i...',
    '...:...i...:...',
    '...............',
  ],
  [
    '.....g...g.....',
    '...g..###..g...',
    '...#.......#...',
    '.Pwwww...wwwwP.',
    '...#.wwwww.#...',
    '..+....w....+..',
    '...............',
  ],
  [
    '...:.......:...',
    '...:..###..:...',
    '.ttt.......ttt.',
    '.....:...:.....',
    '.....T...T.....',
    '.+.ttt...ttt.+.',
    '...............',
  ],
  [
    '...............',
    '.i#i..i.i..i#i.',
    '.i.i...I...i.i.',
    '...#.......#...',
    '.....w...w.....',
    '...wwW...Www...',
    '.+...........+.',
  ],
  [
    '...w.......w...',
    '...wwP...Pww...',
    '.....#...#.....',
    '.:::.......:::.',
    '....wwwwwww....',
    '..+....W....+..',
    '...............',
  ],
  [
    '...#.......#...',
    '.ggG..:::..Ggg.',
    '.....g...g.....',
    '.....g...g.....',
    '.##...iIi...##.',
    '...+.......+...',
    '...............',
  ],
  [
    '.g...........g.',
    '.g.wwP...Pww.g.',
    '...w...#...w...',
    '..ww.......ww..',
    '..#.tt...tt.#..',
    '..+.Tg...gT.+..',
    '.....G.........',
  ],
  [
    '......:.:......',
    '..iI..:.:..Ii..',
    '..i..wwwww..i..',
    '.....W...W.....',
    '...#.......#...',
    '...#..gGg..#...',
    '.+...........+.',
  ],
  [
    '...t.......t...',
    '.#tT.......Tt#.',
    '.....#...#.....',
    '.wwwwP...Pwwww.',
    '..#..g...g..#..',
    '..+..G...G..+..',
    '...............',
  ],
  [
    '.....g...g.....',
    '..Gggg...gggG..',
    '....w.....w....',
    '.+.Ww.....wW.+.',
    '...ww..:..ww...',
    '...Pw..I..wP...',
    '...............',
  ],
  [
    '...............',
    '..wP..:.:..Pw..',
    '...w..tTt..w...',
    '...W.......W...',
    '..:#...I...#:..',
    '.+....iii....+.',
    '...............',
  ],
  [
    '.....:...:.....',
    '.gGg.:.T.:.gGg.',
    '......t.t......',
    '.I...g...g...I.',
    '..#..w...w..#..',
    '..+.WP...PW.+..',
    '...............',
  ],
];
export const details = {
  G: ['Dry grass', 'Heat', 'Grass burns away.'],
  W: ['Water', 'Frost', 'Water freezes into a path.'],
  I: ['Ice', 'Bare', 'A heavy stroke breaks the ice.'],
  P: ['Copper pin', 'Current', 'Connected water carries the pulse.'],
  T: ['Hot stone', 'Frost', 'The stone cools.'],
};
const plain = '.'.repeat(wide);
export const layouts = plans.map((rows) => {
  if (rows.length !== 7 || rows.some((row) => row.length !== wide))
    throw Error('Bad glasshouse plan');
  const source = plain + rows.join('') + plain;
  return {
    source,
    floor: source.toLowerCase(),
    jobs: [...source].flatMap((c, i) => (details[c] ? [i] : [])),
  };
});
export const dry = (floor, p) =>
  valid(p) && '.i+_'.includes(floor[p]) && p !== hub && !bells.includes(p);
export const flood = (floor, p) => {
  if (!valid(p) || !'wp'.includes(floor[p])) return [];
  const stream = new Set([p]);
  for (const n of stream) for (const x of nextTo(n)) if ('wp'.includes(floor[x])) stream.add(x);
  return [...stream];
};
