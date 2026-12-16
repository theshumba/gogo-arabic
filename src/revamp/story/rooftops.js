// A story found in the street still belongs to this object on a return trip.
// Keep these small invitations separate from the evening manuscripts.
const places = [
  [
    'EVE-OAS-17',
    'downstairs',
    'window',
    'Look out of the window downstairs at home.',
    'Look up at the empty roof',
  ],
  [
    'EVE-OAS-18',
    'weaver-room',
    'thread',
    'Find the thread inside the weaving room at the Souk.',
    'Follow the thread of a quarrel',
  ],
  [
    'EVE-OAS-19',
    'bedroom',
    'bedside drawers',
    'Look beside your bed, at the drawers.',
    'Remember a sleepless night',
  ],
  [
    'EVE-OAS-20',
    'travellers-inn',
    'water for guests',
    'Look for the water at the travellers’ inn in the Souk.',
    'Find out who feeds the cat',
  ],
  [
    'EVE-OAS-21',
    'palm-groves',
    'the old palm',
    'Visit the oldest palm in the Groves.',
    'Sit under the still branches',
  ],
  [
    'EVE-OAS-22',
    'date-store',
    'crates of dates',
    'Look among the crates in Husna’s date store.',
    'Look for the stranger’s bed',
  ],
  [
    'EVE-OAS-23',
    'omar-hut',
    'storage jars',
    'Find the tall storage jars inside Omar’s hut.',
    'Count the jars with Husna',
  ],
  [
    'EVE-OAS-24',
    'caravan-road',
    "Safiya's tent",
    'Find Safiya’s tent on Caravan Road.',
    'Stay for one last evening',
  ],
  [
    'EVE-LIB-17',
    'catalogue-hall',
    'column',
    'Listen by the column in the Catalogue Hall.',
    'Listen beyond the shelves',
  ],
  [
    'EVE-LIB-18',
    'library-welcome',
    'bookshelf',
    'Look at the bookshelf in the welcome room at the Library entrance.',
    'Look up a grain of salt',
  ],
  [
    'EVE-LIB-19',
    'observatory-roof',
    'roof',
    'Go up to the roof of the Observatory and look around.',
    'Find Hisham’s drawing',
  ],
  [
    'EVE-LIB-20',
    'paper-store',
    'torn page',
    'Look at the torn page in the paper store in the binders’ yard.',
    'Put the blank pieces together',
  ],
  [
    'EVE-LIB-21',
    'bookstall',
    'new copy',
    'Look at a new copy at the bookstall by the Library entrance.',
    'Ask what Basim has read',
  ],
  [
    'EVE-LIB-22',
    'vowel-room',
    'board',
    'Study the board in the vowel room at the Script School.',
    'Follow a wandering dot',
  ],
  [
    'EVE-LIB-23',
    'script-class',
    'lesson',
    'Find the lesson in the classroom at the Script School.',
    'Find the turn someone missed',
  ],
  [
    'EVE-LIB-24',
    'tea-room',
    'water station',
    'Stop for water in the tea room by the Library entrance.',
    'Count the cups for Thursday',
  ],
  [
    'EVE-MKT-17',
    'story-room',
    'cushions',
    'Find the cushions in Razan’s story room off Evening Square.',
    'Listen by the wall',
  ],
  [
    'EVE-MKT-18',
    'coffee-room',
    'coffee',
    'Look for coffee at Maysun’s in Evening Square.',
    'Find the matching cup',
  ],
  [
    'EVE-MKT-19',
    'evening-square',
    'lantern',
    'Visit the lantern in Evening Square.',
    'Walk the short way with Mazhar',
  ],
  [
    'EVE-MKT-20',
    'council-court',
    'council board',
    'Find the board in the Trade Council court.',
    'Read both halves of the programme',
  ],
  [
    'EVE-MKT-21',
    'textile-room',
    'thread',
    'Look for thread inside Huda’s textile room in the makers’ court.',
    'Keep one pocket open',
  ],
  [
    'EVE-MKT-22',
    'makers-court',
    'pieces',
    'Find the cut pieces of wood in the makers’ court.',
    'Lay out the road home',
  ],
  [
    'EVE-MKT-23',
    'warehouse',
    'cargo',
    'Look at the cargo inside the council warehouse.',
    'Trace a cart missing its letter',
  ],
  [
    'EVE-MKT-24',
    'shared-kitchen',
    'basket',
    'Find the empty basket in the shared kitchen beside the provision stalls.',
    'Leave with Maysun after closing',
  ],
  [
    'EVE-FRM-17',
    'farm-square',
    'fields',
    'Stand by the fields on the edge of Farm Square.',
    'Keep a gate clear for the owner',
  ],
  [
    'EVE-FRM-18',
    'keepers-yard',
    'pasture gate',
    'Look at the pasture gate in the keepers’ yard.',
    'Stay until dusk with Anis',
  ],
  [
    'EVE-FRM-19',
    'workshop-court',
    'bag of wheat',
    'Find a bag of wheat outside the mill in the workshop court.',
    'Follow the knocking',
  ],
  [
    'EVE-FRM-20',
    'sorting-yard',
    'well',
    'Look into the well in the sorting yard.',
    'Measure ten steps with Lubna',
  ],
  [
    'EVE-FRM-21',
    'sorting-yard',
    'red fruit',
    'Look at the red fruit in the sorting yard.',
    'Ask what survived the birds',
  ],
  [
    'EVE-FRM-22',
    'canal-junction',
    'seedlings',
    'Look among the seedlings at the canal junction.',
    'Find a rain-spotted envelope',
  ],
  [
    'EVE-FRM-23',
    'joinery',
    'plank',
    'Find the plank inside the joinery off the workshop court.',
    'Look for the warmest seat',
  ],
  [
    'EVE-FRM-24',
    'harvest-green',
    'plan board',
    'Read the plan board on the harvest green.',
    'Take the last cart home',
  ],
  [
    'EVE-CMP-17',
    'watch-ground',
    'third stop',
    'Climb to the third stop on the watch ground.',
    'Ask the stone a question',
  ],
  [
    'EVE-CMP-18',
    'departure-circle',
    'bundles',
    'Inspect the bundles in the departure circle.',
    'Follow a red thread to the shelter',
  ],
  [
    'EVE-CMP-19',
    'weavers-court',
    'wool',
    'Look for wool in the weavers’ court.',
    'Add your row to the blanket',
  ],
  [
    'EVE-CMP-20',
    'camp-arrival',
    'acacia',
    'Find the acacia at the camp entrance.',
    'Take a seat in the shade',
  ],
  [
    'EVE-CMP-21',
    'herd-gate',
    'far grazing',
    'Look across the far grazing at the herd gate.',
    'Catch up with Lamis’s drawing',
  ],
  [
    'EVE-CMP-22',
    'supply-tent',
    'feed sacks',
    'Find the feed sacks inside the supply tent at the herd gate.',
    'Share the shade with Suad',
  ],
  [
    'EVE-CMP-23',
    'departure-circle',
    'rope',
    'Find the rope in the departure circle.',
    'Find the missing wall',
  ],
  [
    'EVE-CMP-24',
    'council-tent',
    'folio table',
    'Open the folio on the table in the council tent.',
    'Read what the sand remembers',
  ],
  [
    'EVE-MTN-17',
    'mountain-arrival',
    'the rest house',
    'Look at the outside of the rest house on the Arrival bend.',
    'See which door opens today',
  ],
  [
    'EVE-MTN-18',
    'hearth-kitchen',
    'kitchen table',
    'Look at the table in the kitchen off Hearth Lane.',
    'Count six plates at lunch',
  ],
  [
    'EVE-MTN-19',
    'weather-station',
    'covered route',
    'Look along the covered route beneath the cliff at the weather station.',
    'Join the last crossing',
  ],
  [
    'EVE-MTN-20',
    'rest-house',
    'table',
    'Go into the rest house on the Arrival bend. Look at the table.',
    'Walk one step farther',
  ],
  [
    'EVE-MTN-21',
    'weather-hut',
    'record table',
    'Look at the record table in Widad’s hut at the weather station.',
    'Write to Lamis about a star',
  ],
  [
    'EVE-MTN-22',
    'shelter-workshop',
    'workbench',
    'Look at the workbench inside the workshop at the Shelter yard.',
    'Name the fourth quiet',
  ],
  [
    'EVE-MTN-23',
    'clinic',
    'shelf',
    'Look at the shelf on the left inside the clinic off the Healer’s court.',
    'Count nine house numbers',
  ],
  [
    'EVE-MTN-24',
    'scholar-house',
    'folio table',
    'Look at the folio table in Adila’s house at the Pass gate.',
    'Write to Sakina from the wall',
  ],
  [
    'EVE-CST-17',
    'islets',
    'the low hill',
    'Find the low hill on the islets, by the rock with a hole.',
    'Whisper to the other side',
  ],
  [
    'EVE-CST-18',
    'quay-store',
    'manifest table',
    'Look at the manifest table in the store just off the Arrival quay.',
    'Find what stayed dry',
  ],
  [
    'EVE-CST-19',
    'harbour-quay',
    'crate',
    'Look at the crates on the Arrival quay.',
    'Read the rules for a spoon',
  ],
  [
    'EVE-CST-20',
    'boatyard',
    'rope',
    'Look at the coiled rope in the boatyard.',
    'Count Nadia’s knots',
  ],
  [
    'EVE-CST-21',
    'islets',
    'watch shelter',
    'Visit the open watch shelter on the islets.',
    'Take a day off with Rafiq',
  ],
  [
    'EVE-CST-22',
    'delivery-quay',
    'the cart',
    'Find the hand cart on the Delivery quay.',
    'Catch up with Hani',
  ],
  [
    'EVE-CST-23',
    'harbour-quay',
    'the harbour',
    'Look out across the harbour from the Arrival quay.',
    'Visit the two lamp keepers',
  ],
  [
    'EVE-CST-24',
    'delivery-quay',
    'railing',
    'Look at the railing on the wet boards of the Delivery quay.',
    'Read the highest tide mark',
  ],
  [
    'EVE-PAL-17',
    'palace-gate',
    'fountain',
    'At the Palace gate, look at the fountain. How can its bowl still rustle in the wind?',
    'Listen at the dry fountain',
  ],
  [
    'EVE-PAL-18',
    'gallery-court',
    'the endings room',
    'In the Reading gallery, look at the entrance to the endings room. Rasha has lost the first line.',
    'Offer a beginning',
  ],
  [
    'EVE-PAL-19',
    'consultation-court',
    'the discussion circle',
    'In the Consultation court, look at the discussion circle. Afaf has kept a first lesson to herself.',
    'Sit with Afaf',
  ],
  [
    'EVE-PAL-20',
    'audience-court',
    'the manuscript room',
    'In the Royal court, look at the entrance to the manuscript room. Ghassan keeps a cracked cup there.',
    'Ask about the cup',
  ],
  [
    'EVE-PAL-21',
    'petition-register',
    'desk',
    'At the Petition register, look at the desk. The first page of the day arrived in the dark.',
    'Read the night petition',
  ],
  [
    'EVE-PAL-22',
    'writing-room',
    'desk',
    'In the Writing room, look at the desk. The last line runs right off the page.',
    'Read with Badia',
  ],
  [
    'EVE-PAL-23',
    'gallery-court',
    'a passage',
    'In the Reading gallery, look at the first passage. Someone remembers the wall before a door was cut.',
    'Hear about the old wall',
  ],
  [
    'EVE-PAL-24',
    'palace-gardens',
    'the seed room',
    'In the Palace gardens, look at the entrance to the seed room. A single seed has lost its label.',
    'Write about the seed',
  ],
  [
    'EVE-HOM-17',
    'downstairs',
    'herb trough',
    'Look beside the tiled herb trough downstairs at home.',
    'A broom between three',
  ],
  [
    'EVE-HOM-18',
    'courier-desk',
    'bookshelf',
    'Look on the bookshelf in the Oasis courier’s office.',
    'Two envelopes',
  ],
  [
    'EVE-HOM-19',
    'village-corner',
    'stone bench',
    'Look at the stone bench on the village corner.',
    'Khadija’s mistake',
  ],
  [
    'EVE-HOM-20',
    'downstairs',
    'herb pot',
    'Look at the herb pot by the herb trough downstairs at home.',
    'A quiet knock',
  ],
  [
    'EVE-HOM-21',
    'souk-bakery',
    "baker's table",
    'Look at the wooden table on the right inside Suha’s bakery.',
    'Read the sack',
  ],
  [
    'EVE-HOM-22',
    'palm-groves',
    'shade cloth',
    'Look at the edge of the northern shade cloth in the palm groves.',
    'An old word',
  ],
  [
    'EVE-HOM-23',
    'village-corner',
    "Amal's house",
    'Stand by the right wall of your house on the village corner and look at the wall.',
    'A list for you',
  ],
  [
    'EVE-HOM-24',
    'downstairs',
    'majlis seat',
    'Look along the long seat to the left downstairs at home.',
    'One quiet evening',
  ],
];
export const eveningPlaces = Object.fromEntries(
  places.map(([entry, place, object, clue, label]) => [entry, { place, object, clue, label }])
);
export const eveningInvitations = places.map(([entry, place, object, , label]) => [
  place,
  object,
  'evenings',
  label,
  entry,
]);

