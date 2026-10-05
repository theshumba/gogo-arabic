// One opening, shared by all five variations: same places, people, words and story.
// Coordinates are squares: x to the right, y down. 3D variations map y to depth.

export const WORDS = {
  sarir: { ar: 'سَرِيرٌ', tr: 'sarīr', en: 'bed', icon: 'bed' },
  kitab: { ar: 'كِتَابٌ', tr: 'kitāb', en: 'book', icon: 'bookshelf' },
  nafidha: { ar: 'نَافِذَةٌ', tr: 'nāfidha', en: 'window', icon: 'window' },
  misbah: { ar: 'مِصْبَاحٌ', tr: 'miṣbāḥ', en: 'lamp', icon: 'lamp' },
  khizana: { ar: 'خِزَانَةٌ', tr: 'khizāna', en: 'wardrobe', icon: 'wardrobe' },
  nabta: { ar: 'نَبْتَةٌ', tr: 'nabta', en: 'plant', icon: 'plant' },
  tawila: { ar: 'طَاوِلَةٌ', tr: 'ṭāwila', en: 'table', icon: 'table' },
  tamr: { ar: 'تَمْرٌ', tr: 'tamr', en: 'dates', icon: 'dates' },
  maa: { ar: 'مَاءٌ', tr: 'māʾ', en: 'water', icon: 'waterjar' },
  jarra: { ar: 'جَرَّةٌ', tr: 'jarra', en: 'jar', icon: 'jars' },
  bab: { ar: 'بَابٌ', tr: 'bāb', en: 'door', icon: 'door' },
  bayt: { ar: 'بَيْتٌ', tr: 'bayt', en: 'house', icon: 'house' },
  bir: { ar: 'بِئْرٌ', tr: 'biʾr', en: 'well', icon: 'well' },
  nakhla: { ar: 'نَخْلَةٌ', tr: 'nakhla', en: 'palm tree', icon: 'palm' },
  birka: { ar: 'بِرْكَةٌ', tr: 'birka', en: 'pond', icon: 'pond' },
  zahra: { ar: 'زَهْرَةٌ', tr: 'zahra', en: 'flower', icon: 'flowers' },
  jamal: { ar: 'جَمَلٌ', tr: 'jamal', en: 'camel', icon: 'camel' },
  sakhra: { ar: 'صَخْرَةٌ', tr: 'ṣakhra', en: 'rock', icon: 'rock' },
  furn: { ar: 'فُرْنٌ', tr: 'furn', en: 'oven', icon: 'oven' },
  daqiq: { ar: 'دَقِيقٌ', tr: 'daqīq', en: 'flour', icon: 'sacks' },
  khubz: { ar: 'خُبْزٌ', tr: 'khubz', en: 'bread', icon: 'bread' },
  zabib: { ar: 'زَبِيبٌ', tr: 'zabīb', en: 'raisins', icon: 'raisins' },
};

// Every Arabic line that can be heard. The audio builder makes one file per line.
export const PHRASES = {
  sabah: { ar: 'صَبَاحُ الْخَيْرِ', tr: 'ṣabāḥu l-khayr', en: 'Good morning' },
  sabahReply: { ar: 'صَبَاحُ النُّورِ', tr: 'ṣabāḥu n-nūr', en: 'Good morning (reply)' },
  salam: { ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'as-salāmu ʿalaykum', en: 'Peace be upon you' },
  salamReply: { ar: 'وَعَلَيْكُمُ السَّلَامُ', tr: 'wa ʿalaykumu s-salām', en: 'And upon you peace' },
  shukran: { ar: 'شُكْرًا', tr: 'shukran', en: 'Thank you' },
  wantBread: { ar: 'أُرِيدُ خُبْزًا مِنْ فَضْلِكِ', tr: 'urīdu khubzan min faḍliki', en: 'I would like bread, please' },
  wantWater: { ar: 'أُرِيدُ مَاءً مِنْ فَضْلِكِ', tr: 'urīdu māʾan min faḍliki', en: 'I would like water, please' },
  tafaddali: { ar: 'تَفَضَّلِي', tr: 'tafaḍḍalī', en: 'Here you are' },
  village: { ar: 'قَرْيَةُ النَّخِيلِ', tr: 'qaryatu n-nakhīl', en: 'Palm Village' },
  bayti: { ar: 'بَيْتِي', tr: 'baytī', en: 'my home' },
  maadha: { ar: 'مَاذَا تُرِيدِينَ؟', tr: 'mādhā turīdīna?', en: 'What would you like?' },
  hadhaKhubz: { ar: 'تَفَضَّلِي، هٰذَا خُبْزٌ طَازَجٌ', tr: 'tafaḍḍalī, hādhā khubzun ṭāzaj', en: 'Here you are, this is fresh bread' },
  shukranJazilan: { ar: 'شُكْرًا جَزِيلًا', tr: 'shukran jazīlan', en: 'Thank you very much' },
  tariqTrial: { ar: 'إِذَا عَرَفْتِ كَلِمَاتِ الْقَرْيَةِ كُلَّهَا، فَتَحْتُ لَكِ الطَّرِيقَ', tr: 'idhā ʿarafti kalimāti l-qaryati kullahā, fataḥtu laki ṭ-ṭarīq', en: 'If you know every word of the village, I will open the road for you.' },
};

