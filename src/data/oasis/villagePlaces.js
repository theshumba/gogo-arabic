const room = (w, h) => Array.from({ length: h }, (_, y) => (y < 2 ? '#' : '.').repeat(w));
function bank() {
  const rows = Array.from({ length: 28 }, (_, y) => Array.from({ length: 36 }, (_, x) => x < 2 || y < 2 || x >= 34 || y >= 26 ? 'B' : '.'));
  for (const [x, y, w, h, cell] of [[5, 0, 2, 9, '='], [5, 7, 22, 2, '='], [10, 9, 2, 13, '='], [10, 20, 17, 2, '='], [24, 9, 2, 13, '='], [13, 10, 10, 8, '~']]) {
    for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) rows[y + dy][x + dx] = cell;
  }
  return rows.map((row) => row.join(''));
}
const window = (id, x) => ({ id, kind: 'window', x, y: 1, wall: true, word: 'nafidha', look: 'Light from the village path.' });
const exit = (x, to, ax, ay) => ({ id: 'mat', kind: 'doormat', x, y: 9, solid: false, warp: { to, x: ax, y: ay, dir: 'down' } });
const good = (id, asset, word, x, y, on, offset, activity, look) => ({ id, kind: 'on-surface', asset, word, x, y, on, offset, activity, look });
export const VILLAGE_MAP_IDS = {
  pondedge: 'oasis_village:palm_village:pond-edge',
  salmahome: 'oasis_village:palm_village:salma-home',
  noorhome: 'oasis_village:palm_village:noor-home',
  hassanhome: 'oasis_village:palm_village:hassan-home',
};
export const VILLAGE_PLACE_NAMES = { pondedge: 'The pond edge', salmahome: "Jaddah's home", noorhome: "Noor's room", hassanhome: "Hassan's home" };
export const VILLAGE_SPACES = {
  pondedge: { name: 'The pond edge', w: 36, h: 28, interior: false, floor: 'sand', start: { x: 11, y: 10, dir: 'right' },
    boundaryOpenings: [{ x: 4, y: 0, w: 4, h: 5 }], ground: bank(),
    objects: [
      { id: 'village-path', kind: 'exit', x: 6, y: 3, solid: false, warp: { to: 'village', x: 11, y: 15, dir: 'up' } },
      { id: 'pond', kind: 'pond', x: 13, y: 10, w: 10, h: 8, ground: true, word: 'birka', look: 'The pond is sheltered by a stone rim. Walk around the bank.' },
      { id: 'picnic-table', kind: 'table', x: 6, y: 13, w: 2, word: 'tawila', activity: 'pond', look: 'Layla keeps a place for you beside the pond.' },
      { id: 'picnic-rug', kind: 'rug', x: 6, y: 15, w: 3, h: 2, colour: 'green', solid: false },
      good('picnic-dates', 'dates', 'tamr', 6, 13, 'picnic-table', 4, 'pond', 'Dates for the picnic after your listening walk.'),
      { id: 'listening-palm', kind: 'palm', x: 27, y: 11, w: 2, word: 'nakhla', look: 'A palm shades the eastern bank.' },
      { id: 'listening-rock', kind: 'rock', x: 10, y: 18, word: 'sakhra', look: 'A warm rock marks the southern turn.' },
      { id: 'shade-palm', kind: 'palm', x: 4, y: 11, w: 2, word: 'nakhla', look: 'Shade beside the picnic table.' },
      { id: 'young-palm', kind: 'palm-small', x: 28, y: 21, w: 2, word: 'nakhla', look: 'A young palm away from the water.' },
      ...[[12, 20], [14, 20], [22, 8], [24, 8]].map(([x, y], index) => ({ id: `bank-flower:${index}`, kind: 'flowers', x, y, solid: false, word: 'zahra', look: 'Flowers growing on the dry bank.' })),
    ], people: [{ id: 'layla', x: 8, y: 14, dir: 'left', activity: 'pond' }],
  },
  salmahome: { name: "Jaddah's home", w: 14, h: 10, interior: true, floor: 'wood', ground: room(14, 10), start: { x: 6, y: 8, dir: 'up' },
    objects: [window('west-window', 3), window('east-window', 11),
      { id: 'date-shelf', kind: 'storage-shelf', x: 1, y: 3, w: 2, word: 'jarra', look: 'A shelf for the household jars.' },
      good('water-jar', 'jar', 'maa', 1, 3, 'date-shelf', 1, 'host', 'Cool water, ready to offer at the low table.'),
      { id: 'visitors-table', kind: 'table', x: 6, y: 5, w: 2, word: 'tawila', activity: 'host', look: 'A place to greet a visitor and share water.' },
      good('visitors-dates', 'dates', 'tamr', 6, 5, 'visitors-table', 1, null, 'Dates from Jaddah’s palms.'),
      { id: 'books', kind: 'bookshelf', x: 10, y: 2, word: 'kitab', look: 'Stories Jaddah reads beside the window.' },
      { id: 'lamp', kind: 'lamp', x: 12, y: 3, word: 'misbah', look: 'A standing lamp, clear of the doorway.' },
      { id: 'rug', kind: 'rug', x: 5, y: 6, w: 3, h: 2, colour: 'red', solid: false },
      { id: 'plant', kind: 'plant', x: 12, y: 9, word: 'nabta', look: 'A plant beside the open aisle.' },
      exit(6, 'backlanes', 23, 6),
    ], people: [{ id: 'jaddah', x: 8, y: 5, dir: 'left', activity: 'host' }],
  },
  noorhome: { name: "Noor's room", w: 12, h: 10, interior: true, floor: 'tile', ground: room(12, 10), start: { x: 5, y: 8, dir: 'up' },
    objects: [window('window', 6),
      { id: 'bed', kind: 'bed', x: 1, y: 2, h: 2, word: 'sarir', look: 'Noor folds the bed cover before beginning work.' },
      { id: 'wardrobe', kind: 'wardrobe', x: 3, y: 2, word: 'khizana', look: 'Cloth for the household, separate from the stall stock.' },
      { id: 'workbench', kind: 'table', x: 6, y: 5, w: 2, word: 'tawila', activity: 'stock', look: 'Prepare the jars and raisins for Noor’s next stall day.' },
      { id: 'jar-shelf', kind: 'storage-shelf', x: 9, y: 3, w: 2, activity: 'stock', look: 'A dry shelf for the jar.' },
      { id: 'raisin-shelf', kind: 'storage-shelf', x: 9, y: 6, w: 2, activity: 'stock', look: 'A separate shelf for the raisins.' },
      good('stock-jar', 'jar', 'jarra', 6, 5, 'workbench', 1, 'stock', 'A jar on the workbench, ready for its shelf.'),
      good('stock-raisins', 'raisins', 'zabib', 7, 5, 'workbench', 20, 'stock', 'The raisins belong above the floor on their own shelf.'),
      { id: 'rug', kind: 'rug', x: 2, y: 6, w: 3, h: 2, colour: 'blue', solid: false },
      { id: 'plant', kind: 'plant', x: 11, y: 9, word: 'nabta', look: 'A small plant beside the door.' },
      exit(5, 'backlanes', 5, 8),
    ], people: [{ id: 'noor', x: 8, y: 5, dir: 'left', activity: 'stock' }],
  },
  hassanhome: { name: "Hassan's home", w: 14, h: 10, interior: true, floor: 'wood', ground: room(14, 10), start: { x: 6, y: 8, dir: 'up' },
    objects: [window('window', 5),
      { id: 'family-table', kind: 'table', x: 6, y: 4, w: 2, word: 'tawila', activity: 'neighbours', look: 'The family table remembers the neighbours’ bread order.' },
      { id: 'bread-one', kind: 'on-surface', asset: 'bread', x: 6, y: 4, on: 'family-table', offset: 1, word: 'khubz' },
      { id: 'bread-two', kind: 'on-surface', asset: 'bread', x: 7, y: 4, on: 'family-table', offset: 11, word: 'khubz' },
      { id: 'bread-three', kind: 'on-surface', asset: 'bread', x: 7, y: 4, on: 'family-table', offset: 21, word: 'khubz' },
      { id: 'jars', kind: 'jars', x: 1, y: 2, w: 2, word: 'jarra', look: 'Household supplies kept on the dresser.' },
      { id: 'bed', kind: 'bed', x: 12, y: 2, h: 2, word: 'sarir', look: 'A quiet corner after the stall closes.' },
      { id: 'books', kind: 'bookshelf', x: 10, y: 2, word: 'kitab', look: 'The household’s books, away from the stall.' },
      { id: 'rug', kind: 'rug', x: 5, y: 5, w: 3, h: 2, colour: 'green', solid: false },
      { id: 'lamp', kind: 'lamp', x: 3, y: 3, word: 'misbah', look: 'A lamp beside the household stores.' },
      exit(6, 'village', 2, 16),
    ], people: [{ id: 'hassan', x: 8, y: 4, dir: 'left', activity: 'neighbours' }],
  },
};
