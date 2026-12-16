// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-041',
    title: 'Eleven and twelve',
    brief:
      'The reading hall has seats for twelve boys and twelve girls. Two teachers count heads at the door. The pupil who swapped yesterday’s number labels reaches for them again. Dima stops him.',
    ask: 'How are eleven and twelve different from yesterday’s numbers?',
    options: [
      'Both parts match the gender of the thing counted',
      'Only the first part changes',
      'The number goes after a plural',
    ],
    why: 'For eleven and twelve, both parts match the gender of the counted noun. The noun after them is singular and accusative. Watch the first part of twelve. It changes like a dual when you use the number as an object.',
    tip: 'Compare eleven boys with eleven girls. For twelve, the starting part can mean two on its own. The last two letters of that part can change with the sentence.',
    question: 'Which count does the line give? Look at both parts of the number.',
    bins: ['Eleven', 'Twelve'],
    finish:
      'The last two guests take their places. A girl calls out that there are still only eleven books on her side. One boy quietly slides the extra book across.',
    example: [
      [
        0,
        'فِي الصَّفِّ الْأَوَّلِ أَحَدَ عَشَرَ طَالِبًا يَنْتَظِرُونَ الْمُعَلِّمَ.',
        'In the front row eleven male pupils are waiting for the teacher.',
      ],
      [
        0,
        'فِي الصَّفِّ الثَّانِي إِحْدَى عَشْرَةَ طَالِبَةً يَنْتَظِرْنَ الْمُعَلِّمَةَ.',
        'In the second row eleven female pupils are waiting for the teacher.',
      ],
      [
        1,
        'عِنْدَ الْبَابِ اثْنَا عَشَرَ كِتَابًا لِطُلَّابِ الصَّفِّ الْأَوَّلِ.',
        'By the door are twelve books for the pupils in the front row.',
      ],
      [
        1,
        'عَلَى الْمَكْتَبِ اثْنَتَا عَشْرَةَ وَرَقَةً لِطَالِبَاتِ الصَّفِّ الثَّانِي.',
        'On the desk are twelve sheets for the girls in the second row.',
      ],
      [
        1,
        'حَمَلْتُ اثْنَيْ عَشَرَ كِتَابًا مِنَ الْبَابِ إِلَى مَكَانِي.',
        'I carried twelve books from the door to my place.',
      ],
      [
        1,
        'وَزَّعَتْ أُخْتِي اثْنَتَيْ عَشْرَةَ وَرَقَةً عَلَى زَمِيلَاتِهَا.',
        'My sister handed out twelve sheets to her classmates.',
      ],
    ],
    sort: [
      [1, 'قَرَأْتُ اثْنَتَيْ عَشْرَةَ صَفْحَةً.', 'I read twelve pages.'],
      [0, 'بَقِيَ أَحَدَ عَشَرَ مَقْعَدًا.', 'Eleven seats remained.'],
      [1, 'فِي الْعُلْبَةِ اثْنَا عَشَرَ قَلَمًا.', 'There are twelve pens in the box.'],
      [0, 'كَتَبْتُ إِحْدَى عَشْرَةَ جُمْلَةً.', 'I wrote eleven sentences.'],
      [0, 'عَدَدْنَا أَحَدَ عَشَرَ بَابًا.', 'We counted eleven doors.'],
      [1, 'فِي الْقَاعَةِ اثْنَتَا عَشْرَةَ نَافِذَةً.', 'The hall has twelve windows.'],
      [0, 'حَضَرَتْ إِحْدَى عَشْرَةَ طَالِبَةً.', 'Eleven female pupils came.'],
      [1, 'اِشْتَرَيْتُ اثْنَيْ عَشَرَ دَفْتَرًا.', 'I bought twelve notebooks.'],
    ],
    ink: [
      [
        'There are eleven books about the sea on the first shelf.',
        'عَلَى الرَّفِّ الْأَوَّلِ أَحَدَ عَشَرَ كِتَابًا عَنِ الْبَحْرِ.',
        'إِحْدَى',
      ],
      [
        'I read eleven pages from the book before breakfast.',
        'قَرَأْتُ إِحْدَى عَشْرَةَ صَفْحَةً مِنَ الْكِتَابِ قَبْلَ الْفَطُورِ.',
        'عَشَرَ',
      ],
      [
        'On the desk are twelve pens of different colours.',
        'عَلَى الْمَكْتَبِ اثْنَا عَشَرَ قَلَمًا مِنْ أَلْوَانٍ مُخْتَلِفَةٍ.',
        'اثْنَيْ',
      ],
      [
        'My brother carried twelve chairs to the reading room.',
        'حَمَلَ أَخِي اثْنَيْ عَشَرَ كُرْسِيًّا إِلَى قَاعَةِ الْقِرَاءَةِ.',
        'اثْنَا',
      ],
      [
        'In this room there are twelve windows overlooking the garden.',
        'فِي هٰذِهِ الْقَاعَةِ اثْنَتَا عَشْرَةَ نَافِذَةً تُطِلُّ عَلَى الْحَدِيقَةِ.',
        'اثْنَتَيْ',
      ],
      [
        'The teacher handed out twelve sheets to the girls in the morning.',
        'وَزَّعَتِ الْمُعَلِّمَةُ اثْنَتَيْ عَشْرَةَ وَرَقَةً عَلَى الطَّالِبَاتِ صَبَاحًا.',
        'اثْنَتَا',
      ],
    ],
    note: [
      'دَخَلَتِ الْقَاعَةَ اثْنَتَا عَشْرَةَ طَالِبَةً وَجَلَسَتْ كُلُّ وَاحِدَةٍ مِنْهُنَّ فِي مَكَانِهَا. فَتَحَتِ الْمُعَلِّمَةُ صُنْدُوقَ الْكُتُبِ فَوَجَدَتْ فِيهِ أَحَدَ عَشَرَ كِتَابًا فَقَطْ. بَحَثَتْ عَنِ الْكِتَابِ النَّاقِصِ تَحْتَ الْمَكْتَبِ. رَفَعَتْ طَالِبَةٌ يَدَهَا وَأَخْرَجَتْ مِنْ حَقِيبَتِهَا كِتَابًا قَدْ أَخَذَتْهُ أَمْسِ لِتُصْلِحَ غِلَافَهُ. فَتَحَتِ الطَّالِبَاتُ كُتُبَهُنَّ مَعًا وَبَدَأَتِ الْقِرَاءَةُ.',
      'Twelve girls took their places in the hall. The teacher found only eleven books in the box and looked under her desk for the missing one. A pupil put up her hand. She had the book in her bag because she had taken it yesterday to mend the cover. The girls opened their books together and reading began.',
      'Did anyone have to share a book?',
      'No, the repaired book made twelve',
      'Yes, because one girl had no book',
      'Yes, because two books were missing',
      'Count the one outside the box as well.',
    ],
  },
];
