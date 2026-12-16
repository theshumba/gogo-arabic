import { pieceName, designFor } from './furnishings.js';
import { orderId } from './joinery.js';

// Rows are native six-by-four rooms. A dot preserves an open walking
// route when additional furniture is installed. @ is a joinery piece
// made for this address. The three marked work stops are named by plot.
const rooms = {
  House: [
    'The letter room',
    'A stack of notes for new neighbours is waiting on the desk.',
    [10, 2, 17, 1, '318631'],
    [1, 3, 6],
    '15 82 . 76 52 117/0 . . 5 . 25/6 12 126 . @ ./57 . 14 . 7 22',
    [
      [1, 'risala', 'Find the envelope beside the ink.'],
      [0, 'kitab', 'Look up the new address in the books.'],
      [5, 'misbah', 'Leave a light for the evening reader.'],
    ],
    'The address was right. The ink on the corner was still wet when the reply arrived.',
    'Paper',
  ],
  Bakery: [
    'The cooling room',
    'The delivery tray is one loaf short.',
    [1, 3, 17, 4, '361813'],
    [9, 8, 4],
    '84 92 64 . 69 97/90 . 56 . @ 116/62 . 127 . 4 ./98 21 . 47 45 70',
    [
      [2, 'salla', 'Measure a basket of grain at the hopper.'],
      [8, 'tawila', 'Shape the dough at the long work surface.'],
      [0, 'khubz', 'Collect the last loaf at the oven.'],
    ],
    'The warm loaf slipped into its paper bag just before the courier reached the door.',
    'Flour',
  ],
  'Date palm': [
    'The grove shelter',
    'We are marking a safe place to rest in the shade.',
    [7, 8, 6, 4, '641163'],
    [23, 2, 6],
    '152 146 . 149 . 142/39 . 126 . 40 138/. 50 . 8 . 90/143 . @ . 71 116',
    [
      [0, 'nakhla', 'Check the age label on the small palm.'],
      [3, 'maa', 'Fill a cup from the barrel.'],
      [20, 'zahra', 'Set the label beside the pollinator flowers.'],
    ],
    'The new marker casts a narrow shadow along the rim of the planter.',
    'Date',
  ],
  'Date store': [
    'The weighing room',
    'A family ordered a basket for a long trip.',
    [17, 4, 17, 0, '396418'],
    [9, 1, 4],
    '64 70 70 . 62 116/114 . . 21 4 ./@ 41 . 128 . 16/68 . 50 . 98 152',
    [
      [1, 'tamr', 'Choose the soft dates in the left crate.'],
      [4, 'salla', 'Take a basket from the tower.'],
      [6, 'habl', 'Tie the handles at the packing table.'],
    ],
    'One end of the cord is longer so the youngest traveller can reach it.',
    'Reed',
  ],
  'Fruit tree': [
    'The orchard pantry',
    'The first little jars need labels before they go out.',
    [5, 4, 2, 2, '162831'],
    [20, 3, 10],
    '139 95 70 100 . 96/. 21 . @ 116 ./141 . 47 . 37 62/143 . 140 129 . 82',
    [
      [0, 'shajara', 'Read the wooden label on the citrus tree.'],
      [1, 'salla', 'Lift the basket by the press.'],
      [23, 'waraqa', 'Collect a clean sheet at the letter desk.'],
    ],
    'The labels show which tree the fruit came from. One jar has two names.',
    'Apple',
  ],
  Well: [
    'The bucket workshop',
    'The spare handle and its winding cord are on two different benches.',
    [11, 9, 9, 2, '982613'],
    [30, 8, 8],
    '66 113 . 111 . 117/. @ . 105 4 99/149 . 128 . 116 ./. 3 . 114 . 22',
    [
      [1, 'khashab', 'Find the smoothest timber on the rack.'],
      [9, 'adah', 'Pick out the small tool at the workbench.'],
      [12, 'maa', 'Try the handle with a barrel of water.'],
    ],
    'No wobble at the rim. The new handle hangs straight.',
    'Timber',
  ],
  'Fruit stall': [
    'The tasting counter',
    'A visitor wants to try the fruit before choosing a crate.',
    [8, 2, 17, 5, '318613'],
    [11, 7, 5],
    '70 139 95 . 70 96/98 . 62 21 . 116/. 45 @ 45 . 138/140 . 127 . 87 .',
    [
      [8, 'salla', 'Choose a basket with a low rim.'],
      [14, 'maida', 'Set the dish on the big table.'],
      [22, 'shay', 'Finish with a cup at the counter.'],
    ],
    'The visitor chose a whole crate and left a pear for the next person.',
    'Apple',
  ],
  Laundry: [
    'The pressing room',
    'The cloth for the guest table must be folded before dusk.',
    [12, 8, 11, 2, '683169'],
    [34, 5, 6],
    '132 132 . 149 99 53/71 . 104 . 134 ./59 . 126 . @ 116/. 13 . 25 . 22',
    [
      [3, 'maa', 'Dampen the clean cloth at the barrel.'],
      [0, 'qumash', 'Lift the shortest cloth from the first line.'],
      [8, 'mandil', 'Fold a tablecloth on the worktable.'],
    ],
    'The pressed corners meet exactly. The table will be ready for guests.',
    'Cloth',
  ],
  'Garden hut': [
    'The potting room',
    'The window box needs a cutting that can live in the shade.',
    [6, 4, 17, 1, '613186'],
    [21, 8, 6],
    '65 144 147 . 80 116/. 143 . 104 . 149/39 . 126 22 . @/139 140 . 71 90 .',
    [
      [2, 'hadiqa', 'Choose a sheltered tray in the greenhouse.'],
      [11, 'maa', 'Wet the roots at the water barrel.'],
      [4, 'zahra', 'Save one bloom in the flower press.'],
    ],
    'A little green shoot is already turning towards the window.',
    'Petals',
  ],
  Market: [
    'The traders’ hall',
    'A new seller needs a sign and a place at the long counter.',
    [3, 1, 11, 2, '933819'],
    [16, 10, 8],
    '75 . 76 17 78 @/87 21 . . 114 116/. 45 11 45 . 70/133 62 . 127 . 98',
    [
      [2, 'waraqa', 'Take a long sheet from the scroll shelves.'],
      [4, 'suq', 'Put the market sign on the easel.'],
      [14, 'maida', 'Save a place at the dining table.'],
    ],
    'The new stall has a name now. The owner wrote it twice to make it straight.',
    'Paper',
  ],
  'Spice shop': [
    'The tea cupboard',
    'The tea blend is missing its last little spoonful.',
    [1, 7, 18, 5, '861319'],
    [6, 11, 5],
    '89 112 . 69 85 90/100 . 12 . 4 ./@ 42 128 42 . 117/86 . 97 . 50 140',
    [
      [5, 'maa', 'Fill the small pot at the cooler.'],
      [0, 'raff', 'Find the cinnamon on the spice shelf.'],
      [8, 'shay', 'Set the first cup on the tea table.'],
    ],
    'The smallest jar gave the whole room its scent back.',
    'Cinnamon',
  ],
  'Weaving room': [
    'The long loom',
    'A blue band at the edge of a cloth came loose overnight.',
    [13, 5, 17, 1, '369138'],
    [13, 7, 10],
    '133 101 . 103 . 131/102 134 . 104 . 116/. 4 127 . 135 132/71 . @ 41 . 59',
    [
      [6, 'khayt', 'Spin a little extra thread.'],
      [9, 'ibra', 'Choose the needle on the tailor table.'],
      [1, 'qumash', 'Check the repaired cloth at the loom.'],
    ],
    'Run a finger down the edge. The new band lies flat.',
    'Cord',
  ],
  Farmhouse: [
    'The breakfast room',
    'The first workers are back from the fields.',
    [17, 8, 18, 0, '362318'],
    [5, 4, 8],
    '60 91 . 85 83 97/90 . 45 . @ ./45 11 45 128 . 57/70 . 140 . 37 152',
    [
      [6, 'maa', 'Set a jug beside the cooler.'],
      [4, 'khubz', 'Take the bread from the clay oven.'],
      [13, 'wajba', 'Serve the first meal at the table.'],
    ],
    'We pulled up a stool for the last visitor. There was just enough for another bowl.',
    'Flour',
  ],
  Stable: [
    'The saddle cloth store',
    'The morning delivery needs something to keep the boxes apart.',
    [18, 3, 17, 4, '391836'],
    [17, 2, 4],
    '113 67 58 . 59 116/151 . 114 . 71 ./@ . 127 4 . 105/149 99 . 133 . 68',
    [
      [0, 'khashab', 'Check the length of the timber.'],
      [21, 'qumash', 'Pick a thick cloth from the display.'],
      [8, 'habl', 'Take a cord from the packing bench.'],
    ],
    'The cart can take the turn by the gate without a single jar knocking.',
    'Fibre',
  ],
  'Cloth stall': [
    'The sample room',
    'The blue and green swatches have traded places.',
    [15, 2, 18, 1, '361983'],
    [3, 4, 6],
    '133 133 . 59 . 72/134 . 104 . 102 116/19 . 126 @ . 131/71 82 . 109 . 42',
    [
      [0, 'qumash', 'Find the original cloth on the left.'],
      [6, 'khayt', 'Compare it with a loose end in the yarn basket.'],
      [19, 'risala', 'Write the corrected colours at the letter desk.'],
    ],
    'The samples hang in order from pale water to deep blue.',
    'Cloth',
  ],
  Fountain: [
    'The tiled court',
    'The new mosaic lacks a final strip of colour.',
    [10, 9, 11, 2, '169631'],
    [33, 7, 11],
    '141 108 . 112 . 146/138 . 136 . 107 116/. 40 129 40 . @/90 . 142 . 137 .',
    [
      [1, 'adah', 'Collect a tool at the tile bench.'],
      [3, 'maa', 'Mix a little water with the pigment.'],
      [8, 'daw', 'Check the tiles in the light from the fountain.'],
    ],
    'A narrow silver line runs from the pool to the first step now.',
    'Tile',
  ],
  'Honey stall': [
    'The bottling room',
    'The smallest jars are for a batch from the garden flowers.',
    [3, 6, 17, 1, '613893'],
    [23, 1, 6],
    '100 @ 148 . 96 144/62 . 54 . 4 ./115 . 128 114 . 121/142 . 50 . 71 117',
    [
      [1, 'zahra', 'Read the flower label beside the blooms.'],
      [2, 'asal', 'Collect the honey at the spinner.'],
      [15, 'salla', 'Pack a sample basket at the long table.'],
    ],
    'One jar catches the light like amber. We put it at the front.',
    'Honey',
  ],
  'Tool shop': [
    'The repair counter',
    'The small cabinet needs a new wooden runner.',
    [9, 0, 18, 5, '893161'],
    [17, 6, 4],
    '111 113 . 66 67 116/105 . 4 . @ ./68 . 127 107 . 114/. 37 . 55 . 90',
    [
      [3, 'adah', 'Find the tool on the wall rack.'],
      [1, 'khashab', 'Take a short length of wood.'],
      [6, 'warsha', 'Fit the runner at the workshop bench.'],
    ],
    'The drawer opens with one finger. The owner keeps trying it again.',
    'Boards',
  ],
  'Tool shed': [
    'The fitting room',
    'The spare chairs have come back from the big meal.',
    [18, 1, 17, 4, '318863'],
    [16, 5, 4],
    '66 111 113 . 67 58/3 . 105 4 . 116/. 5 128 5 36 ./114 . @ 41 . 149',
    [
      [13, 'kursi', 'Check the left chair for a loose joint.'],
      [1, 'adah', 'Look for the small tool inside the chest.'],
      [8, 'watad', 'Choose a wooden peg at the bench.'],
    ],
    'The chair no longer clicks when someone sits down.',
    'Timber',
  ],
  'Farm kitchen': [
    'The soup room',
    'The midday soup is ready for its last taste.',
    [2, 9, 17, 2, '681331'],
    [10, 4, 6],
    '84 . 89 86 54 97/90 140 . 4 . 93/. 45 @ 45 128 ./70 . 11 . 37 116',
    [
      [18, 'jazar', 'Choose three carrots at the crate.'],
      [3, 'wajba', 'Taste the meal at the kettle.'],
      [20, 'maida', 'Place a bowl on the dining table.'],
    ],
    'The last bowl is waiting under a plate for the rider coming home.',
    'Carrot',
  ],
};
export const roomPlans = Object.fromEntries(
  Object.entries(rooms).map(
    ([
      item,
      [title, note, [wallpaper, wall, floor, ground, hang], joinery, grid, tasks, thanks, reward],
    ]) => {
      const shapes = grid
        .split('/')
        .flatMap((r) => r.split(' '))
        .map((id) => (id === '.' ? null : id === '@' ? orderId(...joinery) : Number(id)));
      const work = tasks.map(([at, word, hint]) => ({ at, word, hint, s: shapes[at] }));
      const style = { wallpaper, wall, floor, ground, hang: hang.split('').map(Number) };
      return [item, { item, title, note, shapes, work, style, thanks, reward }];
    }
  )
);
const serve = ['Teapot', 'Teacup', 'Date plate'];
const decorate = {
  10: ['Book', 'Ink pot', 'Scroll'],
  11: ['Water jug', 'Loaf', 'Fruit bowl'],
  12: serve,
  13: ['Blue vase', 'Candle'],
  21: ['Fruit bowl', 'Loaf', 'Honey jar'],
  47: ['Teacup', 'Teapot', 'Loaf'],
  50: serve,
  52: ['Candle'],
  54: ['Loaf', 'Spice box', 'Water jug'],
  56: ['Loaf', 'Cloth roll'],
  74: ['Book'],
  82: ['Letter', 'Ink pot', 'Scroll'],
  104: ['Thread', 'Cloth roll'],
  105: ['Scroll', 'Lantern'],
  114: ['Cloth roll', 'Letter', 'Thread'],
};
export function furnish(plan) {
  const pieces = {};
  for (const [position, s] of plan.shapes.entries()) {
    if (s === null) continue;
    const d = designFor(s),
      finish =
        position % 3 === 0 ? plan.style.wallpaper : position % 3 === 1 ? 17 : plan.style.floor;
    const item = pieceName(s, (plan.style.wall + position) % 10, finish);
    const decor = (decorate[s] || (d.use === 'serve' ? serve : [])).slice(0, d.slots);
    pieces[position] = { item, loan: true, crafted: false, ...(decor.length ? { decor } : {}) };
  }
  return { pieces, locker: [], style: structuredClone(plan.style) };
}
