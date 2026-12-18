// One clue per book. Keep the readings out of the initial bundle.
export const editions = [
  [
    'SHE-7-01|Library|On borrowing|فِي الْإِعَارَةِ وَالِاسْتِعَارَةِ|Huda|Pen|I agree with most of these essays. On the ninth I used up two pots of ink and wore a hole in the paper. Look for the little square of blue cloth.',
    5137,
    true,
    () => import('./borrow.js'),
  ],
  [
    'SHE-7-02|Library|In the margin|فِي الْهَامِشِ|Hind|House|My father sent me a book to print. By the time his cabinet had to turn a corner I’d run out of room for corrections. Start at the top of the first sheet.',
    5359,
    true,
    () => import('./margin.js'),
  ],
  [
    'SHE-7-03|Marketplace|What a thing is worth|مَا قِيمَةُ الشَّيْءِ؟|Maysun|Cloth|I sold Nadir’s mother a tree. He sold me a stretch of old cloth. Two days later a party came to buy their shade back, with three offers between them.',
    5313,
    true,
    () => import('./worth.js'),
  ],
  [
    'SHE-7-04|Marketplace|Four generations of scales|أَرْبَعَةُ أَجْيَالٍ مَعَ الْمِيزَانِ|Dunya|Bean|My great-grandfather left a brass pan, a sack incapable of holding sesame and a perfectly empty bench. I need to know which of the three I can part with.',
    5161,
    true,
    () => import('./scales.js'),
  ],
  [
    'SHE-7-05|Farmland|Water and neighbours|الْمَاءُ وَالْجِيرَانُ|Riham|Wave|I went down the valley to borrow a rule for sharing water. Can you see why I brought back four questions instead?',
    5177,
    true,
    () => import('./waters.js'),
  ],
  [
    'SHE-7-06|Farmland|A book of ordinary work|كِتَابُ الْأَعْمَالِ الْيَوْمِيَّةِ|Nisrin|Thread|Twenty-eight people let me watch their hands for one market day. Keep an eye on a grey piece of cloth that turns up in four different trades.',
    5135,
    true,
    () => import('./hands.js'),
  ],
  [
    'SHE-7-07|Camp|The guest|الضَّيْفَةُ|Amina|Cup|My father said our door was open as long as anyone needed it. He forgot there was a school on the other side of the door. Listen at the partition.',
    5160,
    true,
    () => import('./guest.js'),
  ],
  [
    'SHE-7-08|Camp|One desert, four voices|صَحْرَاءُ وَاحِدَةٌ وَأَرْبَعَةُ أَصْوَاتٍ|Maha|Sky|At the far edge of the salt flats each of us was asked who turned the caravan round. Put our four accounts beside one another before you answer.',
    5151,
    true,
    () => import('./crossing.js'),
  ],
];
export const opening = {
  'SHE-7-01':
    'Pin the sentence about the unopened case in essay nine. Which hands did it leave out?',
  'SHE-7-02': 'Keep a note of the span everyone uses and the words the cabinet prints backwards.',
  'SHE-7-03':
    'Keep the three offers apart. Which expenses would a refund of eight dirhams leave unpaid?',
  'SHE-7-04':
    'Watch who sits at the little bench when each generation brings its own goods. Why is the bench facing away from the river?',
  'SHE-7-05':
    'Keep the passage about the empty fourth basket. You will need it at the hearing on the mill steps.',
  'SHE-7-06':
    'Pin the passage where Ahlam measures the table with her hands. Someone at closing time will need that measure.',
  'SHE-7-07':
    'Keep Hind’s question about the price of a wash beside the guest’s story of the inn. Which hours count in each?',
  'SHE-7-08':
    'Lay Maha’s drawing of the walker beside Salim’s two underlined words. Which way was the flag moving?',
};
