// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-016',
    title: 'Exactly two',
    brief:
      'The potter thinks a customer wants a whole tray of cups. The order has no number on it. An apprentice points to the end of a word and takes just two cups down.',
    ask: 'How can one word tell the potter to set aside a pair?',
    options: [
      'It has a special ending for two',
      'It always has the article',
      'The word is written twice',
    ],
    why: 'The dual names exactly two. In the subjects here, an alif followed by a nun with kasra gives the ending ani. In the other group the noun names a single thing. After a verb or a preposition you may meet ayni instead.',
    tip: 'Read the first word. On this tray the final alif and nun with kasra belong to the dual. A round ta becomes a plain t before this ending.',
    question: 'How many things does the first noun name?',
    bins: ['One', 'A pair'],
    finish:
      'The potter wraps each cup in a piece of cloth. She keeps the number off her own shop card too, and lets the apprentice read it out.',
    example: [
      [
        0,
        'كُوبٌ صَغِيرٌ مِنَ الطِّينِ يَجِفُّ الْآنَ فِي الظِّلِّ أَمَامَ الْوَرْشَةِ.',
        'A little clay cup is drying in the shade outside the workshop.',
      ],
      [
        1,
        'كُوبَانِ صَغِيرَانِ مِنَ الطِّينِ يَجِفَّانِ عَلَى الرَّفِّ الْعُلْوِيِّ دَاخِلَ الْوَرْشَةِ.',
        'Two small clay cups are drying on the top shelf inside the workshop.',
      ],
      [
        0,
        'جَرَّةٌ كَبِيرَةٌ فِي الزَّاوِيَةِ فِيهَا مَاءٌ بَارِدٌ لِلْعُمَّالِ.',
        'A large jar in the corner holds cold water for the workers.',
      ],
      [
        1,
        'جَرَّتَانِ كَبِيرَتَانِ فِي الْفِنَاءِ تَنْتَظِرَانِ مَنْ يَحْمِلُهُمَا إِلَى السُّوقِ.',
        'Two large jars in the courtyard are waiting to be taken to market.',
      ],
      [
        0,
        'طَبَقٌ مُسَطَّحٌ يَحْمِلُ قِطَعًا صَغِيرَةً مِنَ الْخُبْزِ السَّاخِنِ.',
        'A flat plate holds little pieces of hot bread.',
      ],
      [
        1,
        'طَبَقَانِ مُسَطَّحَانِ يَحْمِلَانِ خُبْزًا وَتَمْرًا لِلضُّيُوفِ الْقَادِمِينَ مِنَ السَّفَرِ.',
        'Two flat plates hold bread and dates for the guests coming back from a journey.',
      ],
    ],
    sort: [
      [0, 'مِفْتَاحٌ صَغِيرٌ لِبَابِ الْمَخْزَنِ.', 'A little key for the storeroom door.'],
      [
        1,
        'مِلْعَقَتَانِ لِتَقْلِيبِ الْعَسَلِ فِي الْجَرَّةِ.',
        'Two spoons for stirring the honey in the jar.',
      ],
      [
        1,
        'صُنْدُوقَانِ لِحَمْلِ الْأَطْبَاقِ الْجَدِيدَةِ.',
        'Two boxes for carrying the new plates.',
      ],
      [
        0,
        'سَلَّةٌ وَاسِعَةٌ لِجَمْعِ قِطَعِ الْقُمَاشِ.',
        'A broad basket for collecting pieces of cloth.',
      ],
      [0, 'مِصْبَاحٌ قَدِيمٌ فَوْقَ بَابِ الدُّكَّانِ.', 'An old lamp over the shop door.'],
      [
        1,
        'إِبْرِيقَانِ لِتَقْدِيمِ الْمَاءِ لِلزُّوَّارِ.',
        'Two jugs for serving water to visitors.',
      ],
      [
        1,
        'زُجَاجَتَانِ فِيهِمَا قَلِيلٌ مِنَ الزَّيْتِ.',
        'Two bottles with a little oil in them.',
      ],
      [
        0,
        'صَحْنٌ أَبْيَضُ عَلَيْهِ زَهْرَةٌ زَرْقَاءُ.',
        'A white plate with a blue flower on it.',
      ],
    ],
    ink: [
      [
        'A new cup is on the edge of the upper wooden shelf.',
        'كُوبٌ جَدِيدٌ عَلَى طَرَفِ الرَّفِّ الْخَشَبِيِّ الْعُلْوِيِّ.',
        'كُوبَانِ',
      ],
      [
        'Two new cups are on the same wooden shelf in the shop.',
        'كُوبَانِ جَدِيدَانِ عَلَى الرَّفِّ الْخَشَبِيِّ نَفْسِهِ فِي الدُّكَّانِ.',
        'كُوبٌ',
      ],
      [
        'One large jar holds cold water for the visitors.',
        'جَرَّةٌ وَاحِدَةٌ كَبِيرَةٌ فِيهَا مَاءٌ بَارِدٌ لِلزُّوَّارِ.',
        'جَرَّتَانِ',
      ],
      [
        'Two large jars stand by the door of the pottery workshop.',
        'جَرَّتَانِ كَبِيرَتَانِ تَقِفَانِ عِنْدَ بَابِ وَرْشَةِ الْفَخَّارِ.',
        'جَرَّةٌ',
      ],
      [
        'One lamp lights the entrance to the market at night.',
        'مِصْبَاحٌ وَاحِدٌ يُضِيءُ مَدْخَلَ السُّوقِ فِي اللَّيْلِ.',
        'مِصْبَاحَانِ',
      ],
      [
        'Two lamps light the long road to our old house.',
        'مِصْبَاحَانِ يُضِيئَانِ الطَّرِيقَ الطَّوِيلَ إِلَى بَيْتِنَا الْقَدِيمِ.',
        'مِصْبَاحٌ',
      ],
    ],
    note: [
      'كَتَبَ الزَّبُونُ فِي وَرَقَتِهِ أَنَّهُ يُرِيدُ كُوبَيْنِ لِلْقَهْوَةِ. لَمَّا وَصَلَ وَجَدَ الصَّبِيَّ يَلُفُّ كُلَّ كُوبٍ فِي قِطْعَةٍ مِنَ الْقُمَاشِ. طَلَبَ مِنْهُ أَنْ يَجْعَلَ عَلَى إِحْدَاهُمَا خَيْطًا أَحْمَرَ. كَانَ أَحَدُ الْكُوبَيْنِ هَدِيَّةً لِأُمِّهِ، وَكَانَ يُرِيدُ أَنْ يَعْرِفَهُ مِنْ غَيْرِ أَنْ يَفْتَحَ الْهَدِيَّةَ أَمَامَهَا.',
      'The customer asked in writing for two coffee cups. When he arrived, the boy was wrapping each in a piece of cloth. He asked him to put red thread on one. One cup was for his mother. He wanted to recognise it without opening the present in front of her.',
      'Why did only one cup get red thread?',
      'It was a present',
      'The other one was broken',
      'One still needed to dry',
      'The wrapping hid which cup was which.',
    ],
  },
  {
    id: 'PAT-017',
    title: 'Two, when something follows',
    brief:
      'Two keys have arrived at the inn. The porter has labelled them “the two keys of the room”. Hamid thinks the ending has lost a letter.',
    ask: 'When does the last n of the dual come off?',
    options: [
      'When the next noun names the owner',
      'When an adjective follows',
      'Whenever the word comes first',
    ],
    why: 'In a phrase meaning “the two keys of the room”, the two keys belong to what follows. The first noun loses the final n of the dual but keeps its long vowel or ay. An ordinary description after it does not remove the n.',
    tip: 'Look at the word for the pair. Does the next word tell whose pair or which place it belongs to? Or does it describe the pair?',
    question: 'Why has this pair kept or lost the n?',
    bins: ['A description · keep it', 'An owner · leave it off'],
    finish:
      'Both keys now have the same room on the tag. The porter adds a separate ribbon to show which one will open the balcony.',
    example: [
      [
        0,
        'هٰذَانِ مِفْتَاحَانِ صَغِيرَانِ وُجِدَا عَلَى أَرْضِ النُّزُلِ قُرْبَ الْبَابِ.',
        'These are two little keys found on the floor near the inn door.',
      ],
      [
        1,
        'هٰذَانِ مِفْتَاحَا الْغُرْفَةِ الَّتِي يَسْكُنُ فِيهَا صَاحِبُ الْقَارِبِ.',
        'These are the two keys to the boat owner’s room.',
      ],
      [
        0,
        'رَأَيْتُ نَافِذَتَيْنِ وَاسِعَتَيْنِ تُطِلَّانِ عَلَى السُّوقِ مِنَ الطَّابِقِ الثَّانِي.',
        'I saw two wide windows looking out over the market from the second floor.',
      ],
      [
        1,
        'فَتَحْتُ نَافِذَتَيِ الْغُرْفَةِ لِيَدْخُلَ الْهَوَاءُ قَبْلَ وُصُولِ الضَّيْفِ.',
        'I opened the room’s two windows to let air in before the guest arrived.',
      ],
      [
        0,
        'مَرَرْنَا بِبَابَيْنِ مُتَشَابِهَيْنِ فِي طَرِيقِنَا إِلَى غُرْفَةِ الطَّعَامِ.',
        'We passed two similar doors on our way to the dining room.',
      ],
      [
        1,
        'نَظَّفَ الْبَوَّابُ عَتَبَتَيْ بَابِ النُّزُلِ قَبْلَ وُصُولِ الْمُسَافِرِينَ.',
        'The porter cleaned the two steps of the inn door before the travellers arrived.',
      ],
    ],
    sort: [
      [
        0,
        'حَمَلْتُ مِفْتَاحَيْنِ جَدِيدَيْنِ فِي جَيْبِي.',
        'I carried two new keys in my pocket.',
      ],
      [
        1,
        'حَمَلْتُ مِفْتَاحَيْ غُرْفَتِي فِي جَيْبِي.',
        'I carried both keys to my room in my pocket.',
      ],
      [0, 'مِصْبَاحَانِ كَبِيرَانِ يُضِيئَانِ الْمَدْخَلَ.', 'Two large lamps light the entrance.'],
      [
        1,
        'مِصْبَاحَا الْمَدْخَلِ مُعَلَّقَانِ فَوْقَ رَأْسِي.',
        'The two entrance lamps hang overhead.',
      ],
      [
        1,
        'غَسَلْتُ كُوبَيِ الضَّيْفِ بَعْدَ الْعَشَاءِ.',
        'I washed the guest’s two cups after supper.',
      ],
      [
        0,
        'غَسَلْتُ كُوبَيْنِ صَغِيرَيْنِ بَعْدَ الْعَشَاءِ.',
        'I washed two small cups after supper.',
      ],
      [
        0,
        'عِنْدَنَا حَقِيبَتَانِ ثَقِيلَتَانِ فِي الْفِنَاءِ.',
        'We have two heavy bags in the courtyard.',
      ],
      [
        1,
        'عِنْدَنَا حَقِيبَتَا الْمُسَافِرِ فِي الْفِنَاءِ.',
        'We have the traveller’s two bags in the courtyard.',
      ],
    ],
    ink: [
      [
        'These are two new keys for the rooms of the old inn.',
        'هٰذَانِ مِفْتَاحَانِ جَدِيدَانِ لِغُرَفِ النُّزُلِ الْقَدِيمِ.',
        'مِفْتَاحَا',
      ],
      [
        'These are the two keys of the room above the big kitchen.',
        'هٰذَانِ مِفْتَاحَا الْغُرْفَةِ الَّتِي فَوْقَ الْمَطْبَخِ الْكَبِيرِ.',
        'مِفْتَاحَانِ',
      ],
      [
        'The porter carried two heavy bags to the first floor.',
        'حَمَلَ الْبَوَّابُ حَقِيبَتَيْنِ ثَقِيلَتَيْنِ إِلَى الطَّابِقِ الْأَوَّلِ.',
        'حَقِيبَتَيْ',
      ],
      [
        'I put the traveller’s two bags beside his bed in the room.',
        'وَضَعْتُ حَقِيبَتَيِ الْمُسَافِرِ بِجَانِبِ سَرِيرِهِ فِي الْغُرْفَةِ.',
        'حَقِيبَتَيْنِ',
      ],
      [
        'Two wide windows look out over the old village square.',
        'نَافِذَتَانِ وَاسِعَتَانِ تُطِلَّانِ عَلَى سَاحَةِ الْقَرْيَةِ الْقَدِيمَةِ.',
        'نَافِذَتَا',
      ],
      [
        'I opened the two windows of my room before the guests arrived today.',
        'فَتَحْتُ نَافِذَتَيْ غُرْفَتِي قَبْلَ أَنْ يَصِلَ الضُّيُوفُ الْيَوْمَ.',
        'نَافِذَتَيْنِ',
      ],
    ],
    note: [
      'سَأَلَ الْمُسَافِرُ عَنْ مِفْتَاحَيْ غُرْفَتِهِ. قُلْتُ لَهُ إِنَّهُمَا عَلَى الطَّاوِلَةِ وَإِنَّ أَحَدَهُمَا أَطْوَلُ مِنَ الْآخَرِ. أَخَذَ الطَّوِيلَ وَحَاوَلَ أَنْ يَفْتَحَ الْبَابَ فَلَمْ يَسْتَطِعْ. كَانَ ذٰلِكَ مِفْتَاحَ الشُّرْفَةِ. رَبَطْتُ بِهِ شَرِيطًا أَخْضَرَ وَأَعَدْتُهُ إِلَى صَاحِبِهِ. أَمَّا الْقَصِيرُ فَفَتَحَ بَابَ الْغُرْفَةِ مِنْ أَوَّلِ مُحَاوَلَةٍ.',
      'The traveller asked for his room keys. I told him they were on the table and that one was longer. He tried the long one on the door without success. It was the balcony key. I tied a green ribbon to it and gave it back. The short one opened the room on the first try.',
      'Which key now has a green ribbon?',
      'The long balcony key',
      'The short room key',
      'The key to the main gate',
      'The one that failed to open the room still opens something else.',
    ],
  },
];