// A handful of painted interiors have a table or shelf but no Look there.
// Keep these descriptions next to the routes so entering a house does not load a story.
const inside = {
  'hearth-kitchen': [
    'kitchen table',
    'One of the bowls has a layer of fine mist inside.',
    [
      [4, 5],
      [5, 5],
      [3, 5],
    ],
  ],
  'rest-house': [
    'table',
    'There are two cups on the table. Someone has been rehearsing a sentence here.',
    [
      [5, 5],
      [6, 5],
      [4, 5],
    ],
  ],
  'weather-hut': [
    'record table',
    'The weather book lies open at a page of tiny points of light.',
    [
      [3, 5],
      [4, 5],
      [2, 5],
    ],
  ],
  'shelter-workshop': [
    'workbench',
    'A strip of wood has four lines cut into it, each a little shorter.',
    [
      [4, 5],
      [5, 5],
      [3, 5],
    ],
  ],
  clinic: [
    'shelf',
    'A small straw nest sits on the shelf. Its label has nine house numbers.',
    [
      [1, 2],
      [0, 2],
    ],
  ],
};
// Back in the Oasis, the familiar objects keep their usual uses. New looks
// are on painted, blocked squares only, beyond every door and earlier Look.
const returning = {
  downstairs: [
    [
      'herb trough',
      'A broom rests by the tiled herb trough. Three different hands have tied up its bristles.',
      [
        [9, 7],
        [10, 7],
      ],
    ],
    ['herb pot', 'A willow strand lies on the rim. There is a soft knock.', [[8, 7]]],
    [
      'majlis seat',
      'Tonight all the cushions are straight. There are only two cups.',
      [
        [0, 4],
        [0, 5],
        [0, 6],
        [0, 7],
      ],
    ],
  ],
  'courier-desk': [
    [
      'bookshelf',
      'Adil has kept two empty envelopes. Mum has written the same address on both.',
      [
        [0, 3],
        [1, 3],
      ],
    ],
  ],
  'village-corner': [
    [
      'stone bench',
      'Khadija has made room for Mum. The story she tells has a familiar beginning.',
      [
        [9, 12],
        [10, 12],
      ],
    ],
    ["Amal's house", 'On the wall beside your door hangs a list in Mum’s own hand.', [[5, 4]]],
  ],
  'souk-bakery': [
    [
      "baker's table",
      'Suha has brushed the flour off an empty sack. Under the seam there are two lines of writing.',
      [
        [8, 5],
        [7, 5],
        [8, 4],
        [7, 4],
      ],
    ],
  ],
  'palm-groves': [
    [
      'shade cloth',
      'Here beneath the cloth, Jaddah has a word of her own for the day’s heat.',
      [
        [29, 8],
        [32, 8],
      ],
    ],
  ],
};
export const homecoming = (facts) => !!(facts?.boundManuscript || facts?.heardMumRoad);
export function extraEveningLooks(place, facts) {
  const rows = inside[place?.id] ? [inside[place.id]] : [];
  if (homecoming(facts)) rows.push(...(returning[place?.id] || []));
  return rows.flatMap(([name, text, tiles]) => {
    // First Light redresses the original jars as a tiled trough on these same two tiles.
    const matches = name === 'herb trough' ? ['Herbs in a tiled trough', 'storage jars'] : [name];
    if (
      !place.objects?.some((o) => matches.includes(o.name)) ||
      place.looks?.some((o) => o.name === name)
    )
      return [];
    const squares = tiles.filter(
      ([x, y]) =>
        !place.looks?.some((o) => o.squares.some(([i, j]) => i === x && j === y)) &&
        !place.doors?.some((d) => d.x === x && d.y === y) &&
        place.solid?.some(([i, j]) => i === x && j === y)
    );
    return squares.length ? [{ name, text, squares, word: null, walkable: false }] : [];
  });
}
