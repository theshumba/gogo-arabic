// RETURN List 1. Only stories that have an entry in archive.ids can
// appear in the world. The final room of each district keeps its word trial.
const worlds = [
  [
    'OAS',
    'Oasis',
    [
      ['bakery', 'oven', 'The empty basket', 'Go back to the first loaf'],
      ['palm-groves', 'counting bench', 'Eight baskets', 'Count with Omar and Salim'],
      ['spring', 'dyed cloths', 'Behind the falls', 'Find the missing water'],
      ['souk', 'coins', 'What is he charging?', 'Ask two prices'],
      ['scholars', 'reading stand', 'Upside down', 'Join Layla’s story'],
      ['traveller-tent', 'low table', 'The first time somebody asks you', 'Show Hafsa the way'],
      ['caravan-road', "Nabil's desk", 'The stranger at the stones', 'Bring a stranger breakfast'],
    ],
  ],
  [
    'LIB',
    'Library',
    [
      ['tea-room', 'tea table', 'Two rooms', 'Read Mazin’s note aloud'],
      [
        'binders-yard',
        "Rafiq's table",
        'The leaf that does not belong',
        'Sew up Rafiq’s practice book',
      ],
      [
        'catalogue-hall',
        'card cabinet',
        'The lost book called Sentences',
        'Read the back of a card',
      ],
      ['script-court', 'practice board', 'Bread, ink or news', 'Prepare the night watch’s supper'],
      ['observatory-roof', 'star chart', 'The hour I slept', 'Share the watch with Lamis'],
      [
        'archive-gate',
        'box of documents',
        'Three camels and a flood',
        'Weigh the source of the flood story',
      ],
      [
        'archive-gate',
        "the scholar's study",
        'One shape, three times',
        'Help Ilyas restore an old letter',
      ],
    ],
  ],
  [
    'MKT',
    'Marketplace',
    [
      ['market-arrival', 'great scale', 'A jar that breathes', 'Claim the rising parcel'],
      ['grain-store', 'lentils', 'Two partners', 'Carry a word across the square'],
      ['makers-court', 'tool rack', 'One word between hammer blows', 'Catch Idris between blows'],
      ['shared-counter', 'bill', 'Four dirhams too many', 'Return four extra coins'],
      ['evening-square', 'lamps', 'The quiet room', 'Whisper a riddle or leave on the cart'],
      ['council-room', 'council table', 'Four what?', 'Ask before the seal goes on'],
      ['contract-room', 'contracts', 'A man of his word', 'Ask Tahir for bread'],
    ],
  ],
  [
    'FRM',
    'Farmland',
    [
      ['farm-square', 'carrot bed', 'The other end of four', 'Read the back of Naim’s agreement'],
      ['canal-junction', 'sluice', 'When does first end?', 'Set the rule for both gates'],
      ['sorting-yard', 'sorting bench', 'Labels for strangers', 'Taste three jars'],
      ['keepers-yard', 'trough', 'What the fisherman sees', 'Read Yahya’s tally'],
      [
        'workshop-court',
        'delivery bench',
        'The tray and the oven',
        'Measure the opening for Imran',
      ],
      ['harvest-green', 'season board', 'The caller', 'Send a sentence across the field'],
      ['seed-library', 'seeds', 'Through the shutters', 'Guide Nuh along a row'],
    ],
  ],
  [
    'CMP',
    'Camp',
    [
      ['camp-arrival', 'welcome post', 'Nobody asks', 'Sit with Rania at the post'],
      ['herd-gate', 'triangle group', 'Which five?', 'Compare the marks in the mud'],
      ['weavers-court', 'finished cloth', 'A strip of the wall', 'Tell Haniya about a day'],
      ['story-circle', 'record board', 'The fire must not go out', 'Take a turn by the fire'],
      ['watch-ground', 'the chart tent', 'Drawn from your words', 'Trade maps with Siham'],
      ['departure-circle', 'bags', 'What has changed?', 'Carry Nuha’s sentence to Hafsa'],
      ['store-tent', 'sacks', 'What is a house?', 'Sketch your house with Sufyan'],
    ],
  ],
  [
    'MTN',
    'Mountain',
    [
      ['mountain-arrival', 'the last bend', 'An arm, not a back', 'Ask Kamal what he needs'],
      ['healer-court', 'waiting garden', 'What to tell Badr', 'Wait by the garden bench'],
      ['hearth-lane', 'long table', 'Hope or work', 'Help Fawzi serve two families'],
      [
        'weather-station',
        'lower station',
        'As strong as the evidence',
        'Choose a warning for the terraces',
      ],
      ['shelter-yard', 'the lower shelter', 'The knock', 'Take the first watch with Samir'],
      ['pass-gate', 'the crossing', 'Mariam changes her mind', 'Hear the new route at dawn'],
      ['pass-gate', 'register board', 'Stay until they come', 'Keep watch from Adila’s doorway'],
    ],
  ],
  [
    'CST',
    'Coast',
    [
      [
        'harbour-quay',
        'the record room',
        'They have heard about you',
        'Find out who made it to the quay',
      ],
      ['boatyard', 'work board', 'Broken, by whom?', 'Look at Yasir’s unfilled line'],
      ['travel-lane', 'the first stop', 'Morning, crossed out', 'Sit with Layla at the first stop'],
      ['islets', 'the landmark', 'Which Layla?', 'Trace your letter through the islets'],
      ['delivery-quay', "Hani's house", 'Two things that must arrive', 'See what came of the jar'],
      [
        'departure-quay',
        'the departure office',
        'The ship that stays',
        'Ask Zaki about the seven voyages',
      ],
      ['coastal-scholar-room', 'door', 'Tell it for her', 'Tell Layla’s side with Maryam'],
    ],
  ],
  [
    'PAL',
    'Palace',
    [
      [
        'palace-gate',
        'the petition register',
        'The man with the trees',
        'Stand beside Husam of the trees',
      ],
      ['chancery-court', 'the address desk', 'Which Nabil?', 'Look for the name under the fold'],
      [
        'gallery-court',
        'the comparison room',
        'Who fell in?',
        'Read both accounts of the fountain',
      ],
      [
        'palace-gardens',
        'the west channel',
        'Two buckets and a third',
        'Follow the wet prints behind the hedge',
      ],
      [
        'consultation-court',
        'the small council room',
        'One circle or two',
        'Hear both reading circles',
      ],
      [
        'audience-court',
        'the palace',
        'Nothing you did not do',
        'Tell Rafid about the stops you made',
      ],
      ['manuscript-hall', 'door', 'How did it begin?', 'Take an empty basket to Faris'],
    ],
  ],
];
export const locations = worlds.flatMap(([code, world, rows], chapter) =>
  rows.map(([place, object, title, label], i) => ({
    id: i === 6 ? 'MAS-' + code : 'STO-' + code + '-' + (i + 1),
    master: i === 6,
    world,
    chapter,
    i,
    place,
    object,
    title,
    label,
  }))
);
export const site = Object.fromEntries(locations.map((e) => [e.id, e]));
