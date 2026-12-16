// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-113',
    title: 'The one it is done to',
    brief:
      'Two puppies play in the garden. The keeper wants to know which puppy got a playful nip on the ear. A child has copied both names in one order even when their roles changed.',
    ask: 'Which ending points to the one the action reached?',
    options: [
      'The short a on these definite singular nouns',
      'The short u in every case',
      'The name that happens to come last',
    ],
    why: 'The object of an active verb is accusative. For the definite singular nouns here, look for a short a. The doer has a short u. An adjective describing the animal follows its noun. This can leave two clues to the same answer.',
    tip: 'Read the final mark on each name and check it against the adjective. A noun can be the object even when it is first after the verb.',
    question: 'Which puppy is on the receiving end of the first action?',
    bins: ['The white one', 'The brown one'],
    finish:
      'The keeper gives each puppy a soft cloth ball. For a while they take turns running after one another with both balls forgotten under a chair.',
    example: [
      [
        0,
        'عَضَّ الْجَرْوُ الْبُنِّيُّ الْجَرْوَ الْأَبْيَضَ عَضَّةً خَفِيفَةً فِي أُذُنِهِ.',
        'The brown puppy gave the white puppy a little nip on the ear.',
      ],
      [
        1,
        'عَضَّ الْجَرْوَ الْبُنِّيَّ الْجَرْوُ الْأَبْيَضُ عَضَّةً خَفِيفَةً فِي أُذُنِهِ.',
        'The white puppy gave the brown puppy a little nip on the ear.',
      ],
      [
        1,
        'تَبِعَ الْجَرْوُ الْأَبْيَضُ الْجَرْوَ الْبُنِّيَّ حَتَّى بَابِ الْحَدِيقَةِ.',
        'The white puppy followed the brown puppy to the garden gate.',
      ],
      [
        0,
        'تَبِعَ الْجَرْوَ الْأَبْيَضَ الْجَرْوُ الْبُنِّيُّ حَتَّى بَابِ الْحَدِيقَةِ.',
        'The brown puppy followed the white puppy to the garden gate.',
      ],
      [
        0,
        'رَأَى الْجَرْوُ الْبُنِّيُّ الْجَرْوَ الْأَبْيَضَ خَلْفَ شَجَرَةِ التِّينِ.',
        'The brown puppy saw the white puppy behind the fig tree.',
      ],
      [
        1,
        'رَأَى الْجَرْوَ الْبُنِّيَّ الْجَرْوُ الْأَبْيَضُ خَلْفَ شَجَرَةِ التِّينِ.',
        'The white puppy saw the brown puppy behind the fig tree.',
      ],
    ],
    sort: [
      [
        1,
        'لَحِقَ الْجَرْوُ الْأَبْيَضُ الْجَرْوَ الْبُنِّيَّ.',
        'The white puppy caught up with the brown one.',
      ],
      [
        0,
        'لَحِقَ الْجَرْوَ الْأَبْيَضَ الْجَرْوُ الْبُنِّيُّ.',
        'The brown puppy caught up with the white one.',
      ],
      [
        0,
        'وَجَدَ الْجَرْوُ الْبُنِّيُّ الْجَرْوَ الْأَبْيَضَ.',
        'The brown puppy found the white one.',
      ],
      [
        1,
        'وَجَدَ الْجَرْوَ الْبُنِّيَّ الْجَرْوُ الْأَبْيَضُ.',
        'The white puppy found the brown one.',
      ],
      [
        1,
        'تَبِعَ الْجَرْوَ الْبُنِّيَّ الْجَرْوُ الْأَبْيَضُ.',
        'The white puppy followed the brown one.',
      ],
      [
        0,
        'تَبِعَ الْجَرْوُ الْبُنِّيُّ الْجَرْوَ الْأَبْيَضَ.',
        'The brown puppy followed the white one.',
      ],
      [
        1,
        'أَيْقَظَ الْجَرْوُ الْأَبْيَضُ الْجَرْوَ الْبُنِّيَّ.',
        'The white puppy woke the brown one.',
      ],
      [
        0,
        'أَيْقَظَ الْجَرْوَ الْأَبْيَضَ الْجَرْوُ الْبُنِّيُّ.',
        'The brown puppy woke the white one.',
      ],
    ],
    ink: [
      [
        'The white puppy followed the brown puppy in the garden. Name white first.',
        'تَبِعَ الْجَرْوُ الْأَبْيَضُ الْجَرْوَ الْبُنِّيَّ فِي الْحَدِيقَةِ.',
        'الْأَبْيَضَ',
        'الْبُنِّيُّ',
      ],
      [
        'The brown puppy followed the white puppy in the garden. Name white first.',
        'تَبِعَ الْجَرْوَ الْأَبْيَضَ الْجَرْوُ الْبُنِّيُّ فِي الْحَدِيقَةِ.',
        'الْأَبْيَضُ',
        'الْبُنِّيَّ',
      ],
      [
        'The brown puppy saw the white puppy under the chair. Name brown first.',
        'رَأَى الْجَرْوُ الْبُنِّيُّ الْجَرْوَ الْأَبْيَضَ تَحْتَ الْكُرْسِيِّ.',
        'الْبُنِّيَّ',
        'الْأَبْيَضُ',
      ],
      [
        'The white puppy saw the brown puppy under the chair. Name brown first.',
        'رَأَى الْجَرْوَ الْبُنِّيَّ الْجَرْوُ الْأَبْيَضُ تَحْتَ الْكُرْسِيِّ.',
        'الْبُنِّيُّ',
        'الْأَبْيَضَ',
      ],
      [
        'The white puppy woke the brown puppy this morning. Name white first.',
        'أَيْقَظَ الْجَرْوُ الْأَبْيَضُ الْجَرْوَ الْبُنِّيَّ هٰذَا الصَّبَاحَ.',
        'الْأَبْيَضَ',
        'الْبُنِّيُّ',
      ],
      [
        'The brown puppy woke the white puppy this morning. Name white first.',
        'أَيْقَظَ الْجَرْوَ الْأَبْيَضَ الْجَرْوُ الْبُنِّيُّ هٰذَا الصَّبَاحَ.',
        'الْأَبْيَضُ',
        'الْبُنِّيَّ',
      ],
    ],
    note: [
      'كَتَبَتْ سَلْمَى «أَيْقَظَ الْجَرْوَ الْأَبْيَضَ الْجَرْوُ الْبُنِّيُّ». قَرَأَ أَخُوهَا السَّطْرَ فَذَهَبَ لِيَبْحَثَ عَنِ الْجَرْوِ الْبُنِّيِّ فِي سَلَّةِ النَّوْمِ. قَالَتْ لَهُ «اِنْظُرْ إِلَى الْفَتْحَةِ عَلَى الْبَاءِ فِي كَلِمَةِ الْأَبْيَضَ». نَظَرَ أَخُوهَا فَوَجَدَ الْفَتْحَةَ عَلَى الضَّادِ فِي آخِرِ الْكَلِمَةِ. ضَحِكَتْ سَلْمَى وَصَحَّحَتْ كَلَامَهَا. خَرَجَ الْجَرْوُ النَّائِمُ مِنَ السَّلَّةِ يَتَثَاءَبُ.',
      'Salma wrote that the brown puppy woke the white one, naming the white one first. Her brother looked for the brown puppy in the sleeping basket. Salma told him to look at the fatḥa on the b in “white”. Her brother looked and found it on the final ḍ instead. Salma laughed and corrected herself. The sleepy puppy came yawning out of the basket.',
      'Which puppy had been in the basket?',
      'The white puppy',
      'The brown puppy',
      'Neither of them',
      'Check the last mark on the word for white in the written sentence.',
    ],
  },
  {
    id: 'PAT-114',
    title: 'After a small word',
    brief:
      'A route to the well has faded on a paper map. Four short words are still clear. The traveller follows each of them until he reaches the next noun.',
    ask: 'What sound do these little words give the following ordinary noun?',
    options: [
      'A short i, or in with the indefinite ending',
      'A long ū every time',
      'No change at all',
    ],
    why: 'After fī, ʿalā, min and ilā an ordinary singular noun is genitive. Look for kasra or the doubled mark of kasr. An adjective can follow that case. A direct object without a preposition is different.',
    tip: 'Read the word for the place. Does it follow a preposition or does the traveller visit it directly?',
    question: 'What ending is on the name of the place?',
    bins: ['Genitive after a preposition', 'Accusative object'],
    finish:
      'The traveller has followed the little words all the way to the well. He puts a fresh mark on the map to show the water is in the garden, beyond the gate.',
    example: [
      [
        0,
        'خَرَجْتُ مِنَ الْبَيْتِ الْقَدِيمِ قَبْلَ أَنْ تَطْلُعَ الشَّمْسُ.',
        'I left the old house before sunrise.',
      ],
      [
        1,
        'تَرَكْتُ الْبَيْتَ الْقَدِيمَ قَبْلَ أَنْ تَطْلُعَ الشَّمْسُ.',
        'I left the old house before sunrise.',
      ],
      [
        0,
        'جَلَسْتُ فِي الْحَدِيقَةِ الْكَبِيرَةِ سَاعَةً قَبْلَ وُصُولِ أَخِي.',
        'I sat in the big garden for an hour before my brother arrived.',
      ],
      [
        1,
        'زُرْتُ الْحَدِيقَةَ الْكَبِيرَةَ مَعَ أَخِي صَبَاحَ يَوْمِ الْجُمُعَةِ.',
        'I visited the big garden with my brother on Friday morning.',
      ],
      [
        1,
        'عَبَرَ الْمُسَافِرُ جِسْرًا قَدِيمًا يَمْتَدُّ فَوْقَ نَهْرٍ صَغِيرٍ.',
        'The traveller crossed an old bridge spanning a little river.',
      ],
      [
        0,
        'وَقَفَ الْمُسَافِرُ عَلَى جِسْرٍ قَدِيمٍ لِيَلْتَقِطَ صُورَةً لِلنَّهْرِ.',
        'The traveller stood on an old bridge to take a picture of the river.',
      ],
    ],
    sort: [
      [0, 'سِرْنَا إِلَى السُّوقِ الْقَدِيمَةِ.', 'We walked to the old market.'],
      [1, 'زُرْنَا السُّوقَ الْقَدِيمَةَ صَبَاحًا.', 'We visited the old market in the morning.'],
      [0, 'جَلَسَ الْأَوْلَادُ فِي حَدِيقَةٍ.', 'The children sat in a garden.'],
      [0, 'نَزَلْنَا مِنَ الْجَبَلِ مُبَكِّرًا.', 'We came down from the mountain early.'],
      [1, 'عَبَرْتُ النَّهْرَ فَجْرًا.', 'I crossed the river at dawn.'],
      [1, 'دَخَلْنَا الْقَرْيَةَ بَعْدَ الظُّهْرِ.', 'We entered the village after noon.'],
      [1, 'زَارَ الْأَطْفَالُ مَتْحَفًا صَغِيرًا.', 'The children visited a little museum.'],
      [0, 'وَقَفْتُ عَلَى التَّلِّ وَحْدِي.', 'I stood on the hill alone.'],
    ],
    ink: [
      [
        'We walked to the old market after the dawn prayer.',
        'سِرْنَا إِلَى السُّوقِ الْقَدِيمَةِ بَعْدَ صَلَاةِ الْفَجْرِ.',
        'السُّوقَ',
      ],
      [
        'The traveller stood on a wooden bridge near the village.',
        'وَقَفَ الْمُسَافِرُ عَلَى جِسْرٍ خَشَبِيٍّ قُرْبَ الْقَرْيَةِ.',
        'جِسْرًا',
      ],
      [
        'The children visited the little museum in the morning.',
        'زَارَ الْأَطْفَالُ الْمَتْحَفَ الصَّغِيرَ فِي الصَّبَاحِ.',
        'الْمَتْحَفِ',
      ],
      [
        'I sat in the large garden with my little brother.',
        'جَلَسْتُ فِي الْحَدِيقَةِ الْكَبِيرَةِ مَعَ أَخِي الصَّغِيرِ.',
        'الْحَدِيقَةَ',
      ],
      [
        'We came down from the high mountain just before sunset.',
        'نَزَلْنَا مِنَ الْجَبَلِ الْعَالِي قَبْلَ الْغُرُوبِ بِقَلِيلٍ.',
        'الْجَبَلَ',
      ],
      [
        'We entered the village after a long journey on foot.',
        'دَخَلْنَا الْقَرْيَةَ بَعْدَ رِحْلَةٍ طَوِيلَةٍ سَيْرًا عَلَى الْأَقْدَامِ.',
        'الْقَرْيَةِ',
      ],
    ],
    note: [
      'قَرَأَ الْمُسَافِرُ عَلَى الْخَرِيطَةِ «سِرْ مِنَ السُّوقِ إِلَى الْجِسْرِ. قِفْ عَلَى الْجِسْرِ وَانْظُرْ إِلَى الْيَمِينِ. سَتَرَى بَابًا أَخْضَرَ. الْبِئْرُ فِي الْحَدِيقَةِ». مَشَى حَتَّى وَصَلَ إِلَى الْبَابِ ثُمَّ تَوَقَّفَ. كَانَ يَظُنُّ أَنَّ الْبِئْرَ عِنْدَ الْبَابِ. أَعَادَ قِرَاءَةَ آخِرِ جُمْلَةٍ وَسَأَلَ الْبُسْتَانِيَّ أَنْ يَفْتَحَ لَهُ. سَمِعَ صَوْتَ الدَّلْوِ وَهِيَ تَنْزِلُ فِي الْمَاءِ.',
      'The traveller read on the map, “Walk from the market to the bridge. Stand on the bridge and look right. You will see a green gate. The well is in the garden.” He went to the gate and stopped. He had expected the well to be at the gate. He read the last sentence again and asked the gardener to open it. He heard a bucket going down into the water.',
      'Why did he need to go through the gate?',
      'The well is inside the garden.',
      'The well is on the bridge.',
      'The market is outside the garden.',
      'The very last pair of words on the map tells him where.',
    ],
  },
];