// Letter names, spoken when a letter lights up.
export const LETTER_SOUNDS = {
  l_kha: { ar: 'خَاء' }, l_ba: { ar: 'بَاء' }, l_zay: { ar: 'زَاي' }, l_alif: { ar: 'أَلِف' }, l_ya: { ar: 'يَاء' }, l_ta: { ar: 'تَاء' },
};

// The first district's letters, in the order of docs/learning-journey/letter-path.json (steps 1 to 6).
// After the first word, which Fatima spells, a letter lights up only when it is the one letter
// in a word the player does not know yet. `twin` is the look-alike offered beside it.
export const LETTERS = [
  { letter: 'خ', name: "khā'", sound: 'l_kha', word: 'khubz', twin: 'ح', tip: 'One dot above. Without the dot it is ح.' },
  { letter: 'ب', name: "bā'", sound: 'l_ba', word: 'khubz', twin: 'ت', tip: 'One dot below. With two dots above it is ت.' },
  { letter: 'ز', name: 'zāy', sound: 'l_zay', word: 'khubz', twin: 'ر', tip: 'One dot above. Without the dot it is ر.' },
  { letter: 'ا', name: 'alif', sound: 'l_alif', word: 'bab', twin: 'ل', tip: 'A straight line standing up. ل curves at the bottom.' },
  { letter: 'ي', name: "yā'", sound: 'l_ya', word: 'zabib', twin: 'ب', tip: 'Two dots below. With one dot below it is ب.' },
  { letter: 'ت', name: "tā'", sound: 'l_ta', word: 'bayt', twin: 'ث', tip: 'Two dots above. With three dots it is ث.' },
];
export const ALPHABET = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');

// The village's sixteen words. Shaykh Tariq's trial opens when all are learned and 97% are strong in review.
export const DISTRICT = {
  trial: 'The Oasis trial',
  words: ['khubz', 'bab', 'zabib', 'bayt', 'maa', 'tamr', 'tawila', 'jarra', 'bir', 'nakhla', 'birka', 'zahra', 'jamal', 'sakhra', 'furn', 'daqiq'],
  strong: 0.97,
};

export const PEOPLE = {
  amal: { name: 'Amal', look: 'amal' },
  umm: { name: 'Mum', look: 'umm' },
  fatima: { name: 'Fatima', look: 'fatima' },
  tariq: { name: 'Shaykh Tariq', look: 'tariq' },
  hassan: { name: 'Hassan', look: 'hassan' },
  layla: { name: 'Layla', look: 'layla' },
  noor: { name: 'Noor', look: 'noor' },
  jaddah: { name: 'Jaddah Salma', look: 'jaddah' },
};

const rows = (w, h, fn) => Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => fn(x, y)).join(''));

