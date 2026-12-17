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
  [
    'SHE-4-05|Marketplace|The case of the light loaf|قَضِيَّةُ الرَّغِيفِ الْخَفِيفِ|Iman|Loaf|I’m two chapters ahead of you. No, I won’t tell you what’s on the last page. I will lend you my ruler if you want to cover the next line.',
    1471,
    true,
    () => import('./stories/light.js'),
  ],
  [
    'SHE-4-06|Farmland|A year on the canal|سَنَةٌ عَلَى الْقَنَاةِ|Hana|Palm|Lay the months side by side. For a year our neighbours tried to follow a single line of blue thread all the way to the end of the water. Can you find it?',
    4871,
    false,
    () => import('./stories/canal.js'),
  ],
  [
    'SHE-4-07|Farmland|Stolen shade|الظِّلُّ الْمَسْرُوقُ|Basma|Palm|Draw a line down your page. Put everything we found at the tree on one side. Save the other side for the things that went missing.',
    1512,
    true,
    () => import('./stories/shade.js'),
  ],
  [
    'SHE-4-08|Farmland|How we learned to plough|كَيْفَ تَعَلَّمْنَا الْحَرْثَ|Amal|Hay|My brother and I have each written half the book. The third voice is easy to pick out. Turn the page whenever you hear four feet on hard ground.',
    4902,
    false,
    () => import('./stories/ox.js'),
  ],
  [
    'SHE-4-09|Camp|Five wells|خَمْسُ آبَارٍ|Lubna|Jug|Only seven little cups of cold water and nine of us. Every one of us has made a generous offer. I should have begun by finding out who wanted tea.',
    1433,
    true,
    () => import('./stories/wells.js'),
  ],
  [
    "SHE-4-10|Camp|The guest's diary|يَوْمِيَّاتُ الضَّيْفِ|Widad|Pen|He stayed with us for three days and wrote down everything. I’ve only added the names of the places. Keep an eye on his pencil. He never could.",
    4831,
    false,
    () => import('./stories/guest.js'),
  ],
  [
    "SHE-4-11|Camp|The weaver's daughter asks|اِبْنَةُ النَّسَّاجَةِ تَسْأَلُ|Nasiba|Thread|My mother answered forty questions in one night. Count the words in her last five replies. Then see if the pattern goes all the way back.",
    1225,
    true,
    () => import('./stories/weaver.js'),
  ],
  [
    'SHE-4-12|Mountain|Above the last house|فَوْقَ آخِرِ بَيْتٍ|Layla|House|My grandmother took seven days to finish one sentence for me. When you get to the end tell me how many people you need to make the sound she chose.',
    4870,
    false,
    () => import('./stories/high.js'),
  ],
  [
    'CIR-02|Palace|A letter with two meanings|رِسَالَةٌ لَهَا مَعْنَيَانِ|Abeer|Pen|There are four readers at our table. Two of us would be very happy to get this letter. Take the fifth chair and read it before we tell you why.',
    3504,
    false,
    () => import('./stories/two.js'),
  ],
  [
    'SHE-5-01|Library|The house of unfinished books|دَارُ الْكُتُبِ الَّتِي لَمْ تَتِمَّ|Nasima|Book|There is a sea at the door of a village a month’s journey from the coast. Twelve people had a hand in putting it there. The first thing I threw into it came back dry.',
    11045,
    false,
    () => import('./stories/unfinished.js'),
  ],
  [
    'SHE-4-13|Mountain|The diary of a man who hated weather|يَوْمِيَّاتُ رَجُلٍ يَكْرَهُ الطَّقْسَ|Nabil|Sky|I thought I had a desk job. Our weather clerk has left me a pair of boots and eight pages torn from his own diary.',
    1179,
    true,
    () => import('./stories/weather.js'),
  ],
  [
    "SHE-4-14|Coast|The boatbuilder's mistakes|أَخْطَاءُ صَانِعِ الْقَوَارِبِ|Sahar|Wave|Grandad wants an exhibition of nine mistakes. I can find eight items on the shelf. The ninth one just walked through the door.",
    4846,
    false,
    () => import('./stories/mistakes.js'),
  ],
  [
    'SHE-4-15|Coast|Six letters about a lamp|سِتُّ رَسَائِلَ عَنْ مِصْبَاحٍ|Amina|Quiet|I asked for one name for the little brass plate at the night school. Six replies came in. Bring a pencil.',
    1170,
    true,
    () => import('./stories/lamp.js'),
  ],
  [
    'SHE-4-16|Palace|The junior clerk|الْكَاتِبُ الصَّغِيرُ|Ibrahim|Pen|My father sent a pair of shoes to the palace before he sent me. He got the shoes back with instructions. I’m still waiting for mine.',
    4855,
    false,
    () => import('./stories/clerk.js'),
  ],
  [
    'SHE-4-17|Oasis|Our village, by somebody who left it|قَرْيَتُنَا بِقَلَمِ مَنْ غَادَرَهَا|Hanan|Palm|My brother brought forty pages home in his coat. Jaddah won’t let me turn to the last one until I’ve found three mistakes.',
    1047,
    true,
    () => import('./stories/left.js'),
  ],
  [
    'SHE-4-18|Library|Excuses, third drawer|أَعْذَارٌ مِنَ الدُّرْجِ الثَّالِثِ|Dima|Book|You’ve heard about the goat and the short pencil. I’ve never told you who made the third drawer or what the owner of the goat came back for.',
    4848,
    false,
    () => import('./stories/third.js'),
  ],
  [
    "SHE-4-19|Farmland|A life of the miller's cat|سِيرَةُ قِطِّ الطَّحَّانِ|Nuh|Hay|Does the cat belong to the miller? Or does the miller belong to the cat? Six witnesses, a basket and an almost complete record of the places where he slept.",
    4989,
    false,
    () => import('./stories/cat.js'),
  ],
  [
    'SHE-4-20|Palace|Cooking for a council|مَاذَا نَطْبُخُ لِلْمَجْلِسِ؟|Sanaa|Plate|A week in the Palace kitchen. Six councillors, seven places and two names for every dish. What can you change about a meal without touching a single ingredient?',
    4835,
    false,
    () => import('./stories/council.js'),
  ],
];
