// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-044',
    title: 'A hundred, a thousand',
    brief:
      'The clerk of the grain store leaves a blank space after every hundred or thousand. His new helper keeps filling the space with the plural word for sacks. Look at yesterday’s entries before changing them.',
    ask: 'What follows a full hundred or thousand here?',
    options: [
      'A single noun in the genitive',
      'A plural ending in n',
      'A second number every time',
    ],
    why: 'A whole hundred or thousand takes a singular genitive noun after it. For two hundred and two thousand these words behave like linked duals. Their final n drops away before the next noun. Some writers spell the word for a hundred with an extra alif.',
    tip: 'Compare a hundred sacks with a thousand sacks. Ignore the case ending when you find the first part of the count. The thing counted sounds exactly the same.',
    question: 'Which amount is in each entry? Count what comes after the number.',
    bins: ['100', '200', '1,000', '2,000'],
    finish:
      'The clerk fills the space with one perfectly written sack. He hands the helper a key to the store. There are rather more sacks inside.',
    example: [
      [
        0,
        'فِي الْمَخْزَنِ مِائَةُ كِيسٍ مِنَ الْقَمْحِ الْجَدِيدِ.',
        'There are a hundred sacks of new wheat in the store.',
      ],
      [
        1,
        'فِي الْمَخْزَنِ مِائَتَا كِيسٍ مِنَ الشَّعِيرِ الْجَافِّ.',
        'There are two hundred sacks of dry barley in the store.',
      ],
      [
        2,
        'سَجَّلَ الْكَاتِبُ أَلْفَ كِيسٍ مِنَ الْقَمْحِ فِي الدَّفْتَرِ.',
        'The clerk entered one thousand sacks of wheat in the ledger.',
      ],
      [
        3,
        'سَجَّلَ الْكَاتِبُ أَلْفَيْ كِيسٍ مِنَ الشَّعِيرِ فِي الدَّفْتَرِ.',
        'The clerk entered two thousand sacks of barley in the ledger.',
      ],
      [
        1,
        'دَفَعْنَا مِائَتَيْ دِرْهَمٍ لِنَقْلِ الْقَمْحِ إِلَى الْقَرْيَةِ.',
        'We paid two hundred dirhams to move the wheat to the village.',
      ],
      [
        3,
        'وَصَلَ إِلَى الْمِينَاءِ أَلْفَا صُنْدُوقٍ مِنَ التَّمْرِ.',
        'Two thousand boxes of dates arrived at the port.',
      ],
    ],
    sort: [
      [0, 'بِعْنَا مِائَةَ كِيسٍ صَبَاحًا.', 'We sold a hundred sacks in the morning.'],
      [3, 'عِنْدَنَا أَلْفَا كِيسٍ مِنَ الْأَرُزِّ.', 'We have two thousand sacks of rice.'],
      [
        2,
        'بَقِيَ أَلْفُ دِرْهَمٍ فِي الصُّنْدُوقِ.',
        'One thousand dirhams remained in the chest.',
      ],
      [
        1,
        'اِشْتَرَيْنَا مِائَتَيْ سَلَّةٍ لِلْحَصَادِ.',
        'We bought two hundred baskets for the harvest.',
      ],
      [1, 'عِنْدَ الْمَرْسَى مِائَتَا قَارِبٍ.', 'Two hundred boats are at the mooring.'],
      [0, 'فِي الدَّفْتَرِ مِائَةُ صَفْحَةٍ.', 'The ledger has one hundred pages.'],
      [2, 'حَمَلَتِ السَّفِينَةُ أَلْفَ طَرْدٍ.', 'The ship carried one thousand parcels.'],
      [3, 'بِعْنَا أَلْفَيْ صُنْدُوقٍ مِنَ التَّمْرِ.', 'We sold two thousand boxes of dates.'],
    ],
    ink: [
      [
        'The clerk entered one hundred sacks of wheat in the new ledger.',
        'سَجَّلَ الْكَاتِبُ مِائَةَ كِيسٍ مِنَ الْقَمْحِ فِي الدَّفْتَرِ الْجَدِيدِ.',
        'أَكْيَاسٍ',
      ],
      [
        'There are two hundred empty baskets at the door of the store.',
        'عِنْدَ بَابِ الْمَخْزَنِ مِائَتَا سَلَّةٍ فَارِغَةٍ.',
        'مِائَتَيْ',
      ],
      [
        'The large ship carried one thousand boxes of fresh dates.',
        'حَمَلَتِ السَّفِينَةُ الْكَبِيرَةُ أَلْفَ صُنْدُوقٍ مِنَ التَّمْرِ الطَّازَجِ.',
        'صَنَادِيقَ',
      ],
      [
        'We paid two thousand dirhams to transport wheat by sea.',
        'دَفَعْنَا أَلْفَيْ دِرْهَمٍ لِنَقْلِ الْقَمْحِ عَنْ طَرِيقِ الْبَحْرِ.',
        'أَلْفَا',
      ],
      [
        'We ordered two hundred small bags from the village weaver.',
        'طَلَبْنَا مِائَتَيْ كِيسٍ صَغِيرٍ مِنْ نَسَّاجِ الْقَرْيَةِ.',
        'مِائَتَا',
      ],
      [
        'There are a hundred pages in this little blue notebook.',
        'فِي هٰذَا الدَّفْتَرِ الْأَزْرَقِ الصَّغِيرِ مِائَةُ صَفْحَةٍ.',
        'صَفَحَاتٍ',
      ],
    ],
    note: [
      'قَرَأْتُ فِي دَفْتَرِ الْمَخْزَنِ أَنَّنَا تَسَلَّمْنَا أَلْفَ كِيسٍ مِنَ الْقَمْحِ. دَخَلْتُ الْمَخْزَنَ فَوَجَدْتُ مِائَةَ كِيسٍ فَقَطْ. سَأَلْتُ الْكَاتِبَ عَنِ الْبَاقِي فَفَتَحَ لِي بَابًا صَغِيرًا فِي الْجِدَارِ. رَأَيْتُ وَرَاءَهُ تِسْعَ غُرَفٍ مُتَشَابِهَةٍ فِي كُلِّ غُرْفَةٍ مِائَةُ كِيسٍ أُخْرَى. رَجَعْتُ إِلَى الدَّفْتَرِ وَرَسَمْتُ تَحْتَ الْعَدَدِ خَرِيطَةً صَغِيرَةً لِلْغُرَفِ الْعَشْرِ.',
      'The ledger said we had received a thousand sacks of wheat. I saw only a hundred. When I asked about the rest the clerk opened a small door in the wall. Behind it were nine more rooms with a hundred sacks each. Under the number in the ledger I drew a small plan of the ten rooms.',
      'Was the ledger count right?',
      'Yes, ten rooms of a hundred each',
      'No, there were only a hundred',
      'No, the clerk counted the first room twice',
      'Add the room next to the entrance to the nine beyond.',
    ],
  },
];
