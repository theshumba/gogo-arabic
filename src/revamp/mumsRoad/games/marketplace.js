export const marketplaceGames = {
  'MUM-MKT-1': {
    title: 'Rent the table',
    kind: 'relay',
    intro:
      'First hear the terms above the clatter. Then help the partners make a rent payment and find somewhere for the sack. You can say you couldn’t hear.',
    labels: ['What changed hands?', 'On what terms?'],
    hands: [
      ['طَاوِلَةٌ وَاحِدَةٌ', 'One table'],
      ['دَقِيقٌ', 'Flour'],
      ['كِتَابَةُ الْأَسْمَاءِ', 'Writing the names'],
      ['غِطَاءُ الصُّنْدُوقِ', 'The box lid'],
      ['لَمْ أَسْمَعْ.', 'I didn’t hear.'],
    ],
    routes: [
      ['بِدِرْهَمٍ وَاحِدٍ', 'For one dirham'],
      ['بِدِرْهَمَيْنِ', 'For two dirhams'],
      ['بِثَلَاثَةِ دَرَاهِمَ', 'For three dirhams'],
      ['نَتَبَادَلُ الْعَمَلَ وَالْغِطَاءَ.', 'Trade the work for the lid.'],
      ['أَطْلُبُ أَنْ يُعِيدَ كَلَامَهُ.', 'Ask him to repeat it.'],
    ],
    rounds: [
      [
        [
          'وَقَعَتِ الْقِدْرُ فَلَمْ يَبْلُغْنِي مِنَ الْكَلَامِ إِلَّا آخِرُهُ.',
          'The pot fell. I only heard the very end.',
        ],
        4,
        4,
        'The crash might have hidden either the seller’s or the owner’s voice.',
        'How could we hear the whole offer?',
        'أَعَادَهُ الرَّجُلُ فِي أُذُنِي.',
        'He repeats the offer in my ear.',
      ],
      [
        [
          'أُؤَجِّرُ الْخَشَبَ كُلَّ يَوْمٍ وَلَوْ جَلَسَتْ هُنَا امْرَأَتَانِ.',
          'I charge by the day for the wood, even with two people sharing.',
        ],
        0,
        2,
        'Both of them sit beside it.',
        'She held up three fingers.',
        'الْحِسَابُ قَبْلَ غُرُوبِ الشَّمْسِ.',
        'Pay up before sunset.',
      ],
      [
        [
          'أُرِيدُ أَنْ أَخْبِزَ رَغِيفًا بِالتِّينِ، هَاتِي مِكْيَالًا وَاحِدًا.',
          'One measure please, I want to bake a fig loaf.',
        ],
        1,
        0,
        'The figs go in later.',
        'It is the first coin in the saucer.',
        'هَذَا مِكْيَالُكِ يَا خَالَةُ.',
        'Here’s your measure, auntie.',
      ],
      [
        [
          'هَؤُلَاءِ الصِّبْيَانُ عَشَرَةٌ. زِيدِينِي مِكْيَالًا عَلَى مَا أَخَذَتْهُ جَارَتِي.',
          'Ten boys. Give me one measure more than my neighbour took.',
        ],
        1,
        1,
        'What do you put into the measure?',
        'Her neighbour took one.',
        'فِي الصَّحْنِ الْآنَ أُجْرَةُ الْيَوْمِ.',
        'There’s a day’s rent in the saucer.',
      ],
      [
        [
          'عِنْدِي عِشْرُونَ طَاوِلَةً وَلَا أَحْفَظُ مَنْ يَجْلِسُ إِلَى كُلِّ وَاحِدَةٍ مِنْهَا.',
          'Twenty tables. I forget who sits where.',
        ],
        2,
        3,
        'Sakina offers something only she can do.',
        'Make room to keep a sack beneath the table.',
        'لِكُلِّ اسْمٍ مَكَانٌ.',
        'A space for every name.',
      ],
      [
        [
          'وَمَا الَّذِي نَأْخُذُهُ نَحْنُ يُغَطِّي صُنْدُوقَنَا؟',
          'And what do we get to cover the box?',
        ],
        3,
        3,
        'The box is already there.',
        'The transaction needs no coins.',
        'اِتَّسَعَ الْمَقْعَدُ لِاثْنَيْنِ.',
        'The seat is wide enough for two.',
      ],
    ],
    challenge: 'Tell the fig seller',
    ending: [
      'كَتَبَتْ شَرِيكَتِي اسْمَهَا إِلَى جَانِبِ اسْمِي.',
      'My partner put her name next to mine.',
    ],
  },
  'MUM-MKT-2': {
    title: 'Leave a space for two words',
    kind: 'repair',
    intro:
      'The comb seller chooses the words. You change the weight of the request. Lift or add the words on the two slips, then give him the version he asks for.',
    switches: [
      ['لَا', 'Don’t'],
      ['الْآنَ', 'now'],
    ],
    status: [
      'An invitation, with no time set.',
      'A request to stay away.',
      'An invitation for right now.',
      'A request to wait.',
    ],
    options: [
      ['تَعَالَ', 'come'],
      ['لَا تَأْتِ', 'don’t come'],
      ['تَعَالَ الْآنَ', 'come now'],
      ['لَا تَأْتِ الْآنَ', 'don’t come now'],
    ],
    initial: 0,
    puzzles: [
      [
        [
          'يَا أَخِي، …، فَإِنِّي أَسْتَطِيعُ أَنْ أَقْطِفَ التِّينَ وَحْدِي.',
          'Brother, …. I can pick the figs alone.',
        ],
        1,
        'He doesn’t want his brother to make the trip. Leave the time open.',
      ],
      [
        ['يَا أَخِي، …، بَلْ تَعَالَ بَعْدَ شَهْرٍ.', 'Brother, …. Come in a month instead.'],
        3,
        'Ask him to put the trip off. Say when he should stay away.',
      ],
      [
        [
          'يَا أَخِي، …، فَإِنَّ الْعَرَبَةَ تَنْتَظِرُكَ أَمَامَ الْبَابِ.',
          'Brother, …. Your cart’s waiting at the door.',
        ],
        2,
        'He’s needed immediately.',
      ],
      [
        ['يَا أَخِي، … مَتَى شِئْتَ.', 'Brother, … whenever you like.'],
        0,
        'He can decide for himself.',
      ],
    ],
    challenge: 'Read this version back',
    ending: [
      'وَفِي رِسَالَتِهِ هُوَ كَتَبْنَا كَلِمَتَيْنِ، اِشْتَقْتُ إِلَيْكَ.',
      'In his own letter we put two words in Arabic. I miss you.',
    ],
  },
  'MUM-MKT-3': {
    title: 'Behind the lower pan',
    kind: 'scales',
    intro:
      'The keeper stands behind the scales. Try different loads in the two pans. Watch which of his feet would disappear. Each piece in the box has a partner among the market weights.',
    loads: [
      ['غِطَاءٌ مِنْ طِينٍ', 'One clay lid'],
      ['غِطَاءٌ آخَرُ', 'Another lid'],
      ['ثِقْلُ السُّوقِ الصَّغِيرُ', 'Small market weight'],
      ['الْقِطْعَةُ الصَّغِيرَةُ', 'Small piece from the box'],
      ['أَثْقَالُ السُّوقِ الثَّلَاثَةُ', 'All three market weights'],
      ['قِطَعُ الصُّنْدُوقِ الثَّلَاثُ', 'All three pieces from the box'],
    ],
    measures: [8, 8, 12, 11, 84, 80],
    sides: [
      ['الْكِفَّةُ الْيُسْرَى', 'Left pan'],
      ['الْكِفَّةُ الْيُمْنَى', 'Right pan'],
    ],
    response: [
      ['غَابَتِ الْقَدَمُ خَلْفَ الْكِفَّةِ الْيُسْرَى.', 'A foot disappears behind the left pan.'],
      ['تَسَاوَتِ الْكِفَّتَانِ.', 'The balance is level.'],
      [
        'غَابَتِ الْقَدَمُ خَلْفَ الْكِفَّةِ الْيُمْنَى.',
        'A foot disappears behind the right pan.',
      ],
    ],
    rounds: [
      [
        [
          'هَلْ يَسْتَوِي الْغِطَاءَانِ؟ ضَعِي الْأَوَّلَ فِي الْيُسْرَى.',
          'Do the lids weigh the same? Put the first on the left.',
        ],
        0,
        1,
        0,
        'Use the two lids first.',
      ],
      [
        [
          'جَرِّبِي ثِقْلَ السُّوقِ الصَّغِيرَ فِي الْيُمْنَى مَعَ مَا يُقَابِلُهُ.',
          'Try the small market weight on the right with its partner in the other pan.',
        ],
        3,
        2,
        0,
        'Each pan needs just one small weight. The box goes on the left.',
      ],
      [
        [
          'بَدِّلِي مَكَانَ الْقِطْعَتَيْنِ. هَلْ يَنْتَقِلُ النَّقْصُ؟',
          'Swap the two small weights. Does the shortfall move?',
        ],
        2,
        3,
        0,
        'The market weight starts this round on the right. Try the swap.',
      ],
      [
        [
          'اِجْمَعِي أَثْقَالَ السُّوقِ فِي الْيُمْنَى وَقَارِنِيهَا بِقِطَعِ الصُّنْدُوقِ.',
          'Put all the market weights on the right. Compare them with the set in the box.',
        ],
        5,
        4,
        0,
        'Set against set this time.',
      ],
      [
        [
          'كَمْ تَمْرَةً صَغِيرَةً نَضَعُ فَوْقَ قِطَعِ الصُّنْدُوقِ حَتَّى تَعْتَدِلَ الْكِفَّتَانِ؟',
          'How many small dates on the box pieces will make both sets level?',
        ],
        5,
        4,
        2,
        'Keep both sets. Box on the left. Add the dates one at a time.',
      ],
    ],
    evidence: [
      'Two lids agree.',
      'The market weight lowers the right pan.',
      'The same weight lowers the left pan.',
      'The set in the box is lighter.',
      'The difference amounts to two small dates.',
    ],
    challenge: 'Give the keeper my finding',
    ending: [
      'عَرَفْنَا مِقْدَارَ النَّقْصِ وَلَمْ نَعْرِفْ صَاحِبَ الصُّنْدُوقِ.',
      'We know the shortfall. We still don’t know whose box it was.',
    ],
  },
  'MUM-MKT-4': {
    title: 'Whose right?',
    kind: 'relay',
    intro:
      'You are drawing the last part of the route for Kamal. You face each other across the table. Translate his right into yours and tell him what to look for.',
    labels: ['Which side of your page?', 'Which landmark?'],
    hands: [
      ['إِلَى يَسَارِي', 'To my left'],
      ['إِلَى يَمِينِي', 'To my right'],
      ['فِي الْوَسَطِ', 'Straight down the middle'],
    ],
    routes: [
      ['الْمِيزَانُ', 'Scales'],
      ['بَابُ الْمَطْبَخِ', 'Kitchen door'],
      ['دُكَّانُ النِّعَالِ', 'Sandal shop'],
      ['الْبِئْرُ', 'Well'],
    ],
    rounds: [
      [
        ['أَمَامَهُ مُبَاشَرَةً كِفَّتَانِ فَارِغَتَانِ.', 'Two empty pans directly ahead of him.'],
        2,
        0,
        'No turns yet.',
        'Where does Iman work?',
        'وَصَلَ إِلَى آخِرِ الْخَطِّ الْمُسْتَقِيمِ.',
        'He reaches the end of the straight line.',
      ],
      [
        [
          'عَنْ يَمِينِهِ سَيَجِدُ شِرَاكًا لِصَاحِبَتِي.',
          'To his right he’ll find a strap for my friend.',
        ],
        0,
        2,
        'He’s facing you. Which side is his right hand on?',
        'She needs one for her sandal.',
        'وَجَدَ النِّعَالَ الْيُمْنَى.',
        'He finds the right sandals.',
      ],
      [
        ['عَنْ يَسَارِهِ حَبْلٌ وَدَلْوٌ.', 'A rope and a bucket on his left.'],
        1,
        3,
        'You’re still opposite him.',
        'He’s hoping for a drink.',
        'اِمْتَلَأَتِ الدَّلْوُ بِالْمَاءِ.',
        'The bucket fills with water.',
      ],
      [
        [
          'اِجْلِسِي بِجَانِبِهِ الْآنَ. مِنْ يَمِينِهِ تَأْتِي رَائِحَةُ الْبَصَلِ.',
          'Sit beside him now. The smell of onions comes from his right.',
        ],
        1,
        1,
        'You’re side by side now.',
        'His uncle came out of a little door.',
        'هَا هُوَ خَالُهُ وَمَعَهُ الْخُبْزُ.',
        'There’s his uncle with the bread.',
      ],
    ],
    challenge: 'Show Kamal the way',
    ending: [
      'هَذِهِ أَوَّلُ مَرَّةٍ أَصِلُ فِيهَا مِنْ غَيْرِ أَنْ أَدُورَ حَوْلَ الْخَانِ.',
      'First time I’ve got here without a tour of the inn.',
    ],
  },
  'MUM-MKT-5': {
    title: 'A finger in the flour',
    kind: 'tally',
    intro:
      'Count only money already earned. A line for a paid letter and a circle for a trip to the inn. Correct Mum’s flour marks and fill the purse again.',
    units: ['┃', '○'],
    heads: [
      ['رَسَائِلُ بِأَجْرٍ', 'Paid letters'],
      ['رِحْلَاتُ الْحَمْلِ', 'Trips carrying goods'],
      ['مَا فِي الصَّحْنِ', 'Dirhams in the saucer'],
    ],
    more: [
      ['أَزِيدُ خَطًّا.', 'Add a line'],
      ['أَزِيدُ دَائِرَةً.', 'Add a circle'],
    ],
    less: [
      ['أَمْحُو خَطًّا.', 'Erase a line'],
      ['أَمْحُو دَائِرَةً.', 'Erase a circle'],
    ],
    pieces: [
      [
        ['خَمْسُ رَسَائِلَ، أَرْبَعٌ مِنْهَا بِلَا أَجْرٍ.', 'Five letters, four free.'],
        [5, 0],
        [1, 0],
      ],
      [
        [
          'جَاءَتْ بَائِعَةُ التِّينِ، فَحَمَلْنَا لَهَا مَرَّةً.',
          'The fig seller came. We made one trip for her.',
        ],
        [1, 0],
        [1, 1],
      ],
      [
        [
          'زَادَ صَاحِبُ الْقُمَاشِ رِحْلَتَيْنِ فَاكْتَمَلَ ثَمَنُ الْقَاعِ.',
          'Two more trips for the cloth seller and the basket base is paid for.',
        ],
        [1, 1],
        [1, 3],
      ],
      [
        [
          'لَوْ دَفَعَ صَاحِبُ رِسَالَةٍ أُخْرَى لَكَفَتْنَا رِحْلَتَانِ فَقَطْ.',
          'Had one more writer paid, we could have stopped after two trips.',
        ],
        [1, 3],
        [2, 2],
      ],
    ],
    challenge: 'Compare the marks',
    ending: ['أَخْبِرِينِي أَوَّلًا، أَيَوْمُ خَمِيسٍ هَذَا؟', 'First tell me, is it Thursday?'],
  },
  'MUM-MKT-6': {
    title: 'A town on the breakfast cloth',
    kind: 'thread',
    draw: true,
    intro:
      'Start at the gold knot. Drag the thread or tap along one row or column at a time. On the keyboard use W A S D, or use the turn buttons. Press Give Mum the thread at each destination.',
    directions: [
      ['يَسَارًا', 'Left'],
      ['إِلَى أَعْلَى', 'Up'],
      ['إِلَى أَسْفَلَ', 'Down'],
      ['يَمِينًا', 'Right'],
    ],
    names: {
      1: ['بَائِعَةُ الْمِلْحِ', 'Salt seller'],
      5: ['الْخَانُ', 'The inn'],
      6: ['الْمَطْبَخُ', 'Kitchen'],
      8: ['بَكَرَةُ الْخَيْطِ', 'Spool of thread'],
      9: ['الْفُرْنُ', 'Mum’s oven'],
      11: ['مَكْتَبُ سَكِينَةَ', 'Sakina’s desk'],
      14: ['الْبِئْرُ', 'The well'],
      17: ['شَجَرَةُ التِّينِ', 'Fig tree'],
      20: ['فُرْنُ لُبَابَةَ', 'Lubaba’s oven'],
      24: ['نَافِذَةُ أُمِّي', 'Mum’s window'],
      25: ['نَافِذَةُ سَكِينَةَ', 'Sakina’s window'],
      28: ['السُّوقُ', 'The market'],
      31: ['طَبَقِي', 'My plate'],
      34: ['الْبَحْرُ', 'The sea'],
    },
    rounds: [
      [
        [
          'اِبْدَئِي مِنْ نَافِذَتِي. ثَلَاثُ خُطُوَاتٍ يَسَارًا وَوَاحِدَةٌ إِلَى أَعْلَى.',
          'From my window take three steps left and one up.',
        ],
        [24, 23, 22, 21, 14],
        'Turn up when you reach the hem.',
      ],
      [
        [
          'خُطْوَتَانِ يَمِينًا وَيَصِلُ الْخُبْزُ سَاخِنًا إِلَى مَكْتَبِهَا.',
          'Two steps right. The bread arrives hot at her desk.',
        ],
        [9, 10, 11],
        'From the brown oven cross the white check.',
      ],
      [
        [
          'لِنَسْقِ شَجَرَةَ التِّينِ. اِحْمِلِي الدَّلْوَ ثَلَاثَ خُطُوَاتٍ يَمِينًا.',
          'Water the fig tree. Carry the bucket three steps to the right.',
        ],
        [14, 15, 16, 17],
        'Take the shortest route to the garden.',
      ],
      [
        [
          'طَرِيقُ كَمَالٍ. اِصْعَدِي عَلَى طَرَفِ الْقُمَاشِ ثُمَّ اِنْعَطِفِي يَمِينًا وَمُرِّي بِالْخَانِ إِلَى الْمَطْبَخِ.',
          'Kamal’s Road. Go up along the hem, turn right and go past the inn to the kitchen.',
        ],
        [28, 21, 14, 7, 0, 1, 2, 3, 4, 5, 6],
        'All the way up, then all the way across.',
      ],
      [
        [
          'مِنَ الْبَحْرِ إِلَى الْفُرْنِ الثَّانِي. اِصْعَدِي خُطْوَتَيْنِ.',
          'From the sea up two squares to the second oven.',
        ],
        [34, 27, 20],
        'Stay close to the hem.',
      ],
      [
        [
          'اِطْرُقِي نَافِذَتِي قَبْلَ أَنْ تَجْلِسِي فِي مَكَانِكِ لِلْفُطُورِ.',
          'From Sakina’s window knock at mine before sitting in your own place at breakfast.',
        ],
        [25, 24, 31],
        'First the window with flowers, then down to the plate.',
      ],
    ],
    challenge: 'Give Mum the thread',
    ending: [
      'وَجَدْتِ مَكَانَكِ يَا أَمَلُ. هَلْ نَزِيدُ نَافِذَةً؟',
      'You’ve found your place, Amal. Shall we add a window?',
    ],
  },
};
