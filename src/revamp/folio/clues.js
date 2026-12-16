// The answers are visible details, with a second way in through the alt descriptions.
// Saying the English meaning or studying a plate is not a mastery claim.
export const notes = {
  oasis: {
    caption: 'First light',
    alt: 'Striped awnings by the bakery. A pale blue cloth hangs over the side of a basket full of loaves.',
    ar: 'مَاذَا فِي السَّلَّةِ؟',
    en: 'What is in the basket?',
    right: ['خُبْزٌ', 'Bread'],
    others: [
      ['تُفَّاحٌ', 'Apples'],
      ['تَمْرٌ', 'Dates'],
    ],
    find: 'At the left corner, look for the cuts in each loaf.',
  },
  library: {
    caption: 'The last reader',
    alt: 'The moon is out. A red ribbon runs between the leaves of an open book. A reed pen leans out of a blue ink pot.',
    ar: 'مَا لَوْنُ الشَّرِيطِ؟',
    en: 'What colour is the ribbon?',
    right: ['أَحْمَرُ', 'Red'],
    others: [
      ['أَزْرَقُ', 'Blue'],
      ['أَصْفَرُ', 'Yellow'],
    ],
    find: 'It runs down the middle of the book and over the edge of the desk.',
  },
  market: {
    caption: 'After the weighing',
    alt: 'Two brass pans on a pair of scales stand in the foreground. The round fountain is behind them, in front of the gate.',
    ar: 'أَيْنَ النَّافُورَةُ بِالنِّسْبَةِ إِلَى الْمِيزَانِ؟',
    en: 'Where is the fountain in relation to the scales?',
    right: ['خَلْفَهُ', 'Behind them'],
    others: [
      ['تَحْتَهُ', 'Under them'],
      ['أَمَامَهُ', 'In front of them'],
    ],
    find: 'Imagine standing by the weights on the counter, looking towards the gate.',
  },
  farmland: {
    caption: 'Water for two fields',
    alt: 'A wheel lifts water beside a mill. A bright channel winds between planted fields. A house lies beyond them.',
    ar: 'مَا الَّذِي يَجْرِي بَيْنَ الْحُقُولِ؟',
    en: 'What runs between the fields?',
    right: ['الْمَاءُ', 'Water'],
    others: [
      ['الزَّيْتُ', 'Oil'],
      ['الْحَلِيبُ', 'Milk'],
    ],
    find: 'Trace the blue channel from the wheel in front of the mill.',
  },
  camp: {
    caption: 'One last ember',
    alt: 'Three lanterns hang on a long cord between the tent and a post. A fourth is inside the tent. A black pot hangs over the fire.',
    ar: 'كَمْ مِصْبَاحًا دَاخِلَ الْخَيْمَةِ؟',
    en: 'How many lamps are inside the tent?',
    right: ['مِصْبَاحٌ وَاحِدٌ', 'One lamp'],
    others: [
      ['مِصْبَاحَانِ', 'Two lamps'],
      ['ثَلَاثَةُ مَصَابِيحَ', 'Three lamps'],
    ],
    find: 'Follow the edges of the woven roof to see where the tent ends.',
  },
  mountain: {
    caption: 'Ropes across the pass',
    alt: 'A strip of red cloth flies from the rope by the snowy path. A lit lamp hangs beside the lodge door.',
    ar: 'بِمَ رُبِطَتْ قِطْعَةُ الْقُمَاشِ؟',
    en: 'What was the cloth tied to?',
    right: ['بِالْحَبْلِ', 'The rope'],
    others: [
      ['بِالْبَابِ', 'The door'],
      ['بِالشَّجَرَةِ', 'The tree'],
    ],
    find: 'The red marker on the left is far from the lodge.',
  },
  coast: {
    caption: 'A parcel on the quay',
    alt: 'There are two boats under sail. A parcel with a red ribbon rests on the left side of the quay, near the palm.',
    ar: 'كَمْ مَرْكَبًا تَرَيْنَ؟',
    en: 'How many boats can you see?',
    right: ['مَرْكَبَيْنِ', 'Two boats'],
    others: [
      ['مَرْكَبًا وَاحِدًا', 'One boat'],
      ['ثَلَاثَةَ مَرَاكِبَ', 'Three boats'],
    ],
    find: 'Count the hulls in the water. One boat has more than one sail.',
  },
  palace: {
    caption: 'At the window',
    alt: 'The setting sun is reflected in the water between two domed gates. A curved arch frames the view, with a lamp on each side.',
    ar: 'مَاذَا تَرَيْنَ بَيْنَ الْقُبَّتَيْنِ؟',
    en: 'What do you see between the two domes?',
    right: ['الشَّمْسَ', 'The sun'],
    others: [
      ['الْقَمَرَ', 'The moon'],
      ['الْمَرْكَبَ', 'A boat'],
    ],
    find: 'A strip of gold runs across the water from it to the steps.',
  },
};
export function picks(note, index) {
  const choices = note.others.slice();
  choices.splice(index % 3, 0, note.right);
  return choices;
}
