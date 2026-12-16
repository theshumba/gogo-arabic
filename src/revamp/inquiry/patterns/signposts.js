// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-034',
    title: 'Places named for what happens there',
    brief:
      'The town sign painter has run out of room. Instead of writing “the place where we study” he wants a single word for each destination. Three of the signs have no pictures yet.',
    ask: 'What do the words naming the places have in common?',
    options: ['An extra m near the beginning', 'A long ū at the end', 'A doubled middle consonant'],
    why: 'Many nouns for places start with an extra m. Compare study and school, cook and kitchen. The other main letters stay in order. A final round t is possible. The pattern gives you a clue to meaning, although it cannot predict every word.',
    tip: 'Take the letters for planting, playing or swimming. See if you can still find them after the first m on a sign.',
    question: 'Does the first word name a place or tell what happened there?',
    bins: ['A place', 'An action'],
    finish:
      'The three bare posts get a sheaf of wheat, a ball and a ripple of water. By the end of the afternoon a little boy has read the names with his hands over the pictures.',
    example: [
      [
        1,
        'دَرَسَ أَخِي الْحِسَابَ مَعَ أَصْدِقَائِهِ فِي الصَّبَاحِ الْبَاكِرِ.',
        'My brother studied arithmetic with his friends early in the morning.',
      ],
      [
        0,
        'مَدْرَسَةُ أَخِي تَفْتَحُ أَبْوَابَهَا لِلصِّغَارِ قَبْلَ السَّاعَةِ الثَّامِنَةِ.',
        'My brother’s school opens its doors to the children before eight.',
      ],
      [
        1,
        'طَبَخَ أَبِي الْأَرُزَّ مَعَ الْبَصَلِ فِي قِدْرٍ كَبِيرَةٍ.',
        'Father cooked rice with onions in a large pot.',
      ],
      [
        0,
        'مَطْبَخُ الْبَيْتِ يَقَعُ خَلْفَ الْبَابِ الْأَزْرَقِ عَنْ يَسَارِكَ.',
        'The kitchen of the house is behind the blue door on your left.',
      ],
      [
        1,
        'كَتَبَ صَدِيقِي كِتَابًا صَغِيرًا عَنْ قُرَى الْوَادِي.',
        'My friend wrote a little book about the valley villages.',
      ],
      [
        0,
        'مَكْتَبَةُ الْمَدِينَةِ تَحْتَفِظُ بِأَوَّلِ نُسْخَةٍ مِنْ كِتَابِهِ.',
        'The city library keeps the first copy of his book.',
      ],
    ],
    sort: [
      [1, 'زَرَعَ عَمِّي قَمْحًا وَشَعِيرًا.', 'My uncle planted wheat and barley.'],
      [0, 'مَزْرَعَةُ عَمِّي قُرْبَ النَّهْرِ.', 'My uncle’s farm is near the river.'],
      [
        0,
        'مَلْعَبُ الْمَدْرَسَةِ كَبِيرٌ وَوَاسِعٌ.',
        'The school playground is large and spacious.',
      ],
      [1, 'لَعِبَ أَخِي بَعْدَ الدَّرْسِ.', 'My brother played after the lesson.'],
      [1, 'سَبَحَ صَدِيقِي سَاعَةً كَامِلَةً.', 'My friend swam for a whole hour.'],
      [0, 'مَسْبَحُ الْحَيِّ مَفْتُوحٌ الْيَوْمَ.', 'The local pool is open today.'],
      [
        0,
        'مَخْبَزُ الْقَرْيَةِ أَمَامَ الْمَدْرَسَةِ.',
        'The village bakery is opposite the school.',
      ],
      [1, 'خَبَزَ الْجَارُ خُبْزًا لِلْأَطْفَالِ.', 'The neighbour baked bread for the children.'],
    ],
    ink: [
      [
        'I went to the city library after the last lesson ended.',
        'ذَهَبْتُ إِلَى مَكْتَبَةِ الْمَدِينَةِ بَعْدَ انْتِهَاءِ الدَّرْسِ الْأَخِيرِ.',
        'كَتَبَ',
      ],
      [
        'My father cooked the rice in the kitchen of our new home.',
        'طَبَخَ أَبِي الْأَرُزَّ فِي مَطْبَخِ بَيْتِنَا الْجَدِيدِ.',
        'مَدْرَسَةِ',
      ],
      [
        'The boys played ball in the school playground after lunch.',
        'لَعِبَ الْأَوْلَادُ بِالْكُرَةِ فِي مَلْعَبِ الْمَدْرَسَةِ بَعْدَ الْغَدَاءِ.',
        'لَعِبَتْ',
      ],
      [
        'We planted wheat on my uncle’s farm beside the river.',
        'زَرَعْنَا الْقَمْحَ فِي مَزْرَعَةِ عَمِّي بِجَانِبِ النَّهْرِ.',
        'زِرَاعَةِ',
      ],
      [
        'My brother swam at the neighbourhood pool for a whole hour.',
        'سَبَحَ أَخِي فِي مَسْبَحِ الْحَيِّ سَاعَةً كَامِلَةً.',
        'مَلْعَبِ',
      ],
      [
        'We bought hot bread from the village bakery before sunrise.',
        'اِشْتَرَيْنَا خُبْزًا سَاخِنًا مِنْ مَخْبَزِ الْقَرْيَةِ قَبْلَ الشُّرُوقِ.',
        'خَبَزَ',
      ],
    ],
    note: [
      'رَسَمَ الرَّسَّامُ كُرَةً عَلَى لَوْحَةٍ وَسُنْبُلَةً عَلَى لَوْحَةٍ أُخْرَى. وَقَبْلَ أَنْ يَكْتُبَ الْكَلِمَاتِ هَبَّتْ رِيحٌ قَوِيَّةٌ فَسَقَطَتِ اللَّوْحَتَانِ. أَعَادَهُمَا صَبِيٌّ إِلَى مَكَانَيْهِمَا وَكَتَبَ تَحْتَ الْكُرَةِ كَلِمَةَ الْمَلْعَبِ. سَأَلَهُ الرَّسَّامُ مَنْ عَلَّمَهُ هٰذِهِ الْكَلِمَةَ. قَالَ إِنَّهُ يَقْرَؤُهَا كُلَّ يَوْمٍ وَهُوَ يَنْتَظِرُ أَخَاهُ عِنْدَ الْبَابِ الْخَلْفِيِّ لِلْمَدْرَسَةِ.',
      'An artist painted a ball on one sign and an ear of grain on another. A gust blew them down before he wrote the words. A boy put them back and wrote “playground” under the ball. Asked who taught him the word, he explained that he read it every day while waiting for his brother at the back gate of the school.',
      'Where had the boy seen the missing word before?',
      'At the back gate of the school',
      'At his uncle’s farm',
      'On the sign with the ear of grain',
      'Think about who the boy waits for.',
    ],
  },
];
