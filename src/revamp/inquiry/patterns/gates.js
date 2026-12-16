// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-057',
    title: 'Did not',
    brief:
      'The night watchman has handed in a list of jobs he did and jobs he did not do. One clerk sees what looks like a present tense and tries to put half the list in today’s file.',
    ask: 'What follows the word that makes the action negative in the past?',
    options: [
      'A present stem with a changed ending',
      'A past verb exactly as before',
      'Only a person’s name',
    ],
    why: 'Lam takes the present stem in the jussive and makes a negative statement about the past. On a regular verb here the final short vowel disappears. The whole clause says something did not happen. Time in the rest of the line confirms it.',
    tip: 'Look for the two letters of lam before a verb that starts with a present prefix. Then check the little circle on its last consonant.',
    question: 'Which column of the night report should this line go into?',
    bins: ['It happened', 'It did not happen'],
    finish:
      'The clerk puts every slip back in the same file. Now he knows why the watchman was still holding the keys when he came off duty.',
    example: [
      [
        0,
        'فَتَحْتُ بَابَ السُّوقِ الْكَبِيرَ قَبْلَ طُلُوعِ الشَّمْسِ الْيَوْمَ.',
        'I opened the big market gate before sunrise today.',
      ],
      [
        1,
        'لَمْ أَفْتَحْ بَابَ السُّوقِ الْكَبِيرَ قَبْلَ طُلُوعِ الشَّمْسِ الْيَوْمَ.',
        'I did not open the big market gate before sunrise today.',
      ],
      [
        0,
        'سَمِعَ زَمِيلِي صَوْتَ الْجَرَسِ فِي آخِرِ اللَّيْلِ.',
        'My colleague heard the bell near the end of the night.',
      ],
      [
        1,
        'لَمْ يَسْمَعْ زَمِيلِي صَوْتَ الْجَرَسِ فِي آخِرِ اللَّيْلِ.',
        'My colleague did not hear the bell near the end of the night.',
      ],
      [
        0,
        'وَصَلَتْ عَرَبَةُ الْبَرِيدِ إِلَى الْمَدِينَةِ فِي مَوْعِدِهَا.',
        'The post cart reached the city on time.',
      ],
      [
        1,
        'لَمْ تَصِلْ عَرَبَةُ الْبَرِيدِ إِلَى الْمَدِينَةِ فِي مَوْعِدِهَا.',
        'The post cart did not reach the city on time.',
      ],
    ],
    sort: [
      [1, 'لَمْ نَسْمَعْ صَوْتَ الْعَرَبَةِ.', 'We did not hear the cart.'],
      [0, 'سَجَّلْتُ أَسْمَاءَ الزَّائِرِينَ.', 'I recorded the visitors’ names.'],
      [1, 'لَمْ يَطْلُبْ أَحَدٌ الْمِفْتَاحَ.', 'Nobody asked for the key.'],
      [1, 'لَمْ أَتْرُكْ مَكَانِي لَيْلًا.', 'I did not leave my post at night.'],
      [0, 'أَغْلَقْنَا بَابَ الْحَدِيقَةِ.', 'We shut the garden gate.'],
      [0, 'حَضَرَ الْحَارِسُ عِنْدَ الْفَجْرِ.', 'The guard came at dawn.'],
      [1, 'لَمْ يَكْتُبْ أَخِي التَّقْرِيرَ.', 'My brother did not write the report.'],
      [0, 'سَمِعْنَا نِدَاءَ الْبَائِعِ.', 'We heard the seller’s call.'],
    ],
    ink: [
      [
        'I did not open the small gate before sunrise.',
        'لَمْ أَفْتَحْ الْبَابَ الصَّغِيرَ قَبْلَ طُلُوعِ الشَّمْسِ.',
        'أَفْتَحُ',
      ],
      [
        'We heard the sound of the post cart at dawn this morning.',
        'سَمِعْنَا صَوْتَ عَرَبَةِ الْبَرِيدِ عِنْدَ الْفَجْرِ هٰذَا الصَّبَاحَ.',
        'لَمْ',
      ],
      [
        'The night guard did not ask for the key to the grain store.',
        'لَمْ يَطْلُبْ حَارِسُ اللَّيْلِ مِفْتَاحَ مَخْزَنِ الْقَمْحِ.',
        'يَطْلُبُ',
      ],
      [
        'My colleague did not write the names in the new ledger.',
        'لَمْ يَكْتُبْ زَمِيلِي الْأَسْمَاءَ فِي الدَّفْتَرِ الْجَدِيدِ.',
        'يَكْتُبُ',
      ],
      [
        'The post cart reached the village an hour late.',
        'وَصَلَتْ عَرَبَةُ الْبَرِيدِ إِلَى الْقَرْيَةِ مُتَأَخِّرَةً سَاعَةً.',
        'لَمْ',
      ],
      [
        'We did not leave the market before the morning guard arrived.',
        'لَمْ نَتْرُكْ السُّوقَ قَبْلَ وُصُولِ حَارِسِ الصَّبَاحِ.',
        'نَتْرُكُ',
      ],
    ],
    note: [
      'كَتَبَ حَارِسُ اللَّيْلِ فِي تَقْرِيرِهِ أَنَّهُ لَمْ يَفْتَحْ بَابَ الْمَدِينَةِ الْكَبِيرَ وَلَمْ يُسَلِّمْ مِفْتَاحَهُ لِأَحَدٍ. قَالَ سَاعِي الْبَرِيدِ إِنَّهُ دَخَلَ الْمَدِينَةَ قَبْلَ الْفَجْرِ وَوَضَعَ الرَّسَائِلَ فِي الْمَكْتَبِ. سَأَلْنَاهُ عَنِ الطَّرِيقِ الَّذِي سَلَكَهُ فَأَشَارَ إِلَى بَابٍ صَغِيرٍ خَلْفَ حَدِيقَةِ الْبَرِيدِ. كَانَ مِفْتَاحُ ذٰلِكَ الْبَابِ مَعَهُ مُنْذُ الْعَامِ الْمَاضِي.',
      'The night guard wrote that he had neither opened the big gate nor given its key to anyone. The postman said he entered town before dawn to leave letters at the office. Asked how, he pointed to a little gate behind the post office garden. He had had its key since last year.',
      'How can both accounts be true?',
      'They are about different gates',
      'The guard forgot to record a key loan',
      'The postman came after sunrise',
      'Read which particular gate the guard did not open.',
    ],
  },
];
