// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-111',
    title: 'One verb for a whole crowd',
    brief:
      'A crowd of porters arrives together. The apprentice writes their arrival twice. Her teacher says the two sentences need different endings on the action.',
    ask: 'What decides how much of the crowd we see in the verb?',
    options: [
      'Whether the verb comes before or after the named group',
      'How many sacks they carry',
      'The time of day',
    ],
    why: 'In these formal Arabic examples a verb before its named human subject stays singular. It still distinguishes masculine and feminine. Start with the group and the following verb shows full agreement. Compare ḥaḍara l-ʿummālu with al-ʿummālu ḥaḍarū.',
    tip: 'Find the people in the line. Is there a sign on the verb for a pair or a whole group?',
    question: 'What shape has the first verb taken?',
    bins: ['Singular before a group', 'Matches the group in full'],
    finish:
      'The apprentice draws a single footprint at the start of the first line. On the next she draws a row of feet after the word for porters.',
    example: [
      [
        0,
        'حَضَرَ الْعُمَّالُ إِلَى سَاحَةِ السُّوقِ قَبْلَ طُلُوعِ الشَّمْسِ.',
        'The workers came to the market square before sunrise.',
      ],
      [
        1,
        'الْعُمَّالُ حَضَرُوا إِلَى سَاحَةِ السُّوقِ قَبْلَ طُلُوعِ الشَّمْسِ.',
        'The workers came to the market square before sunrise.',
      ],
      [
        1,
        'الْحَمَّالَانِ رَفَعَا الصُّنْدُوقَ الْخَشَبِيَّ عَنْ أَرْضِ الْمَخْزَنِ.',
        'The two porters lifted the wooden chest off the store floor.',
      ],
      [
        0,
        'رَفَعَ الْحَمَّالَانِ الصُّنْدُوقَ الْخَشَبِيَّ عَنْ أَرْضِ الْمَخْزَنِ.',
        'The two porters lifted the wooden chest off the store floor.',
      ],
      [
        0,
        'وَصَلَتِ الْخَيَّاطَاتُ إِلَى الْوَرْشَةِ مَعَ أَوَّلِ عَرَبَةٍ.',
        'The seamstresses arrived at the workshop with the first cart.',
      ],
      [
        1,
        'الْخَيَّاطَاتُ وَصَلْنَ إِلَى الْوَرْشَةِ مَعَ أَوَّلِ عَرَبَةٍ.',
        'The seamstresses arrived at the workshop with the first cart.',
      ],
    ],
    sort: [
      [0, 'جَلَسَ الضُّيُوفُ تَحْتَ الشَّجَرَةِ.', 'The guests sat under the tree.'],
      [1, 'الْبَنَاتُ رَتَّبْنَ أَكْوَابَ الشَّايِ.', 'The girls arranged the tea cups.'],
      [1, 'الْجَارَانِ حَمَلَا الْمَقْعَدَ مَعًا.', 'The neighbours carried the seat together.'],
      [0, 'خَرَجَتِ الْمُعَلِّمَاتُ مِنَ الْمَدْرَسَةِ.', 'The teachers came out of school.'],
      [1, 'الْحَمَّالُونَ عَادُوا بَعْدَ الْغَدَاءِ.', 'The porters came back after lunch.'],
      [0, 'وَصَلَ الطِّفْلَانِ فِي الْمَوْعِدِ.', 'The two children arrived on time.'],
      [0, 'اِنْتَظَرَ التَّلَامِيذُ عِنْدَ الْبَوَّابَةِ.', 'The pupils waited at the gate.'],
      [1, 'الْأُخْتَانِ جَلَسَتَا قُرْبَ أُمِّهِمَا.', 'The sisters sat near their mother.'],
    ],
    ink: [
      [
        'The workers reached the old market before noon. Begin with the verb.',
        'وَصَلَ الْعُمَّالُ إِلَى السُّوقِ الْقَدِيمَةِ قَبْلَ الظُّهْرِ.',
        'وَصَلُوا',
      ],
      [
        'The workers reached the old market before noon. Begin with the workers.',
        'الْعُمَّالُ وَصَلُوا إِلَى السُّوقِ الْقَدِيمَةِ قَبْلَ الظُّهْرِ.',
        'وَصَلَ',
      ],
      [
        'The two porters put the chest by the wooden door this morning. Begin with the porters.',
        'الْحَمَّالَانِ وَضَعَا الصُّنْدُوقَ بِجَانِبِ الْبَابِ الْخَشَبِيِّ هٰذَا الصَّبَاحَ.',
        'وَضَعَ',
      ],
      [
        'The two porters put the chest by the wooden door this morning. Begin with the verb.',
        'وَضَعَ الْحَمَّالَانِ الصُّنْدُوقَ بِجَانِبِ الْبَابِ الْخَشَبِيِّ هٰذَا الصَّبَاحَ.',
        'وَضَعَا',
      ],
      [
        'The seamstresses returned to the workshop after lunch today. Begin with them.',
        'الْخَيَّاطَاتُ عُدْنَ إِلَى الْوَرْشَةِ بَعْدَ الْغَدَاءِ الْيَوْمَ.',
        'عَادَتْ',
      ],
      [
        'The seamstresses returned to the workshop after lunch today. Begin with the verb.',
        'عَادَتِ الْخَيَّاطَاتُ إِلَى الْوَرْشَةِ بَعْدَ الْغَدَاءِ الْيَوْمَ.',
        'عُدْنَ',
      ],
    ],
    note: [
      'قَرَأَ الصَّبِيُّ فِي سِجِلِّ الْمَخْزَنِ «وَصَلَ الْحَمَّالُونَ عِنْدَ الْفَجْرِ». قَالَ «كُتِبَ وَصَلَ، فَلَا بُدَّ أَنَّ رَجُلًا وَاحِدًا جَاءَ». أَخَذَتْ أُخْتُهُ الْوَرَقَةَ وَكَتَبَتْ تَحْتَ السَّطْرِ «الْحَمَّالُونَ وَصَلُوا عِنْدَ الْفَجْرِ». فَتَحَتْ لَهُ صَفْحَةَ الْأُجُورِ، فَرَأَى خَمْسَةَ أَسْمَاءٍ بِجَانِبِ كُلِّ اسْمٍ مَبْلَغٌ وَاحِدٌ. رَجَعَ إِلَى السَّطْرِ الْأَوَّلِ وَوَضَعَ إِصْبَعَهُ عَلَى الْكَلِمَةِ الثَّانِيَةِ.',
      'The boy read in the store log, “The porters arrived at dawn.” He saw the singular verb and said that only one man could have arrived. His sister wrote the same news below, beginning with the porters. She opened the pay page and he saw five names, each beside an amount. He returned to the first line and put his finger on the second word.',
      'Which part of the original entry tells him there was a group?',
      'The noun for the porters',
      'The singular ending on the opening verb',
      'The time of dawn',
      'What does the second word name?',
    ],
  },
  {
    id: 'PAT-112',
    title: 'The one who does it',
    brief:
      'A porter and a shopkeeper exchange places in two accounts of a delivery. Follow the ending that shows which person did the job, even when the other person comes first.',
    ask: 'Which mark points out the doer in these active sentences?',
    options: [
      'A final u or un on a singular noun',
      'A final a in every example',
      'The first name you see',
    ],
    why: 'The subject of an active verb is nominative. For these ordinary singular nouns that means a final u with “the”, or often un without it. The object can come first. Watch the endings before deciding.',
    tip: 'Find the name ending with a little curl like a tiny w. For these pairs its partner has the short a sound.',
    question: 'Who does the opening action?',
    bins: ['The porter', 'The merchant'],
    finish:
      'The shopkeeper takes the porter’s place for a single trip. Now the invitation to sit down and drink a little water makes sense the other way round.',
    example: [
      [
        0,
        'سَاعَدَ الْحَمَّالُ التَّاجِرَ فِي رَفْعِ الصُّنْدُوقِ إِلَى الْعَرَبَةِ.',
        'The porter helped the merchant lift the chest onto the cart.',
      ],
      [
        1,
        'سَاعَدَ الْحَمَّالَ التَّاجِرُ فِي رَفْعِ الصُّنْدُوقِ إِلَى الْعَرَبَةِ.',
        'The merchant helped the porter lift the chest onto the cart.',
      ],
      [
        1,
        'نَادَى التَّاجِرُ الْحَمَّالَ مِنْ بَابِ الدُّكَّانِ الْمُطِلِّ عَلَى السُّوقِ.',
        'The merchant called the porter from the shop door overlooking the market.',
      ],
      [
        0,
        'نَادَى التَّاجِرَ الْحَمَّالُ مِنْ بَابِ الدُّكَّانِ الْمُطِلِّ عَلَى السُّوقِ.',
        'The porter called the merchant from the shop door overlooking the market.',
      ],
      [
        1,
        'شَكَرَ تَاجِرٌ حَمَّالًا عَلَى مُسَاعَدَتِهِ فِي هٰذَا الصَّبَاحِ.',
        'A merchant thanked a porter for his help this morning.',
      ],
      [
        0,
        'شَكَرَ حَمَّالٌ تَاجِرًا عَلَى مُسَاعَدَتِهِ فِي هٰذَا الصَّبَاحِ.',
        'A porter thanked a merchant for his help this morning.',
      ],
    ],
    sort: [
      [0, 'زَارَ التَّاجِرَ الْحَمَّالُ أَمْسِ.', 'The porter visited the merchant yesterday.'],
      [1, 'زَارَ التَّاجِرُ الْحَمَّالَ أَمْسِ.', 'The merchant visited the porter yesterday.'],
      [
        0,
        'سَأَلَ الْحَمَّالُ التَّاجِرَ عَنِ الطَّرِيقِ.',
        'The porter asked the merchant for directions.',
      ],
      [
        1,
        'سَأَلَ الْحَمَّالَ التَّاجِرُ عَنِ الطَّرِيقِ.',
        'The merchant asked the porter for directions.',
      ],
      [1, 'قَابَلَ تَاجِرٌ حَمَّالًا هُنَا.', 'A merchant met a porter here.'],
      [0, 'قَابَلَ حَمَّالٌ تَاجِرًا هُنَا.', 'A porter met a merchant here.'],
      [
        0,
        'اِنْتَظَرَ الْحَمَّالُ التَّاجِرَ طَوِيلًا.',
        'The porter waited a long time for the merchant.',
      ],
      [
        1,
        'اِنْتَظَرَ الْحَمَّالَ التَّاجِرُ طَوِيلًا.',
        'The merchant waited a long time for the porter.',
      ],
    ],
    ink: [
      [
        'The porter helped the merchant carry the heavy sack. Put the porter first after the verb.',
        'سَاعَدَ الْحَمَّالُ التَّاجِرَ فِي حَمْلِ الْكِيسِ الثَّقِيلِ.',
        'الْحَمَّالَ',
        'التَّاجِرُ',
      ],
      [
        'The merchant helped the porter carry the heavy sack. Put the porter first after the verb.',
        'سَاعَدَ الْحَمَّالَ التَّاجِرُ فِي حَمْلِ الْكِيسِ الثَّقِيلِ.',
        'الْحَمَّالُ',
        'التَّاجِرَ',
      ],
      [
        'The merchant called the porter from the shop door. Put the merchant first after the verb.',
        'نَادَى التَّاجِرُ الْحَمَّالَ مِنْ عِنْدِ بَابِ الدُّكَّانِ.',
        'التَّاجِرَ',
        'الْحَمَّالُ',
      ],
      [
        'The porter called the merchant from the shop door. Put the merchant first after the verb.',
        'نَادَى التَّاجِرَ الْحَمَّالُ مِنْ عِنْدِ بَابِ الدُّكَّانِ.',
        'التَّاجِرُ',
        'الْحَمَّالَ',
      ],
      [
        'A merchant thanked a porter for carrying the goods to the shop.',
        'شَكَرَ تَاجِرٌ حَمَّالًا عَلَى حَمْلِ الْبِضَاعَةِ إِلَى الدُّكَّانِ.',
        'تَاجِرًا',
      ],
      [
        'A porter thanked a merchant for carrying the goods to the shop.',
        'شَكَرَ حَمَّالٌ تَاجِرًا عَلَى حَمْلِ الْبِضَاعَةِ إِلَى الدُّكَّانِ.',
        'حَمَّالًا',
      ],
    ],
    note: [
      'فِي السُّوقِ كَتَبَ التِّلْمِيذُ «سَاعَدَ الْحَمَّالَ التَّاجِرُ». سَأَلَهُ مُعَلِّمُهُ عَنْ عَمَلِ التَّاجِرِ فَقَالَ «كَانَ الْحَمَّالُ يَرْفَعُ كِيسًا ثَقِيلًا وَحْدَهُ. خَرَجَ التَّاجِرُ مِنْ دُكَّانِهِ وَحَمَلَ الطَّرَفَ الثَّانِيَ مَعَهُ». نَظَرَ الْمُعَلِّمُ إِلَى الضَّمَّةِ عَلَى آخِرِ كَلِمَةِ «التَّاجِرُ» وَقَالَ «دَعْهَا فِي مَكَانِهَا». أَرَادَ زَمِيلُهُ أَنْ يَنْقُلَهَا إِلَى الْكَلِمَةِ الْأُولَى بَعْدَ الْفِعْلِ.',
      'At the market the pupil wrote that the merchant had helped the porter, placing the porter first after the verb. His teacher asked what the merchant had done. The porter was lifting a heavy sack alone, he explained. The merchant came out of his shop and took the other end. The teacher looked at the ḍamma on the word for the merchant and told him to leave it there. His classmate had wanted to move it to the first word after the verb.',
      'Why keep the mark on the merchant?',
      'He was the one who came to help.',
      'He was mentioned before the porter.',
      'He was waiting for somebody to carry the sack for him.',
      'Who took the second end?',
    ],
  },
];
