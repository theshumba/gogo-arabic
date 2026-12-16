// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-115',
    title: 'Indeed, but, perhaps',
    brief:
      'The harbour clerk has a report, a correction and a guess about tomorrow. She copies the same noun into all three. A small stroke above its last letter stays in place.',
    ask: 'What do these three openings do alike?',
    options: [
      'They give their following noun the accusative here',
      'They all make tomorrow certain',
      'They require a past verb',
    ],
    why: 'Inna adds emphasis, lākinna gives a contrast and laʿalla can express hope or uncertainty. Before an ordinary noun here they change its ending to a. The description after it stays nominative. Distinguish lākinna with a shadda from lākin.',
    tip: 'Look at the opening and compare the first noun with its description. Decide whether the speaker insists, turns the thought or leaves it open.',
    question: 'What does the opening word add?',
    bins: ['Emphasis', 'A contrast', 'A possibility'],
    finish:
      'The clerk leaves the last line in pencil. When the boat actually appears she uses the darker pen reserved for things she has seen herself.',
    example: [
      [
        0,
        'إِنَّ الْقَارِبَ الصَّغِيرَ جَاهِزٌ لِلرَّحِيلِ مِنَ الْمَرْسَى الْقَدِيمِ.',
        'The little boat really is ready to leave the old landing.',
      ],
      [
        1,
        'لٰكِنَّ الْقَارِبَ الْكَبِيرَ مَرْبُوطٌ بِالرَّصِيفِ حَتَّى صَبَاحِ الْغَدِ.',
        'But the large boat is tied to the jetty until tomorrow morning.',
      ],
      [
        2,
        'لَعَلَّ الْقَارِبَ الْمُنْتَظَرَ قَرِيبٌ مِنَ الشَّاطِئِ فِي هٰذِهِ السَّاعَةِ.',
        'Perhaps the boat we expect is close to shore at this hour.',
      ],
      [
        2,
        'لَعَلَّ الرِّيحَ خَفِيفَةٌ عِنْدَ مَدْخَلِ الْمِينَاءِ هٰذَا الْمَسَاءَ.',
        'Perhaps the wind is light at the harbour entrance this evening.',
      ],
      [
        0,
        'إِنَّ الرِّيحَ قَوِيَّةٌ عِنْدَ صُخُورِ الشَّاطِئِ فِي الشِّتَاءِ.',
        'The wind really is strong by the rocks on the shore in winter.',
      ],
      [
        1,
        'لٰكِنَّ الرِّيحَ هَادِئَةٌ فِي الْخَلِيجِ الصَّغِيرِ خَلْفَ الْجَبَلِ.',
        'But the wind is gentle in the little bay behind the mountain.',
      ],
    ],
    sort: [
      [1, 'لٰكِنَّ الْمِينَاءَ مُغْلَقٌ الْآنَ.', 'But the port is closed now.'],
      [2, 'لَعَلَّ الْمَلَّاحَ قَرِيبٌ مِنَّا.', 'Perhaps the boatman is close by.'],
      [0, 'إِنَّ الطَّرِيقَ طَوِيلٌ جِدًّا.', 'The road really is very long.'],
      [2, 'لَعَلَّ السَّفِينَةَ سَالِمَةٌ هُنَاكَ.', 'Perhaps the ship is safe there.'],
      [0, 'إِنَّ الْخَبَرَ صَحِيحٌ هٰذِهِ الْمَرَّةَ.', 'The news really is true this time.'],
      [1, 'لٰكِنَّ الْمَوْعِدَ مُخْتَلِفٌ الْيَوْمَ.', 'But the time is different today.'],
      [0, 'إِنَّ الْبَحْرَ هَادِئٌ الْيَوْمَ.', 'The sea really is calm today.'],
      [2, 'لَعَلَّ الْحَارِسَ مُسْتَيْقِظٌ الْآنَ.', 'Perhaps the guard is awake now.'],
    ],
    ink: [
      [
        'The little boat really is ready to leave this morning.',
        'إِنَّ الْقَارِبَ الصَّغِيرَ جَاهِزٌ لِلرَّحِيلِ هٰذَا الصَّبَاحَ.',
        'الْقَارِبُ',
      ],
      [
        'But the large ship is tied to the old jetty in the harbour.',
        'لٰكِنَّ السَّفِينَةَ الْكَبِيرَةَ مَرْبُوطَةٌ بِالرَّصِيفِ الْقَدِيمِ فِي الْمِينَاءِ.',
        'السَّفِينَةُ',
      ],
      [
        'Perhaps the boatman is in the harbour near the market gate.',
        'لَعَلَّ الْمَلَّاحَ فِي الْمِينَاءِ قُرْبَ بَابِ السُّوقِ.',
        'الْمَلَّاحُ',
      ],
      [
        'The road to the little bay really is long.',
        'إِنَّ الطَّرِيقَ إِلَى الْخَلِيجِ الصَّغِيرِ طَوِيلٌ حَقًّا.',
        'طَوِيلًا',
      ],
      [
        'But the wind is gentle near the village this evening.',
        'لٰكِنَّ الرِّيحَ هَادِئَةٌ قُرْبَ الْقَرْيَةِ هٰذَا الْمَسَاءَ.',
        'هَادِئَةً',
      ],
      [
        'Perhaps the news about the ship’s arrival is true this time.',
        'لَعَلَّ خَبَرَ وُصُولِ السَّفِينَةِ صَحِيحٌ هٰذِهِ الْمَرَّةَ.',
        'خَبَرُ',
      ],
    ],
    note: [
      'كَتَبَتِ الْمُوَظَّفَةُ فِي دَفْتَرِ الْمِينَاءِ «إِنَّ الرِّيحَ قَوِيَّةٌ، لٰكِنَّ الْبَحْرَ هَادِئٌ فِي الْخَلِيجِ. لَعَلَّ الْقَارِبَ قَرِيبٌ مِنَ الْمَدْخَلِ». سَمِعَ صَبِيٌّ الْجُمْلَةَ الْأَخِيرَةَ فَرَكَضَ إِلَى أُمِّهِ وَقَالَ «الْقَارِبُ عِنْدَ الْمَدْخَلِ». سَأَلَتْهُ أُمُّهُ هَلْ رَآهُ. قَالَ إِنَّهُ سَمِعَ الْمُوَظَّفَةَ تَقْرَأُ مَا كَتَبَتْ. عَادَا مَعًا فَوَجَدَا الْجُمْلَةَ الْأَخِيرَةَ مَكْتُوبَةً بِقَلَمِ الرَّصَاصِ.',
      'The clerk wrote in the harbour log, “The wind really is strong, but the sea is calm in the bay. Perhaps the boat is near the entrance.” A boy heard the last sentence, ran to his mother and told her the boat was at the entrance. Had he seen it? He said he had heard the clerk reading her entry. They went back together and found the last sentence written in pencil.',
      'What did the boy leave out?',
      'The clerk was uncertain about the boat’s location.',
      'The clerk had counted every passenger.',
      'His mother was already on the boat.',
      'Which opening would make someone hesitate to use ink?',
    ],
  },
  {
    id: 'PAT-116',
    title: 'Father, brother and a few more',
    brief:
      'A host has written one name three ways on a short list. The names of a father and a brother both seem to grow a different long vowel with each job.',
    ask: 'What gives the first part its changing long vowel?',
    options: [
      'Its job in the sentence when attached to a possessor',
      'The age of the relative',
      'The number of names in the family',
    ],
    why: 'In these singular phrases for your father and your brother, ū goes with the nominative, ā with the accusative and ī with the genitive. Compare abūka, abāka and abīka. A possessive ending for “my” works differently.',
    tip: 'Locate the letter just before the k. Who arrived, whom did the host see and whom did he speak to?',
    question: 'Which long vowel comes before the possessive ending?',
    bins: ['Long ū', 'Long ā', 'Long ī'],
    finish:
      'The clerk turns the three lines into a little story. Only two people came through the front door after all. Dinner for two is ready.',
    example: [
      [
        0,
        'وَصَلَ أَبُوكَ إِلَى بَابِ الْخَانِ قَبْلَ طُلُوعِ الشَّمْسِ.',
        'Your father reached the inn door before sunrise.',
      ],
      [
        1,
        'قَابَلْتُ أَبَاكَ عِنْدَ بَابِ الْخَانِ قَبْلَ طُلُوعِ الشَّمْسِ.',
        'I met your father at the inn door before sunrise.',
      ],
      [
        2,
        'تَحَدَّثْتُ مَعَ أَبِيكَ عَنْ رِحْلَتِهِ الطَّوِيلَةِ إِلَى السَّاحِلِ.',
        'I spoke with your father about his long journey to the coast.',
      ],
      [
        1,
        'دَعَوْتُ أَخَاكَ إِلَى تَنَاوُلِ الْعَشَاءِ مَعَنَا هٰذَا الْمَسَاءَ.',
        'I invited your brother to have supper with us this evening.',
      ],
      [
        2,
        'وَضَعْتُ حَقِيبَةً صَغِيرَةً فِي غُرْفَةِ أَخِيكَ قَبْلَ وُصُولِهِ.',
        'I put a little bag in your brother’s room before he arrived.',
      ],
      [
        0,
        'أَخُوكَ يَنْتَظِرُ دَوْرَهُ عِنْدَ مَدْخَلِ غُرْفَةِ الطَّعَامِ.',
        'Your brother is waiting his turn near the entrance to the dining room.',
      ],
    ],
    sort: [
      [2, 'رَجَعْتُ مِنْ عِنْدِ أَبِيكَ.', 'I came back from your father’s place.'],
      [0, 'جَلَسَ أَخُوكَ فِي الظِّلِّ.', 'Your brother sat in the shade.'],
      [1, 'اِنْتَظَرْتُ أَخَاكَ طَوِيلًا هُنَا.', 'I waited here a long time for your brother.'],
      [1, 'إِنَّ أَبَاكَ ضَيْفُنَا اللَّيْلَةَ.', 'Your father is indeed our guest tonight.'],
      [2, 'هٰذَا مَقْعَدُ أَخِيكَ الصَّغِيرِ.', 'This is your little brother’s seat.'],
      [0, 'هَلْ حَضَرَ أَبُوكَ الْيَوْمَ؟', 'Did your father come today?'],
      [1, 'شَكَرْتُ أَبَاكَ عَلَى ضِيَافَتِهِ.', 'I thanked your father for his hospitality.'],
      [2, 'تَكَلَّمْتُ مَعَ أَخِيكَ صَبَاحًا.', 'I spoke with your brother in the morning.'],
    ],
    ink: [
      [
        'Your father arrived at the inn before the evening meal.',
        'وَصَلَ أَبُوكَ إِلَى الْخَانِ قَبْلَ وَجْبَةِ الْعَشَاءِ.',
        'أَبَاكَ',
      ],
      [
        'I saw your brother by the old gate of the city.',
        'رَأَيْتُ أَخَاكَ عِنْدَ بَابِ الْمَدِينَةِ الْقَدِيمِ.',
        'أَخُوكَ',
      ],
      [
        'I sat with your father in the large dining room.',
        'جَلَسْتُ مَعَ أَبِيكَ فِي غُرْفَةِ الطَّعَامِ الْكَبِيرَةِ.',
        'أَبُوكَ',
      ],
      [
        'Your brother carried the little bag to the upper floor.',
        'حَمَلَ أَخُوكَ الْحَقِيبَةَ الصَّغِيرَةَ إِلَى الطَّابَقِ الْعُلْوِيِّ.',
        'أَخِيكَ',
      ],
      [
        'Your father really is our dear guest this evening.',
        'إِنَّ أَبَاكَ ضَيْفُنَا الْعَزِيزُ فِي هٰذَا الْمَسَاءِ.',
        'أَبُوكَ',
      ],
      [
        'I wrote the room number on your brother’s card this morning.',
        'كَتَبْتُ رَقْمَ الْغُرْفَةِ عَلَى بِطَاقَةِ أَخِيكَ هٰذَا الصَّبَاحَ.',
        'أَخَاكَ',
      ],
    ],
    note: [
      'طَلَبَ صَاحِبُ الْخَانِ مِنَ الْفَتَى أَنْ يَعُدَّ الضُّيُوفَ فِي وَرَقَةٍ صَغِيرَةٍ. قَرَأَ الْفَتَى «وَصَلَ أَبُوكَ. قَابَلْتُ أَبَاكَ. جَلَسْتُ مَعَ أَبِيكَ. ثُمَّ جَاءَ أَخُوكَ». وَضَعَ عَلَى الطَّاوِلَةِ أَرْبَعَةَ أَطْبَاقٍ. نَظَرَ إِلَيْهِ صَاحِبُ الْخَانِ وَسَأَلَهُ «كَمْ أَبًا لَكَ؟» ضَحِكَ الْفَتَى وَقَرَأَ الْوَرَقَةَ مَرَّةً أُخْرَى. ثُمَّ رَفَعَ طَبَقَيْنِ وَأَعَادَهُمَا إِلَى الْمَطْبَخِ.',
      'The innkeeper asked the lad to count the guests on a little sheet. He read, “Your father arrived. I met your father. I sat with your father. Then your brother came.” The lad put four plates on the table. The innkeeper looked at him and asked how many fathers he had. The lad laughed and read the paper again. Then he took two plates back to the kitchen.',
      'Why were two plates enough?',
      'Three different forms all pointed to his father.',
      'The father had gone home before supper.',
      'Two other guests were eating standing up.',
      'How many people do those four lines refer to?',
    ],
  },
];
