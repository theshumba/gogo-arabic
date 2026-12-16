// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-048',
    title: 'What time is it?',
    brief:
      'Four courtyard sundials have been copied on paper at different times of the morning. A bell keeper has written the appointments in words. Help him place each little drawing in the right envelope.',
    ask: 'Where does the word for a quarter appear?',
    options: [
      'After the hour, with an extra word for past or to',
      'Always before the hour',
      'Only in the afternoon',
    ],
    why: 'For a quarter past we say the hour and a quarter. For half past use the hour and a half. For a quarter to, give the coming hour and take away a quarter. The hour names take the feminine form, as the word for hour is feminine.',
    tip: 'Read the hour first. With the word meaning “except”, go back a quarter from that hour. The paper drawings are teaching scales, with noon at the top.',
    question: 'Which sundial goes with the appointment in this line?',
    bins: ['8.00', '9.15', '10.30', '11.45'],
    finish:
      'The bell keeper hands you a note for noon. You look up from the fourth dial. There is just enough time to take it across the courtyard.',
    example: [
      [
        0,
        'السَّاعَةُ الْآنَ الثَّامِنَةُ تَمَامًا وَقَدْ فُتِحَ بَابُ السَّاحَةِ.',
        'It is exactly eight now and the courtyard gate has opened.',
      ],
      [
        1,
        'السَّاعَةُ التَّاسِعَةُ وَالرُّبُعُ وَالْأَطْفَالُ يَنْتَظِرُونَ بِجَانِبِ الْمِزْوَلَةِ.',
        'It is a quarter past nine and the children are waiting beside the sundial.',
      ],
      [
        2,
        'السَّاعَةُ الْعَاشِرَةُ وَالنِّصْفُ وَالْمُعَلِّمُ يَرْسُمُ مَكَانَ الظِّلِّ.',
        'It is half past ten and the teacher is drawing the position of the shadow.',
      ],
      [
        3,
        'السَّاعَةُ الثَّانِيَةَ عَشْرَةَ إِلَّا رُبْعًا وَالظِّلُّ يَقْتَرِبُ مِنَ الْوَسَطِ.',
        'It is a quarter to twelve and the shadow is approaching the middle.',
      ],
      [
        1,
        'وَصَلْنَا إِلَى الْمَدْرَسَةِ فِي السَّاعَةِ التَّاسِعَةِ وَالرُّبُعِ صَبَاحًا.',
        'We reached school at a quarter past nine in the morning.',
      ],
      [
        3,
        'خَرَجْنَا مِنَ السَّاحَةِ فِي السَّاعَةِ الثَّانِيَةَ عَشْرَةَ إِلَّا رُبْعًا.',
        'We left the courtyard at a quarter to twelve.',
      ],
    ],
    sort: [
      [2, 'نَلْتَقِي فِي الْعَاشِرَةِ وَالنِّصْفِ.', 'We meet at half past ten.'],
      [0, 'يَبْدَأُ الدَّرْسُ فِي الثَّامِنَةِ تَمَامًا.', 'The lesson begins at eight sharp.'],
      [
        1,
        'يَصِلُ الْبَرِيدُ فِي التَّاسِعَةِ وَالرُّبُعِ.',
        'The post comes at a quarter past nine.',
      ],
      [
        3,
        'مَوْعِدُنَا فِي الثَّانِيَةَ عَشْرَةَ إِلَّا رُبْعًا.',
        'We meet at a quarter to twelve.',
      ],
      [0, 'سَنَخْرُجُ عِنْدَ السَّاعَةِ الثَّامِنَةِ.', 'We will leave at eight o’clock.'],
      [
        3,
        'السَّاعَةُ الْآنَ الثَّانِيَةَ عَشْرَةَ إِلَّا رُبْعًا.',
        'It is a quarter to twelve now.',
      ],
      [
        2,
        'سَيَرِنُّ الْجَرَسُ فِي الْعَاشِرَةِ وَالنِّصْفِ.',
        'The bell will ring at half past ten.',
      ],
      [
        1,
        'نَفْتَحُ الْمَكْتَبَةَ فِي التَّاسِعَةِ وَالرُّبُعِ.',
        'We open the library at a quarter past nine.',
      ],
    ],
    ink: [
      [
        'The courtyard gate opens at exactly eight every morning.',
        'يُفْتَحُ بَابُ السَّاحَةِ فِي السَّاعَةِ الثَّامِنَةِ تَمَامًا كُلَّ صَبَاحٍ.',
        'التَّاسِعَةِ',
      ],
      [
        'We met beside the sundial at a quarter past nine.',
        'اِلْتَقَيْنَا بِجَانِبِ الْمِزْوَلَةِ فِي السَّاعَةِ التَّاسِعَةِ وَالرُّبُعِ.',
        'وَالنِّصْفِ',
      ],
      [
        'The reading lesson starts at half past ten in the morning.',
        'يَبْدَأُ دَرْسُ الْقِرَاءَةِ فِي السَّاعَةِ الْعَاشِرَةِ وَالنِّصْفِ صَبَاحًا.',
        'وَالرُّبُعِ',
      ],
      [
        'I returned to the house at a quarter to twelve.',
        'عُدْتُ إِلَى الْبَيْتِ فِي السَّاعَةِ الثَّانِيَةَ عَشْرَةَ إِلَّا رُبْعًا.',
        'وَالرُّبُعِ',
      ],
      [
        'My brother heard the school bell at a quarter past nine.',
        'سَمِعَ أَخِي جَرَسَ الْمَدْرَسَةِ فِي التَّاسِعَةِ وَالرُّبُعِ.',
        'وَالنِّصْفِ',
      ],
      [
        'We marked the position of the shadow on paper at half past ten.',
        'حَدَّدْنَا مَكَانَ الظِّلِّ عَلَى الْوَرَقِ فِي الْعَاشِرَةِ وَالنِّصْفِ.',
        'وَالرُّبُعِ',
      ],
    ],
    note: [
      'وَصَلْتُ إِلَى الْمَكْتَبَةِ فِي السَّاعَةِ التَّاسِعَةِ وَالرُّبُعِ. كَتَبَ الْحَارِسُ عَلَى الْبَابِ أَنَّ الْقَاعَةَ سَتَفْتَحُ فِي الْعَاشِرَةِ وَالنِّصْفِ. جَلَسْتُ فِي الظِّلِّ وَقَرَأْتُ كِتَابًا لِمُدَّةِ سَاعَةٍ كَامِلَةٍ. ثُمَّ قُمْتُ إِلَى الْبَابِ فَوَجَدْتُهُ مُغْلَقًا. نَظَرْتُ إِلَى الْمِزْوَلَةِ فَجَلَسْتُ مَرَّةً أُخْرَى. كَانَ عِنْدِي وَقْتٌ لِقِرَاءَةِ صَفْحَتَيْنِ قَبْلَ أَنْ يَفْتَحَ الْحَارِسُ.',
      'I arrived at the library at a quarter past nine. The guard had written that the hall would open at half past ten. I sat in the shade and read for an hour. The door was still shut. After looking at the sundial I sat down again. I had time for two more pages before the guard opened up.',
      'How much time was left after the hour of reading?',
      'A quarter of an hour',
      'Half an hour',
      'An hour',
      'An hour after a quarter past nine is a quarter past ten.',
    ],
  },
];
