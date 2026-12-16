// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-045',
    title: 'What follows the number',
    brief:
      'The last word has been torn off each line of a shop list. The buyer remembers the item in every line. She only needs the right ending.',
    ask: 'What happens after the numbers on this list?',
    options: [
      'The form of the counted noun depends on the number',
      'The counted noun is always plural',
      'The counted noun always ends in a',
    ],
    why: 'After three to ten, expect a plural in the genitive. After eleven through ninety-nine, expect a singular in the accusative. A whole hundred or thousand takes a singular in the genitive. For larger mixed counts, look at how they end.',
    tip: 'Compare the ends of the three lines about pens. Look at both number and case. The line about a hundred has one noun form even though the count is high.',
    question: 'Sort the noun immediately after the count. Which form did the buyer need?',
    bins: ['Plural genitive', 'Singular accusative', 'Singular genitive'],
    finish:
      'The buyer folds the paper along its old crease. Next time she will leave room on the right and the left. The last word matters as much as the first.',
    example: [
      [
        0,
        'طَلَبْتُ خَمْسَةَ أَقْلَامٍ مِنْ صَاحِبِ الدُّكَّانِ عِنْدَ الظُّهْرِ.',
        'I asked the shopkeeper for five pens at noon.',
      ],
      [
        1,
        'طَلَبْتُ خَمْسَةَ عَشَرَ قَلَمًا لِطُلَّابِ الصَّفِّ الْأَوَّلِ.',
        'I asked for fifteen pens for the first class.',
      ],
      [
        2,
        'طَلَبْتُ مِائَةَ قَلَمٍ لِطُلَّابِ الْمَدْرَسَةِ فِي بِدَايَةِ الْعَامِ.',
        'I asked for a hundred pens for the pupils at the start of the year.',
      ],
      [
        0,
        'وَصَلَتْ إِلَى الْمَكْتَبَةِ سَبْعُ نُسَخٍ مِنَ الْكِتَابِ الْجَدِيدِ.',
        'Seven copies of the new book reached the library.',
      ],
      [
        1,
        'وَصَلَتْ إِلَى الْمَكْتَبَةِ سَبْعٌ وَعِشْرُونَ نُسْخَةً مِنَ الْمَجَلَّةِ.',
        'Twenty-seven copies of the magazine reached the library.',
      ],
      [
        2,
        'طَبَعْنَا فِي ذٰلِكَ الْيَوْمِ أَلْفَ نُسْخَةٍ مِنْ خَرِيطَةِ الْوَادِي.',
        'That day we printed a thousand copies of the valley map.',
      ],
    ],
    sort: [
      [2, 'عِنْدَنَا مِائَةُ كِتَابٍ مُصَوَّرٍ.', 'We have a hundred illustrated books.'],
      [1, 'قَرَأْتُ أَحَدَ عَشَرَ كِتَابًا.', 'I read eleven books.'],
      [0, 'حَمَلْتُ ثَلَاثَةَ كُتُبٍ مَعِي.', 'I took three books with me.'],
      [0, 'وَزَّعْتُ عَشْرَ وَرَقَاتٍ الْيَوْمَ.', 'I handed out ten sheets today.'],
      [
        2,
        'اِشْتَرَيْنَا أَلْفَ وَرَقَةٍ لِلْمَطْبَعَةِ.',
        'We bought a thousand sheets for the press.',
      ],
      [1, 'بَقِيَتْ خَمْسُونَ وَرَقَةً فَقَطْ.', 'Only fifty sheets remained.'],
      [1, 'بِعْنَا مِائَةً وَعِشْرِينَ دَفْتَرًا.', 'We sold a hundred and twenty notebooks.'],
      [0, 'وَجَدْتُ مِائَةً وَثَلَاثَةَ دَفَاتِرَ.', 'I found a hundred and three notebooks.'],
    ],
    ink: [
      [
        'I bought seven pens from the shop opposite the school.',
        'اِشْتَرَيْتُ سَبْعَةَ أَقْلَامٍ مِنَ الدُّكَّانِ الْمُقَابِلِ لِلْمَدْرَسَةِ.',
        'قَلَمًا',
      ],
      [
        'The shopkeeper sold seventeen pens during the first hour.',
        'بَاعَ صَاحِبُ الدُّكَّانِ سَبْعَةَ عَشَرَ قَلَمًا فِي السَّاعَةِ الْأُولَى.',
        'أَقْلَامٍ',
      ],
      [
        'There are a hundred pens in the big box under the table.',
        'فِي الصُّنْدُوقِ الْكَبِيرِ تَحْتَ الطَّاوِلَةِ مِائَةُ قَلَمٍ.',
        'قَلَمًا',
      ],
      [
        'We printed a thousand copies of the book at the village press.',
        'طَبَعْنَا أَلْفَ نُسْخَةٍ مِنَ الْكِتَابِ فِي مَطْبَعَةِ الْقَرْيَةِ.',
        'نُسَخٍ',
      ],
      [
        'I sent nine copies of the magazine to my friends.',
        'أَرْسَلْتُ تِسْعَ نُسَخٍ مِنَ الْمَجَلَّةِ إِلَى أَصْدِقَائِي.',
        'نُسْخَةً',
      ],
      [
        'There are twenty-three sheets of white paper in the drawer.',
        'فِي الدُّرْجِ ثَلَاثٌ وَعِشْرُونَ وَرَقَةً مِنَ الْوَرَقِ الْأَبْيَضِ.',
        'وَرَقَاتٍ',
      ],
    ],
    note: [
      'سَقَطَ الْحِبْرُ عَلَى الْعَدَدِ الَّذِي كَتَبَتْهُ أُمِّي قَبْلَ كَلِمَةِ أَقْلَامٍ. كُنْتُ أَعْرِفُ أَنَّهَا تَطْلُبُ فِي كُلِّ مَرَّةٍ إِمَّا خَمْسَةَ أَقْلَامٍ وَإِمَّا خَمْسَةَ عَشَرَ قَلَمًا وَإِمَّا مِائَةَ قَلَمٍ. أَعَدْتُ قِرَاءَةَ الْكَلِمَةِ الَّتِي لَمْ يُصِبْهَا الْحِبْرُ. دَفَعْتُ ثَمَنَ الْأَقْلَامِ وَعُدْتُ إِلَى الْبَيْتِ. فَوَجَدْتُ أُمِّي قَدْ وَضَعَتْ خَمْسَةَ دَفَاتِرَ عَلَى الطَّاوِلَةِ وَهِيَ تَنْتَظِرُنِي.',
      'Ink spilled on the number Mother had written before the plural for pens. I knew she always ordered five, fifteen or a hundred. I read the surviving word again, paid and went home. Mother had five notebooks ready on the table and was waiting for me.',
      'Which order fits the surviving plural?',
      'Five pens',
      'Fifteen pens',
      'A hundred pens',
      'Only one of her three usual counts needs a plural.',
    ],
  },
];
