// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-051',
    title: 'I did, you did',
    brief:
      'There is a red thumbprint in the margin of a brand-new map. In the clerk’s transcript somebody admits making it. Look at the little mark at the very end before you decide who confessed.',
    ask: 'Which part separates “I wrote” from “you wrote”?',
    options: [
      'The vowel on the final t',
      'The first letter of the verb',
      'The word that names the object',
    ],
    why: 'The last consonant of the root goes quiet. A t with a short u means I did it. Give that t a short a to speak to one man, or a short i to speak to one woman. Cover just that vowel and the three forms look alike.',
    tip: 'Imagine the three endings in turn. The speaker owns tu. Ta faces the boy and ti faces the girl.',
    question: 'Who carried out the first action?',
    bins: ['I did', 'You did · to a boy', 'You did · to a girl'],
    finish:
      'The clerk washes his own thumb. He had been holding the inkwell while he asked everybody else where the print came from.',
    example: [
      [
        0,
        'كَتَبْتُ اسْمَ الْقَرْيَةِ فِي أَعْلَى الْخَرِيطَةِ بِحِبْرٍ أَحْمَرَ.',
        'I wrote the name of the village at the top of the map in red ink.',
      ],
      [
        1,
        'كَتَبْتَ اسْمَ الْقَرْيَةِ فِي أَعْلَى الْخَرِيطَةِ بِحِبْرٍ أَحْمَرَ.',
        'You wrote the name of the village at the top of the map in red ink. I am speaking to a boy.',
      ],
      [
        2,
        'كَتَبْتِ اسْمَ الْقَرْيَةِ فِي أَعْلَى الْخَرِيطَةِ بِحِبْرٍ أَحْمَرَ.',
        'You wrote the name of the village at the top of the map in red ink. I am speaking to a girl.',
      ],
      [
        0,
        'تَرَكْتُ أَثَرًا صَغِيرًا فِي هَامِشِ الصَّفْحَةِ بِيَدِي.',
        'I left a little mark in the margin with my hand.',
      ],
      [
        1,
        'تَرَكْتَ أَثَرًا صَغِيرًا فِي هَامِشِ الصَّفْحَةِ بِيَدِكَ.',
        'You left a little mark in the margin with your hand. I am speaking to a boy.',
      ],
      [
        2,
        'تَرَكْتِ أَثَرًا صَغِيرًا فِي هَامِشِ الصَّفْحَةِ بِيَدِكِ.',
        'You left a little mark in the margin with your hand. I am speaking to a girl.',
      ],
    ],
    sort: [
      [2, 'رَسَمْتِ جِسْرًا عِنْدَ الْقَرْيَةِ.', 'You drew a bridge by the village. To a girl.'],
      [0, 'رَسَمْتُ نَهْرًا بَيْنَ الْجَبَلَيْنِ.', 'I drew a river between the mountains.'],
      [1, 'رَسَمْتَ طَرِيقًا إِلَى الْمِينَاءِ.', 'You drew a road to the port. To a boy.'],
      [1, 'فَتَحْتَ زُجَاجَةَ الْحِبْرِ.', 'You opened the ink bottle. To a boy.'],
      [2, 'فَتَحْتِ نَافِذَةَ الْمَكْتَبِ.', 'You opened the office window. To a girl.'],
      [0, 'فَتَحْتُ بَابَ الْقَاعَةِ بَعْدَ الظُّهْرِ.', 'I opened the hall door after noon.'],
      [2, 'مَسَحْتِ طَرَفَ الْخَرِيطَةِ.', 'You wiped the edge of the map. To a girl.'],
      [0, 'مَسَحْتُ هٰذِهِ الْبُقْعَةَ صَبَاحًا.', 'I wiped this stain in the morning.'],
    ],
    ink: [
      [
        'I wrote the name of the river in blue ink yesterday.',
        'كَتَبْتُ اسْمَ النَّهْرِ بِالْحِبْرِ الْأَزْرَقِ أَمْسِ.',
        'كَتَبْتَ',
        'كَتَبْتِ',
      ],
      [
        'You wrote the name of the village at the top of the page, Zayd.',
        'كَتَبْتَ اسْمَ الْقَرْيَةِ فِي أَعْلَى الصَّفْحَةِ يَا زَيْدُ.',
        'كَتَبْتُ',
        'كَتَبْتِ',
      ],
      [
        'You drew the old bridge by the mill, Salma.',
        'رَسَمْتِ الْجِسْرَ الْقَدِيمَ بِجَانِبِ الطَّاحُونَةِ يَا سَلْمَى.',
        'رَسَمْتَ',
        'رَسَمْتُ',
      ],
      [
        'I opened the little ink bottle in the morning.',
        'فَتَحْتُ زُجَاجَةَ الْحِبْرِ الصَّغِيرَةَ فِي الصَّبَاحِ.',
        'فَتَحْتِ',
        'فَتَحْتَ',
      ],
      [
        'You wiped the little stain with a white cloth, Zayd.',
        'مَسَحْتَ الْبُقْعَةَ الصَّغِيرَةَ بِقِطْعَةِ قُمَاشٍ بَيْضَاءَ يَا زَيْدُ.',
        'مَسَحْتُ',
        'مَسَحْتِ',
      ],
      [
        'You left a red mark on the new map, Salma.',
        'تَرَكْتِ أَثَرًا أَحْمَرَ عَلَى الْخَرِيطَةِ الْجَدِيدَةِ يَا سَلْمَى.',
        'تَرَكْتَ',
        'تَرَكْتُ',
      ],
    ],
    note: [
      'سَأَلَ الْكَاتِبُ سَلْمَى هَلْ فَتَحْتِ زُجَاجَةَ الْحِبْرِ الْأَحْمَرِ؟ قَالَتْ نَعَمْ فَتَحْتُهَا وَتَرَكْتُهَا عَلَى الْمَكْتَبِ. ثُمَّ سَأَلَ زَيْدًا هَلْ حَمَلْتَ الزُّجَاجَةَ مِنْ هُنَا؟ قَالَ زَيْدٌ إِنَّهُ لَمْ يَرَهَا. نَظَرَ الْكَاتِبُ إِلَى يَدِهِ وَقَالَ لَقَدْ تَذَكَّرْتُ الْآنَ. حَمَلْتُ الزُّجَاجَةَ بِنَفْسِي وَوَضَعْتُ إِبْهَامِي عَلَى الْوَرَقِ قَبْلَ أَنْ يَجِفَّ الْحِبْرُ.',
      'The clerk asked Salma if she had opened the red ink. “Yes, I opened it and left it on the desk.” He asked Zayd if he had carried it away. Zayd had not seen it. The clerk looked at his hand and said, “Now I remember. I carried the bottle myself and put my thumb on the paper before the ink was dry.”',
      'Which action did the clerk admit to?',
      'Carrying the bottle and touching the paper',
      'Opening the bottle for Salma',
      'Wiping away the evidence',
      'Read the last two verbs in the clerk’s account.',
    ],
  },
];
