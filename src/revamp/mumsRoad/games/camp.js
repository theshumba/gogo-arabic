export const campGames = {
  'MUM-CMP-1': {
    title: 'Whose left?',
    kind: 'bearing',
    intro:
      'Take the girls’ places. Turn until you face the direction in the story, then put the bread on the side Mum asks about. The morning sun is in the east.',
    sides: [
      ['شَمَالٌ', 'North'],
      ['شَرْقٌ', 'East'],
      ['جَنُوبٌ', 'South'],
      ['غَرْبٌ', 'West'],
    ],
    choices: [
      ['عَنْ يَسَارِي', 'On my left'],
      ['عَنْ يَمِينِي', 'On my right'],
    ],
    turns: [
      ['أَسْتَدِيرُ إِلَى الْيَسَارِ.', 'Turn left'],
      ['أَسْتَدِيرُ إِلَى الْيَمِينِ.', 'Turn right'],
    ],
    rounds: [
      [
        [
          'أَدْخُلُ الْوَادِي مُتَّجِهَةً إِلَى الْجَنُوبِ. أَيْنَ شَمْسُ الصَّبَاحِ؟',
          'I enter the valley facing south. Which side is the morning sun on?',
        ],
        1,
        2,
        0,
        'Put your back to the north road.',
        'Left is where the sun is. For now.',
      ],
      [
        [
          'أَقْبَلَتْ سَكِينَةُ مِنَ الْجَنُوبِ تُقَابِلُنِي. أَيْنَ الشَّمْسُ مِنْهَا؟',
          'Sakina comes from the south to face me. Where is the sun for her?',
        ],
        2,
        0,
        1,
        'Take Sakina’s place facing north.',
        'It’s still in the east.',
      ],
      [
        [
          'وَقَفْتُ مَكَانَ أُمِّي أَنْظُرُ إِلَى الْجَنُوبِ. أَيْنَ تَغِيبُ الشَّمْسُ؟',
          'I stood in Mum’s place, looking south. Which side will the sun go down on?',
        ],
        0,
        2,
        1,
        'Turn twice to face south.',
        'Look west for the sunset.',
      ],
      [
        [
          'صَارَ وَجْهِي إِلَى الْمَشْرِقِ. أَيْنَ طَرِيقُ الشَّمَالِ؟',
          'I’m facing sunrise. Where is the north road?',
        ],
        2,
        1,
        0,
        'Turn to face the east.',
        'The north road runs away from the village.',
      ],
      [
        [
          'أَدَرْتُ ظَهْرِي لِلْمَشْرِقِ. مِنْ أَيِّ جِهَةٍ أَرَى الطَّرِيقَ نَفْسَهُ؟',
          'I turned my back to the east. On which side do I now see that same road?',
        ],
        1,
        3,
        1,
        'Face west this time.',
        'We’re looking for north again.',
      ],
    ],
    challenge: 'Offer the loaf',
    ending: [
      'تَغَيَّرَ مَكَانِي وَالطَّرِيقُ هُوَ الطَّرِيقُ.',
      'I moved and the road stayed where it was.',
    ],
  },
  'MUM-CMP-2': {
    kind: 'letter',
    title: 'Four slips for the drawer',
    intro:
      'Mum needs a label for each missing or well-used spoon. Put the words in order or write the line. Leave Imran’s spoon till last.',
    positions: ['Two teeth', 'The red line', 'Two onions', 'The hollow'],
    ending: [
      'بَقِيَ مَكَانٌ فِي الدُّرْجِ لِمِلْعَقَتِكِ الْجَدِيدَةِ.',
      'There’s still a place in the drawer for your new spoon.',
    ],
  },
  'MUM-CMP-3': {
    title: 'Three dates',
    kind: 'dates',
    intro:
      'Play Sakina. Claim a date each time Mum asks you a question. Keep the dates where they are for an observation, a request or something somebody said. No punctuation this time.',
    choices: [
      ['أَنْقُلُ تَمْرَةً', 'Take a date'],
      ['أَتْرُكُهَا', 'Leave it'],
    ],
    rounds: [
      [
        ['خُذِي مِنَ الصَّحْنِ ثَلَاثَ تَمَرَاتٍ', 'Take three dates from the dish'],
        1,
        'She tells you what to do.',
        ['هَذَا طَلَبٌ.', 'A request.'],
      ],
      [
        ['أَتَدْرِينَ كَمْ أَكَلْتُ لَيْلَتَهَا', 'Do you know how much I ate that night'],
        0,
        'The first vowel asks for an answer.',
        ['سَأَلَتْنِي عَنْ مِقْدَارِ مَا أَكَلَتْ.', 'She asked me about an amount.'],
      ],
      [
        ['عَرَفَتْ سَكِينَةُ كَيْفَ يُصْبَغُ الصُّوفُ', 'Sakina knew how wool is dyed'],
        1,
        'She already knows how.',
        ['تُخْبِرُنِي بِشَيْءٍ عَنْ صَاحِبَتِهَا.', 'She’s telling me something about her friend.'],
      ],
      [
        [
          'كَمْ سَاعَةً تَحْتَاجُ إِلَيْهَا أَرْوَى لِتَصْبَغَ الصُّوفَ',
          'How many hours does Arwa need to dye the wool',
        ],
        0,
        'This time she waits for you to give a number.',
        ['هَذَا سُؤَالٌ عَنِ الْوَقْتِ.', 'A question about time.'],
      ],
      [
        [
          'قَالَ لَنَا صَاحِبُ الدَّلَّةِ مَنْ أَنْتُمَا',
          'The man with the coffee pot asked who are you two',
        ],
        1,
        'Whose question is this?',
        [
          'سَأَلَهُمَا الرَّجُلُ وَلَمْ تَسْأَلْنِي أُمِّي.',
          'The man asked them both. Mum didn’t ask me.',
        ],
      ],
      [
        ['مَا أَطْيَبَ رَائِحَةَ التَّمْرِ', 'How lovely the dates smell'],
        1,
        'Mum isn’t asking you to name the smell.',
        ['تَتَعَجَّبُ مِنْ طِيبِ الرَّائِحَةِ.', 'She’s exclaiming at the good smell.'],
      ],
      [
        [
          'مِمَّنْ سَمِعْتِ حِكَايَةَ الْجَمَلِ أَوَّلَ مَرَّةٍ',
          'Who first told you the camel story',
        ],
        0,
        'She’s ready to listen.',
        ['تَسْأَلُنِي عَنْ صَاحِبِ الْحِكَايَةِ.', 'She wants the name of the teller.'],
      ],
    ],
    challenge: 'Check with Mum',
    ending: [
      'قَسَمْتُ التَّمْرَةَ الْأَخِيرَةَ بَيْنِي وَبَيْنَهَا.',
      'I shared the last date with her.',
    ],
  },
  'MUM-CMP-4': {
    title: 'A roof has gone missing',
    kind: 'relay',
    intro:
      'Arwa wants to know who moved and who stayed put. Rebuild the scene at the moment she arrived with the lamp.',
    labels: ['What was it?', 'Where was it?'],
    hands: [
      ['كِتَابُ الْجَمَلِ', 'The camel book'],
      ['كِتَابُ الْحَمَامَةِ', 'The pigeon book'],
      ['عَمُودُ الْخَيْمَةِ', 'The tent pole'],
      ['اَلْحَبْلُ', 'The rope'],
      ['سَقْفُ الْخَيْمَةِ', 'The tent roof'],
    ],
    routes: [
      ['عَلَى كِيسِ سَكِينَةَ', 'On Sakina’s sack'],
      ['عَلَى الْأَرْضِ بَعِيدًا عَنْهُمَا', 'On the ground well clear of them'],
      ['تَحْتَ رَأْسِ أُمِّي', 'Under Mum’s head'],
      ['عِنْدَ الشَّجَرَةِ', 'By the tree'],
      ['فِي يَدَيِ الْفَتَاتَيْنِ', 'In the girls’ hands'],
    ],
    rounds: [
      [
        [
          'كِتَابٌ جَاءَ مِنَ الْمَكْتَبَةِ وَاتَّخَذَتْهُ إِحْدَاهُمَا وِسَادَةً.',
          'A book from the Library that became a pillow.',
        ],
        0,
        2,
        'The camel on its cover.',
        'The flour girl is resting.',
        'اِتَّسَعَ الْمَكَانُ قَلِيلًا.',
        'That made a little more room.',
      ],
      [
        [
          'كَادَ يَنْطَبِقُ عَلَى أَنْفِهَا فَوَضَعَتْهُ صَاحِبَتُهَا جَانِبًا.',
          'It nearly closed on her nose. Her friend set it aside.',
        ],
        1,
        0,
        'The man went to look for a bird.',
        'It sits above the bag.',
        'بَقِيَتِ الْجُمْلَةُ الرَّابِعَةُ فِي رَأْسِهَا.',
        'She still knew the fourth sentence.',
      ],
      [
        [
          'كَانَ قَائِمًا فَصَارَ عَلَى جَانِبِهِ وَلَمْ يُصِبْ أَحَدًا.',
          'It stood up, then lay on its side and missed everyone.',
        ],
        2,
        1,
        'The upright support.',
        'Away from the sleepers.',
        'رَأَتَا النُّجُومَ فَوْقَهُمَا.',
        'They saw stars overhead.',
      ],
      [
        [
          'رَحَلَ مَعَ الرِّيحِ وَبَقِيَ الْفِرَاشَانِ.',
          'It went away with the wind and left the two beds.',
        ],
        4,
        3,
        'A whole tree grew a house, says Yusra.',
        'Look in the branches.',
        'بَقِيَتْ خَيْمَةُ أَرْوَى مَكَانَهَا.',
        'Arwa’s tent stayed where it was.',
      ],
      [
        ['فِي طَرَفِهِ عُقْدَتَانِ مِنْ عَمَلِ أُمِّي.', 'Mum made two knots in one end.'],
        3,
        4,
        'One length passing through a ring.',
        'Neither knew she was holding on.',
        'طَرَفٌ عِنْدَ كُلِّ وَاحِدَةٍ مِنْهُمَا.',
        'An end apiece.',
      ],
    ],
    challenge: 'Report to Arwa',
    ending: [
      'نَامَتِ الْفَتَاتَانِ فِي الْخَيْمَةِ الْكَبِيرَةِ تِلْكَ اللَّيْلَةَ.',
      'They slept in the larger tent that night.',
    ],
  },
  'MUM-CMP-5': {
    title: 'Six days on the loom',
    kind: 'loom',
    intro:
      'Help Haniya weave from the bottom up. Touch a spool or choose its name, then pick a pattern. After six stripes you can design your own.',
    yarns: [
      ['أَحْمَرُ', 'Red'],
      ['أَزْرَقُ', 'Blue'],
      ['بِلَا صِبْغٍ', 'Undyed'],
      ['أَخْضَرُ', 'Green'],
    ],
    motifs: [
      ['بِلَا نَقْشٍ', 'Plain'],
      ['دَرَجٌ', 'Steps'],
      ['مُعَيَّنَاتٌ', 'Diamonds'],
      ['عُقْدَةٌ', 'Knot'],
    ],
    rounds: [
      [
        [
          'صَبَاحُ الْخُرُوجِ. نَتْرُكُ الصُّوفَ كَمَا هُوَ بِلَا نَقْشٍ.',
          'The morning of departure. Keep the wool as it is with no pattern.',
        ],
        [2, 0],
        ['The spool just above the green.', 'No pattern for this day.'],
      ],
      [
        [
          'صَعِدْتُ بِالْخُبْزِ وَنَزَلْتُ بِالنُّجُومِ. مَرَرْنَا بِبَابٍ أَحْمَرَ.',
          'Up with bread, down with stars. We passed a red door.',
        ],
        [0, 1],
        ['Wool the colour of the door.', 'Which pattern goes up and down?'],
      ],
      [
        [
          'فِي السُّوقِ قِطْعَةُ زُجَاجٍ خَضْرَاءُ تَقِفُ عَلَى رَأْسٍ مِنْ رُؤُوسِهَا.',
          'Green glass at the market standing on a point.',
        ],
        [3, 2],
        ['The colour of the glass.', 'Four equal sides, a point at the top.'],
      ],
      [
        [
          'تَرَكَ التُّوتُ عَلَى ثَوْبِي نَفْسَ الشَّكْلِ بِلَوْنِ الرُّمَّانِ.',
          'Mulberries left the same shape on my dress in pomegranate red.',
        ],
        [0, 2],
        ['Use the colour of the door again.', 'Keep the Market pattern.'],
      ],
      [
        [
          'اُنْقُضِي الدَّرَجَاتِ، ثُمَّ هَاتِي لَوْنَ الْمَاءِ. وَهَذَا لِي وَحْدِي.',
          'Undo the steps. Pass me the colour of the water. I’ll keep this to myself.',
        ],
        [1, 3],
        ['The second spool from the top.', 'Only the traveller knows its meaning.'],
      ],
      [
        [
          'أَعِيدِي الدَّرَجَاتِ عَلَى صُوفٍ بِلَوْنِ الصَّبَاحِ الْأَوَّلِ.',
          'Return the steps to wool the colour of the first morning.',
        ],
        [2, 1],
        ['The very first colour, no dye.', 'Back upstairs at home.'],
      ],
    ],
    challenge: 'Pass the shuttle',
    ending: [
      'خُذِي النَّوْلَ يَا أَمَلُ، فَإِنَّ لَكِ أَيَّامًا تَخُصُّكِ.',
      'Take the loom, Amal. You have days of your own.',
    ],
  },
  'MUM-CMP-6': {
    title: 'The last word',
    kind: 'rocks',
    intro:
      'Take Sakina’s place. Choose an order for the words and a voice. The rocks give you the end of a call. Read the return and try a different order before you leave.',
    voices: [
      ['بِصَوْتِ الْمَكْتَبَةِ', 'Library voice'],
      ['بِصَوْتِ الطَّاحُونَةِ', 'Mill voice'],
    ],
    silence: ['صَمْتٌ', 'Silence'],
    rounds: [
      [
        [
          'نُرِيدُ أَنْ يَسْأَلَ أَحَدٌ عَنِ الْمَكَانِ فَلَا يَسْمَعَ جَوَابًا.',
          'Ask about a place and let there be no answer.',
        ],
        [
          ['أَيْنَ الْكِتَابُ؟', 'Where is the book?'],
          ['أَيْنَ جَاءَ ذِكْرُ الْكِتَابِ؟', 'Where was the book mentioned?'],
        ],
        [
          ['الْكِتَابُ', 'The book'],
          ['الْكِتَابِ', 'The book'],
        ],
        -1,
        'Use the same voice you would between shelves.',
      ],
      [
        [
          'أُرِيدُ أَنْ يَكُونَ الْجَوَابُ اسْمَ صَاحِبَتِي.',
          'Let the answer be my friend’s name.',
        ],
        [
          [
            'مَنْ صَاحَتْ أَوَّلًا، فَتَاةُ الطَّاحُونَةِ أَمْ سَكِينَةُ؟',
            'Who shouted first, the girl from the mill or Sakina?',
          ],
          [
            'مَنْ صَاحَتْ أَوَّلًا، سَكِينَةُ أَمْ فَتَاةُ الطَّاحُونَةِ؟',
            'Who shouted first, Sakina or the girl from the mill?',
          ],
        ],
        [
          ['سَكِينَةُ', 'Sakina'],
          ['الطَّاحُونَةِ', 'Mill'],
        ],
        0,
        'Call the name last so that it comes back.',
      ],
      [
        [
          'أَعِيدِي السُّؤَالَ كَمَا رَوَتْهُ يُسْرَى لِلنَّاسِ.',
          'Ask it the way Yusra told it to the others.',
        ],
        [
          [
            'مَنْ صَاحَتْ أَوَّلًا، فَتَاةُ الطَّاحُونَةِ أَمْ سَكِينَةُ؟',
            'Who shouted first, the girl from the mill or Sakina?',
          ],
          [
            'مَنْ صَاحَتْ أَوَّلًا، سَكِينَةُ أَمْ فَتَاةُ الطَّاحُونَةِ؟',
            'Who shouted first, Sakina or the girl from the mill?',
          ],
        ],
        [
          ['سَكِينَةُ', 'Sakina'],
          ['الطَّاحُونَةِ', 'Mill'],
        ],
        1,
        'This time leave the mill at the end.',
      ],
      [
        [
          'أُرِيدُ أَنْ يَعُودَ إِلَيَّ ضَمِيرٌ لِلْمُخَاطَبَةِ.',
          'I’d like the echo to be the word for you, addressing a girl.',
        ],
        [
          ['هَلْ أَكَلْتِ أَنْتِ خُبْزَنَا؟', 'Did you eat our bread?'],
          ['هَلْ أَكَلْتِ خُبْزَنَا أَنْتِ؟', 'Was it you who ate our bread?'],
        ],
        [
          ['خُبْزَنَا', 'Our bread'],
          ['أَنْتِ', 'You'],
        ],
        1,
        'Put the pronoun after the bread.',
      ],
      [
        ['أَيُّهُمَا يَعُودُ إِلَيَّ بِالْبَيْتِ؟', 'Which of these will bring home back to me?'],
        [
          ['مَنِ الَّذِي أَعَادَنِي إِلَى الْبَيْتِ؟', 'Who brought me home?'],
          ['مَنِ الَّذِي أَعَادَ الْبَيْتَ إِلَيَّ؟', 'Who brought home back to me?'],
        ],
        [
          ['الْبَيْتِ', 'Home'],
          ['إِلَيَّ', 'To me'],
        ],
        0,
        'Listen to the last word, even if the other sentence sounds more like the question.',
      ],
    ],
    challenge: 'Give the call',
    ending: [
      'وَسَمِعْنَا مِنْ بَعِيدٍ ضَحِكَ مَنْ سَمِعَ الْكَلِمَةَ الْأَخِيرَةَ فَقَطْ.',
      'Far off we heard somebody laughing. They had only heard the last word.',
    ],
  },
};
