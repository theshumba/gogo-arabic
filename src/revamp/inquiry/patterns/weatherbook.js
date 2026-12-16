// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-095',
    title: 'Because, and because of',
    brief:
      'A coachman must report a late arrival twice. His employer wants a letter with a full explanation. The little square on the timetable has room only for the cause.',
    ask: 'What changes after the two ways of giving a reason?',
    options: [
      'One introduces a clause and one takes a noun phrase here',
      'One always puts the result before the cause',
      'One gives the name of the driver',
    ],
    why: 'Liʾanna introduces a clause. Its noun has an accusative ending, or a pronoun can attach to it. Bisababi introduces the name of the cause, with a genitive ending. A noun can be expanded into a whole phrase.',
    tip: 'Look for a reason with its own subject and news, or a name such as fog or the rising of the river.',
    question: 'Which sort of reason completes the line?',
    bins: ['A clause', 'A noun phrase'],
    finish:
      'The coachman can now fit both explanations on the timetable. His little square says “because of the fog”. The long account folds behind it for anyone who wants to know more.',
    example: [
      [
        0,
        'تَأَخَّرَتِ الْعَرَبَةُ لِأَنَّ الضَّبَابَ كَانَ كَثِيفًا عِنْدَ الْجِسْرِ.',
        'The cart was late because the fog was thick at the bridge.',
      ],
      [
        1,
        'تَأَخَّرَتِ الْعَرَبَةُ بِسَبَبِ الضَّبَابِ الْكَثِيفِ عِنْدَ الْجِسْرِ.',
        'The cart was late because of the thick fog at the bridge.',
      ],
      [
        1,
        'أَغْلَقْنَا الطَّرِيقَ بِسَبَبِ ارْتِفَاعِ مَاءِ النَّهْرِ لَيْلًا.',
        'We closed the road because of the rise in the river at night.',
      ],
      [
        0,
        'أَغْلَقْنَا الطَّرِيقَ لِأَنَّ مَاءَ النَّهْرِ ارْتَفَعَ فِي اللَّيْلِ.',
        'We closed the road because the river rose at night.',
      ],
      [
        0,
        'عُدْتُ إِلَى الْخَانِ لِأَنِّي نَسِيتُ حَقِيبَتِي فِي الْغُرْفَةِ.',
        'I returned to the inn because I had forgotten my bag in the room.',
      ],
      [
        1,
        'عُدْتُ إِلَى الْخَانِ بِسَبَبِ نِسْيَانِ حَقِيبَتِي فِي الْغُرْفَةِ.',
        'I went back to the inn because of leaving my bag in the room.',
      ],
    ],
    sort: [
      [1, 'تَوَقَّفْنَا بِسَبَبِ الْمَطَرِ الْغَزِيرِ.', 'We stopped because of heavy rain.'],
      [0, 'جَلَسْتُ لِأَنِّي مُتْعَبٌ جِدًّا.', 'I sat down because I was very tired.'],
      [0, 'رَجَعْنَا لِأَنَّ الْجِسْرَ مُغْلَقٌ.', 'We went back because the bridge was closed.'],
      [1, 'غَابَ السَّائِقُ بِسَبَبِ مَرَضِهِ.', 'The driver was absent because of his illness.'],
      [0, 'فَرِحْتُ لِأَنَّ صَدِيقِي وَصَلَ.', 'I was happy because my friend arrived.'],
      [
        1,
        'تَأَخَّرْتُ بِسَبَبِ عُطْلٍ فِي الْعَرَبَةِ.',
        'I was late because of a fault in the cart.',
      ],
      [
        1,
        'فُتِحَ الْمَمَرُّ بِسَبَبِ الزِّحَامِ.',
        'The passage was opened because of the crowding.',
      ],
      [0, 'خَرَجْنَا لِأَنَّ الْجَوَّ لَطِيفٌ.', 'We went out because the weather was pleasant.'],
    ],
    ink: [
      [
        'The traveller stopped because the road was closed at the bridge.',
        'تَوَقَّفَ الْمُسَافِرُ لِأَنَّ الطَّرِيقَ كَانَ مُغْلَقًا عِنْدَ الْجِسْرِ.',
        'بِسَبَبِ',
      ],
      [
        'The cart was late because of the heavy morning rain.',
        'تَأَخَّرَتِ الْعَرَبَةُ بِسَبَبِ الْمَطَرِ الْغَزِيرِ فِي الصَّبَاحِ.',
        'لِأَنَّ',
      ],
      [
        'I returned to the village because I had forgotten my bag at the inn.',
        'عُدْتُ إِلَى الْقَرْيَةِ لِأَنِّي نَسِيتُ حَقِيبَتِي فِي الْخَانِ.',
        'بِسَبَبِ',
      ],
      [
        'We closed the old road because of the rising water.',
        'أَغْلَقْنَا الطَّرِيقَ الْقَدِيمَ بِسَبَبِ ارْتِفَاعِ الْمَاءِ.',
        'لِأَنَّ',
      ],
      [
        'The driver was absent because his little son was ill.',
        'غَابَ السَّائِقُ لِأَنَّ ابْنَهُ الصَّغِيرَ كَانَ مَرِيضًا.',
        'بِسَبَبِ',
      ],
      [
        'The guard opened the other gate because of the severe crowding.',
        'فَتَحَ الْحَارِسُ الْبَوَّابَةَ الْأُخْرَى بِسَبَبِ الزِّحَامِ الشَّدِيدِ.',
        'لِأَنَّ',
      ],
    ],
    note: [
      'تَوَقَّفَ السَّائِقُ عِنْدَ الْجِسْرِ لِأَنَّهُ لَمْ يَسْتَطِعْ أَنْ يَرَى الطَّرَفَ الْآخَرَ مِنْ شِدَّةِ الضَّبَابِ. لَمَّا وَصَلَ إِلَى الْمَحَطَّةِ طَلَبَ مِنْهُ الْكَاتِبُ أَنْ يَذْكُرَ سَبَبَ التَّأَخُّرِ فِي مُرَبَّعٍ صَغِيرٍ. بَدَأَ السَّائِقُ يَكْتُبُ الْقِصَّةَ مِنْ أَوَّلِهَا فَلَمْ يَكْفِهِ الْمَكَانُ. أَعْطَاهُ الْكَاتِبُ وَرَقَةً مُنْفَصِلَةً لِلْقِصَّةِ وَطَلَبَ مِنْهُ أَنْ يَتْرُكَ فِي الْمُرَبَّعِ كَلِمَتَيْنِ فَقَطْ.',
      'The driver stopped at the bridge because the fog was too thick to see the other end. When he reached the station the clerk asked him to put the reason for the delay in a small square. He started to write the story from the beginning and ran out of space. The clerk gave him another sheet for the story and asked him to leave just two words in the square.',
      'Which short reason fits the report?',
      'Because of fog',
      'Because of illness',
      'Because of flooding',
      'What kept him from seeing the other end of the bridge?',
    ],
  },
  {
    id: 'PAT-096',
    title: 'If, and it may well happen',
    brief:
      'An orchard keeper writes tomorrow’s plan on a slate. Everything depends on the weather. A visitor reads the slate as a record of what has already happened.',
    ask: 'What does the opening add to tomorrow’s action?',
    options: [
      'It makes the next step depend on a condition',
      'It guarantees rain',
      'It makes both events impossible',
    ],
    why: 'Idhā can introduce a future condition or an expected occasion. Even a verb shaped like a past action can point forward after it. In these plans the next clause tells the crew what to do if the condition is met. The word in can also introduce an open possibility.',
    tip: 'Find the if or when at the start. Tomorrow’s plan depends on that part. A report with “yesterday” has already happened.',
    question: 'Is this a plan that depends on the weather or a report?',
    bins: ['Conditional plan', 'What happened'],
    finish:
      'By noon the slate has two little marks under it. One helper has seen the rain and another has carried the watering cans back to the shed.',
    example: [
      [
        0,
        'إِذَا نَزَلَ الْمَطَرُ غَدًا تَرَكْنَا سَقْيَ الْحَدِيقَةِ لِيَوْمٍ آخَرَ.',
        'If it rains tomorrow we will leave watering the garden for another day.',
      ],
      [
        1,
        'نَزَلَ الْمَطَرُ أَمْسِ فَتَرَكْنَا سَقْيَ الْحَدِيقَةِ لِيَوْمٍ آخَرَ.',
        'It rained yesterday so we left watering the garden for another day.',
      ],
      [
        0,
        'إِنْ تَشْتَدَّ الرِّيحُ غَدًا فَأَغْلِقُوا نَوَافِذَ الْبَيْتِ الزُّجَاجِيِّ.',
        'If the wind gets stronger tomorrow, close the greenhouse windows.',
      ],
      [
        1,
        'اِشْتَدَّتِ الرِّيحُ لَيْلًا فَأَغْلَقْنَا نَوَافِذَ الْبَيْتِ الزُّجَاجِيِّ كُلَّهَا.',
        'The wind got stronger at night so we closed all the greenhouse windows.',
      ],
      [
        1,
        'اِنْقَشَعَ الضَّبَابُ صَبَاحَ أَمْسِ فَخَرَجْنَا إِلَى حَقْلِ الزَّيْتُونِ.',
        'The fog lifted yesterday morning so we went to the olive field.',
      ],
      [
        0,
        'إِذَا انْقَشَعَ الضَّبَابُ صَبَاحًا فَسَنَخْرُجُ إِلَى حَقْلِ الزَّيْتُونِ.',
        'If the fog lifts in the morning we will go to the olive field.',
      ],
    ],
    sort: [
      [1, 'هَطَلَ الْمَطَرُ أَمْسِ سَاعَتَيْنِ.', 'It rained for two hours yesterday.'],
      [0, 'إِنْ تُمْطِرْ غَدًا فَابْقَ هُنَا.', 'If it rains tomorrow, stay here.'],
      [
        0,
        'إِذَا ظَهَرَتِ الشَّمْسُ فَافْتَحِ النَّافِذَةَ.',
        'If the sun comes out, open the window.',
      ],
      [1, 'أَغْلَقْنَا النَّوَافِذَ لَيْلَةَ أَمْسِ.', 'We closed the windows last night.'],
      [1, 'غَطَّى الضَّبَابُ الْبُسْتَانَ أَمْسِ.', 'Fog covered the orchard yesterday.'],
      [0, 'إِذَا بَرَدَ الْجَوُّ فَخُذْ مِعْطَفَكَ.', 'If it gets cold, take your coat.'],
      [0, 'إِنْ يَصْفُ الْجَوُّ نَخْرُجْ مَعًا.', 'If it clears up we will go out together.'],
      [
        1,
        'سَقَيْنَا الْأَشْجَارَ صَبَاحَ الْجُمُعَةِ الْمَاضِيَةِ.',
        'We watered the trees last Friday morning.',
      ],
    ],
    ink: [
      [
        'If it rains tomorrow we will stay in the house.',
        'إِذَا نَزَلَ الْمَطَرُ غَدًا فَسَنَبْقَى فِي الْبَيْتِ.',
        'أَمْسِ',
      ],
      [
        'If the wind gets stronger, close the little window in the kitchen. Address a man.',
        'إِذَا اشْتَدَّتِ الرِّيحُ فَأَغْلِقِ النَّافِذَةَ الصَّغِيرَةَ فِي الْمَطْبَخِ.',
        'أَغْلَقْنَا',
      ],
      [
        'The fog lifted yesterday morning and we went out to the field.',
        'اِنْقَشَعَ الضَّبَابُ صَبَاحَ أَمْسِ فَخَرَجْنَا إِلَى الْحَقْلِ.',
        'إِذَا',
      ],
      [
        'If the sun comes out, take the baskets out to the yard.',
        'إِذَا ظَهَرَتِ الشَّمْسُ فَأَخْرِجِ السِّلَالَ إِلَى السَّاحَةِ.',
        'أَخْرَجْنَا',
      ],
      [
        'We watered the little garden before sunset yesterday.',
        'سَقَيْنَا الْحَدِيقَةَ الصَّغِيرَةَ قَبْلَ غُرُوبِ الشَّمْسِ أَمْسِ.',
        'غَدًا',
      ],
      [
        'If the weather gets cold tonight, take your heavy coat.',
        'إِذَا بَرَدَ الْجَوُّ اللَّيْلَةَ فَخُذْ مِعْطَفَكَ الثَّقِيلَ.',
        'أَمْسِ',
      ],
    ],
    note: [
      'كَتَبَ الْبُسْتَانِيُّ عَلَى اللَّوْحِ «إِذَا نَزَلَ الْمَطَرُ قَبْلَ الظُّهْرِ فَأَعِيدُوا أَوْعِيَةَ السَّقْيِ إِلَى الْمَخْزَنِ. وَإِذَا بَقِيَتِ الْأَرْضُ جَافَّةً فَاسْقُوا أَشْجَارَ الرُّمَّانِ». قَرَأَ مَازِنٌ الْخَبَرَ فِي الصَّبَاحِ وَحَمَلَ الْأَوْعِيَةَ إِلَى الْبُسْتَانِ. عِنْدَ السَّاعَةِ الْحَادِيَةَ عَشْرَةَ تَجَمَّعَتِ السُّحُبُ وَنَزَلَ مَطَرٌ غَزِيرٌ. نَظَرَ مَازِنٌ إِلَى التُّرَابِ فَوَجَدَهُ مُبَلَّلًا حَتَّى تَحْتَ الْأَغْصَانِ.',
      'The gardener wrote on the board, “If it rains before noon, put the watering cans back in the store. If the ground stays dry, water the pomegranate trees.” Mazin read the message in the morning and took the cans to the orchard. At eleven clouds gathered and heavy rain fell. Mazin checked the soil and found it wet even under the branches.',
      'What should Mazin do with the cans now?',
      'Take them back to the store.',
      'Water the pomegranate trees immediately.',
      'Leave them in the orchard until tomorrow.',
      'Which instruction applies to rain before noon?',
    ],
  },
];
