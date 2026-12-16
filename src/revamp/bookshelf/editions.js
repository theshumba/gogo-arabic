// Longer reads stay out of the first visit to the library. Keep the literal
// import next to the catalogue entry so both Vite and the offline pack see it.
// Columns are heading, Arabic word count, short edition, local module.
export const editions = [
  [
    'SHE-4-01|Library|The night copyist|نَاسِخُ اللَّيْلِ|Farid|Pen|Two lines, both in the same careful hand. One puts the water above the stone, the other below. Salma could have corrected it in a moment. I’m glad she didn’t.',
    4931,
    false,
    () => import('./stories/night.js'),
  ],
  [
    'SHE-4-02|Library|How to get lost|كَيْفَ تَضِلُّ الطَّرِيقَ|Rafa|Sandal|My guide has never failed me. My father borrowed it on Monday to find the blue house and came back on Thursday with a very fine sieve.',
    1763,
    true,
    () => import('./stories/lost.js'),
  ],
  [
    'SHE-4-03|Marketplace|The partnership|الشَّرَاكَةُ|Idris|Door|I gave them a key each. The tea boy says I should have given them a tour. Watch the doors on page three.',
    1741,
    true,
    () => import('./stories/partners.js'),
  ],
  [
    'SHE-4-04|Marketplace|Thirty customers|ثَلَاثُونَ زَبُونًا|Salih|Thread|One called me brother, another ate my lunch. Find my sister among the thirty people who crossed the threshold that day. I’ve left her number off the cover.',
    4860,
    false,
    () => import('./stories/thirty.js'),
  ],
];
