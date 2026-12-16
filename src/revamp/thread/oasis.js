// Adapted from the decisions and consequences in RETURN 01, 02, 03 and 10.
import { knot } from './knot.js';
export const first = [
  knot(
    'OAS-1',
    'The cloth at the pool',
    'water-bag',
    [
      'spring/khadija',
      'There are two poles, a wet cloth and a boy who will have to find the pool without you. Khadija traces a route on your palm.',
      'الْمَاءُ خَلْفَ الصَّخْرَةِ|The water is behind the rock.|The water is under the rock.|The rock is behind the water.',
    ],
    [
      'Mark the place on Sami’s cloth',
      'You sew the bend of the stream in blue. Sami keeps turning the cloth until the bend points uphill.',
      'In the corner of a page, a traveller has drawn the same blue bend. Sami has shown a stranger the way without you.',
    ],
    [
      'Leave two stones for Sami',
      'The small stone vanishes inside his pocket. The large one stays where he can see it.',
      'Sami is teaching a traveller with two stones. One is so polished now that it slips out of his fingers.',
    ],
    [
      'Khadija carries water by hand. Sami comes home in wet sandals.',
      'Go back to the drooping herbs. Sami wants to give you the directions himself.',
    ],
    [
      'herd-gate/sahla',
      'A low call comes from the far side of the tents. Sahla holds the herd at the gate. Which way did the watcher say?',
      'الْقَطِيعُ خَلْفَ الْخِيَامِ|The herd is behind the tents.|The tents are behind the herd.|The herd is between the tents.',
    ],
    { needs: 'gaveWater' }
  ),
  knot(
    'OAS-2',
    'The warm half',
    'bread',
    [
      'downstairs/umm/Mum',
      (f) =>
        f.loafShared
          ? 'Mum runs one finger along the torn side of Hassan’s half. “Tell me again how the two of you divided it.”'
          : f.loafLayla
            ? 'Layla told you the ending on the way home. Mum folds back the cloth. “Was it a good ending?”'
            : 'Mum turns the basket over. A crumb falls through the weave. “I want to keep a little of this morning.”',
      'هَذَا خُبْزُ الْيَوْمِ|This is today’s bread.|This is yesterday’s bread.|This is bread for tomorrow.',
    ],
    [
      'Keep the crumb in the fold',
      'Mum finds a clean corner and stitches a tiny pocket.',
      'A little flour falls onto the last page. You tell Faris why you went out and he leaves the mark there.',
    ],
    [
      'Draw the oven instead',
      'Fatima’s awning is too long for the margin. Mum extends it onto her sleeve.',
      'Faris recognises the striped awning. His first journey alone was to a bakery too. He draws his beside yours.',
    ],
    [
      'Fatima keeps a loaf back. Mum puts dates on the table.',
      'Carry the basket to the kitchen and tell her where you went.',
    ],
    [
      'palace-gate/faris',
      'Faris has copied the last page. It starts with a gate. You still remember a much smaller beginning.',
      'بَدَأَ الطَّرِيقُ مِنَ الْبَيْتِ|The journey began at home.|The journey ended at home.|The journey began at the gate.',
    ],
    { needs: 'delivered', after: 'royalMasterPassed' }
  ),
  knot(
    'OAS-3',
    'A name in the sewing',
    'pages',
    [
      'downstairs/umm/Mum',
      (f) =>
        f.openedKnot
          ? 'You have tied the lining closed again. There is a name in the instruction you remember.'
          : 'Mum winds the thread round her little finger. She repeats a name, then lets go.',
      'هَذِهِ الْعُقْدَةُ لِسَكِينَةَ|This knot is for Sakina.|Sakina made this knot.|This knot is from Sakina.',
    ],
    [
      'Repeat the name quietly',
      'The name travels in your own voice. Mum loops the loose end back through the handle.',
      'Sakina says the name back to you, as Mum said it, without her title. She gathers all seven sheets with both hands.',
    ],
    [
      'Make a mark on the handle',
      'You scratch a little loop into the cane. The name stays in your head.',
      'Sakina knows the loop. She points to its twin on her old basket. Mum has made the same mark twice.',
    ],
    [
      'Mum leaves a loose end long enough for you to find.',
      'Lift the handle. Her instruction is still there.',
    ],
    [
      'manuscript-hall/sakina',
      (f) =>
        f.openedKnot
          ? 'Sakina turns the knot over. “I know your mother’s hands. This last loop is yours.”'
          : 'Sakina knows the stitch. She slips a nail under the knot and the lining comes away in one piece.',
      'فِي الْبِطَانَةِ سَبْعُ صَفَحَاتٍ|There are seven pages in the lining.|There are six pages in the lining.|The seventh page is missing.',
    ],
    { needs: 'basketKnot', after: 'boundManuscript' }
  ),
  knot(
    'OAS-4',
    'A line for Yahya',
    'note',
    [
      'spring/fisher/Yahya',
      'Yahya holds a slip of paper under his net. He knows the animals by their tracks. The names on the feed sacks are harder.',
      'لَا أَقْرَأُ بَعْدُ|I cannot read yet.|I have stopped writing.|I read it earlier.',
    ],
    [
      'Read the first line together',
      'You kneel by the water. His finger reaches the end of the line before yours does.',
      '“Ask him about the animals,” you say. At the palace, a petition arrives in a slow, square hand. Yahya has signed it himself.',
    ],
    [
      'Draw a sign for each sack',
      'He makes you draw the barley twice. The first drawing looked too much like a broom.',
      'Dawud brings you a wooden label. Yahya has put a name beside every picture. The last one is yours.',
    ],
    [
      'He folds the paper away. There is no goodbye when he leaves for the farm.',
      'Sit beside the water with him. He has a question about a lamb.',
    ],
    [
      'keepers-yard/dawud',
      'Dawud holds up the old slip and asks what was on it. Yahya has written a fresh line underneath.',
      'هَذَا سِرٌّ بَيْنَنَا|This stays between us.|This belongs to both of us.|This is for everyone.',
    ]
  ),
  knot(
    'OAS-5',
    'The upside-down book',
    'story-book',
    [
      'north-road/layla',
      'Layla tells you the ending before she sits down. The book on her knees is upside down. Leen is coming along the road.',
      'أُحِبُّ أَنْ أَسْمَعَ النِّهَايَةَ أَوَّلًا|I like to hear the ending first.|I like to read the beginning first.|I like to tell the ending last.',
    ],
    [
      'Ask her for the beginning',
      'She closes the cover and tells you the whole story from memory. Leen sits down halfway through.',
      'At the coast Layla recites your road, including a mistake you left out. You tell hers. She lets you get to the end.',
    ],
    [
      'Turn your own book upside down',
      'Leen turns hers too. Layla gives the three books a firm pat and orders tea.',
      'The two of you tell each other’s stories back to front. Maryam takes notes on the backs of her sheets.',
    ],
    [
      'You call attention to the book. Layla leaves her tea untouched.',
      'Ask her to listen for a word you keep missing. She pulls her chair close again.',
    ],
    [
      'coastal-scholar-room/maryam',
      'Maryam lays out two journeys side by side. Layla, listening at the door, gives you a rule before you begin.',
      'لِكُلِّ وَاحِدٍ مِنَّا طَرِيقٌ|Each of us has a road.|We took the same road.|Only one of us knows the road.',
    ],
    { needs: 'scholarsPassed' }
  ),
  knot(
    'OAS-6',
    'The windy way',
    'packet',
    [
      'traveller-tent/traveller/Hafsa',
      'Hafsa has packed everything but a direction. Suhayb has already offered her the road with the best view.',
      'أَيْنَ يَبْدَأُ الظِّلُّ؟|Where does the shade begin?|When does the wind start?|Where does the shade end?',
    ],
    [
      'Trace the wall to the palms',
      'She ties a palm leaf to her pack and sets out close to the wall.',
      'At the fire Hafsa tells everyone how she crossed the hottest mile in shade. She saved the leaf to prove it.',
    ],
    [
      'Describe the breezy ridge',
      'She wraps the ends of her scarf in tight folds and takes the high path.',
      'Hafsa has a story about a gust, her scarf and Suhayb’s hat. She makes you say the part about the wind again.',
    ],
    [
      'She sets off with Suhayb. It is his account of the journey that travels.',
      'Safiya has a space at her table. Draw the route in the sand together.',
    ],
    [
      'departure-circle/hafsa',
      'A voice carries across the fire before you recognise the speaker. Hafsa has remembered your last instruction.',
      'بَعْدَ النَّخْلِ يَضِيقُ الطَّرِيقُ|The road narrows after the palms.|The road widens after the palms.|The road narrows before the palms.',
    ]
  ),
  knot(
    'OAS-7',
    'A sea in the square',
    'message',
    [
      'souk/porter/Adil',
      'Four people crowd round the fountain. One says foam. Two say flood. Adil has wet shoes. You were in the groves.',
      'سَمِعْتُ الْخَبَرَ وَلَمْ أَرَ شَيْئًا|I heard the news and saw nothing.|I saw it and told nobody.|I heard nothing and saw nothing.',
    ],
    [
      'Record the four accounts',
      'The sheet fills up. Adil leaves a dry strip in the middle where your account would go.',
      'A clerk reads four accounts of a sea in the square. The dry strip settles the question. There were four tellers and no fifth witness.',
    ],
    [
      'Describe only Adil’s wet shoes',
      'The archivist gives the shoes a line of their own. An uncle at the camp has since added a boat.',
      'The gallery has displayed a picture of a ship. You show them the original line. The picture goes back up with a much smaller caption.',
    ],
    [
      'By sunset it is a flood. By the market it has a tide.',
      'Ask who was actually there. Adil still has the shoes.',
    ],
    [
      'gallery-court/kinda',
      'A clerk has copied a sentence into the margin. Kinda puts the tip of her pen on the verb.',
      'قِيلَ إِنَّ الْمَاءَ فَاضَ|It was said that the water overflowed.|I saw the water overflow.|It was proved that the water overflowed.',
    ]
  ),
  knot(
    'OAS-8',
    'An extra handful',
    'portion',
    [
      'palm-groves/jaddah',
      'There is a little heap of dates in the shade. Jaddah shifts the empty bowl behind her. Omar wants a count for his book.',
      'هَذَا لِمَنْ يَمُرُّ بِالطَّرِيقِ|This is for whoever passes by.|This is for the owner of the road.|This is for those who work here.',
    ],
    [
      'Count the dates and leave the name out',
      'Omar writes the number and leaves the next column blank.',
      'There is a spare bucket beside Hazim’s. You fill it without a word. Later the empty bucket is back and the cup beside it is wet.',
    ],
    [
      'Leave your own handful beside hers',
      'Omar counts again. Jaddah has to fetch another bowl.',
      'Hazim sets a spare bucket at the garden gate. You fetch a second one. He reserves an entire shelf for the two.',
    ],
    [
      'Omar follows Jaddah the next morning. Two handfuls appear in the shade.',
      'Pull up a seat at the counting bench. He has left a space for a third.',
    ],
    [
      'keeper-room/hazim',
      'There are six beds, seven buckets and no mistake in the counting. Hazim points to the gate.',
      'دَلْوٌ زَائِدٌ لِلْمُسَافِرِ|One extra bucket for the traveller.|The traveller brought a bucket.|There is one bucket missing.',
    ]
  ),
];
