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
