// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-049',
    title: 'Yesterday, today, the day after tomorrow',
    brief:
      'Every messenger leaves a note on the same Wednesday. Six errands and two changes of plan have landed on the desk at once. The clerk wants them filed by the day of the event.',
    ask: 'Which clue stays the same for every messenger?',
    options: [
      'Today means Wednesday',
      'Tomorrow means Wednesday',
      'Every event has already happened',
    ],
    why: 'The day named is relative to the speaker. For these slips yesterday was Tuesday, today is Wednesday, tomorrow is Thursday and the day after tomorrow is Friday. If you open one late, keep the writer’s day in view.',
    tip: 'Use the writing day as the middle of your calendar. For the day after tomorrow, count two steps forward. Read past a word like “cancelled” to the appointment itself.',
    question:
      'All notes were written on Wednesday. File each event, including the cancelled events, under the day it was planned for.',
    bins: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    finish:
      'Two blue slips land on Friday. One asks you to put out a chair and one calls off the visit. The chair stays by the window for the clerk.',
    example: [
      [
        0,
        'عُدْتُ مِنَ الْجَبَلِ أَمْسِ وَمَعِي رِسَالَةٌ لِأَهْلِ الْقَرْيَةِ.',
        'I returned from the mountain yesterday with a letter for the villagers.',
      ],
      [
        1,
        'أَزُورُ الْمَكْتَبَةَ الْيَوْمَ لِأُعِيدَ كِتَابًا عَنِ الْعُيُونِ.',
        'I am visiting the library today to return a book about springs.',
      ],
      [
        2,
        'أَذْهَبُ غَدًا إِلَى الْمَرْسَى لِأَسْأَلَ عَنْ قَارِبِ الْبَرِيدِ.',
        'Tomorrow I go to the mooring to ask about the post boat.',
      ],
      [
        3,
        'سَنَصِلُ بَعْدَ غَدٍ إِلَى الْبَيْتِ الَّذِي بَنَاهُ جَدِّي.',
        'The day after tomorrow we shall reach the house Grandfather built.',
      ],
      [
        1,
        'مَوْعِدُ تَسْلِيمِ الْمَفَاتِيحِ الْيَوْمَ قَبْلَ غُرُوبِ الشَّمْسِ.',
        'The keys are to be handed over today before sunset.',
      ],
      [
        2,
        'رِحْلَةُ غَدٍ مُلْغَاةٌ بِسَبَبِ الرِّيَاحِ الشَّدِيدَةِ عِنْدَ الْمِينَاءِ.',
        'Tomorrow’s trip is cancelled because of strong winds at the port.',
      ],
    ],
    sort: [
      [2, 'سَنَزِنُ الْقَمْحَ غَدًا صَبَاحًا.', 'We will weigh the wheat tomorrow morning.'],
      [0, 'اِسْتَلَمْتُ الطَّرْدَ أَمْسِ مَسَاءً.', 'I collected the parcel yesterday evening.'],
      [1, 'نُصْلِحُ الدَّرَجَ بَعْدَ ظُهْرِ الْيَوْمِ.', 'We repair the steps this afternoon.'],
      [
        3,
        'ضَعُوا كُرْسِيًّا لِلضَّيْفِ بَعْدَ غَدٍ.',
        'Put out a chair for the guest the day after tomorrow.',
      ],
      [0, 'وَصَلَ الْخَيَّاطُ أَمْسِ عِنْدَ الْفَجْرِ.', 'The tailor arrived at dawn yesterday.'],
      [
        1,
        'نَفْتَحُ الْمَعْرِضَ الْيَوْمَ بَعْدَ الْغَدَاءِ.',
        'We open the exhibition after lunch today.',
      ],
      [
        3,
        'أُلْغِيَتْ زِيَارَةُ الضَّيْفِ الْمُقَرَّرَةُ بَعْدَ غَدٍ.',
        'The guest’s visit planned for the day after tomorrow is cancelled.',
      ],
      [
        2,
        'أُلْغِيَ دَرْسُ غَدٍ فِي الْحَدِيقَةِ.',
        'Tomorrow’s lesson in the garden is cancelled.',
      ],
    ],
    ink: [
      [
        'I returned yesterday from a long trip in the mountains.',
        'عُدْتُ أَمْسِ مِنْ رِحْلَةٍ طَوِيلَةٍ فِي الْجِبَالِ.',
        'الْيَوْمَ',
      ],
      [
        'The exhibition opens today at the school after lunch.',
        'يُفْتَتَحُ الْمَعْرِضُ الْيَوْمَ فِي الْمَدْرَسَةِ بَعْدَ الْغَدَاءِ.',
        'أَمْسِ',
      ],
      [
        'We shall meet tomorrow morning at the door of the library.',
        'سَنَلْتَقِي غَدًا صَبَاحًا عِنْدَ بَابِ الْمَكْتَبَةِ.',
        'أَمْسِ',
      ],
      [
        'The post boat will arrive the day after tomorrow before noon.',
        'سَيَصِلُ قَارِبُ الْبَرِيدِ بَعْدَ غَدٍ قَبْلَ الظُّهْرِ.',
        'غَدًا',
      ],
      [
        'We finished the work on the steps yesterday evening.',
        'اِنْتَهَيْنَا مِنَ الْعَمَلِ فِي الدَّرَجِ مَسَاءَ أَمْسِ.',
        'غَدٍ',
      ],
      [
        'My sister is visiting the guest’s family this evening.',
        'تَزُورُ أُخْتِي أُسْرَةَ الضَّيْفِ فِي مَسَاءِ هٰذَا الْيَوْمِ.',
        'أَمْسِ',
      ],
    ],
    note: [
      'كَتَبَ أَخِي رِسَالَةً يَوْمَ الْأَرْبِعَاءِ يُخْبِرُنِي فِيهَا أَنَّهُ سَيَصِلُ بَعْدَ غَدٍ. وَضَعَ الرِّسَالَةَ فِي يَدِ سَاعِي الْبَرِيدِ. وَصَلَتْ إِلَيَّ يَوْمَ الْخَمِيسِ فَقَرَأْتُهَا لِأُمِّي. قَالَتْ إِنَّهَا سَتَذْهَبُ إِلَى الْمَحَطَّةِ غَدًا. تَعَجَّبْتُ مِنْ كَلَامِهَا فَأَشَارَتْ إِلَى التَّارِيخِ الْمَكْتُوبِ فِي أَعْلَى الصَّفْحَةِ. عِنْدَئِذٍ عَرَفْتُ أَنَّهُمَا يَقْصِدَانِ الْيَوْمَ نَفْسَهُ.',
      'On Wednesday my brother wrote that he would arrive the day after tomorrow. I received the letter on Thursday and read it to Mother. She said she would go to the station tomorrow. I was puzzled until she pointed to the date at the top. Then I knew they meant the same day.',
      'When does Mother expect him?',
      'Friday',
      'Saturday',
      'Thursday',
      'Mother speaks a day after the letter was written.',
    ],
  },
];
