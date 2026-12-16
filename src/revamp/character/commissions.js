import { ports, merchantWord, region } from './quays.js';
// Follow the first address all the way round the harbour, or choose the
// second to go where the parcel matters most to you. Both give a receipt.
const work = [
  [
    12,
    'A book that opens flat',
    'The evening readers need both hands free to trace the map. I can bind a wide page if you bring paper and a lamp.',
    [23, 21],
    [
      'Reading copy',
      'The readers laid the book across two desks. Two children could follow the same bend in the river.',
    ],
    [
      23,
      'Archive copy',
      'The runners put the new copy on a lower shelf. Anyone could reach it from a chair.',
    ],
  ],
  [
    17,
    'Six short visits',
    'Our newest reader only has a little time between boats. We need a book and a sheet to mark six places.',
    [12, 23],
    [
      'Lantern list',
      'The lamp makers put a light above every place on the list. The reader came back after the last boat.',
    ],
    [
      12,
      'Binding list',
      'The binders fixed six ribbons to the spine. We had to leave an extra one for the ferry clerk.',
    ],
  ],
  [
    21,
    'Paper windows',
    'A metal shade casts a hard line across the desk. Bring a sheet and the notebook of cut-out shapes.',
    [23, 17],
    [
      'Light the shelves',
      'A patch of soft light reached the labels on the bottom shelf for the first time.',
    ],
    [
      17,
      'Light the porch',
      'The last reader left a little pool of light for the person coming in.',
    ],
  ],
  [
    23,
    'The lost level marks',
    'A bundle of canal notes came loose. The old book has the dates. The notebook has the measurements.',
    [12, 17],
    [
      'Send a clean copy',
      'At the well, someone held the copy against the old stone. The faint line was still there.',
    ],
    [
      21,
      'Trace a shade',
      'The lamp makers traced the canal bends onto paper. The evening light drew a map on the wall.',
    ],
  ],
  [
    10,
    'A measuring jar',
    'No two jars at the spring are the same size. I need a lump of clay and a sketch of the old measure.',
    [16, 2],
    [
      'Keep one standard',
      'The tile makers marked the height on a row of blue tiles. Every new jar could stand against it.',
    ],
    [
      2,
      'Take it to the water',
      'The surveyors took the jar down to the lowest reach and brought it back brimming.',
    ],
  ],
  [
    16,
    'The missing square',
    'There’s a gap in the blue border. Bring water in a jar and a drawing of the other side.',
    [10, 2],
    [
      'Set a depth mark',
      'A pale clay square now marks the shallow end. You can see it through the ripples.',
    ],
    [
      10,
      'Mend the well seat',
      'The tiler fitted the new clay square so neatly that the waiting children had to feel for the join.',
    ],
  ],
  [
    2,
    'The quieter crossing',
    'Wheels and walkers meet in one narrow strip. A board and soft clay will let us draw another way around.',
    [5, 16],
    [
      'Mark a second path',
      'The keepers moved their delivery carts to the wider approach before the market opened.',
    ],
    [
      16,
      'Copy a paving pattern',
      'The tile makers marked the quieter way with a narrow blue line. It runs all the way to the fountain.',
    ],
  ],
  [
    5,
    'A board for the roots',
    'Water pools under the timber at one end of the bridge. I need a drawing and a jar for a small test piece.',
    [2, 10],
    [
      'Make a plant shelf',
      'The nursery lifted its pots off the wet paving. The old board had just enough room for one more.',
    ],
    [
      10,
      'Build a jar rack',
      'The well crew turned the board on its side and fitted the smallest jars along the front.',
    ],
  ],
  [
    22,
    'First green shoots',
    'The children keep asking how a field begins. Bring a tray and some wheat to start a row of shoots.',
    [18, 6],
    [
      'Test the tray',
      'The carpenters lowered the lip until everyone at the workbench could see the new leaves.',
    ],
    [
      1,
      'Share a seedling',
      'The apple seller set the little shoots beside the largest tree in the orchard.',
    ],
  ],
  [
    18,
    'A light tray',
    'The large harvest trays are hard to pass over the counter. Let’s try a plant at one end and apples at the other.',
    [22, 1],
    [
      'Carry the first grain',
      'The farmers used the short handles to pass the tray from hand to hand up the terrace.',
    ],
    [
      22,
      'Give the nursery a tray',
      'Someone slid the tray across the low bench. The pots stayed upright all the way.',
    ],
  ],
  [
    6,
    'A sheaf for the road',
    'A new farmer wants to see the crop at two stages. Bring a young plant and a tray for the grain.',
    [22, 18],
    [
      'Line the fruit boxes',
      'The orchard stewards kept the wheat and used the stalks to cushion the fruit.',
    ],
    [
      22,
      'Save seed grain',
      'The nursery tied the sheaf beside the planting bed and saved a handful for later.',
    ],
  ],
  [
    1,
    'Apples in a single layer',
    'The bottom row bruised on the last trip. A shallow tray and a little wheat straw should help.',
    [18, 6],
    [
      'Trade for dates',
      'The palm growers unpacked every apple intact. A handful of early dates came back on the tray.',
    ],
    [
      6,
      'Send lunch uphill',
      'The last apple made it to the very top. The farmer kept the straw for the return walk.',
    ],
  ],
  [
    14,
    'The softest bunch',
    'The first dates loosen on the way down. A cloth patch and wool ties will make a small sling.',
    [4, 8],
    [
      'Thank the menders',
      'The menders sat on the step to eat. One of them found a date still resting in the fold.',
    ],
    [
      9,
      'Save the soft ones',
      'The baker set the soft dates apart for the first batch of filled rolls.',
    ],
  ],
  [
    4,
    'A pocket in the lining',
    'The date pickers keep losing their place in the rows. Bring dates for sizing and wool to edge a pocket patch.',
    [14, 8],
    [
      'Leave a sample',
      'The weavers copied the little patch across the next strip of cloth. Every pocket held a handful.',
    ],
    [
      14,
      'Mend the picking bag',
      'A picker counted the last row simply by feeling the full pocket.',
    ],
  ],
  [
    8,
    'The warm basket',
    'The bread cools before it reaches the grove. I need one loaf for size and a patch to test against the wool.',
    [9, 4],
    [
      'A liner for the oven crew',
      'The baker put a clean cloth over the wool. The last customer took home a warm roll.',
    ],
    [
      4,
      'Pass on the pattern',
      'The menders fitted a removable lining so the bag could be washed between rounds.',
    ],
  ],
  [
    9,
    'Breakfast at the station',
    'The first coach leaves before the market opens. Bring dates and wool for a lined basket.',
    [14, 8],
    [
      'Feed the road crew',
      'The salt guides split the rolls at the first turn. The last one went to the lookout.',
    ],
    [
      14,
      'Share with the pickers',
      'At the grove, someone recognised the taste of the first bunch of dates.',
    ],
  ],
  [
    11,
    'A little salt',
    'The guide at the next stop needs a sample from this road. Bring the map and the letter with the address.',
    [19, 13],
    [
      'Send the sample',
      'The station clerk stamped the packet. A few grains caught the light beside the seal.',
    ],
    [
      3,
      'Use the valley road',
      'The courier tucked the little packet beside the folded map and set out before noon.',
    ],
  ],
  [
    13,
    'The last letter',
    'A letter came back without its street. Bring a route map and the old delivery bag. Its lining has the stop numbers.',
    [19, 3],
    [
      'Find the courier',
      'The courier recognised a number worn into the strap. The letter went out on the next round.',
    ],
    [
      19,
      'Try the pass',
      'The warden put the letter in the only box on the upper path. Someone opened it before dusk.',
    ],
  ],
  [
    3,
    'A bag with two pockets',
    'A letter and a folded map keep slipping into each other. Bring both so I can set the divider.',
    [13, 19],
    [
      'Pack for the pass',
      'The warden pulled out the map without disturbing the letters underneath.',
    ],
    [
      13,
      'Return the sorting bag',
      'The clerk could now slip a late letter into the front without opening the rest.',
    ],
  ],
  [
    19,
    'A path around the flats',
    'A letter from the guide mentions white ground. Bring it with their salt sample and we can mark the turn.',
    [13, 11],
    [
      'Guide the warehouse cart',
      'The storekeepers found the high road marked by a row of small white stones.',
    ],
    [
      11,
      'Return the field map',
      'The guides added the last bend in pencil and hung the map over the breakfast table.',
    ],
  ],
  [
    15,
    'A basket for loose sheets',
    'Paper goes everywhere when a breeze comes off the quay. I need rope and spare sailcloth for a lid.',
    [0, 7],
    [
      'Catch the loose papers',
      'The pilots lifted the lid once the wind had dropped. Every page was still in order.',
    ],
    [
      20,
      'Keep the mail together',
      'The ferry clerk could carry the whole morning post in one covered basket.',
    ],
  ],
  [
    7,
    'A sail for the stall',
    'There is a spare strip of sailcloth by the mooring. Bring a coil of rope and a basket to hold the lower edge.',
    [0, 15],
    [
      'Shade the porters',
      'The porters moved the bench under the sail. Even the end nearest the water had shade.',
    ],
    [
      15,
      'Cover the store door',
      'The storekeeper could leave the outer door open without the afternoon glare.',
    ],
  ],
  [
    0,
    'A loop to hold the load',
    'A narrow parcel slid sideways on the last crossing. Bring that parcel and the basket that carried it.',
    [20, 15],
    [
      'Secure the ferry basket',
      'The ferry crew lifted the rope loop. The basket came up level and the parcel stayed put.',
    ],
    [
      7,
      'Send a sample loop',
      'The pilot hung the loop on a peg at the landing. The next porter copied its length.',
    ],
  ],
  [
    20,
    'The last crossing',
    'The evening papers are ready. A strip of sailcloth and a coil of rope will keep the parcel together on the water.',
    [7, 0],
    [
      'Return the papers',
      'The bookbinders untied the last knot. At the bottom of the parcel lay a clean page for tomorrow.',
    ],
    [
      15,
      'Keep a dry copy',
      'The store crew laid the wrapped parcel high on a shelf above the splash line.',
    ],
  ],
];
export const jobs = work.map(([id, title, brief, needs, direct, alternate], i) => {
  const next = ports[(i + 1) % ports.length];
  const extra = ports.find((n) => region(n) === region(id) && n !== id && !needs.includes(n));
  return {
    id,
    title,
    brief,
    needs,
    extra,
    word: merchantWord(id),
    region: region(id),
    choices: [
      { to: next, label: direct[0], letter: direct[1], material: i % 4 },
      { to: alternate[0], label: alternate[1], letter: alternate[2], material: (i + 1) % 4 },
    ],
  };
});
export const commissionFor = (id) => jobs[ports.indexOf(id)];
