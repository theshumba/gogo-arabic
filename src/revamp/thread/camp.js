import { knot } from './knot.js';
export const camp = [
  knot(
    'CMP-1',
    'A laugh like a gate',
    'story-book',
    [
      'story-circle/yusra',
      'It is your turn at the fire. The brown coat at the back laughs like a gate swinging loose. Yusra leans forward as the last bit of wood falls in two.',
      'بَقِيَتْ جُمْلَةٌ وَاحِدَةٌ|One sentence remains.|One story remains.|One evening remains.',
    ],
    [
      'Save the last line for the next fire',
      'The fire goes out. Burhan keeps a clean line at the foot of the record for you.',
      'Hilal lights the lamp and brings the others round it. You give them the ending. Burhan can fill his line now.',
    ],
    [
      'Give Yusra the last line to keep',
      'You whisper the line in the dark. She repeats it once, very slowly, and leaves.',
      'Hilal reaches the end a word ahead of you. Yusra taught him the sentence on the road. This time you laugh first.',
    ],
    [
      'Yusra finishes it for you and confuses the loaf with the basket.',
      'Listen for that laugh at the next gathering. A story can have a second telling.',
    ],
    [
      'audience-court/hilal',
      'A dreadful creak interrupts the audience. Hilal steps out from the back in the same brown coat.',
      'كَيْفَ انْتَهَتِ الْقِصَّةُ؟|How did the story end?|How did the story begin?|Who told the story?',
    ]
  ),
  knot(
    'CMP-2',
    'The blue cup',
    'tray',
    [
      'camp-arrival/rania',
      'Under Rania’s new patch of shade you can just make out the outline of a name painted over on the post. It is hers.',
      'سَأَقُولُ اسْمِي فِي اللَّيْلَةِ الثَّالِثَةِ|I will say my name on the third night.|I said my name on the third night.|I will leave on the third night.',
    ],
    [
      'Let Rania choose her moment',
      'You carry the water back to Sahm. He sets out a blue cup and pours nothing into it.',
      'Rania says her name. Sahm fills the cup to the rim for her. On your next visit there are two hosts to welcome you.',
    ],
    [
      'Ask Sahm who the blue cup is for',
      'He pours until the coffee reaches the sand. Then he sets the cup down in the shade.',
      'Rania brings a cloth to wipe up the coffee. She takes over the pouring and Sahm makes room for her beside him.',
    ],
    [
      'Sahm finds the blue cup outside her tent. He waits there without a question.',
      'Carry a second bowl of water to Rania’s shade.',
    ],
    [
      'camp-arrival/sahm',
      'On the third evening Rania comes up to the post with a tin of fresh paint. Sahm speaks first.',
      'كَانَ لَكِ مَكَانٌ هُنَا|You had a place here.|You have a place there.|I left my place here.',
    ],
    { after: 'campStoriesPassed' }
  ),
  knot(
    'CMP-3',
    'The wrong side of the ridge',
    'notes',
    [
      'chart-tent/siham',
      'Siham has never climbed the ridge. She draws from other people’s directions. The valley has already moved twice on this sheet.',
      'الْوَادِي عَنْ يَسَارِ الطَّرِيقِ|The valley lies to the left of the road.|The valley lies to the right of the road.|The road lies to the left of the valley.',
    ],
    [
      'Mark which way you were facing',
      'You draw a little arrow beside the track. Siham turns the old sheet towards the light.',
      'Mariam stands exactly where your arrow begins. The valley is on her left. She draws a second arrow for the return journey.',
    ],
    [
      'Sketch the bend from memory',
      'Siham lays one drawing over the other. One hill has acquired a twin.',
      'Mariam turns towards the camp and the hill falls into place. She crosses out its twin and writes which way she was facing.',
    ],
    [
      'Lamis walks out to describe the view. She is gone until the last watch.',
      'Siham left a clean corner of the chart for another account.',
    ],
    [
      'pass-gate/mariam',
      'Mariam pins down the corners of a familiar chart. The road looks different from up here.',
      'نَحْنُ نَنْظُرُ نَحْوَ الْمُخَيَّمِ|We are looking towards the camp.|We are walking away from the camp.|We are looking towards the sea.',
    ]
  ),
  knot(
    'CMP-4',
    'Under the marked stone',
    'packet',
    [
      'departure-circle/aziza',
      'The last tent is down. Aziza lifts a stone with an ear of wheat on it. There is a wooden spoon underneath.',
      'لِمَنْ يَأْتِي بَعْدَنَا|For whoever comes after us.|For whoever came before us.|For whoever is leaving now.',
    ],
    [
      'Leave the spare cord',
      'Nawfal ties a loop in it so the next person can pull it out without moving the stone.',
      'A loop of familiar cord holds a ferry bag shut. Mays gives you a piece of new cord to pass on.',
    ],
    [
      'Leave your good spoon',
      'You trade spoons. The old one is worn thin at the end from years of scraping pots.',
      'Mays stirs the ferry crew’s supper with your spoon. She remembers the little split in the handle and so do you.',
    ],
    [
      'Murad leaves the thing you most wanted to keep.',
      'Find the stone with the ear of wheat. You may always exchange the gift.',
    ],
    [
      'islets/mays',
      'The first passenger off the ferry carries a bag of useful things. Mays reads its label while everyone unloads.',
      'وَجَدْنَا هَذَا تَحْتَ حَجَرٍ|We found this under a stone.|We left this under a stone.|We found this on a stone.',
    ]
  ),
  knot(
    'CMP-5',
    'One stripe for each day',
    'wool-bag',
    [
      'loom-tent/haniya',
      'Haniya measures a narrow strip of wall. Every stripe will stand for a day on the road. She asks a question nobody else here has asked.',
      'كَمْ يَوْمًا كَانَ الطَّرِيقُ صَعْبًا؟|How many days was the road difficult?|How many days did the journey last?|How many roads were difficult?',
    ],
    [
      'Give her a count of the hard days',
      'The dark thread runs out. She takes more from the end of her own cloth.',
      'The faded side faced the sun all the way up. When you hold the cloth to the window you can see where Haniya joined her own thread to yours.',
    ],
    [
      'Show her the first hard day and the last',
      'She leaves space between them. “We can finish this when you come back.”',
      'Someone has mended a tear in the space between the stripes. You send the cloth back to Haniya with the rest of the story.',
    ],
    [
      'She leaves the strip plain. It hangs at the edge of the tent.',
      'Bring her one day you can remember. One stripe is enough to begin.',
    ],
    [
      'shelter-workshop/lamia',
      'Lamia unrolls a strip of tent wall to patch the curtain. One edge has lost almost all its colour.',
      'بَهَتَ اللَّوْنُ مِنْ جَانِبٍ وَاحِدٍ|The colour faded on one side.|Only one colour remains.|The colour faded on both sides.',
    ]
  ),
];
