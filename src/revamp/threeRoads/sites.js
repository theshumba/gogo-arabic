// Entries are kept independent of episode text and story state.
// Stops only open for pages actually available in this build.
export const labels = ['The long loaf', 'The second circle', 'The last letter in the bag'];
const sites = [
  [
    ['Oasis', 'bakery', 'bread', 'A price you can say aloud', 'Name a price for the loaf'],
    ['Marketplace', 'order-desk', 'requests', 'The usual', 'Check Sanaa’s order'],
    [
      'Mountain',
      'mountain-arrival',
      'woodpile',
      'Somebody else’s loaf',
      'Follow the mark on the crust',
    ],
    [
      'Farmland',
      'workshop-court',
      'order board',
      'The year without salt',
      'Compare the towns’ agreements',
    ],
    ['Coast', 'harbour-quay', 'thread stall', 'The harbour table', 'Meet the three merchants'],
    ['Palace', 'consultation-court', 'the council hall', 'The hearing', 'Hear both sides'],
  ],
  [
    [
      'Palace',
      'audience-court',
      "the teachers' room",
      'Upside down, again',
      'Sit with the beginners',
    ],
    [
      'Palace',
      'consultation-court',
      'the session notice',
      'One word, without pointing',
      'Give a lesson on place',
    ],
    ['Coast', 'harbour-quay', 'the quay', 'Half each', 'Bring the two Laylas together'],
    ['Library', 'script-class', 'desk', 'The pupil who is better than you', 'Let a pupil lead'],
    ['Marketplace', 'market-arrival', 'parcel', 'Forty copies', 'Amend the class sheets'],
    ['Farmland', 'farm-square', 'bell', 'Ready or not', 'Prepare the last test'],
  ],
  [
    ['Oasis', 'souk', 'fountain', 'Adil’s round', 'Take Adil’s letter bag'],
    ['Camp', 'chart-tent', 'chart table', 'Nobody has heard of it', 'Find the vanished road'],
    [
      'Camp',
      'record-tent',
      'writing table',
      'The guide who does not speak',
      'Ask for the guide’s help',
    ],
    ['Coast', 'departure-quay', 'gangway', 'The night ship', 'Relay orders on deck'],
    ['Farmland', 'farm-square', 'trough', 'Two towns and a well', 'Carry the sealed letters'],
    ['Palace', 'address-desk', 'desk', 'The last letter', 'Find a letter for Sakina'],
  ],
];
export const episodes = sites.flatMap((group, road) =>
  group.map(([world, place, object, title, action], index) => {
    const id = 'ROA-' + ['TRD', 'TEA', 'TRV'][road] + '-' + (index + 1);
    return { id, road, index, title, action, world, place, object };
  })
);
