import { campGames } from './games/camp.js';
import { mountainGames } from './games/mountain.js';
const { sides, choices, turns } = campGames['MUM-CMP-1'];
const { voices, silence } = campGames['MUM-CMP-6'];
const { moves } = mountainGames['MUM-MTN-3'];

export const hillChecks = {
  'WIT-CMP-1': {
    kind: 'workshop',
    title: 'Walk Burhan’s carpet',
    brief:
      'The little book is at the south end of the rug. The big book is at the north end. Carry one loaf wherever the coin tells you to.',
    game: {
      kind: 'bearing',
      sides,
      choices,
      turns,
      challenge: 'Show the baker',
      rounds: [
        [
          [
            'تَوَجَّهِي نَحْوَ الْكِتَابِ الصَّغِيرِ. ضَعِي الرَّغِيفَ حَيْثُ يَقَعُ الدِّرْهَمُ فِي طَرَفِ السَّجَّادَةِ الشَّرْقِيِّ.',
            'Face the little book. Put the loaf on the side with the coin at the eastern edge of the rug.',
          ],
          0,
          2,
          0,
          'The small book is south.',
          'Look for east.',
        ],
        [
          [
            'أَمَامَكِ الْكَبِيرُ الْآنَ. وَالدِّرْهَمُ فِي مَكَانِهِ فَأَيْنَ الْخَبَّازُ؟',
            'Now face the big book. The coin hasn’t moved. Which side is the baker on?',
          ],
          2,
          0,
          1,
          'Turn round to face north.',
          'Look east again.',
        ],
        [
          [
            'قِفِي مَكَانَ الْخَبَّازِ وَانْظُرِي إِلَى وَسَطِ السَّجَّادَةِ. أَيْنَ الْكِتَابُ الْكَبِيرُ مِنْكِ؟',
            'Stand where the baker is and look at the middle of the rug. Which side is the big book on?',
          ],
          0,
          3,
          1,
          'From the eastern edge look west.',
          'Hold the loaf towards the north.',
        ],
      ],
    },
    end: [
      'الْيَمِينُ وَالْيَسَارُ يَدُورَانِ مَعَ صَاحِبِهِمَا وَالْخَبَّازُ فِي مَكَانِهِ.',
      'Right and left turn with the person they belong to. The baker hasn’t moved.',
    ],
  },
  'WIT-CMP-2': {
    kind: 'order',
    title: 'A letter in a paper boat',
    brief:
      'Give Arwa the long version of Mum’s letter. Start with the question she heard. Give her the line under her daughter’s thumb last.',
    rows: [
      [
        'هَلْ رَأَى أَحَدٌ مِلْعَقَتِي؟',
        'Has anybody seen my spoon?',
        'The bearer read the first line aloud.',
      ],
      [
        'لَهَا مَقْبِضٌ عَرِيضٌ وَفِي وَسَطِهِ حُفْرَةٌ صَغِيرَةٌ.',
        'It has a broad handle with a little hollow in the middle.',
        'Describe the spoon before the stone.',
      ],
      [
        'عَلَى الْحَجَرِ الَّذِي تَحْتَهُ الْمِلْعَقَةُ سُنْبُلَةٌ وَهِلَالٌ.',
        'The stone above the spoon bears an ear of wheat and a crescent.',
        'Look for the wheat and moon.',
      ],
      [
        'إِنْ كَانَتْ هُنَاكَ فَاتْرُكُوهَا لِمَنْ يَنْزِلُ بَعْدَكُمْ.',
        'If it’s there leave it for whoever comes after you.',
        'How will they know if it’s a gift?',
      ],
      [
        'وَإِنْ وَجَدْتُمْ مَنْ يَأْكُلُ بِهَا فَاسْأَلُوهُ عَنْ إِبْهَامِهِ.',
        'And if someone’s eating with it, ask him about his thumb.',
        'A question that brought all the little thumbs together.',
      ],
    ],
    end: [
      'صَارَتِ الرِّسَالَةُ فِي يَدِ أَرْوَى أَطْوَلَ مِنْ حَبْلِهَا.',
      'In Arwa’s hands the letter’s grown longer than her rope.',
    ],
  },
  'WIT-CMP-3': {
    kind: 'workshop',
    title: 'A word that belongs to Mum',
    brief:
      'Turn the question round so the mountain gives you the word you want. Then find a way to leave Mum a word of her own.',
    game: {
      kind: 'rocks',
      voices,
      silence,
      challenge: 'Read what comes back',
      rounds: [
        [
          [
            'رُدِّي إِلَيَّ اسْمَ الَّتِي خَرَجَتْ مِنَ الْخَيْمَةِ.',
            'Give me back the name of the woman who came out of the tent.',
          ],
          [
            ['مَنِ الَّتِي خَرَجَتْ، يُسْرَى أَمْ أَرْوَى؟', 'Who came out, Yusra or Arwa?'],
            ['مَنِ الَّتِي خَرَجَتْ، أَرْوَى أَمْ يُسْرَى؟', 'Who came out, Arwa or Yusra?'],
          ],
          [
            ['أَرْوَى', 'Arwa'],
            ['يُسْرَى', 'Yusra'],
          ],
          1,
          'Yusra should be the last of the two names.',
        ],
        [
          ['رُدِّي إِلَيَّ اسْمَ مَكَانِ الْبِنْتِ.', 'Give me the place where the girl was.'],
          [
            [
              'أَكَانَتْ عِنْدَ الصَّخْرَةِ أَمْ عِنْدَ الْبِئْرِ؟',
              'Was she at the rock or the well?',
            ],
            [
              'أَكَانَتْ عِنْدَ الْبِئْرِ أَمْ عِنْدَ الصَّخْرَةِ؟',
              'Was she at the well or the rock?',
            ],
          ],
          [
            ['الْبِئْرِ', 'The well'],
            ['الصَّخْرَةِ', 'The rock'],
          ],
          0,
          'She was waiting at the well.',
        ],
        [
          [
            'لَا تَدَعِي أَحَدًا يَرُدُّ عَلَى أُمِّي آخِرَ كَلِمَةٍ.',
            'Let nobody send the last word back to Mum.',
          ],
          [
            ['اِحْتَفِظِي بِهَا أَنْتِ.', 'You keep it.'],
            ['أَنْتِ احْتَفِظِي بِهَا.', 'You’re the one to keep it.'],
          ],
          [
            ['أَنْتِ', 'You'],
            ['بِهَا', 'It'],
          ],
          -1,
          'Which voice barely reaches the next shelf?',
        ],
      ],
    },
    end: [
      'تَأْخُذُ الْبِنْتُ بِيَدِ يُسْرَى وَتَعُودَانِ إِلَى الْخَيْمَةِ.',
      'The girl takes Yusra’s hand and the two return to the tent.',
    ],
  },
  'WIT-MTN-1': {
    kind: 'workshop',
    title: 'A place for the tenth bowl',
    brief:
      'Bring the shelf and both entries in Ruba’s book up to the same moment. Count only the bowls already washed and set on the shelf.',
    game: {
      kind: 'shelter',
      marks: [
        ['أَوْعِيَةُ الرَّفِّ', 'Bowls on the shelf'],
        ['أَيَّامُ الْمَرْفَإِ', 'Days in the harbour entry'],
        ['لَيَالِي رُبَى', 'Ruba’s nights'],
      ],
      challenge: 'Show Ruba',
      rounds: [
        [
          [
            'فِي صَبَاحِنَا الْأَوَّلِ أَكَلَ الصِّغَارُ وَرَدُّوا الْوِعَاءَ إِلَى مَكَانِهِ.',
            'On our first morning the little ones ate and put the bowl away.',
          ],
          [0, 0, 1],
          [1, 1, 1],
          'A new morning for the girls and a single washed bowl.',
          ['لِكُلِّ وَاحِدٍ مِنَّا وَاحِدٌ.', 'One each.'],
        ],
        [
          [
            'أَوْشَكَتِ اللَّيْلَةُ التَّاسِعَةُ أَنْ تَنْتَهِيَ وَالْوِعَاءُ بَعْدُ فِي النَّافِذَةِ.',
            'It’s nearly the end of the ninth night. The bowl is still at the window.',
          ],
          [7, 7, 8],
          [8, 8, 9],
          'Only eight mornings have passed.',
          ['بَقِيَ عَلَى الرَّفِّ مَكَانَانِ.', 'Two spaces left on the shelf.'],
        ],
        [
          [
            'صَبَاحُ الرَّحِيلِ. غَسَلَ الصِّغَارُ آخِرَ وِعَاءٍ وَنَزَلَتِ الْفَتَاتَانِ قَبْلَ أَنْ تَأْكُلَا تَمْرَةً أُخْرَى.',
            'Departure. The children washed the last bowl and the girls came down before eating another date.',
          ],
          [9, 9, 9],
          [10, 9, 10],
          'Add one night and one bowl. The harbour counted just days in the shelter.',
          ['تَمَّ عَدَدُ الْأَوْعِيَةِ.', 'Every bowl accounted for.'],
        ],
      ],
    },
    end: [
      'وَكَفَتْ وَاوٌ وَاحِدَةٌ لِلْجَمْعِ بَيْنَ خَطَّيِ الْأَخَوَيْنِ.',
      'A single wāw is enough to join the two hands in the book.',
    ],
  },
  'WIT-MTN-2': {
    kind: 'workshop',
    title: 'The road that went without him',
    brief:
      'This time Khadija is listening. Try the ending Mum borrowed from Sakina. Choose a line, a movement or a pause for each moment.',
    game: {
      kind: 'timing',
      moves,
      challenge: 'My turn by the oven',
      rounds: [
        [
          [
            'تَجْلِسُ خَدِيجَةُ وَفِي يَدِهَا قِطْعَةٌ مِنَ الْعَجِينِ.',
            'Khadija sits down with a piece of dough.',
          ],
          [
            ['رَحَلَ الطَّرِيقُ يَا خَدِيجَةُ.', 'The road’s gone, Khadija.'],
            [
              'آخُذُ الْعَجِينَ وَأَدْلُكُهُ فِي كَفِّي.',
              'I take the dough and roll it in my palm.',
            ],
            ['أَنْتَظِرُ أَنْ تُدْخِلَهُ الْفُرْنَ.', 'I wait for her to put it in the oven.'],
          ],
          1,
          ['Keep that till she asks.', '', 'We need that piece of dough.'],
          ['وَالرَّجُلُ عَلَى كِيسِهِ.', 'The man is on his sack.'],
        ],
        [
          [
            'لَمْ تَسْأَلْ خَدِيجَةُ عَنِ الطَّرِيقِ بَعْدُ.',
            'Khadija hasn’t asked about the road yet.',
          ],
          [
            ['مَا شَأْنُ الطَّرِيقِ؟', 'What about the road?'],
            ['أَرُدُّ إِلَيْهَا عَجِينَهَا.', 'I give back her dough.'],
            ['أَسْكُتُ وَالْعَجِينُ فِي يَدِي.', 'I fall silent, dough in hand.'],
          ],
          2,
          ['That’s Khadija’s line.', 'If you give it back, she needn’t ask.', ''],
          ['هَلْ نَسِيتِ شَيْئًا يَا صَاحِبَتِي؟', 'Have you forgotten something, my friend?'],
        ],
        [
          ['وَمَا شَأْنُ الطَّرِيقِ؟', 'And what about the road?'],
          [
            ['رَحَلَ وَهَذَا طَرِيقٌ آخَرُ.', 'It’s gone. This is another road.'],
            ['أَرْفَعُ عَقِبِي عَنِ الطَّرِيقِ.', 'I lift my heel off the road.'],
            ['أَنْتَظِرُ مَجِيءَ سَكِينَةَ.', 'I wait for Sakina to arrive.'],
          ],
          0,
          ['', 'That ending went to Zuhair.', 'Khadija has asked her question.'],
          ['وَهَلْ يَذْهَبُ هَذَا إِلَى السَّاحِلِ أَيْضًا؟', 'Does this one go to the coast too?'],
        ],
      ],
    },
    end: [
      'وَإِذَا بِالطَّرِيقِ الثَّانِي يَرْحَلُ وَالْمِسْكِينُ يَنْتَظِرُ الْجَوَابَ عَنْ سُؤَالِ خَدِيجَةَ.',
      'Off goes the second road while the poor man waits for an answer to Khadija’s question.',
    ],
  },
  'WIT-MTN-3': {
    kind: 'match',
    title: 'Either side of the door',
    brief:
      'Here are two things to listen for. Was it Mum’s stone, or was it the woodpile? Leave an answer open when neither side can be sure.',
    answers: [
      ['مِنَ الدَّاخِلِ', 'From inside'],
      ['مِنَ الْخَارِجِ', 'From outside'],
      ['لَمْ نَعْرِفْ.', 'We don’t know.'],
    ],
    rows: [
      [
        'مَا سَمِعَهُ الرَّجُلُ عِنْدَ الْحَطَبِ قَبْلَ أَنْ يَرْجِعَ صَاحِبُهُ',
        'The sound at the woodpile before his companion came back',
        0,
        'The guard stopped because of something behind the wall.',
      ],
      [
        'طَرْقُ الْعُودِ الْقَصِيرِ عَلَى الْبَابِ مَرَّتَيْنِ',
        'Two knocks of a short stick against the door',
        1,
        'Who had just taken a stick from the pile?',
      ],
      [
        'صَوْتُ الْمِزْلَاجِ فِي مَطْبَخِنَا',
        'The sound of the bolt at our kitchen door',
        0,
        'Amal went out. Who stayed in?',
      ],
      [
        'الطَّرْقَةُ الثَّالِثَةُ بَعْدَ الْفَاصِلِ عَلَى الْجَبَلِ',
        'The third knock after the pause on the mountain',
        2,
        'Two experiments. Two different doors.',
      ],
    ],
    end: [
      'عَلَى اللَّوْحِ مَكَانٌ لِسُؤَالِنَا إِذَا عُدْنَا يَوْمًا إِلَى الْمَأْوَى.',
      'There’s room on the plank for our question if we ever return to the shelter.',
    ],
  },
};