// Ground letters: '#' wall, '.' floor or sand, '=' path, '~' water, 'B' the palm fence (solid).
export const SPACES = {
  bedroom: {
    name: 'Your room', interior: true, floor: 'wood', w: 10, h: 8,
    ground: rows(10, 8, (x, y) => (y < 2 ? '#' : '.')),
    objects: [
      { id: 'shelf', kind: 'bookshelf', x: 1, y: 2, word: 'kitab', look: 'Your books. The one on top has a camel on the cover.' },
      { id: 'wardrobe', kind: 'wardrobe', x: 2, y: 2, word: 'khizana', look: 'Your clothes, folded the way Mum likes.' },
      { id: 'lamp', kind: 'lamp', x: 5, y: 2, word: 'misbah', look: 'A small oil lamp on the side table. It is still warm.' },
      { id: 'bed', kind: 'bed', x: 8, y: 2, w: 1, h: 2, word: 'sarir', look: 'Your bed. Still a little warm.' },
      { id: 'win1', kind: 'window', x: 4, y: 1, wall: true, word: 'nafidha', look: 'Morning light. You can hear the palms outside.' },
      { id: 'win2', kind: 'window', x: 7, y: 1, wall: true, word: 'nafidha', look: 'The village is waking up.' },
      { id: 'plant', kind: 'plant', x: 1, y: 7, word: 'nabta', look: 'A plant you water every evening.' },
      { id: 'mumsign', kind: 'mumsign', x: 3, y: 1, wall: true, sign: true, look: 'A sign Mum painted for your wall.' },
      { id: 'rug', kind: 'rug', x: 4, y: 4, w: 2, h: 2, solid: false, colour: 'green' },
      { id: 'stairs', kind: 'stairs-down', x: 8, y: 7, solid: false, warp: { to: 'downstairs', x: 2, y: 2, dir: 'right' } },
    ],
    people: [],
    start: { x: 7, y: 3, dir: 'down' },
  },
  downstairs: {
    name: 'Downstairs', interior: true, floor: 'wood', w: 12, h: 8,
    ground: rows(12, 8, (x, y) => (y < 2 ? '#' : '.')),
    objects: [
      { id: 'stairs', kind: 'stairs-up', x: 1, y: 2, solid: false, warp: { to: 'bedroom', x: 7, y: 7, dir: 'left' } },
      { id: 'shelfjars', kind: 'jars', x: 4, y: 2, w: 2, word: 'jarra', look: 'Jars of olives, lentils and spices.' },
      { id: 'waterjar', kind: 'waterjar', x: 10, y: 2, word: 'maa', look: 'A clay jar of cool water.' },
      { id: 'sack', kind: 'sacks', x: 11, y: 2, look: 'Sacks of rice and barley.' },
      { id: 'table', kind: 'table', x: 5, y: 4, w: 2, word: 'tawila', look: 'Breakfast is laid out, but the bread basket is empty.' },
      { id: 'dates', kind: 'dates', x: 6, y: 4, on: 'table', word: 'tamr', look: 'A bowl of sweet dates from the grove.' },
      { id: 'win1', kind: 'window', x: 2, y: 1, wall: true, word: 'nafidha', look: 'Sunlight on the floor.' },
      { id: 'win2', kind: 'window', x: 9, y: 1, wall: true, word: 'nafidha', look: 'You can see the well from here.' },
      { id: 'plant', kind: 'plant', x: 11, y: 7, word: 'nabta', look: 'Mum’s favourite plant.' },
      { id: 'rug', kind: 'rug', x: 5, y: 5, w: 2, h: 1, solid: false, colour: 'red' },
      { id: 'mat', kind: 'doormat', x: 6, y: 7, solid: false, warp: { to: 'village', x: 3, y: 8, dir: 'down' }, gate: 'gotErrand' },
    ],
    people: [{ id: 'umm', x: 7, y: 4, dir: 'left' }],
  },
  village: {
    name: 'Palm Village', title: 'village', interior: false, w: 24, h: 19,
    ground: [
      'BBBBBBBBBBB==BBBBBBBBBBB',
      'BBBBBBBBBBB==BBBBBBBBBBB',
      'BB.........==.........BB',
      'BB.........==.........BB',
      'BB.........==.........BB',
      'BB.........==.........BB',
      'BB.........==.........BB',
      'BB.........==.........BB',
      'BB.=.......==.........BB',
      'BB.=================..BB',
      'BB.........==.........BB',
      'BB.........==.........BB',
      'BB.........==.~~~~~~..BB',
      'BB............~~~~~~..BB',
      'BB............~~~~~~..BB',
      'BB............~~~~~~..BB',
      'BB....................BB',
      'BBBBBBBBBBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBBBBBBBBBB',
    ],
    objects: [
      { id: 'home', kind: 'house-home', x: 3, y: 4, w: 4, h: 4, word: 'bayt', look: 'Your home.', doors: [{ x: 3, y: 7, to: 'downstairs', ax: 6, ay: 6, dir: 'up' }] },
      { id: 'bakery', kind: 'house-bakery', x: 14, y: 3, w: 7, h: 6, word: 'bayt', look: 'Fatima’s bakery. It smells wonderful.', doors: [{ x: 19, y: 8, to: 'bakery', ax: 6, ay: 6, dir: 'up' }, { x: 16, y: 8, locked: 'The storeroom door. It is locked.' }] },
      { id: 'neighbour', kind: 'house-neighbour', x: 3, y: 10, w: 5, h: 7, word: 'bayt', look: 'Hassan’s house.', doors: [{ x: 3, y: 16, locked: 'The door is shut. Hassan is outside somewhere.' }] },
      { id: 'stall', kind: 'stall', x: 7, y: 5, w: 3, look: 'Noor’s stall: pots, cloth and little brass bells.' },
      { id: 'raisins', kind: 'raisins', x: 8, y: 5, on: 'stall', word: 'zabib', look: 'A bowl of raisins on Noor’s stall, dried in the sun.' },
      { id: 'jars', kind: 'jars-out', x: 7, y: 6, word: 'jarra', look: 'Clay jars waiting to be sold.' },
      { id: 'well', kind: 'well', x: 9, y: 12, w: 2, word: 'bir', look: 'The village well. The water is deep and cold.' },
      { id: 'oven', kind: 'oven-out', x: 13, y: 6, h: 2, word: 'furn', look: 'Fatima’s outdoor oven. It is hot.' },
      { id: 'sign', kind: 'signpost', x: 13, y: 2, look: 'North: the road to the Oasis. South: Palm Village.' },
      { id: 'camel', kind: 'camel', x: 12, y: 1, w: 2, word: 'jamal', look: 'A camel, resting right across the road.' },
      { id: 'palm1', kind: 'palm', x: 7, y: 2, word: 'nakhla', look: 'A tall date palm.' },
      { id: 'palm2', kind: 'palm', x: 21, y: 11, word: 'nakhla', look: 'A date palm by the water.' },
      { id: 'palm3', kind: 'palm', x: 12, y: 15, word: 'nakhla', look: 'A young palm.' },
      { id: 'rock1', kind: 'rock', x: 20, y: 16, word: 'sakhra', look: 'A smooth warm rock.' },
      { id: 'rock2', kind: 'rock', x: 9, y: 16, word: 'sakhra', look: 'A rock. Something small lives under it.' },
      { id: 'flowers1', kind: 'flowers', x: 15, y: 16, solid: false, word: 'zahra', look: 'Little desert flowers.' },
      { id: 'flowers2', kind: 'flowers', x: 16, y: 16, solid: false, word: 'zahra', look: 'Yellow flowers by the pond.' },
      { id: 'flowers3', kind: 'flowers', x: 2, y: 9, solid: false, word: 'zahra', look: 'Flowers by your door.' },
      { id: 'pond', kind: 'pond', x: 14, y: 12, w: 6, h: 4, word: 'birka', look: 'The pond. Little fish dart under the surface.', ground: true },
      { id: 'exit', kind: 'exit', x: 11, y: 0, w: 2, solid: false, exit: true },
    ],
    people: [
      { id: 'tariq', x: 11, y: 1, dir: 'down' },
      { id: 'noor', x: 8, y: 4, dir: 'down' },
      { id: 'jaddah', x: 10, y: 7, dir: 'left' },
      { id: 'hassan', x: 16, y: 10, dir: 'left', wander: { x0: 13, y0: 10, x1: 20, y1: 11 } },
      { id: 'layla', x: 8, y: 14, dir: 'down', wander: { x0: 8, y0: 13, x1: 12, y1: 15 } },
    ],
  },
  bakery: {
    name: 'Fatima’s bakery', interior: true, floor: 'tile', w: 12, h: 8,
    ground: rows(12, 8, (x, y) => (y < 2 ? '#' : '.')),
    objects: [
      { id: 'oven', kind: 'oven', x: 1, y: 2, w: 2, h: 2, word: 'furn', look: 'The big bread oven. You can feel the heat from here.' },
      { id: 'counter', kind: 'counter', x: 3, y: 4, w: 9, counter: true, look: 'The counter, dusted with flour.' },
      { id: 'loaves', kind: 'bread', x: 6, y: 4, on: 'counter', counter: true, look: 'Round loaves, still steaming.', teach: 'khubz' },
      { id: 'flour', kind: 'sacks', x: 9, y: 2, w: 2, word: 'daqiq', look: 'Sacks of flour. That is what bread is made from.' },
      { id: 'rack', kind: 'breadrack', x: 11, y: 2, look: 'A rack of loaves cooling.', teach: 'khubz' },
      { id: 'win1', kind: 'window', x: 4, y: 1, wall: true, word: 'nafidha', look: 'Steam drifts past the window.' },
      { id: 'win2', kind: 'window', x: 8, y: 1, wall: true, word: 'nafidha', look: 'You can see the camel from here.' },
      { id: 'rug', kind: 'rug', x: 5, y: 6, w: 2, h: 1, solid: false, colour: 'blue' },
      { id: 'mat', kind: 'doormat', x: 6, y: 7, solid: false, warp: { to: 'village', x: 19, y: 9, dir: 'down' } },
    ],
    people: [{ id: 'fatima', x: 5, y: 3, dir: 'down' }],
  },
};

// The three pictures used when listening for a word.
export const QUIZ = ['khubz', 'tamr', 'maa'];
