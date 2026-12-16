import { file, letter, note } from '../paper.js';
// CAS-OAS-02. One witness is counting footprints and another is counting days.
export const hen = file(
  'third-hen',
  'oasis',
  'Sami’s third hen',
  'دَجَاجَةٌ',
  'nest',
  'Sami is standing at the washing line with a bowl of grain. Two hens rush out to greet him. Three eggs turn up on three different doorsteps.',
  [
    letter(
      'A',
      'A small disagreement',
      'Sami',
      [
        note(
          'Sami',
          'خَرَجَتْ ثَلَاثُ دَجَاجَاتٍ مِنَ الْقُنِّ عِنْدَ الْفَجْرِ.|Three hens came out of the coop at dawn.'
        ),
        note(
          'Zahra',
          'رَأَيْتُ دَجَاجَتَيْنِ فَقَطْ عِنْدَ الْبِئْرِ.|I only saw two hens at the well.'
        ),
        note(
          'Sami',
          'كَانَتِ الثَّالِثَةُ تَمْشِي خَلْفَهُمَا.|The third was walking behind the two of them.'
        ),
      ],
      'What is still unknown?',
      [
        'أَيْنَ ذَهَبَتِ الثَّالِثَةُ؟|Where did the third hen go?',
        'مَتَى خَرَجَتِ الدَّجَاجَاتُ؟|When did the hens come out?',
        'كَمْ دَجَاجَةً رَأَتْ زَهْرَةُ؟|How many hens did Zahra see?',
      ],
      'خَرَجَتْ ثَلَاثُ دَجَاجَاتٍ عِنْدَ الْفَجْرِ.|Three hens came out at dawn.',
      'Sami marks the third place in the dust with a small stone. He has drawn a circle round it by the time you reach the next door.'
    ),
    letter(
      'C',
      'The blue door',
      'The washerwoman',
      [
        note(
          'A note by the door',
          'ذَهَبْتُ إِلَى الْعَيْنِ لِغَسْلِ الثِّيَابِ.|I have gone to the spring to wash the clothes.'
        ),
        note(
          'Her daughter',
          'سَأَذْهَبُ إِلَى أُمِّي. أَتُرِيدِينَ شَيْئًا؟|I am going to see my mother. Do you want anything?'
        ),
        note(
          'Sami',
          'كَانَتْ أُمُّهَا هُنَا قَبْلَ أَنْ نَسْتَيْقِظَ.|Her mother was here before we woke up.'
        ),
      ],
      'What would be useful to ask her mother?',
      [
        'هَلْ رَأَيْتِ الدَّجَاجَةَ؟|Did you see the hen?',
        'هَلْ غَسَلْتِ الثِّيَابَ؟|Did you wash the clothes?',
        'هَلْ عِنْدَكِ بِنْتٌ؟|Do you have a daughter?',
      ],
      'هَلْ رَأَيْتِ الدَّجَاجَةَ قُرْبَ الْبَابِ؟|Did you see the hen near the door?',
      'The girl returns with a damp sleeve and a white feather. Her mother found it tangled in the hem of a sheet.'
    ),
    letter(
      'E',
      'How many mornings?',
      'Zahra',
      [
        note(
          'Hassan',
          'وَجَدْتُ بَيْضَةً عِنْدَ بَابِي يَوْمَ الْجُمُعَةِ.|I found an egg at my door on Friday.'
        ),
        note('Maryam', 'وَجَدْتُ بَيْضَةً يَوْمَ السَّبْتِ.|I found an egg on Saturday.'),
        note(
          'Fatima',
          'وَجَدْتُ الْيَوْمَ بَيْضَةً. الْيَوْمُ هُوَ الْأَحَدُ.|I found an egg today. Today is Sunday.'
        ),
      ],
      'How long did it take for the three eggs to turn up?',
      ['ثَلَاثَةُ أَيَّامٍ|Three days.', 'يَوْمٌ وَاحِدٌ|One day.', 'أُسْبُوعَانِ|Two weeks.'],
      'وَجَدْنَا ثَلَاثَ بَيْضَاتٍ فِي ثَلَاثَةِ أَيَّامٍ.|We found three eggs in three days.',
      'Zahra turns the three bowls over. Each has the same blue thread round the foot. Someone has been bringing the eggs to the doors.'
    ),
    letter(
      'F',
      'The blue thread',
      'Maryam',
      [
        note(
          'Sami',
          'تَقُولُ زَهْرَةُ إِنَّ الْأَوَانِيَ لِمَرْيَمَ.|Zahra says the bowls belong to Maryam.'
        ),
        note('Zahra', 'سَمِعْتُ ذَلِكَ مِنْ أَخِي.|I heard that from my brother.'),
        note(
          'Her brother',
          'أَنَا الَّذِي رَبَطْتُ الْخَيْطَ حَوْلَ كُلِّ إِنَاءٍ لَهَا.|I am the one who tied the thread round each bowl for her.'
        ),
      ],
      'Who has handled every bowl?',
      ['أَخُو زَهْرَةَ|Zahra’s brother.', 'سَامِي|Sami.', 'حَسَنٌ|Hassan.'],
      'رَبَطَ أَخُو زَهْرَةَ الْخَيْطَ حَوْلَ كُلِّ إِنَاءٍ.|Zahra’s brother tied the thread round every bowl.',
      'Maryam remembers lending the bowls to a child. Just then a sheet lifts in the wind and the washing basket wobbles.'
    ),
    letter(
      'G',
      'Under the sheet',
      'The girl by the line',
      [
        note(
          'The girl',
          'سَأَضَعُ هَذِهِ الثِّيَابَ الثَّقِيلَةَ فِي السَّلَّةِ.|I am going to put these heavy clothes in the basket.'
        ),
        note('Sami', 'سَمِعْتُ صَوْتًا دَاخِلَ السَّلَّةِ!|I heard a sound inside the basket!'),
      ],
      'What should she do first?',
      [
        'اِنْتَظِرِي قَلِيلًا!|Wait a moment!',
        'ضَعِي الثِّيَابَ فَوْقَهَا!|Put the clothes on top of it!',
        'اِحْمِلِي السَّلَّةَ!|Carry the basket!',
      ],
      'لَا تَضَعِي الثِّيَابَ فِي السَّلَّةِ.|Do not put the clothes in the basket.',
      'A small white head pokes out between two handles. One eye on the grain, one foot on a silver button. Sami has never been so pleased to see a hen.'
    ),
    letter(
      'I',
      'A quieter corner',
      'Sami',
      [
        note(
          'The girl',
          'كُلَّمَا فَتَحْنَا بَابَ الْقُنِّ هَرَبَتْ.|Every time we opened the coop door, she ran away.'
        ),
        note(
          'Sami',
          'أَصْلَحْتُ الْبَابَ أَمْسِ، وَلَكِنَّهُ يُحْدِثُ صَوْتًا عَالِيًا.|I fixed the door yesterday, but it makes a loud noise.'
        ),
        note(
          'The girl',
          'هُنَا تَحْتَ الثِّيَابِ مَكَانٌ هَادِئٌ.|It is quiet here under the clothes.'
        ),
      ],
      'Which change is worth trying?',
      [
        'بَابٌ لَا يُحْدِثُ ضَجِيجًا|A door that makes no noise.',
        'سَلَّةٌ أَثْقَلُ|A heavier basket.',
        'مَزِيدٌ مِنَ الثِّيَابِ|More clothes.',
      ],
      'تَبْحَثُ الدَّجَاجَةُ عَنْ مَكَانٍ هَادِئٍ.|The hen is looking for a quiet place.',
      'Sami holds the door while the girl opens it very slowly. A feather falls out of the hinge. The noise has gone.'
    ),
    letter(
      'J',
      'Call them in',
      'Hassan',
      [
        note(
          'Hassan',
          'وَزَّعْتُ الْبَحْثَ بَيْنَ الْجِيرَانِ.|I divided the search among the neighbours.'
        ),
        note(
          'Maryam',
          'أَنَا وَجَارَتِي نَبْحَثُ عِنْدَ النَّهْرِ.|My neighbour and I are looking by the river.'
        ),
        note('Sami', 'عَادَتِ الدَّجَاجَةُ إِلَى الْقُنِّ.|The hen has gone back to the coop.'),
      ],
      'What needs to reach the river?',
      [
        'اِنْتَهَى الْبَحْثُ.|The search is over.',
        'اِبْدَؤُوا الْبَحْثَ.|Begin the search.',
        'اِنْتَقِلُوا إِلَى الْبِئْرِ.|Move to the well.',
      ],
      'عَادَتِ الدَّجَاجَةُ فَلَا حَاجَةَ إِلَى الْبَحْثِ.|The hen is back, so there is no need to search.',
      'Hassan calls down the bank. Maryam comes up the path carrying three empty bowls. The thread has been tied into a careful bow.'
    ),
    letter(
      'D',
      'Someone smaller',
      'The child with the bowls',
      [
        note(
          'A folded scrap',
          'وَجَدْتُ الْبَيْضَ فِي السَّلَّةِ.|I found the eggs in the basket.'
        ),
        note(
          'On the other side',
          'لَمْ أَعْرِفْ لِمَنْ كَانَ. كُلَّ يَوْمٍ جَرَّبْتُ بَابًا آخَرَ.|I did not know whose they were. Each day I tried a different door.'
        ),
        note(
          'Sami',
          'تَرَكَ صَاحِبُ الرِّسَالَةِ مَكَانَ الِاسْمِ فَارِغًا.|The writer left the space for a name blank.'
        ),
      ],
      'How can you acknowledge the help and leave the name private?',
      [
        'شُكْرًا لِمَنْ أَعَادَ الْبَيْضَ.|Thank you to whoever returned the eggs.',
        'أُرِيدُ اسْمَكَ الْآنَ.|I want your name now.',
        'سَأَسْأَلُ كُلَّ جَارٍ عَنْكَ.|I will ask every neighbour about you.',
      ],
      'شُكْرًا لِمَنْ أَعَادَ الْبَيْضَ إِلَيْنَا.|Thank you to whoever returned the eggs to us.',
      'The next morning the bowls are back with Maryam. A blue bow is tied round the coop door. No name.'
    ),
  ],
  'What will help if a hen wanders again?',
  [
    [
      'Paint the coop door blue',
      'Sami finds a small pot of leftover paint. Each neighbour adds a brushstroke.',
      'A blue paint mark on the door is just the height of a small child.',
    ],
    [
      'Leave a labelled basket',
      'Maryam sews Sami’s name into a scrap of linen. The little basket hangs from the gate.',
      'Sami checks the basket each morning. Once he finds a warm roll inside.',
    ],
  ],
  {
    source: 'CAS-OAS-02',
    person: 'Sami',
    find: 7,
    place: 'village-corner',
    object: 'laundry line',
    invitation: 'storage jar',
    extra: 'Someone has slipped a scrap of paper under the third bowl. There is no name on it.',
  }
);
