// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-024',
    title: 'The door of the house',
    brief:
      'A locksmith’s apprentice sticks the word for “the” to both halves of every new brass plate. Tasnim brings labels from places along the road.',
    ask: 'Which noun can carry “the” in the linked pairs?',
    options: ['Only the second', 'Only the first', 'Both at once'],
    why: 'The first noun names the part or item. The second identifies what it belongs to and takes the genitive. In this close link the first noun has neither the article nor a doubled case ending. A definite second noun makes the pair definite.',
    tip: 'Find the two nouns side by side. A door can stand alone with “the”, but when it belongs to a house in this construction, the article moves to the house.',
    question: 'What comes first here, one named thing on its own or two nouns linked as a pair?',
    bins: ['One noun', 'A linked pair'],
    finish:
      'The apprentice keeps all the spare letters. The smith needs them for twelve new plates that say simply “the door”.',
    example: [
      [
        1,
        'بَابُ الْبَيْتِ مَفْتُوحٌ لِلضُّيُوفِ بَعْدَ صَلَاةِ الْعَصْرِ.',
        'The door of the house is open to visitors after the afternoon prayer.',
      ],
      [
        0,
        'الْبَابُ مَفْتُوحٌ لِمَنْ يَعُودُ مِنَ السُّوقِ مَسَاءً.',
        'The door is open for anyone returning from the market in the evening.',
      ],
      [
        1,
        'سَقْفُ الْمَكْتَبَةِ يَحْتَاجُ إِلَى إِصْلَاحٍ قَبْلَ الشِّتَاءِ.',
        'The roof of the library needs repair before winter.',
      ],
      [
        1,
        'سَاعَةُ الْمَحَطَّةِ تَتَأَخَّرُ خَمْسَ دَقَائِقَ كُلَّ يَوْمٍ.',
        'The clock of the station loses five minutes every day.',
      ],
      [
        1,
        'مَاءُ الْعَيْنِ بَارِدٌ حَتَّى فِي أَشَدِّ أَيَّامِ الصَّيْفِ.',
        'The water of the spring is cold even on the hottest summer days.',
      ],
      [
        1,
        'مِنَارَةُ الْمِينَاءِ تَظْهَرُ مِنْ بَعِيدٍ عِنْدَ صَفَاءِ الْجَوِّ.',
        'The lighthouse of the port is visible from far away in clear weather.',
      ],
      [
        0,
        'الْمِنَارَةُ تَظْهَرُ لِلْبَحَّارَةِ عِنْدَ خُرُوجِهِمْ مِنَ الضَّبَابِ.',
        'The lighthouse comes into view for the sailors as they leave the fog.',
      ],
    ],
    sort: [
      [0, 'الْبَابُ مُغْلَقٌ مُنْذُ الصَّبَاحِ.', 'The door has been shut since morning.'],
      [1, 'بَابُ الْمَدْرَسَةِ مُغْلَقٌ الْيَوْمَ.', 'The school door is shut today.'],
      [0, 'السَّاعَةُ عَلَى الْجِدَارِ.', 'The clock is on the wall.'],
      [1, 'سَاعَةُ الْبُرْجِ وَقَفَتْ أَمْسِ.', 'The tower clock stopped yesterday.'],
      [1, 'مِفْتَاحُ الْمَخْزَنِ مَعَ الْحَارِسِ.', 'The keeper has the store key.'],
      [0, 'الْمِفْتَاحُ تَحْتَ الْحَصِيرِ.', 'The key is under the mat.'],
      [1, 'حَدِيقَةُ الْقَصْرِ وَاسِعَةٌ جِدًّا.', 'The palace garden is very large.'],
      [0, 'الْحَدِيقَةُ قَرِيبَةٌ مِنْ هُنَا.', 'The garden is near here.'],
    ],
    ink: [
      [
        'I closed the door of the house after the last visitor left.',
        'أَغْلَقْتُ بَابَ الْبَيْتِ بَعْدَ خُرُوجِ آخِرِ ضَيْفٍ.',
        'الْبَابَ',
      ],
      [
        'We repaired the roof of the library before the start of winter.',
        'أَصْلَحْنَا سَقْفَ الْمَكْتَبَةِ قَبْلَ بِدَايَةِ فَصْلِ الشِّتَاءِ.',
        'السَّقْفَ',
      ],
      [
        'We drank from the water of the spring after a long walk.',
        'شَرِبْنَا مِنْ مَاءِ الْعَيْنِ بَعْدَ مَسِيرَةٍ طَوِيلَةٍ.',
        'الْمَاءِ',
      ],
      [
        'I heard the bell of the school from my room this morning.',
        'سَمِعْتُ جَرَسَ الْمَدْرَسَةِ مِنْ غُرْفَتِي هٰذَا الصَّبَاحَ.',
        'الْجَرَسَ',
      ],
      [
        'I found the key of the store in the guard’s pocket this evening.',
        'وَجَدْتُ مِفْتَاحَ الْمَخْزَنِ فِي جَيْبِ الْحَارِسِ هٰذَا الْمَسَاءَ.',
        'الْمِفْتَاحَ',
      ],
      [
        'The light of the lighthouse appeared after the thick fog lifted.',
        'ظَهَرَ ضَوْءُ الْمِنَارَةِ بَعْدَ زَوَالِ الضَّبَابِ الْكَثِيفِ.',
        'الضَّوْءُ',
      ],
    ],
    note: [
      'طَلَبَ الْحَارِسُ لَوْحَةً لِبَابِ الْحَدِيقَةِ وَأُخْرَى لِبَابِ الْمَخْزَنِ. كَتَبَ الصَّبِيُّ عَلَى كُلِّ لَوْحَةٍ كَلِمَةً وَاحِدَةً هِيَ الْبَابُ. عَلَّقَ الْحَارِسُ اللَّوْحَتَيْنِ وَتَرَكَ الْمِفْتَاحَيْنِ مَعَ حَارِسِ اللَّيْلِ. لَمَّا جَاءَ الْبُسْتَانِيُّ طَلَبَ فَتْحَ بَابِ الْحَدِيقَةِ. جَرَّبَ حَارِسُ اللَّيْلِ الْمِفْتَاحَيْنِ وَفَتَحَ الْمَخْزَنَ. فِي الصَّبَاحِ عَادَ الصَّبِيُّ وَأَضَافَ إِلَى كُلِّ لَوْحَةٍ اسْمَ الْمَكَانِ وَحَذَفَ حَرْفَيْنِ.',
      'The guard ordered a sign for the garden door and one for the store door. The boy wrote just “the door” on both. The guard hung them and left both keys with the night guard. When the gardener asked to get in, the night guard tried both keys and opened the store. In the morning the boy added each place name and removed two letters.',
      'Which two letters could he remove?',
      'The article on each first noun',
      'The first two letters of each place name',
      'The last two letters of door',
      'Each new sign links a door to a place.',
    ],
  },
];
