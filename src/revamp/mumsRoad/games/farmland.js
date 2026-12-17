export const farmlandGames = {
  'MUM-FRM-1': {
    title: 'The carpenter’s knot',
    kind: 'tally',
    intro:
      'The carpenter checks Imran’s records. Use the knotted rope to set out two lengths, in palms. During the search each pair should meet at the knot. These are practice lengths on Mum’s tabletop.',
    heads: [
      ['أَصْلُ اللَّوْحِ', 'Length in palms'],
      ['مَا يَنْقُصُ اللَّوْحَ', 'Palms missing'],
      ['الطُّولُ الْمَطْلُوبُ', 'Wanted length'],
    ],
    more: [
      ['أَطُولُ بِكَفٍّ.', 'One palm longer'],
      ['أَزِيدُ كَفًّا.', 'Add a palm'],
    ],
    less: [
      ['أَقْصُرُ بِكَفٍّ.', 'One palm shorter'],
      ['أَحْذِفُ كَفًّا.', 'Remove a palm'],
    ],
    pieces: [
      [
        [
          'طُولُ الْبَابِ تِسْعُ أَكُفٍّ. بَقِيَتْ إِلَى الْعُقْدَةِ كَفَّانِ.',
          'The door spans nine palms, two short of the knot.',
        ],
        [8, 0],
        [9, 2],
      ],
      [
        ['يَنْقُصُ رَفَّ الزَّيْتِ ثَلَاثُ أَكُفٍّ.', 'The oil shelf is three palms short.'],
        [9, 2],
        [8, 3],
      ],
      [
        [
          'لَوْحُ سَمَاحَ أَقْصَرُ مِنَ الرَّفِّ بِكَفَّيْنِ.',
          'Samah’s board is two palms shorter than the shelf.',
        ],
        [8, 3],
        [6, 5],
      ],
      [
        [
          'عِنْدَ الْعُقْدَةِ تَمَامًا، لَا زِيَادَةَ وَلَا نَقْصَ.',
          'Exactly up to the knot, nothing over or under.',
        ],
        [12, 0],
        [11, 0],
      ],
    ],
    challenge: 'Match the knot',
    ending: [
      'أَمَّا لَوْحُ الْقَارِبِ فَزَادَ عَلَى الْعُقْدَةِ بِقَدْرِ يَدِي.',
      'The boat plank passed the knot by a hand.',
    ],
  },
  'MUM-FRM-2': {
    kind: 'count',
    title: 'Between wheat and moon',
    intro:
      'Start at Mum’s wheat on the left. Touch a notch or drag across the wood. Use the buttons below or A and D to count one by one.',
    rounds: [
      [
        [
          'أَشِيرِي إِلَى الشَّرْطَةِ الَّتِي هِيَ أَطْوَلُ مِنَ الْأُولَى وَالثَّانِيَةِ.',
          'Point to the notch longer than both the first and second.',
        ],
        0,
        3,
        'How many notches does Mum describe before she talks about a comb?',
        [
          'وَالثَّانِيَةُ أَقَلُّ عُمْقًا مِنَ الْأُولَى.',
          'And the second is shallower than the first.',
        ],
      ],
      [
        [
          'قَالَتْ لِي سَكِينَةُ عُدِّي لِي أَكْيَاسَ التِّبْنِ مَرَّةً أُخْرَى.',
          'Sakina asked me to count the straw sacks again.',
        ],
        3,
        6,
        'One more sack than a group of five.',
        ['عَدَدْتُ سِتَّةَ أَكْيَاسٍ يَوْمَئِذٍ.', 'That day I counted six sacks.'],
      ],
      [
        [
          'ضَعِي إِصْبَعَكِ عِنْدَ الشَّرْطَةِ الَّتِي تَقْسِمُ الْعَدَدَ نِصْفَيْنِ.',
          'Put your finger on the mark that divides the count into halves.',
        ],
        6,
        15,
        'A group of five at a time, three equal groups on each side.',
        ['وَحَفِظَتْ لِي صَاحِبَتِي مَكَانَ إِصْبَعِي.', 'My friend remembered the place for me.'],
      ],
      [
        [
          'كَمْ شَرْطَةً كَانَتْ هُنَاكَ قَبْلَ أَنْ تَجِيءَ بِالتِّينِ الْمُجَفَّفِ؟',
          'How many marks had we made before she came with the dried figs?',
        ],
        15,
        29,
        'Look just to the left of the last notch.',
        ['لَمْ يَبْقَ مَكَانٌ إِلَّا لِشَرْطَةٍ وَاحِدَةٍ.', 'Only room for one more.'],
      ],
      [
        [
          'مَتَى يَرْحَلُ الْقَوْمُ؟ فِي الْغَدِ! أَيْنَ آخِرُ شَرْطَةٍ؟',
          'When do the others leave? Tomorrow! Where is the last mark?',
        ],
        29,
        30,
        'The end of the sixth group. Touch the moon.',
        [
          'قُلْنَا غَدًا وَلَمْ نَقُلْ نَرْحَلُ غَدًا.',
          'We said tomorrow. We didn’t say we leave tomorrow.',
        ],
      ],
      [
        [
          'وَكَمْ مَرَّةً قُلْنَاهَا لَيْلَةَ الرَّحِيلِ عَنْ أَنْفُسِنَا؟',
          'How often did we say it about ourselves the night before leaving?',
        ],
        30,
        0,
        'Mum doesn’t remember a single time. Take your finger back to the wheat.',
        [
          'تَرَكْنَا الْعَدَّ وَنِمْنَا عِنْدَ الْبَابِ.',
          'We stopped counting and slept by the door.',
        ],
      ],
    ],
    challenge: 'Show Mum',
    draw: true,
    ending: [
      'وَإِنْ سَأَلْتِ مَرْوَانَ فَلَعَلَّ لَهُ حِسَابًا آخَرَ.',
      'If you ask Marwan he may have a count of his own.',
    ],
  },
  'MUM-FRM-3': {
    kind: 'echo',
    title: 'The green knot',
    intro:
      'Follow Mum’s end of the towel with yours. Hide her moves when you feel ready. The final little noises belong to a reed in the blind.',
    pieces: [
      ['إِلَى أَعْلَى', 'Up'],
      ['إِلَى الْيَمِينِ', 'Right'],
      ['إِلَى أَسْفَلَ', 'Down'],
      ['إِلَى الْيَسَارِ', 'Left'],
      ['سُكُونٌ', 'Still'],
      ['طَنِينٌ', 'Buzz'],
    ],
    rounds: [
      [
        [
          'اِرْفَعِي طَرَفَكِ وَقِفِي، وَالْآنَ أَنْزِلِيهِ.',
          'Lift your end, hold it there and now lower it.',
        ],
        [0, 4, 2],
      ],
      [
        [
          'كُلَّمَا رَفَعْتُ يَدِي عَادَ الذُّبَابُ قَبْلَ أَنْ تَتْعَبَ.',
          'Whenever I lift my arm the flies come back before it gets tired.',
        ],
        [0, 4, 5, 2],
      ],
      [
        [
          'دَائِرَةٌ صَغِيرَةٌ تَبْدَأُ مِنْ فَوْقُ وَتَعُودُ إِلَيْهِ.',
          'A little circle from the top and back again.',
        ],
        [0, 1, 2, 3, 0],
      ],
      [
        [
          'أَفْلَتُّ الْمِنْشَفَةَ وَرَجَعَ الطَّنِينُ عِنْدَ أُذُنِ سَكِينَةَ.',
          'I dropped the towel. The buzz came back beside Sakina’s ear.',
        ],
        [2, 4, 5, 4, 5, 5],
      ],
      [
        [
          'طَنَّتْ مَرَّةً ثُمَّ مَرَّتَيْنِ فَأَمْسَكْنَا بِالْقَصَبَةِ.',
          'One buzz, then two. We took hold of the reed.',
        ],
        [5, 4, 5, 5, 4],
      ],
    ],
    ending: [
      'اَلْمِنْشَفَةُ نَظِيفَةٌ وَالشُّبَّاكُ مَفْتُوحٌ وَالشَّايُ لَكِ.',
      'The towel’s clean, the window’s open and this tea is for you.',
    ],
  },
  'MUM-FRM-4': {
    kind: 'calls',
    title: 'Three turns for an answer',
    intro:
      'Marwan points to the road. Tap a village or choose below, give the call, then turn the wheel three times. Read the answers at your own pace.',
    villages: [
      ['يَا أَهْلَ قَرْيَةِ التِّينِ،', 'People of Fig Village,'],
      ['يَا أَهْلَ قَرْيَةِ النَّخِيلِ،', 'People of Palm Village,'],
      ['يَا أَهْلَ قَرْيَةِ الْقَمْحِ،', 'People of Wheat Village,'],
    ],
    names: [
      ['لِزَيْنَبَ', 'for Zaynab'],
      ['لِحَسَنٍ مِنْ بَيْتِ سَالِمٍ', 'for Hasan of Salim’s house'],
      ['لِحَسَنٍ مِنْ بَيْتِ عُمَرَ', 'for Hasan of Umar’s house'],
    ],
    sacks: [
      ['كِيسٌ وَاحِدٌ.', 'one sack.'],
      ['كِيسَانِ.', 'two sacks.'],
      ['ثَلَاثَةُ أَكْيَاسٍ.', 'three sacks.'],
    ],
    rounds: [
      [
        [
          'تَحْتَ الشَّجَرَةِ رَجُلٌ يَرْبِطُ نَعْلَهُ. هُوَ الْأَوَّلُ.',
          'A man ties his sandal under the tree. He’s first.',
        ],
        [0, 2, 0],
        [
          'Red roofs on the left, among the figs.',
          'He and the boy share a name.',
          'He’ll carry his load on his back.',
        ],
        [
          ['سَمِعْتُ صَوْتِي يَعُودُ مِنَ الْحَائِطِ.', 'My voice comes back from the wall.'],
          [
            'رَفَعَ الرَّجُلُ رَأْسَهُ وَأَشَارَ إِلَى ظَهْرِهِ.',
            'He raises his head and points to his back.',
          ],
          [
            'ضَعُوهُ عِنْدَ الْبَابِ حَتَّى آتِيَكُمْ.',
            'Leave it at the door. I’ll be there soon.',
          ],
        ],
      ],
      [
        [
          'حَانَ دَوْرُ صَاحِبِ الْعَرَبَةِ خَلْفَ السُّورِ.',
          'The man with a cart behind the wall is next.',
        ],
        [1, 1, 2],
        ['Palms stand in the middle.', 'He comes from Salim’s house.', 'He takes the most sacks.'],
        [
          ['صَدًى مِنْ وَرَاءِ السُّورِ.', 'An echo beyond the wall.'],
          ['صَرِيرُ عَجَلَةٍ غَيْرِ عَجَلَتِنَا.', 'The squeak of a wheel, a different wheel.'],
          [
            'أَفْسِحُوا لِعَرَبَتِي مَكَانًا عِنْدَ الْمَدْخَلِ.',
            'Make room for my cart by the entrance please.',
          ],
        ],
      ],
      [
        [
          'أَمَّا الْآنَ فَنُنَادِي صَاحِبَ الْعَنْزِ الصَّغِيرَةِ.',
          'Now call the owner of the little goat.',
        ],
        [2, 2, 1],
        [
          'Golden fields on the right.',
          'Another Hasan of Umar’s house.',
          'One for each small hand.',
        ],
        [
          [
            'رَجَعَ إِلَيَّ صَوْتِي مِنْ حَائِطِ الْحَدِيقَةِ.',
            'My voice returns from the garden wall.',
          ],
          ['سَمِعْتُ صَوْتَ الْعَنْزِ تَحْتَ النَّافِذَةِ.', 'The goat calls under the window.'],
          [
            'لِحَسَنٍ يَدَانِ صَغِيرَتَانِ فَأَرْسِلُوا مَعَ الْكِيسَيْنِ رَجُلًا كَبِيرًا.',
            'Hasan has two small hands. Please send a big man with those two sacks.',
          ],
        ],
      ],
      [
        [
          'وَالْآنَ نَوْبَةُ الْبِنْتِ. لِأُمِّهَا مِنَ الدَّقِيقِ مِثْلُ مَا لِلرَّجُلِ تَحْتَ الشَّجَرَةِ.',
          'The girl’s turn. Her mother gets as much flour as the man under the tree.',
        ],
        [1, 0, 0],
        [
          'She walks home past the palms in the middle.',
          'Use the name that she forgot.',
          'Start with the first man’s load.',
        ],
        [
          [
            'تَظُنُّ الصَّبِيَّةُ أَنَّ صَوْتَهَا لَمْ يَبْلُغِ الْحَقْلَ.',
            'The girl thinks her voice hasn’t carried to the field.',
          ],
          ['بَيْنَ الْأَشْجَارِ يَدٌ تُلَوِّحُ.', 'A hand waves from among the trees.'],
          [
            'رَفَعَتْ أُمُّهَا الْمِذْرَاةَ فَوْقَ رَأْسِهَا.',
            'Her mother holds the winnowing fork over her head.',
          ],
        ],
      ],
    ],
    challenge: 'Send the call',
    ending: [
      'أَتَسْمَعِينَنِي يَا أُمِّي؟ وَأَنَا أَسْمَعُكِ أَيْضًا.',
      'Can you hear me, Mum? I can hear you too.',
    ],
  },
  'MUM-FRM-5': {
    kind: 'relay',
    title: 'Keep my place',
    intro:
      'Help Sakina and Mum keep their place. Find the line in the story first. Then decide what can mark it. Mum needs both hands when the boy starts to talk.',
    labels: ['Which line?', 'How do we mark it?'],
    hands: [
      ['ضَاعَتْ هَدِيَّةُ الْعُرْسِ.', 'The wedding present is lost.'],
      ['اُخْرُجْ مِنَ الْبَيْتِ.', 'Get out of the house.'],
      ['بَقِيَّةُ الرِّدَاءِ تَحْتَ الْعَجَلَةِ.', 'The rest of the cloak is under the wheel.'],
      ['دَخَلَ وَأَغْلَقَ الْبَابَ.', 'He went in and shut the door.'],
    ],
    routes: [
      ['أُغْلِقُ الْكِتَابَ عَلَى خَيْطِ الصُّوفِ.', 'Shut the book on the wool.'],
      ['أَضَعُ خِنْصِرِي حَيْثُ تَوَقَّفْنَا.', 'Hold my little finger where we stopped.'],
      ['أَرْجِعُ سَطْرًا وَاحِدًا.', 'Go back one line.'],
      ['أَدَعُ الصَّبِيَّ يَقْرَأُهُ لَنَا.', 'Let the boy read it.'],
    ],
    rounds: [
      [
        [
          'فِي أَوَّلِ الطَّرِيقِ نَسِيَ الرَّجُلُ شَيْئًا. اَلْكِتَابُ مَفْتُوحٌ.',
          'On the first stretch of road the man has forgotten something. The book is open.',
        ],
        0,
        1,
        'The four drawers.',
        'One hand is free.',
        'تَرَكَ لِوَلَدِهِ سَرِيرًا.',
        'He left his son a bed.',
      ],
      [
        [
          'صَاحَ الرِّجَالُ مِنَ الْبَيْتِ وَضَاقَ طَرِيقُنَا.',
          'The men shouted from the house and our path grew narrow.',
        ],
        1,
        0,
        'Ten men tell him to go.',
        'Sakina needs to put the book away.',
        'وَقَفَتِ الْقِصَّةُ حَتَّى بَلَغْنَا بَيْتَ الْفَلَّاحِ.',
        'The story stops till we get to the farm.',
      ],
      [
        [
          'سَدَدْتُ أُذُنَيَّ وَنَزَلَتْ إِصْبَعِي سَطْرًا. أَيْنَ وَجَدْنَا أَنْفُسَنَا وَمَاذَا طَلَبْتُ؟',
          'I stopped my ears and my finger slipped down a line. Where did we find ourselves and what did I ask?',
        ],
        3,
        2,
        'The door is closed again.',
        'Find the part we’ve missed.',
        'نَعُودُ إِلَى السَّطْرِ الَّذِي فَاتَنَا.',
        'We go back to the missing line.',
      ],
      [
        [
          'اَلْكِتَابُ عَلَى رُكْبَتَيْنِ صَغِيرَتَيْنِ. مِنْ أَيْنَ جَاءَ الْخَطَأُ فِي الرَّسْمِ؟',
          'The book rests on two little knees. What is wrong with the picture?',
        ],
        2,
        3,
        'Look at the length of the cloak.',
        'This time the farmer’s son may help us.',
        'يَقْرَأُ بَيْنَمَا تَجِفُّ ثِيَابُنَا.',
        'He reads while our clothes dry.',
      ],
    ],
    challenge: 'Keep the place',
    ending: [
      'خِنْصِرِي هُنَا. أَيْنَ تَضَعِينَ إِصْبَعَكِ أَنْتِ؟',
      'My little finger’s here. Where will you put yours?',
    ],
  },
  'MUM-FRM-6': {
    kind: 'arrange',
    title: 'A place for the host',
    intro:
      'Supper is ready. Set the yard as the guests would want to find it. Keep a clear path between the two rows for those heavy platters.',
    pieces: [
      [
        ['اَلْجَدَّةُ', 'Grandmother'],
        ['تَحْتَ التُّوتَةِ', 'Under the mulberry'],
        ['عِنْدَ أُخْتِهَا', 'Beside her sister'],
        ['عَلَى عَتَبَةِ الْمَطْبَخِ', 'On the kitchen step'],
      ],
      [
        ['اَلشَّرِيطُ الْأَصْفَرُ', 'The yellow ribbon'],
        ['عَلَى الذِّرَاعِ الْيُمْنَى', 'On the right arm'],
        ['عَلَى الذِّرَاعِ الْيُسْرَى', 'On the left arm'],
        ['وَرَاءَ أُذُنِ سَكِينَةَ', 'Behind Sakina’s ear'],
      ],
      [
        ['اَلْعَنْزُ', 'The goat'],
        ['مَعَ سَلْمَى', 'With Salma'],
        ['فِي الْمَمَرِّ', 'In the aisle'],
        ['فِي بَيْتِ حَسَنٍ', 'At Hasan’s house'],
      ],
      [
        ['اَلْمَقْعَدُ الْكَبِيرُ', 'The great seat'],
        ['عِنْدَ الْمَدْخَلِ', 'At the entrance'],
        ['أَمَامَ الصَّفَّيْنِ', 'Facing the rows'],
        ['بَيْنَ الصَّفَّيْنِ', 'Between rows'],
      ],
      [
        ['اَلتَّمْرَةُ الثَّالِثَةُ', 'The third date'],
        ['فِي يَدِ أُمِّي', 'In Mum’s hand'],
        ['تَحْتَ الْوِسَادَةِ', 'Under a cushion'],
        ['فِي صَحْنِ التُّوتِ', 'On the mulberry plate'],
      ],
    ],
    initial: [0, 2, 0, 2, 2],
    target: [1, 0, 2, 1, 0],
    feedback: [
      [
        'She sees that mill every day.',
        'They have so much to catch up on.',
        'She needs a chair by the wall.',
      ],
      [
        'Mum can see it from the door.',
        'The other side shows better.',
        'She needs room for her pen.',
      ],
      [
        'Salma has washed her hands for supper.',
        'A platter is on the way.',
        'Hasan took the goat home before supper.',
      ],
      ['The platters need a way in.', 'Samah can see everyone.', 'Leave the middle open.'],
      [
        'Samah invites Mum to sit at her feet.',
        'The host wants to see Mum take it.',
        'Too much juice.',
      ],
    ],
    challenge: 'Invite Samah in',
    ending: [
      'عَدَدْتُ الضَّيْفَاتِ كُلَّهُنَّ، وَأَنْتِ يَا سَمَاحُ مِنْهُنَّ اللَّيْلَةَ.',
      'I’ve counted all our guests. You’re one of them tonight, Samah.',
    ],
  },
};
