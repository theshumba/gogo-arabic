// A book is addressed to a house, which need not practise its subject.
// The same three routes appear on the drawing in the investigation.
export const trips = [
  [2, 0, 1],
  [0, 1, 2],
  [1, 0, 2],
];
export const landings = ['Oven', 'Dyer', 'Boats'];
export const volumes = [
  ['الْخُبْزُ', 'Bread'],
  ['الصِّبَاغَةُ', 'Dyeing'],
  ['الشِّرَاعُ', 'Sail'],
];
export const rounds = [
  {
    trip: 1,
    name: 'The baker’s apron',
    request:
      'نَحْمِلُ كِتَابَ الصِّبَاغَةِ إِلَى الْفُرْنِ، وَنَتْرُكُ كِتَابَ الْخُبْزِ لِآخِرِ مَنْ نَلْقَى.',
    en: 'Take the book on dyes to the oven. Leave the bread book for the last person we meet.',
    rules: [(p) => p[0] === 1, (p) => p[2] === 0],
    hints: [
      'The baker wants to dye an apron.',
      'The bread book needs to stay in the basket until the final stop.',
    ],
    after: 'The baker’s daughter hangs up a green apron. Wait until you see her father’s.',
  },
  {
    trip: 0,
    name: 'Seen from the water',
    request:
      'طَلَبَ أَهْلُ الْقَوَارِبِ كِتَابَ الْخُبْزِ. وَالَّذِي نُسَلِّمُهُ بَعْدَهُ مُبَاشَرَةً كِتَابُ الشِّرَاعِ.',
    en: 'The boat people asked for the bread book. The very next delivery is the book on sails.',
    rules: [(p) => p[0] === 0, (p) => p[1] === 2],
    hints: [
      'Begin by the white sail on the right. Who wants a loaf for the crossing?',
      'The sail book follows the bread book with no stop between them.',
    ],
    after: 'A little boy at the oven finds his great-grandfather’s boat on the second page.',
  },
  {
    trip: 2,
    name: 'A borrowed blue',
    request:
      'نَبْدَأُ مِنْ دَارِ الصَّبَّاغِ. نُسَلِّمُهُ كِتَابًا عَنْ طَعَامٍ، وَيَبْقَى مَعَنَا كِتَابُ الشِّرَاعِ حَتَّى نَبْلُغَ الْمَاءَ.',
    en: 'Start at the dyer’s house. Give him the book about food. We keep the sail book until we reach the water.',
    rules: [(p) => p[0] === 0, (p) => p[2] === 2],
    hints: [
      'Which title names something you can eat?',
      'Where is the boat today? Follow the arrows all the way to the left.',
    ],
    after:
      'The baker borrows a shade of blue that has no name. She sends an apron back to show you.',
  },
  {
    trip: 0,
    name: 'A late breakfast',
    request:
      'نَحْمِلُ كِتَابَ الصِّبَاغَةِ قَبْلَ كِتَابِ الْخُبْزِ مُبَاشَرَةً. وَلَا نَتْرُكُ عِنْدَ الْقَوَارِبِ كِتَابَ الصِّبَاغَةِ.',
    en: 'Deliver the book on dyes immediately before the one on bread. Don’t leave the book on dyes by the boats.',
    rules: [(p) => p.indexOf(0) === p.indexOf(1) + 1, (p) => p[0] !== 1],
    hints: [
      'The two books need to travel as a pair. Dyeing comes just before bread.',
      'The first stop is the boats. The pair will have to wait.',
    ],
    after: 'The dyer starts a loaf at noon. The neighbours help him finish it at supper.',
  },
  {
    trip: 1,
    name: 'The red thread',
    request:
      'كِتَابُ الْخُبْزِ بَيْنَ الْكِتَابَيْنِ. وَالْكِتَابُ الَّذِي فِيهِ ذِكْرُ الْأَلْوَانِ يَصِلُ قَبْلَ كِتَابِ الشِّرَاعِ.',
    en: 'The bread book goes between the other two. The book about colours arrives before the one on sails.',
    rules: [(p) => p[1] === 0, (p) => p.indexOf(1) < p.indexOf(2)],
    hints: [
      'One book has to go on either side of the bread book.',
      'Find the one about colours. It must leave the basket before the book on sails.',
    ],
    after:
      'A red thread comes back with you. There is just enough to tie round the next carrier’s wrist.',
  },
  {
    trip: 2,
    name: 'The last house',
    request:
      'مَا طَلَبَهُ أَهْلُ الْقَوَارِبِ عَنِ الْأَلْوَانِ. نُسَلِّمُ كِتَابَ الشِّرَاعِ قَبْلَ أَنْ نَبْلُغَ الْفُرْنَ.',
    en: 'The request from the boat people is about colours. Hand over the book on sails before reaching the oven.',
    rules: [(p) => p[2] === 1, (p) => p[0] === 2],
    hints: [
      'Which book would help a sailor colour a piece of cloth?',
      'Only one stop comes before the oven. The book with the sail belongs there.',
    ],
    after:
      'Your last basket comes back with a note. “We finished the story on the roof. The boy says you can have it next.”',
  },
];
export function checkRound(round, picks) {
  if (
    picks.length !== 3 ||
    new Set(picks).size !== 3 ||
    picks.some((i) => !Number.isInteger(i) || !volumes[i])
  )
    return 'Choose the three books in delivery order.';
  return round.hints[round.rules.findIndex((test) => !test(picks))] || '';
}
