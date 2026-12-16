// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-050',
    title: 'He did, she did',
    brief:
      'A brother and sister worked at the counter together. One wrote out a receipt and the other folded it. A splash of ink has covered their names. The verb ends just outside the stain.',
    ask: 'Which ending shows that she did the work?',
    options: ['A quiet t after the last vowel', 'A long ī at the start', 'An ending with n'],
    why: 'In the regular past pattern, “he wrote” ends in a short a and “she wrote” adds a t with no vowel of its own. In connected speech you may hear a short i on the t before the next word. The writer is still she. The last long vowel of “he folded” also drops out before the t.',
    tip: 'Read the first verb all the way to its last letter. The little t can be easy to miss in front of the next word.',
    question: 'The two helpers are a brother and sister. Which one did this job?',
    bins: ['The brother', 'The sister'],
    finish:
      'The clerk tilts the page towards the window. The two names show through the ink. Now he can thank each helper for exactly what they did.',
    example: [
      [
        0,
        'كَتَبَ ثَمَنَ الْقَمْحِ عَلَى وَرَقَةٍ بَيْضَاءَ قُرْبَ الْمِيزَانِ.',
        'He wrote the price of the wheat on a white sheet near the scales.',
      ],
      [
        1,
        'كَتَبَتْ ثَمَنَ الْقَمْحِ عَلَى وَرَقَةٍ بَيْضَاءَ قُرْبَ الْمِيزَانِ.',
        'She wrote the price of the wheat on a white sheet near the scales.',
      ],
      [
        0,
        'طَوَى الْوَرَقَةَ مَرَّتَيْنِ ثُمَّ وَضَعَهَا فِي ظَرْفٍ أَزْرَقَ.',
        'He folded the paper twice and put it in a blue envelope.',
      ],
      [
        1,
        'طَوَتِ الْوَرَقَةَ مَرَّتَيْنِ ثُمَّ وَضَعَتْهَا فِي ظَرْفٍ أَزْرَقَ.',
        'She folded the paper twice and put it in a blue envelope.',
      ],
      [
        0,
        'حَمَلَ الْمِيزَانَ مِنَ الدُّكَّانِ إِلَى الْبَسْطَةِ قَبْلَ الصَّبَاحِ.',
        'He carried the scales from the shop to the stall before morning.',
      ],
      [
        1,
        'حَمَلَتِ الْمِيزَانَ مِنَ الدُّكَّانِ إِلَى الْبَسْطَةِ قَبْلَ الصَّبَاحِ.',
        'She carried the scales from the shop to the stall before morning.',
      ],
    ],
    sort: [
      [0, 'فَتَحَ بَابَ الْمَخْزَنِ مُبَكِّرًا.', 'He opened the store early.'],
      [1, 'وَزَنَتْ كِيسًا مِنَ الدَّقِيقِ.', 'She weighed a sack of flour.'],
      [0, 'حَسَبَ ثَمَنَ الْأَكْيَاسِ جَمِيعًا.', 'He worked out the price of all the sacks.'],
      [1, 'كَتَبَتِ الْمَبْلَغَ فِي الدَّفْتَرِ.', 'She wrote the sum in the ledger.'],
      [1, 'أَخَذَتْ قَلَمًا مِنَ الدُّرْجِ.', 'She took a pen from the drawer.'],
      [0, 'وَضَعَ الْوَرَقَةَ فِي الظَّرْفِ.', 'He placed the sheet in the envelope.'],
      [0, 'غَسَلَ يَدَيْهِ بَعْدَ الْعَمَلِ.', 'He washed his hands after work.'],
      [1, 'أَغْلَقَتِ الدُّكَّانَ عِنْدَ الْغُرُوبِ.', 'She shut the shop at sunset.'],
    ],
    ink: [
      [
        'He wrote the price of the wheat on the first page.',
        'كَتَبَ ثَمَنَ الْقَمْحِ عَلَى الصَّفْحَةِ الْأُولَى.',
        'كَتَبَتْ',
      ],
      [
        'She folded the sheet twice before she put it in the envelope.',
        'طَوَتِ الْوَرَقَةَ مَرَّتَيْنِ قَبْلَ أَنْ تَضَعَهَا فِي الظَّرْفِ.',
        'طَوَى',
      ],
      [
        'He carried the scales to the stall early this morning.',
        'حَمَلَ الْمِيزَانَ إِلَى الْبَسْطَةِ مُبَكِّرًا هٰذَا الصَّبَاحَ.',
        'حَمَلَتِ',
      ],
      [
        'She weighed three sacks of flour before lunch.',
        'وَزَنَتْ ثَلَاثَةَ أَكْيَاسٍ مِنَ الدَّقِيقِ قَبْلَ الْغَدَاءِ.',
        'وَزَنَ',
      ],
      [
        'He opened the door of the store with a long iron key at dawn.',
        'فَتَحَ بَابَ الْمَخْزَنِ بِمِفْتَاحٍ طَوِيلٍ مِنَ الْحَدِيدِ عِنْدَ الْفَجْرِ.',
        'فَتَحَتْ',
      ],
      [
        'She closed the big shop after the last customer left.',
        'أَغْلَقَتِ الدُّكَّانَ الْكَبِيرَ بَعْدَ خُرُوجِ آخِرِ زَبُونٍ.',
        'أَغْلَقَ',
      ],
    ],
    note: [
      'فِي صَبَاحِ الْخَمِيسِ دَخَلَ الْأَخُ وَأُخْتُهُ دُكَّانَ أَبِيهِمَا. فَتَحَ الدَّفْتَرَ وَكَتَبَ أَسْمَاءَ الزَّبَائِنِ. أَخَذَتِ الْقَلَمَ مِنْهُ وَكَتَبَتْ أَمَامَ كُلِّ اسْمٍ ثَمَنَ مَا اشْتَرَاهُ صَاحِبُهُ. عِنْدَ الظُّهْرِ سَأَلَ الْأَبُ عَمَّنْ كَتَبَ الْأَثْمَانَ لِأَنَّ أَحَدَ الزَّبَائِنِ دَفَعَ أَكْثَرَ مِمَّا عَلَيْهِ. رَاجَعَتِ الدَّفْتَرَ وَخَرَجَتْ لِتَرُدَّ إِلَى الرَّجُلِ مَا زَادَ عَلَى الثَّمَنِ.',
      'On Thursday morning a brother and sister entered their father’s shop. He opened the ledger and wrote the customers’ names. She took the pen and added the prices. At noon Father wanted to know who had written the prices because a customer had paid too much. She looked through the ledger and went out to return the extra money.',
      'Which helper took responsibility for returning the extra money?',
      'The sister, who wrote the prices',
      'The brother, who wrote the names',
      'Both helpers together',
      'Read the endings of the last two actions.',
    ],
  },
];
