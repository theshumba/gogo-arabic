import { marketplaceGames } from './games/marketplace.js';
const { directions, names } = marketplaceGames['MUM-MKT-6'];

export const fieldChecks = {
  'WIT-MKT-1': {
    kind: 'workshop',
    title: 'Receipts on both sides',
    brief:
      'The ink has run. Match the hand to its words before the two halves go back to their owners.',
    game: {
      kind: 'relay',
      labels: ['Who wrote these words?', 'What did they write about?'],
      challenge: 'Join the edges',
      hands: [
        ['سَكِينَةُ', 'Sakina'],
        ['كَمَالٌ', 'Kamal'],
      ],
      routes: [
        ['ثَمَنُ الرِّسَالَةِ', 'The price of the letter'],
        ['ثَمَنُ السَّيْرِ', 'The price of the strap'],
      ],
      rounds: [
        [
          ['أَخَذْتُ مِنْهَا دِرْهَمًا.', 'I took a dirham from her.'],
          1,
          1,
          'The speaker received the coin.',
          'Anything with three holes in one end?',
          'كَانَ الدِّرْهَمُ لِصَاحِبِ الْجِلْدِ.',
          'The coin went to the owner of the leather.',
        ],
        [
          [
            'أَعْطَيْتُهُ دِرْهَمًا وَأَخَذْتُ مَا أَمْشِي بِهِ.',
            'I gave him a dirham and took what I could walk with.',
          ],
          0,
          1,
          'Who was on her way to the Palace?',
          'What helped her walk?',
          'هَذَا وَجْهُ الْوَرَقَةِ.',
          'This is the front of the paper.',
        ],
        [
          ['إِلَى أَبِيهِ عَلَى حِسَابِي.', 'To his father at my expense.'],
          0,
          0,
          'Kamal would have said “my father”.',
          'Turn both pieces over.',
          'لَمْ يَدْفَعْ كَمَالٌ ثَمَنَهَا.',
          'Kamal did not pay for it.',
        ],
      ],
    },
    end: [
      'وَلِسَكِينَةَ الْآنَ نَعْلَانِ فِي كِتَابِهَا وَنَعْلَانِ فِي رِجْلَيْهَا.',
      'Sakina now has two sandals in her book and two on her feet.',
    ],
  },
  'WIT-MKT-2': {
    kind: 'match',
    title: 'Three spaces in Iman’s book',
    brief:
      'The keeper has given Iman another slip of paper. Put a name under each of her headings.',
    answers: [
      ['أُمِّي', 'Mum'],
      ['بَائِعُ الْأَغْطِيَةِ', 'The lid seller'],
      ['سَكِينَةُ', 'Sakina'],
    ],
    rows: [
      [
        'فَتْحُ الصُّنْدُوقِ الَّذِي فِيهِ الْأَثْقَالُ',
        'Opening the box that held the weights',
        1,
        'Someone’s name stayed under the lid.',
      ],
      [
        'قِرَاءَةُ مَا عَلَى النُّحَاسِ',
        'Reading the marks on the brass',
        2,
        'Mum took it for a craftsman’s letter.',
      ],
      [
        'مُلَاحَظَةُ الْفَرْقِ بَيْنَ الْكِفَّتَيْنِ',
        'Seeing the difference between pans',
        0,
        'Who asked to move the weights across?',
      ],
    ],
    end: [
      'سَأَلَتْ إِيمَانُ عَنْ وَاحِدٍ فَوَجَدَتْ ثَلَاثَةً.',
      'Iman asked for one person and found three.',
    ],
  },
  'WIT-MKT-3': {
    kind: 'workshop',
    title: 'Find Huda a shop',
    brief:
      'Follow the red checks. Start from Mum’s window. Move one square at a time with the thread or the buttons.',
    game: {
      kind: 'thread',
      names,
      directions,
      challenge: 'Pin a name to the cloth',
      rounds: [
        [
          [
            'مِنْ نَافِذَةِ أُمِّي إِلَى الشَّجَرَةِ. خُطْوَتَانِ يَسَارًا ثُمَّ وَاحِدَةٌ إِلَى أَعْلَى.',
            'From Mum’s window to the tree. Two steps left and one up.',
          ],
          [24, 17, 16, 15, 8],
          'One step up to the tree. Turn left there.',
        ],
        [
          [
            'مِنْ بَكَرَةِ هُدَى مَرِّي بِالْفُرْنِ وَخُذِي لَهَا خُبْزًا مِنْ عِنْدِ أُمِّي ثُمَّ انْزِلِي خُطْوَتَيْنِ وَسِيرِي يَمِينًا إِلَى نَافِذَةِ سَكِينَةَ.',
            'From Huda’s spool pass by the oven for Mum’s bread. Go down two and then right to Sakina’s window.',
          ],
          [8, 9, 16, 23, 24, 25],
          'Start by going one right. Mum’s window is on the way to her friend.',
        ],
      ],
    },
    end: [
      'لِنَكْتُبْ فَوْقَ الْبَكَرَةِ دُكَّانَ هُدَى. مِنْ هُنَا أَخَذْنَا الْبَلَدَ كُلَّهُ.',
      'Let’s write Huda’s shop above the spool. This is where we got the whole town.',
    ],
  },
  'WIT-FRM-1': {
    kind: 'workshop',
    title: 'The small marks underneath',
    brief:
      'On the mill beam, drag along the big marks to count. Imagine what Marwan found underneath. Use the number buttons for one mark at a time.',
    game: {
      kind: 'count',
      challenge: 'Show Imran',
      rounds: [
        [
          [
            'أَرِينِي عَدَدَ أَكْيَاسِ التِّبْنِ الَّتِي عَدَّتْهَا سَكِينَةُ.',
            'Show me how many straw sacks Sakina counted.',
          ],
          0,
          6,
          'A hand and one finger.',
          ['كُلُّ يَدِهَا الْيُمْنَى ثُمَّ إِصْبَعٌ.', 'Her whole right hand and a finger.'],
        ],
        [
          [
            'قِفِي عِنْدَ أَوَّلِ حَزٍّ تَحْتَهُ أَثَرٌ لِأَسْنَانٍ.',
            'Stop at the first notch with a tooth mark below.',
          ],
          6,
          9,
          'Start a group of five and stop just short of the second complete group.',
          ['هُنَا يَبْدَأُ حِسَابُ مَرْوَانَ.', 'Marwan’s account begins here.'],
        ],
        [
          [
            'أَيْنَ آخِرُ أَثَرٍ إِذَا أَكَلَ الْفَأْرُ ثَلَاثَ حَبَّاتٍ وَتَرَكَ لِكُلِّ حَبَّةٍ أَثَرًا؟',
            'Where’s the last mark if the mouse ate three grains and left a mark for each?',
          ],
          9,
          11,
          'You’re already at the first grain.',
          ['وَلَمْ تَسْقُطْ حَبَّةٌ عَلَى الْأَرْضِ.', 'And not a grain fell to the floor.'],
        ],
      ],
    },
    end: [
      'ثَلَاثَةُ حُزُوزٍ تَحْتَ ثَلَاثِينَ. وَكَمْ تَرَكَ لَنَا الْفَأْرُ مِنَ الْحَبِّ؟',
      'Three notches below thirty. How much grain did the mouse leave for us?',
    ],
  },
  'WIT-FRM-2': {
    kind: 'order',
    title: 'The farmer’s two hands',
    brief: 'Restore the order of his breakfast, from a full pair of hands to a half-eaten meal.',
    rows: [
      [
        'أَلْقَى نِصْفَ رَغِيفٍ عَلَى الْمِصْطَبَةِ.',
        'He dropped half a loaf on the bench.',
        'He needs a free hand first.',
      ],
      [
        'رَفَعَ صَاحِبَةَ النَّعْلِ الْوَاحِدَةِ.',
        'He lifted the woman wearing one shoe.',
        'Who had the shoe on her foot?',
      ],
      [
        'تَرَكَ الْجُبْنَ مِنْ يَدِهِ.',
        'He let go of the cheese.',
        'How does he get a second free hand?',
      ],
      [
        'أَخَذَ بِيَدَيِ الْمَرْأَةِ الَّتِي تَحْمِلُ النَّعْلَ.',
        'He took both hands of the woman carrying the shoe.',
        'Mum is still in the water.',
      ],
      [
        'رَجَعَ فَوَجَدَ أَثَرَ الْأَسْنَانِ.',
        'He came back and found tooth marks.',
        'What was left on the bench?',
      ],
    ],
    end: [
      'لَمْ نَسْأَلْ بَعْدُ مَنْ أَكَلَ الْخُبْزَ.',
      'There’s a question we still haven’t asked. Who ate the bread?',
    ],
  },
  'WIT-FRM-3': {
    kind: 'match',
    title: 'Carry the news to Mum',
    brief: 'Answer Mum at the table. Watch for words like “both” and “still”.',
    answers: [
      ['خَشَبُ التُّوتِ', 'Mulberry wood'],
      ['لَا أَعْرِفُ بَعْدُ.', 'I don’t know yet.'],
      ['خَشَبُ الصَّنَوْبَرِ', 'Pine wood'],
    ],
    rows: [
      [
        'مَا خَشَبُ الصُّنْدُوقِ الَّذِي فِيهِ مِلْعَقَتِي؟',
        'What wood is the box that holds my spoon?',
        0,
        'Think of the branch that got in his way.',
      ],
      [
        'وَمَا خَشَبُ تِلْكَ الْمِلْعَقَةِ نَفْسِهَا؟',
        'And the wood of that very spoon?',
        1,
        'Did he tell you anything about the wood of the spoon Mum traded?',
      ],
      [
        'وَالْمِلْعَقَةُ الْأُخْرَى الَّتِي حَفَرَ فِيهَا عِمْرَانُ مَكَانًا لِإِبْهَامِي؟',
        'And the other spoon where Imran carved a place for my thumb?',
        2,
        'A little drop of resin.',
      ],
      [
        'وَمَا خَشَبُ الْعَارِضَةِ الَّتِي مَا زَالَتْ فِي مَكَانِهَا؟',
        'And the timber of the beam still in place?',
        2,
        'From the same piece as Imran’s spoon.',
      ],
    ],
    end: [
      'فَأُخْتُ مِلْعَقَتِي الثَّانِيَةِ تُدِيرُ طَاحُونَةً إِلَى الْيَوْمِ!',
      'So the sister of my second spoon is still turning a mill!',
    ],
  },
};
