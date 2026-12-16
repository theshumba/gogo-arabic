// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-085',
    title: 'A sentence with no is',
    brief:
      'The house agent has written a whole sentence in two words. Her apprentice adds one small piece to be helpful. Now it sounds as if she has only given the house a label.',
    ask: 'Where has the present “is” gone?',
    options: [
      'A subject and a description can be a sentence on their own',
      'It has moved inside the noun',
      'It needs to go at the end',
    ],
    why: 'Al-baytu kabīrun means “The house is big”. Al-baytu l-kabīru is “the big house”. In these pairs the describing word with “the” belongs to the name. The indefinite word gives news about a known subject. Other sentences can work differently.',
    tip: 'Look at both words. Notice whether the second one also has “the” at the start.',
    question: 'Can this stand alone as the agent’s statement?',
    bins: ['A complete statement', 'A label for something'],
    finish:
      'The apprentice copies two words onto the back of a house plan. “The courtyard is wide.” Inside the square he draws a table long enough for everybody.',
    example: [
      [0, 'الْبَيْتُ وَاسِعٌ.', 'The house is spacious.'],
      [1, 'الْبَيْتُ الْوَاسِعُ', 'The spacious house'],
      [0, 'الْحَدِيقَةُ خَضْرَاءُ.', 'The garden is green.'],
      [1, 'الْحَدِيقَةُ الْخَضْرَاءُ', 'The green garden'],
      [
        1,
        'الْغُرْفَةُ الصَّغِيرَةُ الْمُطِلَّةُ عَلَى سَاحَةِ الْبَيْتِ الْقَدِيمِ',
        'The small room overlooking the courtyard of the old house',
      ],
      [
        0,
        'الْغُرْفَةُ الصَّغِيرَةُ الْمُطِلَّةُ عَلَى سَاحَةِ الْبَيْتِ الْقَدِيمِ فَارِغَةٌ.',
        'The small room overlooking the courtyard of the old house is empty.',
      ],
      [
        1,
        'الْبَابُ الْخَشَبِيُّ الْكَبِيرُ الْمُؤَدِّي إِلَى الْحَدِيقَةِ الْخَلْفِيَّةِ',
        'The large wooden door leading to the back garden',
      ],
      [
        0,
        'الْبَابُ الْخَشَبِيُّ الْكَبِيرُ الْمُؤَدِّي إِلَى الْحَدِيقَةِ الْخَلْفِيَّةِ مَفْتُوحٌ.',
        'The large wooden door leading to the back garden is open.',
      ],
      [
        0,
        'الْمَطْبَخُ الْمُطِلُّ عَلَى الْحَدِيقَةِ وَاسِعٌ.',
        'The kitchen overlooking the garden is spacious.',
      ],
      [1, 'الْمَطْبَخُ الْمُطِلُّ عَلَى الْحَدِيقَةِ', 'The kitchen overlooking the garden'],
    ],
    sort: [
      [1, 'الْمَطْبَخُ الْكَبِيرُ', 'The large kitchen'],
      [0, 'النَّافِذَةُ الصَّغِيرَةُ مَفْتُوحَةٌ', 'The little window is open.'],
      [0, 'السَّاحَةُ الْخَلْفِيَّةُ وَاسِعَةٌ', 'The back courtyard is spacious.'],
      [1, 'الْجِدَارُ الْأَبْيَضُ الطَّوِيلُ', 'The long white wall'],
      [1, 'الْحَدِيقَةُ الْجَمِيلَةُ الْهَادِئَةُ', 'The beautiful quiet garden'],
      [0, 'الْبَيْتُ الْجَدِيدُ قَرِيبٌ', 'The new house is nearby.'],
      [1, 'السَّقْفُ الْخَشَبِيُّ الْقَدِيمُ', 'The old wooden roof'],
      [0, 'الْغُرْفَةُ الْكَبِيرَةُ مُشْمِسَةٌ', 'The large room is sunny.'],
    ],
    ink: [
      [
        'The large wooden door at the entrance to the house is closed.',
        'الْبَابُ الْخَشَبِيُّ الْكَبِيرُ عِنْدَ مَدْخَلِ الْبَيْتِ مُغْلَقٌ.',
        'الْمُغْلَقُ',
      ],
      [
        'The little garden behind the old kitchen is very beautiful in spring.',
        'الْحَدِيقَةُ الصَّغِيرَةُ خَلْفَ الْمَطْبَخِ الْقَدِيمِ جَمِيلَةٌ جِدًّا فِي الرَّبِيعِ.',
        'الْجَمِيلَةُ',
      ],
      [
        'The new house near the school is very spacious.',
        'الْبَيْتُ الْجَدِيدُ الْقَرِيبُ مِنَ الْمَدْرَسَةِ وَاسِعٌ جِدًّا.',
        'الْوَاسِعُ',
      ],
      [
        'The little window in the children’s room is open this morning.',
        'النَّافِذَةُ الصَّغِيرَةُ فِي غُرْفَةِ الْأَطْفَالِ مَفْتُوحَةٌ هٰذَا الصَّبَاحَ.',
        'الْمَفْتُوحَةُ',
      ],
      [
        'The long wall beside the big garden is white.',
        'الْجِدَارُ الطَّوِيلُ بِجَانِبِ الْحَدِيقَةِ الْكَبِيرَةِ أَبْيَضُ.',
        'الْأَبْيَضُ',
      ],
      [
        'The old kitchen overlooking the courtyard is very small indeed.',
        'الْمَطْبَخُ الْقَدِيمُ الْمُطِلُّ عَلَى السَّاحَةِ صَغِيرٌ جِدًّا.',
        'الصَّغِيرُ',
      ],
    ],
    note: [
      'سَأَلَتْ أُسْرَةٌ عَنْ بَيْتٍ قَرِيبٍ مِنَ الْمَدْرَسَةِ. أَرَادُوا أَنْ يَعْرِفُوا هَلْ تَتَّسِعُ السَّاحَةُ لِطَاوِلَةٍ طَوِيلَةٍ يَجْلِسُ حَوْلَهَا الْجَدُّ وَالْجَدَّةُ وَالْأَحْفَادُ السِّتَّةُ. كَتَبَتْ صَاحِبَةُ الْبَيْتِ فِي جَوَابِهَا «السَّاحَةُ وَاسِعَةٌ». نَقَلَ الْفَتَى الْجَوَابَ إِلَى وَرَقَةٍ نَظِيفَةٍ وَزَادَ حَرْفَيْنِ فَصَارَتِ الْعِبَارَةُ «السَّاحَةُ الْوَاسِعَةُ». قَرَأَتِ الْجَدَّةُ مَا كَتَبَ الْفَتَى وَانْتَظَرَتْ بَقِيَّةَ الْجُمْلَةِ. قَلَبَتِ الْوَرَقَةَ فَلَمْ تَجِدْ عَلَى ظَهْرِهَا شَيْئًا.',
      'A family asked about a house near the school. They wanted to know if the courtyard would fit a long table for the grandparents and six grandchildren. The owner wrote in reply, “The courtyard is spacious.” The apprentice copied her reply onto a clean sheet and added two letters. Now it read “The spacious courtyard”. Grandmother read what he had written and waited for the rest of the sentence. She turned over the paper and found nothing on the back.',
      'Why did Grandmother turn the paper over?',
      'The boy’s version seemed to need another word.',
      'She had received two plans for different houses.',
      'She was looking for the school timetable.',
      'Compare the owner’s reply with the label that arrived.',
    ],
  },
  {
    id: 'PAT-086',
    title: 'There is, there is not',
    brief:
      'A shopkeeper is counting the things on her shelves while a little boy copies a shopping list. The boy is delighted to see the word for honey. Has he read far enough?',
    ask: 'How do these notes tell us a shelf is empty?',
    options: [
      'A negative word goes with the expression of presence',
      'A different shelf number',
      'The product is named twice',
    ],
    why: 'Fī and hunāka can introduce something that is there. Yūjadu also means there is. Lā yūjadu or laysa hunāka tells you something is absent. The form can change to match a feminine noun. Read the words before the item.',
    tip: 'Find a tiny lā or a longer laysa or laysat before deciding what the customer can buy.',
    question: 'What does the note say about the named item?',
    bins: ['In stock', 'Missing'],
    finish:
      'The boy returns with his empty jar. At home his aunt points to the line below honey. Tomorrow she’ll bring a loaf and they’ll try the shop’s new date syrup together.',
    example: [
      [
        0,
        'فِي الدُّكَّانِ كِيسٌ كَبِيرٌ مِنَ الدَّقِيقِ الْأَسْمَرِ.',
        'There is a large bag of brown flour in the shop.',
      ],
      [
        1,
        'لَيْسَ فِي الدُّكَّانِ كِيسٌ وَاحِدٌ مِنَ الدَّقِيقِ الْأَبْيَضِ.',
        'There is not a single bag of white flour in the shop.',
      ],
      [
        0,
        'هُنَاكَ جَرَّةُ عَسَلٍ صَغِيرَةٌ عَلَى الرَّفِّ الْأَعْلَى.',
        'There is a small jar of honey on the top shelf.',
      ],
      [
        1,
        'لَيْسَ هُنَاكَ عَسَلٌ فِي الْجَرَّةِ الصَّغِيرَةِ عَلَى الرَّفِّ.',
        'There is no honey in the small jar on the shelf.',
      ],
      [
        1,
        'لَا تُوجَدُ زُجَاجَةُ زَيْتٍ وَاحِدَةٌ فِي الْمَخْزَنِ الْخَلْفِيِّ.',
        'There is not a single bottle of oil in the back store.',
      ],
      [
        0,
        'يُوجَدُ زَيْتٌ جَدِيدٌ فِي التَّنَكَةِ الْكَبِيرَةِ تَحْتَ الطَّاوِلَةِ.',
        'There is fresh oil in the big tin under the table.',
      ],
    ],
    sort: [
      [1, 'لَا يُوجَدُ مِلْحٌ فِي الْكِيسِ.', 'There is no salt in the bag.'],
      [0, 'فِي السَّلَّةِ خَمْسُ تَمَرَاتٍ.', 'There are five dates in the basket.'],
      [0, 'تُوجَدُ تَفَّاحَةٌ حَمْرَاءُ هُنَا.', 'There is a red apple here.'],
      [1, 'لَيْسَ هُنَاكَ أَرُزٌّ الْيَوْمَ.', 'There is no rice today.'],
      [
        1,
        'لَيْسَتْ فِي الصُّنْدُوقِ تَفَّاحَةٌ وَاحِدَةٌ.',
        'There isn’t a single apple in the box.',
      ],
      [0, 'هُنَاكَ دِبْسٌ عَلَى الرَّفِّ.', 'There is syrup on the shelf.'],
      [1, 'لَا تُوجَدُ تَمَرَاتٌ هُنَا.', 'There are no dates here.'],
      [0, 'يُوجَدُ عَدَسٌ فِي الْمَخْزَنِ.', 'There are lentils in the store.'],
    ],
    ink: [
      [
        'There is a small jar of honey on the upper shelf.',
        'تُوجَدُ جَرَّةُ عَسَلٍ صَغِيرَةٌ عَلَى الرَّفِّ الْأَعْلَى.',
        'لَا',
      ],
      [
        'There is no salt in the big bag under the table.',
        'لَا يُوجَدُ مِلْحٌ فِي الْكِيسِ الْكَبِيرِ تَحْتَ الطَّاوِلَةِ.',
        'تُوجَدُ',
      ],
      [
        'There is a fresh apple in the little basket.',
        'تُوجَدُ تَفَّاحَةٌ طَازَجَةٌ فِي السَّلَّةِ الصَّغِيرَةِ.',
        'يُوجَدُ',
      ],
      [
        'There is no oil in the old bottle on the shelf.',
        'لَيْسَ هُنَاكَ زَيْتٌ فِي الزُّجَاجَةِ الْقَدِيمَةِ عَلَى الرَّفِّ.',
        'لَيْسَتْ',
      ],
      [
        'There are three bags of flour in the shop today.',
        'فِي الدُّكَّانِ ثَلَاثَةُ أَكْيَاسٍ مِنَ الدَّقِيقِ الْيَوْمَ.',
        'ثَلَاثُ',
      ],
      [
        'There is no milk in the big jug this morning.',
        'لَا يُوجَدُ حَلِيبٌ فِي الْإِبْرِيقِ الْكَبِيرِ هٰذَا الصَّبَاحَ.',
        'هُنَاكَ',
      ],
    ],
    note: [
      'ذَهَبَ الصَّبِيُّ إِلَى الدُّكَّانِ وَمَعَهُ جَرَّةٌ فَارِغَةٌ. رَأَى عَلَى الْبَابِ قَائِمَةً طَوِيلَةً. وَضَعَ إِصْبَعَهُ عَلَى كَلِمَةِ «عَسَلٌ» وَدَخَلَ فَرِحًا. نَظَرَتْ صَاحِبَةُ الدُّكَّانِ إِلَى الْجَرَّةِ وَطَلَبَتْ مِنْهُ أَنْ يَقْرَأَ السَّطْرَ كُلَّهُ. خَرَجَ وَقَرَأَ «لَا يُوجَدُ عَسَلٌ الْيَوْمَ». وَتَحْتَ هٰذَا السَّطْرِ قَرَأَ «يُوجَدُ دِبْسُ تَمْرٍ جَدِيدٌ». كَتَبَ الْجُمْلَتَيْنِ لِخَالَتِهِ وَعَادَ يَحْمِلُ جَرَّتَهُ الْفَارِغَةَ.',
      'A boy went to the shop with an empty jar. He saw a long list on the door. He put his finger on the word “honey” and went in happily. The shopkeeper looked at the jar and asked him to read the whole line. He went outside and read “There is no honey today”. Under that he read “There is fresh date syrup”. He wrote both lines down for his aunt and went home carrying his empty jar.',
      'What could his aunt buy from the shop on this visit?',
      'Fresh date syrup',
      'Honey in a smaller jar',
      'A mixture of honey and dates',
      'Read each whole line before naming an item.',
    ],
  },
];
