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
