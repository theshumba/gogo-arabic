// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-077',
    title: 'It is said',
    brief:
      'A sign at the harbour says what people say about the old tower. A second sign says what the keeper says. Only one of them offers a name you can follow up.',
    ask: 'What hides the speaker in the first report?',
    options: ['The vowels of the present verb', 'The length of the story', 'The word for a tower'],
    why: 'Yaqūlu is “he says”. Yuqālu is “it is said”. In present passives the opening vowel is u and the vowel before the last consonant is a. Weak letters can lengthen that sound. A nameless report needs as much care as a named one.',
    tip: 'Look at the marks near the beginning and the end of the action. Find who reads, writes or says the words, if the line supplies them.',
    question: 'Does the opening action identify its source?',
    bins: ['Someone is named', 'Source left open'],
    finish:
      'The keeper puts a question under the new notice. Anyone who can see the island from the tower is invited to record the time and the weather.',
    example: [
      [
        1,
        'يُقَالُ إِنَّ الْجَزِيرَةَ تَظْهَرُ مِنْ أَعْلَى الْبُرْجِ عِنْدَ الْفَجْرِ.',
        'It is said that the island appears from the top of the tower at dawn.',
      ],
      [
        0,
        'يَقُولُ الْحَارِسُ إِنَّهُ يَرَى الْجَزِيرَةَ فِي الصَّبَاحِ الصَّافِي.',
        'The keeper says he sees the island on a clear morning.',
      ],
      [
        0,
        'يَكْتُبُ الْمَلَّاحُ وَقْتَ الْوُصُولِ فِي دَفْتَرِ الْمِينَاءِ الْكَبِيرِ.',
        'The sailor writes the arrival time in the large harbour log.',
      ],
      [
        1,
        'يُكْتَبُ وَقْتُ الْوُصُولِ فِي دَفْتَرٍ خَاصٍّ عِنْدَ الْبَوَّابَةِ.',
        'The arrival time is written in a special book at the gate.',
      ],
      [
        1,
        'تُقْرَأُ أَسْمَاءُ السُّفُنِ عَلَى الرَّصِيفِ قَبْلَ غُرُوبِ الشَّمْسِ.',
        'The names of the ships are read out on the jetty before sunset.',
      ],
      [
        0,
        'تَقْرَأُ الْمُوَظَّفَةُ أَسْمَاءَ السُّفُنِ عَلَى الرُّكَّابِ قَبْلَ الرَّحِيلِ.',
        'The clerk reads the ships’ names to the passengers before departure.',
      ],
    ],
    sort: [
      [0, 'يَقُولُ عَمِّي إِنَّ الْبَحْرَ هَادِئٌ.', 'My uncle says the sea is calm.'],
      [1, 'يُكْتَبُ التَّارِيخُ فَوْقَ السَّطْرِ.', 'The date is written above the line.'],
      [1, 'يُقَالُ إِنَّ الْبُرْجَ مَفْتُوحٌ.', 'It is said the tower is open.'],
      [0, 'يَفْتَحُ الْحَارِسُ الْبَابَ مُبَكِّرًا.', 'The keeper opens the door early.'],
      [0, 'تَكْتُبُ سَلْمَى خَبَرَ الْيَوْمِ.', 'Salma writes the news of the day.'],
      [1, 'يُفْتَحُ الْبَابُ بَعْدَ الشُّرُوقِ.', 'The door is opened after sunrise.'],
      [0, 'يَقْرَأُ الصَّبِيُّ رِسَالَةَ أَخِيهِ.', 'The boy reads his brother’s letter.'],
      [1, 'تُنْقَلُ الْبَضَائِعُ عِنْدَ الْفَجْرِ.', 'The goods are moved at dawn.'],
    ],
    ink: [
      [
        'It is said that the old tower is open every morning.',
        'يُقَالُ إِنَّ الْبُرْجَ الْقَدِيمَ مَفْتُوحٌ كُلَّ صَبَاحٍ.',
        'يَقُولُ',
      ],
      [
        'The keeper says he sees the island from here.',
        'يَقُولُ الْحَارِسُ إِنَّهُ يَرَى الْجَزِيرَةَ مِنْ هُنَا.',
        'يُقَالُ',
      ],
      [
        'The name of the ship is written at the top of the page.',
        'يُكْتَبُ اسْمُ السَّفِينَةِ فِي أَعْلَى الصَّفْحَةِ.',
        'يَكْتُبُ',
      ],
      [
        'The harbour clerk writes the date in a large book every day.',
        'يَكْتُبُ مُوَظَّفُ الْمِينَاءِ التَّارِيخَ فِي دَفْتَرٍ كَبِيرٍ كُلَّ يَوْمٍ.',
        'يُكْتَبُ',
      ],
      [
        'The names of the passengers are read out before the ship leaves.',
        'تُقْرَأُ أَسْمَاءُ الرُّكَّابِ قَبْلَ رَحِيلِ السَّفِينَةِ.',
        'تَقْرَأُ',
      ],
      [
        'Salma reads the news of the day to her little brother.',
        'تَقْرَأُ سَلْمَى خَبَرَ الْيَوْمِ عَلَى أَخِيهَا الصَّغِيرِ.',
        'تُقْرَأُ',
      ],
    ],
    note: [
      'يُقَالُ فِي الْمِينَاءِ إِنَّ الْجَزِيرَةَ تَظْهَرُ كُلَّ صَبَاحٍ مِنَ الْبُرْجِ. صَعِدَتْ سَلْمَى إِلَى أَعْلَاهُ ثَلَاثَ مَرَّاتٍ فِي أُسْبُوعٍ وَاحِدٍ. رَأَتِ الْجَزِيرَةَ مَرَّةً وَاحِدَةً. وَفِي الْمَرَّتَيْنِ الْأُخْرَيَيْنِ كَانَ الضَّبَابُ كَثِيفًا. سَأَلَتِ الْحَارِسَ عَنِ الْخَبَرِ فَقَالَ «أَنَا أَقُولُ إِنَّهَا تَظْهَرُ فِي الصَّبَاحِ الصَّافِي. مَنْ أَضَافَ كَلِمَةَ كُلٍّ إِلَى كَلَامِي؟»',
      'At the harbour it is said that the island is visible from the tower every morning. Salma climbed to the top three times in one week. She saw the island just once. The other two times the fog was thick. She asked the keeper about the report. He said, “I say it appears on a clear morning. Who added the word ‘every’ to what I said?”',
      'Which version fits both the keeper and Salma’s visits?',
      'It can be seen on a clear morning.',
      'It can be seen every morning.',
      'The keeper has never seen it.',
      'Which mornings had fog?',
    ],
  },
  {
    id: 'PAT-078',
    title: 'He wants to go',
    brief:
      'The weaver has a list of jobs. Her assistant is still learning. He can name the things he wants, but a basket and a wish to carry one are two different entries.',
    ask: 'What comes between a wish and a second verb?',
    options: [
      'A little word pronounced an',
      'The name of the person twice',
      'A word for yesterday',
    ],
    why: 'Urīdu kitāban asks for a book. Urīdu an aqraʾa asks to read. After an the present verb is in the subjunctive. In the regular singular examples the final u becomes a. The person can change between the two verbs.',
    tip: 'Look after “wants”. Does the next word name an object, or is there a little bridge to something someone will do?',
    question: 'What is wanted?',
    bins: ['A thing', 'An action'],
    finish:
      'The assistant adds a line of his own. By tomorrow, he would like the weaver to write down how she chooses the colour of the first thread.',
    example: [
      [
        0,
        'يُرِيدُ الْفَتَى سَلَّةً وَاسِعَةً لِحَمْلِ كُرَاتِ الصُّوفِ الْمُلَوَّنِ.',
        'The lad wants a wide basket for carrying balls of coloured wool.',
      ],
      [
        1,
        'يُرِيدُ الْفَتَى أَنْ يَحْمِلَ سَلَّةَ الصُّوفِ إِلَى الْوَرْشَةِ.',
        'The lad wants to carry the basket of wool to the workshop.',
      ],
      [
        1,
        'تُرِيدُ النَّسَّاجَةُ أَنْ يَحْضُرَ مُسَاعِدُهَا قَبْلَ وَقْتِ الْغَدَاءِ.',
        'The weaver wants her assistant to come before lunchtime.',
      ],
      [
        0,
        'تُرِيدُ النَّسَّاجَةُ خَيْطًا أَزْرَقَ طَوِيلًا لِطَرَفِ الْبِسَاطِ الْجَدِيدِ.',
        'The weaver wants a long blue thread for the edge of the new carpet.',
      ],
      [
        0,
        'أُرِيدُ قَلَمًا رَفِيعًا وَوَرَقَةً كَبِيرَةً لِرَسْمِ هٰذَا النَّقْشِ.',
        'I want a fine pen and a large sheet of paper for drawing this pattern.',
      ],
      [
        1,
        'أُرِيدُ أَنْ أَرْسُمَ هٰذَا النَّقْشَ قَبْلَ أَنْ أَنْسَاهُ.',
        'I want to draw this pattern before I forget it.',
      ],
    ],
    sort: [
      [1, 'نُرِيدُ أَنْ نَفْتَحَ الدُّكَّانَ مُبَكِّرًا.', 'We want to open the shop early.'],
      [0, 'يُرِيدُ جَارِي بِسَاطًا صَغِيرًا.', 'My neighbour wants a small rug.'],
      [1, 'أُرِيدُ أَنْ تُسَاعِدَنِي أُخْتِي.', 'I want my sister to help me.'],
      [0, 'تُرِيدُ أُمِّي ثَلَاثَ بَكَرَاتٍ.', 'Mother wants three spools.'],
      [0, 'أُرِيدُ مَاءً مِنْ فَضْلِكَ.', 'I want some water, please.'],
      [1, 'تُرِيدُ سَلْمَى أَنْ تَتَعَلَّمَ النَّسْجَ.', 'Salma wants to learn weaving.'],
      [1, 'يُرِيدُ أَبِي أَنْ يَجْلِسَ هُنَا.', 'Father wants to sit here.'],
      [0, 'نُرِيدُ خُيُوطًا مِنَ الْقُطْنِ.', 'We want cotton threads.'],
    ],
    ink: [
      [
        'I want to read this book in the garden.',
        'أُرِيدُ أَنْ أَقْرَأَ هٰذَا الْكِتَابَ فِي الْحَدِيقَةِ.',
        'أَقْرَأُ',
      ],
      [
        'The weaver wants a long blue thread for the rug.',
        'تُرِيدُ النَّسَّاجَةُ خَيْطًا أَزْرَقَ طَوِيلًا لِلْبِسَاطِ.',
        'أَنْ',
      ],
      [
        'The boy wants to carry the big basket to the shop.',
        'يُرِيدُ الْوَلَدُ أَنْ يَحْمِلَ السَّلَّةَ الْكَبِيرَةَ إِلَى الدُّكَّانِ.',
        'يَحْمِلُ',
      ],
      [
        'We want to open the little workshop early tomorrow.',
        'نُرِيدُ أَنْ نَفْتَحَ الْوَرْشَةَ الصَّغِيرَةَ مُبَكِّرًا غَدًا.',
        'نَفْتَحُ',
      ],
      [
        'Mother wants Salma to draw this pattern on the paper.',
        'تُرِيدُ أُمِّي أَنْ تَرْسُمَ سَلْمَى هٰذَا النَّقْشَ عَلَى الْوَرَقَةِ.',
        'تَرْسُمُ',
      ],
      [
        'I want my brother to help me choose the colour of the thread.',
        'أُرِيدُ أَنْ يُسَاعِدَنِي أَخِي فِي اخْتِيَارِ لَوْنِ الْخَيْطِ.',
        'يُسَاعِدُنِي',
      ],
    ],
    note: [
      'قَالَتِ النَّسَّاجَةُ لِمُسَاعِدِهَا «أُرِيدُ سَلَّةً عِنْدَ الْبَابِ». وَضَعَ الْفَتَى سَلَّةً فَارِغَةً هُنَاكَ. بَعْدَ قَلِيلٍ قَالَتْ «أُرِيدُ أَنْ تَحْمِلَ سَلَّةَ الصُّوفِ إِلَى جَارَتِنَا». حَمَلَ الْفَتَى السَّلَّةَ الْفَارِغَةَ وَخَرَجَ. عِنْدَ الْبَابِ سَمِعَ صَوْتَ النَّسَّاجَةِ تُنَادِيهِ. نَظَرَ إِلَى مَا فِي يَدِهِ ثُمَّ إِلَى السَّلَّةِ الْمُمْتَلِئَةِ تَحْتَ الطَّاوِلَةِ. ضَحِكَ وَعَادَ خُطْوَتَيْنِ.',
      'The weaver told her assistant she wanted a basket by the door. He put an empty basket there. A little later she asked him to take the basket of wool to their neighbour. He picked up the empty basket and went out. At the door he heard her calling him. He looked at what he held, then at the full basket under the table. He laughed and went back two steps.',
      'Which basket should leave the workshop?',
      'The full one under the table',
      'The empty one by the door',
      'Both baskets tied together',
      'The first request had already been carried out.',
    ],
  },
];
