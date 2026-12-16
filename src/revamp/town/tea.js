// A short after-tea puzzle. Families use their own object when packing
// a tray. Each lane has one story, kept with the people who shared it.
import { neighbours, wares } from './town.js';
import { beside, roomFor } from './roomGrid.js';
import { record } from './society.js';

export const traditions = [
  [
    'qumash',
    'A square of shade',
    'When the well queue reached the road we passed a square of cloth back along the line. Some days it took half an hour to come home.',
  ],
  [
    'fanus',
    'The lantern by the crossing',
    'Our lantern used to swing in the wind. The children found it easier to follow the moving light, so we left it on the long hook.',
  ],
  [
    'qutn',
    'A soft landing',
    'Auntie tucked cotton in the bottom of the apricot basket. On arrival we ate the top row and gave the perfect ones underneath to our hosts.',
  ],
  [
    'rasm',
    'The missing corner',
    'We passed a drawing of our new wall around the table. Everyone filled one square. The smallest child drew the corner we had forgotten.',
  ],
  [
    'tahin',
    'The flour mark',
    'When the miller borrowed our tray, a floury ring came back on it. We use the ring to measure the rounds.',
  ],
  [
    'kharita',
    'A map of good stops',
    'Our visitors used to circle a place they had rested on the journey. By the end of summer their circles nearly touched.',
  ],
  [
    'kitab',
    'One page each',
    'We kept a book open on the porch all season. No one turned the page until the neighbour who came after work had read it.',
  ],
  [
    'minshafa',
    'Two loops',
    'My uncle sewed a loop on both ends of the washstand towel. Now the little ones can reach the lower one.',
  ],
  [
    'sijill',
    'A page for spare parts',
    'At the back of the repair register we keep a page for parts left over. One handle waited five years for the right little pot.',
  ],
  [
    'tabaq',
    'The plate that walks',
    'Every picker sets a few dates on the same plate. When the plate is full a child takes it to the people who could not climb.',
  ],
  [
    'daftar',
    'The quiet hour',
    'We used to call across the lookout whenever we spotted anything. Now we pass a notebook along the bench. We notice more that way.',
  ],
  [
    'haqiba',
    'A borrowed bag',
    'Our last bag came back from the fig market with a tidy patch on the bottom. Two more went out that evening in the hope of the same treatment.',
  ],
  [
    'badhra',
    'One seed in a fold',
    'We save the first seed of each row in a folded paper. In the wet year the papers gave us a second chance.',
  ],
  [
    'suf',
    'The apprentice’s knot',
    'The first knot of blue wool was much too big. We gave it a home at the end of the tassel where everyone could feel it.',
  ],
  [
    'zahra',
    'An evening invitation',
    'When a spare place opens at our table, we put one jasmine flower on the gate. Whoever comes in brings the flower back.',
  ],
  [
    'jarra',
    'The little jar',
    'The lemon seller gave us a jar so small it held one sip. We use it to let everyone taste the first batch before we sweeten it.',
  ],
  [
    'milaqa',
    'The quiet spoon',
    'Someone tied a twist of mint around the handle of the tea spoon. Now the last person stirring gets the freshest leaves.',
  ],
  [
    'zayt',
    'A drop in the middle',
    'There is one thumb-sized hollow in our plate. We fill it with the first oil from the press and dip in a corner of warm bread.',
  ],
  [
    'tard',
    'The top parcel',
    'Our orange parcels travel in a stack. The top one goes to the driver. There is a little peel tucked beneath the string so nobody forgets.',
  ],
  [
    'maa',
    'The last seat',
    'We put a cup of water at the end of the bench under the palms. That place is for whoever carried the basket.',
  ],
  [
    'risala',
    'The second fold',
    'On the back of every family letter we write where it was read. My oldest letter has travelled farther than I have.',
  ],
  [
    'jadwal',
    'Room for the tide',
    'The ferry timetable has a blank line beside each crossing. The first passenger writes down what the river was doing.',
  ],
  [
    'salla',
    'Exchange basket',
    'Anyone can take a rose from the basket and leave a cutting in its place. Some of the tallest bushes began there.',
  ],
  [
    'milh',
    'A small measure',
    'We keep a pinch of salt in a tiny covered dish. The dish was the first thing we traded when we opened the gate.',
  ],
  [
    'ruqaa',
    'The inside patch',
    'Our favourite patch is hidden inside a sleeve. The first person to mend it left just enough silk for the second.',
  ],
].map(([word, title, memory]) => ({ word, title, memory }));
export const corners = [
  ['fawq', 'yasar'],
  ['fawq', 'yamin'],
  ['taht', 'yasar'],
  ['taht', 'yamin'],
];
export const placeNames = ['Top left', 'Top right', 'Bottom left', 'Bottom right'];

const spread = (items, n) => {
  const options = [...items],
    out = [];
  while (options.length) {
    const count = options.length;
    out.push(options.splice(n % count, 1)[0]);
    n = Math.floor(n / count);
  }
  return out;
};
export function teaGame(s) {
  const host = neighbours[s.id];
  const r = record(s, s.id).studio;
  const guest = neighbours[r?.shared];
  if (!guest || guest === host || r.served !== s.day) return null;
  const other = record(s, guest.id).studio;
  if (other?.ate !== s.day || other.host !== host.id) return null;
  const note = traditions[host.lane];
  const seed = host.id * 7 + guest.id * 5 + s.day * 11;
  const items = [
    ...new Set([
      note.word,
      wares[guest.like],
      wares[host.like],
      ...spread(['shay', 'tamr', 'siniyya', 'khubz'], seed),
    ]),
  ].slice(0, 4);
  const goal = spread(items, seed);
  const shift = 1 + (Math.floor(seed / 4) % 3);
  const start = [...goal.slice(shift), ...goal.slice(0, shift)];
  return { host, guest, note, start, goal, done: r.packed === s.day };
}
export function teaHint(game, board) {
  const first = board.findIndex((word, i) => game.goal[i] !== word);
  return first < 0 ? null : [first, board.indexOf(game.goal[first])];
}
export const swap = (board, i, j) =>
  board.map((x, k) => (k === i ? board[j] : k === j ? board[i] : x));
export function teaCards(s) {
  return traditions.flatMap((note, lane) => {
    const item = s.civic?.tableBook?.[lane];
    if (
      !item ||
      neighbours[item.host]?.lane !== lane ||
      !neighbours[item.guest] ||
      !Number.isInteger(item.day) ||
      item.day < 0 ||
      item.day > s.day
    )
      return [];
    return [{ ...note, lane, ...item }];
  });
}
export function packTea(s, pos, board) {
  const game = teaGame(s);
  if (
    !game ||
    game.done ||
    !beside(roomFor(s), 'table', pos) ||
    !Array.isArray(board) ||
    board.length !== 4 ||
    !game.goal.every((w, i) => w === board[i])
  )
    return s;
  const host = game.host.id,
    guest = game.guest.id,
    day = s.day;
  const friends = { ...s.friends };
  for (const id of [host, guest]) {
    const r = record(s, id);
    friends[id] = {
      ...r,
      points: Math.min(20, r.points + 1),
      studio: {
        ...r.studio,
        ...(id === host
          ? { packed: day, packedFor: guest }
          : { helpedPack: day, packedWith: host }),
      },
    };
  }
  const lane = game.host.lane;
  const tableBook = teaCards(s).some((c) => c.lane === lane)
    ? s.civic.tableBook
    : { ...s.civic?.tableBook, [lane]: { host, guest, day } };
  return { ...s, friends, civic: { ...s.civic, tableBook } };
}
