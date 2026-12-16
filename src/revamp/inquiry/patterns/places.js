// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-046',
    title: 'First, second, third',
    brief:
      'Three boats take the same route each morning. The first boat to leave is sometimes the second one to arrive. A child has numbered the landings as well. Now the clerk wants everything in order.',
    ask: 'What tells you which position is meant?',
    options: [
      'A describing word after the noun',
      'How many objects the noun names',
      'The place of the noun in the line',
    ],
    why: 'Ordinals give a place in an order. First has a special pair of forms. For second and third you can hear the number underneath more easily. These words agree with the noun, including its article. First in a line can be different from first in a race.',
    tip: 'Find the word for first, second or third that comes after the boat, the trip or the landing. Ask what is being put in order.',
    question: 'Which position is named in each line?',
    bins: ['First', 'Second', 'Third'],
    finish:
      'The clerk puts two columns in the book. A place for leaving, a place for arriving. At the third landing he finds the first passenger still waiting for her brother.',
    example: [
      [
        0,
        'الْقَارِبُ الْأَوَّلُ فِي الصَّفِّ يَحْمِلُ الْبَرِيدَ إِلَى الْجَزِيرَةِ.',
        'The first boat in the line takes the post to the island.',
      ],
      [
        0,
        'الرِّحْلَةُ الْأُولَى تَبْدَأُ بَعْدَ طُلُوعِ الشَّمْسِ بِقَلِيلٍ.',
        'The first trip begins just after sunrise.',
      ],
      [
        1,
        'الْقَارِبُ الثَّانِي فِي الصَّفِّ يَحْمِلُ سَلَّاتِ الْفَاكِهَةِ.',
        'The second boat in the line carries fruit baskets.',
      ],
      [
        1,
        'الرِّحْلَةُ الثَّانِيَةُ تَنْقُلُ الْمُعَلِّمِينَ مِنَ الْقَرْيَةِ إِلَى الْمَدْرَسَةِ.',
        'The second trip takes the teachers from the village to the school.',
      ],
      [
        2,
        'الْقَارِبُ الثَّالِثُ أَسْرَعُ مِنْ جَمِيعِ الْقَوَارِبِ فِي الْمَرْسَى.',
        'The third boat is faster than all the boats at the mooring.',
      ],
      [
        2,
        'الرِّحْلَةُ الثَّالِثَةُ تَنْتَهِي عِنْدَ بَابِ السُّوقِ الْقَدِيمَةِ.',
        'The third trip ends at the gate of the old market.',
      ],
    ],
    sort: [
      [1, 'نَزَلْنَا فِي الْمَحَطَّةِ الثَّانِيَةِ.', 'We got off at the second stop.'],
      [0, 'جَلَسْتُ فِي الصَّفِّ الْأَوَّلِ.', 'I sat in the first row.'],
      [2, 'حَجَزْتُ الْمَقْعَدَ الثَّالِثَ هُنَا.', 'I reserved the third seat here.'],
      [0, 'وَصَلَتِ السَّفِينَةُ الْأُولَى صَبَاحًا.', 'The first ship arrived in the morning.'],
      [2, 'فَتَحْنَا النَّافِذَةَ الثَّالِثَةَ مَعًا.', 'We opened the third window together.'],
      [1, 'فِي الْبَابِ الثَّانِي مِفْتَاحٌ.', 'There is a key in the second door.'],
      [0, 'قَرَأْتُ الصَّفْحَةَ الْأُولَى وَحْدِي.', 'I read the first page on my own.'],
      [1, 'أَعَدْنَا السَّطْرَ الثَّانِي مَرَّتَيْنِ.', 'We repeated the second line twice.'],
    ],
    ink: [
      [
        'The first boat left the port before sunrise.',
        'غَادَرَ الْقَارِبُ الْأَوَّلُ الْمِينَاءَ قَبْلَ طُلُوعِ الشَّمْسِ.',
        'الْأُولَى',
      ],
      [
        'My brother got off at the second stop near the market.',
        'نَزَلَ أَخِي فِي الْمَحَطَّةِ الثَّانِيَةِ قُرْبَ السُّوقِ.',
        'الثَّانِي',
      ],
      [
        'The third trip took a whole hour this morning.',
        'اِسْتَغْرَقَتِ الرِّحْلَةُ الثَّالِثَةُ سَاعَةً كَامِلَةً هٰذَا الصَّبَاحَ.',
        'الثَّالِثُ',
      ],
      [
        'I left my bag on the second seat beside the window.',
        'تَرَكْتُ حَقِيبَتِي عَلَى الْمَقْعَدِ الثَّانِي بِجَانِبِ النَّافِذَةِ.',
        'الثَّانِيَةِ',
      ],
      [
        'I wrote my name on the first page of the new ledger.',
        'كَتَبْتُ اسْمِي عَلَى الصَّفْحَةِ الْأُولَى مِنَ الدَّفْتَرِ الْجَدِيدِ.',
        'الْأَوَّلِ',
      ],
      [
        'The sailors opened the third door at the end of the passage.',
        'فَتَحَ الْبَحَّارَةُ الْبَابَ الثَّالِثَ فِي آخِرِ الْمَمَرِّ.',
        'الثَّالِثَةَ',
      ],
    ],
    note: [
      'غَادَرَ الْقَارِبُ الْأَوَّلُ الْمِينَاءَ وَعَلَيْهِ سَلَّاتُ الْفَاكِهَةِ. خَرَجَ بَعْدَهُ قَارِبُ الْبَرِيدِ ثُمَّ قَارِبُ الْمَدْرَسَةِ. فِي مُنْتَصَفِ الطَّرِيقِ تَوَقَّفَ قَارِبُ الْفَاكِهَةِ لِيَأْخُذَ سَلَّةً نَسِيَهَا الْبَائِعُ عِنْدَ الْجِسْرِ. فَسَبَقَهُ قَارِبُ الْبَرِيدِ وَوَصَلَ إِلَى الْجَزِيرَةِ أَوَّلًا. وَصَلَتِ الْفَاكِهَةُ بَعْدَهُ مُبَاشَرَةً وَوَصَلَ الْأَطْفَالُ فِي الْقَارِبِ الثَّالِثِ قَبْلَ أَنْ يَرِنَّ جَرَسُ الْمَدْرَسَةِ.',
      'The fruit boat left first, followed by the post and then the school boat. Halfway across, the fruit boat stopped for a basket the seller had left at the bridge. The post went ahead and reached the island first. The fruit arrived next and the children in the third boat arrived before school rang.',
      'Which boat was second to arrive?',
      'The fruit boat',
      'The post boat',
      'The school boat',
      'One boat stopped, changing the arrival order.',
    ],
  },
];
