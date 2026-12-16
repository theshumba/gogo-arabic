// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-028',
    title: 'This and that',
    brief:
      'From the ferry landing a mother points out her house to the ferryman. The nearest house looks exactly like the one across the water. He draws a little plan with four corners.',
    ask: 'What two clues tell you where to point?',
    options: [
      'Distance and the gender of the noun',
      'The owner and the roof colour',
      'Only the number of steps',
    ],
    why: 'For a nearby masculine noun use hādhā, and for a distant one use dhālika. With a feminine noun the corresponding words are hādhihi and tilka. Both near words begin the same way.',
    tip: 'First decide near or far. Then compare the pointing word with the one beside house or boat in the examples.',
    question: 'What does the first word tell you about the object?',
    bins: ['Near · masculine', 'Near · feminine', 'Far · masculine', 'Far · feminine'],
    finish:
      'The ferryman folds his plan into a little boat and floats it in a basin for the mother’s daughter. She points at it and uses the right word at once.',
    example: [
      [
        0,
        'هٰذَا الْبَيْتُ قَرِيبٌ مِنَّا وَبَابُهُ مِنَ الْخَشَبِ الْأَحْمَرِ.',
        'This house is close to us and its door is made of red wood.',
      ],
      [
        2,
        'ذٰلِكَ الْبَيْتُ بَعِيدٌ عَنَّا وَبَابُهُ مِنَ الْخَشَبِ الْأَحْمَرِ.',
        'That house is far from us and its door is made of red wood.',
      ],
      [
        1,
        'هٰذِهِ السَّفِينَةُ تَنْتَظِرُ الرُّكَّابَ عِنْدَ الرَّصِيفِ أَمَامَنَا.',
        'This ship waits for passengers at the quay in front of us.',
      ],
      [
        3,
        'تِلْكَ السَّفِينَةُ تَنْتَظِرُ الرُّكَّابَ عَلَى الضِّفَّةِ الْأُخْرَى.',
        'That ship waits for passengers on the other bank.',
      ],
      [
        0,
        'هٰذَا الْجِسْرُ يَمُرُّ فَوْقَ الْمَاءِ بِجَانِبِ الْمَرْسَى.',
        'This bridge crosses the water beside the mooring.',
      ],
      [
        3,
        'تِلْكَ الشَّجَرَةُ تُغَطِّي نِصْفَ السَّقْفِ عَلَى الضِّفَّةِ الْبَعِيدَةِ.',
        'That tree covers half the roof on the far bank.',
      ],
    ],
    sort: [
      [1, 'هٰذِهِ النَّافِذَةُ تُطِلُّ عَلَيْنَا.', 'This window overlooks us.'],
      [2, 'ذٰلِكَ الْقَارِبُ يَحْمِلُ الْخَشَبَ.', 'That boat carries wood.'],
      [0, 'هٰذَا الْمِجْدَافُ لِلْقَارِبِ الصَّغِيرِ.', 'This oar is for the small boat.'],
      [3, 'تِلْكَ الْقَرْيَةُ خَلْفَ الْجَبَلِ.', 'That village is behind the mountain.'],
      [0, 'هٰذَا الْحَبْلُ قَصِيرٌ جِدًّا.', 'This rope is very short.'],
      [1, 'هٰذِهِ الْخَرِيطَةُ مِنْ وَرَقٍ.', 'This map is made of paper.'],
      [3, 'تِلْكَ الْمَدْرَسَةُ قُرْبَ الْمَاءِ.', 'That school is near the water.'],
      [2, 'ذٰلِكَ الْمَسْجِدُ عِنْدَ السُّوقِ.', 'That mosque is by the market.'],
    ],
    ink: [
      [
        'This house has a small door overlooking the river.',
        'لِهٰذَا الْبَيْتِ بَابٌ صَغِيرٌ يُطِلُّ عَلَى النَّهْرِ.',
        'لِتِلْكَ',
      ],
      [
        'That ship carries the passengers to the old port.',
        'تَحْمِلُ تِلْكَ السَّفِينَةُ الرُّكَّابَ إِلَى الْمِينَاءِ الْقَدِيمِ.',
        'ذٰلِكَ',
      ],
      [
        'I drew this map on a sheet of white paper.',
        'رَسَمْتُ هٰذِهِ الْخَرِيطَةَ عَلَى وَرَقَةٍ بَيْضَاءَ.',
        'هٰذَا',
      ],
      [
        'We crossed that long bridge on foot this morning.',
        'عَبَرْنَا ذٰلِكَ الْجِسْرَ الطَّوِيلَ مَشْيًا عَلَى الْأَقْدَامِ هٰذَا الصَّبَاحَ.',
        'تِلْكَ',
      ],
      [
        'This oar is longer than the oar in my brother’s boat.',
        'هٰذَا الْمِجْدَافُ أَطْوَلُ مِنَ الْمِجْدَافِ فِي قَارِبِ أَخِي.',
        'هٰذِهِ',
      ],
      [
        'We rested under that large tree after the journey ended.',
        'اِسْتَرَحْنَا تَحْتَ تِلْكَ الشَّجَرَةِ الْكَبِيرَةِ بَعْدَ انْتِهَاءِ الرِّحْلَةِ.',
        'هٰذِهِ',
      ],
    ],
    note: [
      'وَقَفْتُ مَعَ أُمِّي عَلَى ضِفَّةِ النَّهْرِ فَأَشَارَتْ إِلَى بَيْتِنَا وَقَالَتْ إِنَّنَا نَسْكُنُ فِي ذٰلِكَ الْبَيْتِ. عَبَرْنَا النَّهْرَ فِي قَارِبٍ صَغِيرٍ وَصَعِدْنَا الدَّرَجَ إِلَى الْبَابِ. عِنْدَئِذٍ سَأَلَنِي صَاحِبُ الْقَارِبِ عَنْ بَيْتِنَا فَقُلْتُ إِنَّنَا نَسْكُنُ فِي هٰذَا الْبَيْتِ. ضَحِكَ وَسَأَلَنِي مَتَى انْتَقَلْنَا مِنْ بَيْتٍ إِلَى بَيْتٍ وَنَحْنُ فِي الْقَارِبِ.',
      'On the riverbank Mother pointed to our home and said we lived in that house. We crossed in a small boat and climbed the steps to the door. When the boatman asked me about our home I said we lived in this house. He laughed and asked when we had moved house while in his boat.',
      'What changed on the crossing?',
      'How far away the house was',
      'Who owned the house',
      'Which house they lived in',
      'Where was the speaker standing the second time?',
    ],
  },
];
