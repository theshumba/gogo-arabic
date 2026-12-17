export const mountainGames = {
  'MUM-MTN-1': {
    kind: 'shelter',
    title: 'Did we lose a day?',
    intro:
      'Keep a stone for each date the girls have eaten and a stroke for each evening call. A night in the register may have started without them seeing daylight.',
    marks: [
      ['نَوَى التَّمْرِ', 'Date stones'],
      ['خُطُوطُ الْجِدَارِ', 'Lines on the wall'],
      ['لَيَالِي السِّجِلِّ', 'Nights on the register'],
    ],
    search: [
      ['تَحْتَ الْغِطَاءِ', 'Under the cover'],
      ['فِي يَدِ أُمِّي', 'In Mum’s hand'],
      ['عَلَى النَّافِذَةِ', 'On the sill'],
    ],
    rounds: [
      [
        [
          'دَخَلْنَا بَعْدَ أَنْ غَابَ الضَّوْءُ وَسَكَتَ الْمُنَادِي.',
          'It was dark when we arrived. The caller had fallen silent.',
        ],
        [0, 0, 0],
        [0, 0, 1],
        'Only the register knows about this first night.',
        ['لَيْلَةٌ بِلَا نَهَارٍ.', 'One night and no daytime.'],
      ],
      [
        [
          'أَكَلْنَا أَوَّلَ تَمْرَةٍ عِنْدَ عَوْدَةِ النُّورِ.',
          'We ate the first date when the light came back.',
        ],
        [0, 0, 1],
        [1, 0, 1],
        'It’s morning. Wait for the call to scratch the wood.',
        ['أَكَلْنَاهَا مَعًا.', 'We ate it together.'],
      ],
      [
        [
          'أَقْبَلَ اللَّيْلُ فَسَمِعْنَا النِّدَاءَ لِأَوَّلِ مَرَّةٍ.',
          'Night fell. We heard the call for the first time.',
        ],
        [1, 0, 1],
        [1, 1, 2],
        'One day, two nights, one stone.',
        [
          'مَرَرْتُ بِإِصْبَعِي عَلَى الْخَطِّ الْأَوَّلِ.',
          'I ran a finger over the first stroke.',
        ],
      ],
      [
        [
          'كُنَّا نَعُدُّ بَعْدَ نِدَاءِ الْيَوْمِ السَّابِعِ. أَيْنَ النَّوَاةُ النَّاقِصَةُ؟',
          'We counted after the seventh call. Where’s the missing stone?',
        ],
        [6, 7, 7],
        [7, 7, 8],
        'Seven mornings, seven evening calls. Add that first night too.',
        ['وَجَدَتْهَا سَكِينَةُ بَيْنَ إِصْبَعَيَّ.', 'Sakina found it between my fingers.'],
        1,
      ],
      [
        [
          'بَعْدَ لَيْلَتَيْنِ سَمِعْنَا خُطُوَاتٍ. مَاذَا عِنْدَنَا وَمَاذَا عِنْدَ رُبَى؟',
          'Two nights later, footsteps. What did we have? What did Ruba have?',
        ],
        [7, 7, 8],
        [9, 9, 10],
        'Two more of each. Keep the difference between the counts.',
        ['وَفِي الصَّبَاحِ فَتَحْنَا الْبَابَ.', 'In the morning we opened the door.'],
      ],
    ],
    challenge: 'Compare counts',
    ending: [
      'لَمْ يَضِعْ مِنَّا يَوْمٌ. سَبَقَ اللَّيْلُ النَّهَارَ.',
      'We hadn’t lost a day. Night came before day.',
    ],
  },
  'MUM-MTN-2': {
    title: 'Charcoal on wood',
    kind: 'trace',
    intro:
      'Touch or drag along the bright part, or use the button to follow it. Start at the blue dot. When the wood is full, choose a line for the word you made.',
    rounds: [
      [
        ['أَكْتُبُ أَوَّلَ كَلِمَةٍ قَرَأَتْهَا أُمِّي.', 'I write the first word Mum read.'],
        0,
        [
          ['هَذَا مَا نَصْنَعُهُ بِأَيْدِينَا.', 'It’s what we do with our hands.'],
          [
            'هَذَا مَا يَبْقَى لَنَا إِذَا طَالَ الشِّتَاءُ.',
            'It’s what we have left if the winter is long.',
          ],
        ],
        1,
        'The first letter stands apart. Think of the thaw.',
      ],
      [
        ['أَصِلُ أَوَّلَ الْكَلِمَةِ بِالْمِيمِ.', 'I join the start of the word to the mīm.'],
        1,
        [
          ['يَنْتَظِرُنَا عِنْدَ الطَّاحُونَةِ.', 'It awaits us at the mill.'],
          ['هُوَ اسْمُ بِنْتِي.', 'It’s my daughter’s name.'],
        ],
        0,
        'With ʿayn we have work to do.',
      ],
      [
        [
          'أُعِيدُ مَا كَتَبَتْهُ صَاحِبَةُ أُمِّي أَوَّلًا.',
          'I put back what Mum’s friend wrote first.',
        ],
        0,
        [
          [
            'هَذَا اسْمُ مَنْ يُعِينُنِي فِي الْفُرْنِ.',
            'It’s the name of the person who helps me in the bakery.',
          ],
          ['هَذَا مَا أَفْعَلُهُ فِي الْفُرْنِ.', 'It’s what I do at the bakery.'],
        ],
        0,
        'Think of who is writing beside Mum tonight.',
      ],
    ],
    models: [
      ['أَمَلٌ', 'Hope'],
      ['عَمَلٌ', 'Work'],
    ],
    challenge: 'Let Mum read',
    ending: [
      'تَرَكْتُ بَيْنَ الْأَلِفِ وَالْمِيمِ فُرْجَةً، فَنَادَتْنِي أُمِّي بِاسْمِي.',
      'I left a gap between the alif and the mīm. Mum called me by name.',
    ],
  },
  'MUM-MTN-3': {
    kind: 'timing',
    title: 'Give the traveller his line',
    intro:
      'Help Sakina tell her joke. Decide when to say the line, when to let the traveller move and when to wait for the boy. There’s no timer.',
    moves: [
      ['أَتَكَلَّمُ.', 'Speak'],
      ['أَتَحَرَّكُ.', 'Move'],
      ['أَنْتَظِرُ.', 'Wait'],
    ],
    rounds: [
      [
        [
          'أَقْبَلَ الْمُسَافِرُ وَعَلَى ظَهْرِهِ كِيسٌ.',
          'A traveller arrives with a sack on his back.',
        ],
        [
          ['أَيَذْهَبُ هَذَا الطَّرِيقُ إِلَى السَّاحِلِ؟', 'Does this road go to the coast?'],
          ['وَضَعَ الرَّجُلُ الْكِيسَ عِنْدَ قَدَمَيْهِ.', 'The man put the sack at his feet.'],
          ['ظَلَّ يَنْتَظِرُ الطَّرِيقَ طَوَالَ النَّهَارِ.', 'He waited for the road all day.'],
        ],
        0,
        [
          '',
          'Keep the sack on his back till he knows it’s the right road.',
          'You’ve told me what he’s waiting for. Now the joke’s over.',
        ],
        ['نَعَمْ يَا عَمُّ.', 'Yes, uncle.'],
      ],
      [
        [
          'عَرَفَ الرَّجُلُ أَنَّهُ فِي الْمَكَانِ الصَّحِيحِ.',
          'The man knows he’s in the right place.',
        ],
        [
          ['لَا أُرِيدُ أَنْ يَفُوتَنِي الطَّرِيقُ.', 'I don’t want to miss the road.'],
          [
            'جَلَسَ عَلَى كِيسِهِ وَحَلَّ رِبَاطَ حِذَائِهِ.',
            'He sat on the sack and untied his shoe.',
          ],
          ['بَقِيَ الْفَتَى يَنْتَظِرُهُ وَهُوَ وَاقِفٌ.', 'The boy waited for him on his feet.'],
        ],
        1,
        ['You’ve given the joke away.', '', 'Give the traveller something to do first.'],
        ['مَاذَا فِي حِذَائِهِ؟', 'What’s in his shoe?'],
      ],
      [
        ['تَنَاوَلَ الرَّجُلُ حَصَاةً مِنْ حِذَائِهِ.', 'The man took a stone from his shoe.'],
        [
          ['إِنِّي أَنْتَظِرُ الطَّرِيقَ.', 'I’m waiting for the road.'],
          ['وَضَعَ الْكِيسَ عَلَى ظَهْرِهِ وَسَارَ.', 'He put the sack on his back and set off.'],
          [
            'بَقِيَ يَنْظُرُ إِلَيْهَا حَتَّى مَلَّ الْفَتَى.',
            'He examined it until the boy got bored.',
          ],
        ],
        2,
        ['You told the ending first.', 'He’s gone. Give him time to speak first.', ''],
        ['مَا لَكَ لَا تَذْهَبُ؟', 'Why don’t you get going?'],
      ],
      [
        ['تَكَلَّمَ الْفَتَى أَخِيرًا.', 'At last the boy has spoken.'],
        [
          ['وَمَتَى يَنْطَلِقُ؟', 'And when does it leave?'],
          ['خَلَعَ الْحِذَاءَ الثَّانِيَ.', 'He took off the other shoe.'],
          [
            'اِنْتَظَرَ حَتَّى أَكَلَ ثَلَاثَةَ أَرْغِفَةٍ.',
            'He waited long enough to eat three loaves.',
          ],
        ],
        0,
        ['', 'That’s for after Mum starts laughing.', 'You have a whole plank of silence already.'],
        ['كَفَى يَا سَكِينَةُ، كَفَى!', 'Enough, Sakina, enough!'],
      ],
    ],
    challenge: 'Try that version',
    ending: [
      'يَأْتِي السُّؤَالُ الثَّانِي بَعْدَ سُكُوتٍ يَكْفِي لِخَلْعِ حِذَاءٍ.',
      'The second question comes after enough silence to take off a shoe.',
    ],
  },
  'MUM-MTN-4': {
    kind: 'soup',
    title: 'Soup with your eyes closed',
    intro:
      'Take over from Mum. Put your hands in the story, a handful at a time. Choose an ingredient and act out its part in the description.',
    ingredients: [
      ['زَيْتٌ', 'Oil'],
      ['بَصَلٌ', 'Onion'],
      ['عَدَسٌ', 'Lentils'],
      ['مَاءٌ', 'Water'],
      ['لَيْمُونٌ', 'Lemon'],
      ['مِلْحٌ', 'Salt'],
    ],
    sizes: [
      ['زُجَاجَةٌ', 'Bottle'],
      ['وَرَقَةٌ', 'Piece of paper'],
      ['حَفْنَةٌ', 'Handful'],
      ['كُوبٌ', 'Cup'],
      ['نِصْفٌ', 'Half'],
    ],
    rounds: [
      [
        [
          'أَرَى النَّافِذَةَ فِي قَعْرِ الْقِدْرِ. تَمِيلُ يَدِي وَاللَّوْنُ أَخْضَرُ.',
          'I see the window in the pot. I tilt my hand. The colour is green.',
        ],
        0,
        1,
        'The reflection came from something that turned yellow when poured.',
        'Tip the bottle once.',
        ['وَقَعَ الضَّوْءُ فِي الزَّيْتِ.', 'Light fell on the oil.'],
      ],
      [
        [
          'أَطْوِي شَيْئًا فِي جَيْبِي لِتَسْمَعَ صَاحِبَتِي صَوْتَ الْقِشْرِ.',
          'I fold something in my pocket so my friend can hear the skin crackle.',
        ],
        1,
        1,
        'What had the dry skin?',
        'Just one folded sheet.',
        ['شَمَمْتُ الرَّائِحَةَ فِي أَصَابِعِي.', 'I could smell it on my fingers.'],
      ],
      [
        [
          'حَفْنَتَانِ مِنَ الْحَبِّ لِي وَمِثْلُهُمَا لِصَاحِبَتِي.',
          'Two handfuls of seeds for me. The same for my friend.',
        ],
        2,
        4,
        'The little seeds that take forever to count.',
        'Two hands twice.',
        [
          'أَخَذْتُ لِلصَّغِيرَةِ مِثْلَ مَا أَخَذْتُ لِلْكَبِيرَةِ.',
          'The little one had as much as the big one.',
        ],
      ],
      [
        [
          'أَعُدُّ الْقَطَرَاتِ عَلَى السَّقْفِ. أَمْلَأُ كُوبًا لِكُلِّ حَفْنَةٍ مِنَ الْحَبِّ.',
          'I count drops on the roof. A cup for every handful of seeds.',
        ],
        3,
        4,
        'Listen to the drops overhead.',
        'One cup for each handful in the pot.',
        ['غَطَّى الْمَاءُ الْعَدَسَ.', 'The water covered the lentils.'],
      ],
      [
        [
          'أُعْطِي جَارَتِي نَصِيبَهَا وَأُضِيفُ إِلَيْهِ مَا بَقِيَ فِي يَدِ أُمِّي.',
          'I give the neighbour her share with what’s left in my mother’s hand.',
        ],
        4,
        1,
        'Something sharp that still scents Mum’s hand.',
        'There’s just one half left.',
        ['وَضَعَتْهُ فِي صَحْنٍ عِنْدَ بَابِهَا.', 'She set it on a plate at her door.'],
      ],
    ],
    challenge: 'Tell the next part',
    ending: [
      'وَأَمَّا الْمِلْحُ فَقَدْ نَسِينَاهُ. أَتَحْتَاجِينَ إِلَيْهِ؟',
      'We forgot the salt. Do you need it?',
    ],
  },
  'MUM-MTN-5': {
    title: 'What gets through the door?',
    kind: 'relay',
    intro:
      'A voice reaches you through the wood. Answer as briefly as you can, and pair your answer with what the listener needs to know.',
    labels: ['I call back', 'What the listener learns'],
    hands: [
      ['أَنَا.', 'Me.'],
      ['نَحْنُ اثْنَتَانِ.', 'There are two of us.'],
      ['تِسْعَةُ أَيَّامٍ.', 'Nine days.'],
      ['مَنْ هُنَاكَ؟', 'Who’s there?'],
      ['نَحْنُ الْفَتَاتَانِ.', 'We’re the two girls.'],
    ],
    routes: [
      ['اَلْعَدَدُ.', 'Number of people.'],
      ['اَلْمُدَّةُ.', 'Length of stay.'],
      ['صَوْتٌ مَأْلُوفٌ.', 'A familiar voice.'],
      ['سُؤَالٌ يَحْتَاجُ إِلَى جَوَابٍ.', 'A question to answer.'],
      ['خَبَرُ مَنْ جَاءَ يَبْحَثُ عَنْهُمَا.', 'News of the pair he came looking for.'],
    ],
    rounds: [
      [
        [
          'تَعْرِفُ أُمِّي صَوْتِي. سَأَلَتْ مَنْ بِالْبَابِ؟',
          'Mum knows my voice. She asks who’s at the door.',
        ],
        0,
        2,
        'Use just the one word you’d say at home.',
        'Mum doesn’t need a name.',
        'عَرَفْتُكِ يَا أَمَلُ.',
        'I knew it was you, Amal.',
      ],
      [
        [
          'سَمِعَتْ سَكِينَةُ طَرْقًا وَأَرَادَتْ أَنْ تَعْرِفَ اسْمَ الطَّارِقِ.',
          'Sakina heard knocking and wanted the caller’s name.',
        ],
        3,
        3,
        'This time ask first.',
        'He needs to speak next.',
        'أَرْسَلَتْنَا رُبَى إِلَيْكُمَا.',
        'Ruba sent us.',
      ],
      [
        [
          'طَلَبَ مِنَّا خَبَرَ الْفَتَاتَيْنِ اللَّتَيْنِ كَتَبَتْ رُبَى اسْمَيْهِمَا.',
          'He asked about the girls Ruba put in the register.',
        ],
        4,
        4,
        'Let him know he’s reached the right people.',
        'They’re looking for travellers from the list.',
        'أَأَنْتُمَا فِي الْبَيْتِ وَحْدَكُمَا؟',
        'Have you the house to yourselves?',
      ],
      [
        ['كَمْ شَخْصًا فِي الدَّاخِلِ؟', 'How many people inside?'],
        1,
        0,
        'Say exactly how many people are there.',
        'He needs a count, not names.',
        'سَمِعْتُ الْآنَ صَوْتَيْنِ.',
        'I just heard two voices.',
      ],
      [
        ['قَالَ كَمْ مَضَى عَلَيْكُمَا فِي هَذَا الْمَكَانِ؟', 'How long have you both been here?'],
        2,
        1,
        'Give the count on the wall.',
        'He asked about the time.',
        'ظَنَنْتُكُمْ تِسْعَةً فِي ذَلِكَ الْبَيْتِ!',
        'I thought there were nine of you in there!',
      ],
    ],
    challenge: 'Send through the gap',
    ending: [
      'سَمِعَتْهَا الْجَارَةُ فِي دَارِهَا وَالْبَابُ مُغْلَقٌ.',
      'Her neighbour heard her at home through the closed door.',
    ],
  },
  'MUM-MTN-6': {
    title: 'The post at the bend',
    kind: 'signs',
    intro:
      'Read the traveller’s request. Spin the boards to find the right word, then choose where it points. Look closely at the letters.',
    arrows: [
      ['تَحْتَ الصَّخْرَةِ', 'Under the rock'],
      ['إِلَى بَيْتِ الْجَدَّةِ', 'Towards Grandmother’s house'],
      ['نَحْوَ الْبَحْرِ', 'Towards the sea'],
    ],
    nails: [
      ['مِسْمَارَانِ قَصِيرَانِ', 'Two short nails'],
      ['مِسْمَارٌ قَصِيرٌ وَآخَرُ طَوِيلٌ', 'One short and one long'],
    ],
    options: [
      [
        ['اَلْمَأْوَى', 'The shelter'],
        ['اَلْمَأْمَنُ', 'A place of safety'],
        ['اَلْمَأْكَلُ', 'Food'],
      ],
      [
        ['اَلْقَرْيَةُ', 'The village'],
        ['اَلْقَرِيبَةُ', 'The near one'],
        ['اَلْقِرَاءَةُ', 'Reading'],
      ],
      [
        ['اَلسَّاحِلُ', 'The coast'],
        ['اَلسَّائِلُ', 'The one asking'],
        ['اَلسَّاهِرُ', 'The one awake at night'],
      ],
    ],
    rounds: [
      [
        [
          'جِئْتُ لِأَقْرَأَ النُّكْتَةَ عَلَى جِدَارِ الْبَيْتِ الصَّغِيرِ.',
          'I’ve come to read the joke on the wall of the little house.',
        ],
        0,
        'The tail on the final alif is just like the one in Ruba’s name.',
        'The girls wrote under the cliff.',
        ['سَأَجْلِسُ عِنْدَ النَّافِذَةِ.', 'I’ll sit by the window.'],
      ],
      [
        [
          'قَدِمْتُ مِنْ بَلَدٍ بَعِيدٍ. أَيْنَ أَجِدُ بَيْتًا أَبِيتُ فِيهِ عِنْدَ أَهْلِ الْجَبَلِ؟',
          'I’ve come from far away. Where can I spend the night with the people here?',
        ],
        1,
        'Look for the yāʾ followed by a tied tāʾ.',
        'He’s dressed as a traveller but he wants to go home.',
        ['لَا تَنْسَ أَنْ تُغَطِّيَ الرُّقْعَةَ يَا فَتَى.', 'Mind you cover that patch, lad.'],
      ],
      [
        ['نَحْمِلُ مَعَنَا صُوفًا إِلَى السُّفُنِ.', 'We’re taking wool to the ships.'],
        2,
        'Look for the ḥāʾ in the middle and lām at the end.',
        'Where would a ship wait?',
        ['يَهْتَزُّ اللَّوْحُ فِي الرِّيحِ.', 'The board is moving in the wind.'],
      ],
      [
        [
          'مَعِي الْمِسْمَارُ الَّذِي طَلَبْتِهِ. أَيُّ الْأَلْوَاحِ يُرِيدُهُ؟',
          'I’ve brought the nail you asked for. Which sign needs it?',
        ],
        2,
        'Look for the one that wobbled in the wind.',
        'It’s the road that takes us to the letter.',
        ['عَلَى هَذَا الطَّرِيقِ نَسِيرُ فِي الصَّبَاحِ.', 'This is our road in the morning.'],
      ],
    ],
    challenge: 'Raise the board',
    ending: [
      'مِنَ الْمَأْوَى مَرَرْنَا بِالْقَرْيَةِ ثُمَّ نَزَلْنَا إِلَى السَّاحِلِ.',
      'From the shelter through the village and down to the coast.',
    ],
  },
};
