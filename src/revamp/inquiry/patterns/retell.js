// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-105',
    title: 'He said that',
    brief:
      'Khalil says his new suit is ready. His brother brings the news to the tailor in a different street. The tailor wants to know whose suit is ready and whether Khalil is speaking for himself.',
    ask: 'Which small changes let somebody else report the message?',
    options: [
      'The person and the possessive ending can change',
      'All the names disappear',
      'The event always becomes a question',
    ],
    why: 'Arabic can keep inna after qāla when someone reports a statement. In our pairs “my” in the original can become “his” or “her” in a retelling. With akhbara look for anna. Keep track of whose eyes you are looking through.',
    tip: 'Find the speaker, then see if the next part still says “I” or “my” in that speaker’s own voice.',
    question: 'Did we keep the speaker’s own words or turn them into a report?',
    bins: ['Own words', 'Retold'],
    finish:
      'The tailor folds the suit. On the tag he writes Khalil’s name twice. Once as the customer and once as the person who supplied the cloth.',
    example: [
      [
        0,
        'قَالَ خَلِيلٌ «إِنَّ ثَوْبِي الْجَدِيدَ جَاهِزٌ عِنْدَ الْخَيَّاطِ».',
        'Khalil said, “My new garment is ready at the tailor’s.”',
      ],
      [
        1,
        'قَالَ خَلِيلٌ إِنَّ ثَوْبَهُ الْجَدِيدَ جَاهِزٌ عِنْدَ الْخَيَّاطِ.',
        'Khalil said his new garment was ready at the tailor’s.',
      ],
      [
        1,
        'أَخْبَرَتْنِي سَلْمَى أَنَّهَا تَنْتَظِرُ أُخْتَهَا عِنْدَ بَابِ الدُّكَّانِ.',
        'Salma told me that she was waiting for her sister at the shop door.',
      ],
      [
        0,
        'قَالَتْ سَلْمَى «أَنْتَظِرُ أُخْتِي عِنْدَ بَابِ الدُّكَّانِ الْقَدِيمِ».',
        'Salma said, “I’m waiting for my sister at the old shop door.”',
      ],
      [
        0,
        'قَالَ الْخَيَّاطُ «وَضَعْتُ شَرِيطَ الْقِيَاسِ فِي جَيْبِي الْأَيْمَنِ».',
        'The tailor said, “I put the measuring tape in my right pocket.”',
      ],
      [
        1,
        'أَخْبَرَنَا الْخَيَّاطُ أَنَّهُ وَضَعَ شَرِيطَ الْقِيَاسِ فِي جَيْبِهِ الْأَيْمَنِ.',
        'The tailor told us he had put the tape in his right pocket.',
      ],
    ],
    sort: [
      [1, 'قَالَتْ هُدَى إِنَّهَا مُسَافِرَةٌ غَدًا.', 'Huda said she was travelling tomorrow.'],
      [0, 'قَالَ صَدِيقِي «هٰذَا قَلَمِي».', 'My friend said, “This is my pen.”'],
      [
        1,
        'أَخْبَرَنِي أَخِي أَنَّ قَلَمَهُ ضَاعَ.',
        'My brother told me his pen had gone missing.',
      ],
      [0, 'قَالَتْ جَارَتِي «بَيْتِي قَرِيبٌ».', 'My neighbour said, “My house is close by.”'],
      [0, 'قَالَ سَعِيدٌ «أَعْرِفُ الطَّرِيقَ».', 'Said said, “I know the way.”'],
      [1, 'قَالَ الْبَائِعُ إِنَّهُ يَعْرِفُ السِّعْرَ.', 'The seller said he knew the price.'],
      [1, 'أَخْبَرَتْنَا أُمِّي أَنَّهَا وَصَلَتْ.', 'Mother told us that she had arrived.'],
      [0, 'قَالَتْ أُخْتِي «سَأَعُودُ الْيَوْمَ».', 'My sister said, “I will come back today.”'],
    ],
    ink: [
      [
        'Khalil said that his new coat was ready at the tailor’s.',
        'قَالَ خَلِيلٌ إِنَّ مِعْطَفَهُ الْجَدِيدَ جَاهِزٌ عِنْدَ الْخَيَّاطِ.',
        'مِعْطَفِي',
      ],
      [
        'Salma told us that her sister was waiting outside the shop.',
        'أَخْبَرَتْنَا سَلْمَى أَنَّ أُخْتَهَا تَنْتَظِرُ خَارِجَ الدُّكَّانِ.',
        'أُخْتِي',
      ],
      [
        'The tailor said, “My pen is in the pocket of my coat.”',
        'قَالَ الْخَيَّاطُ «قَلَمِي فِي جَيْبِ مِعْطَفِي».',
        'قَلَمُهُ',
      ],
      [
        'My brother told me he had lost his key in the market.',
        'أَخْبَرَنِي أَخِي أَنَّهُ أَضَاعَ مِفْتَاحَهُ فِي السُّوقِ.',
        'مِفْتَاحِي',
      ],
      [
        'Huda said, “I will come back to my house before sunset.”',
        'قَالَتْ هُدَى «سَأَعُودُ إِلَى بَيْتِي قَبْلَ الْغُرُوبِ».',
        'بَيْتِهَا',
      ],
      [
        'My friend said that he knew the way to the old shop.',
        'قَالَ صَدِيقِي إِنَّهُ يَعْرِفُ الطَّرِيقَ إِلَى الدُّكَّانِ الْقَدِيمِ.',
        'أَعْرِفُ',
      ],
    ],
    note: [
      'قَالَ خَلِيلٌ لِأَخِيهِ «تَرَكْتُ قُمَاشِي عِنْدَ الْخَيَّاطِ وَنَسِيتُ قَلَمِي هُنَاكَ». دَخَلَ أَخُوهُ الدُّكَّانَ وَقَالَ «تَرَكْتُ قُمَاشِي هُنَا». فَتَحَ الْخَيَّاطُ الدَّفْتَرَ وَبَحَثَ عَنْ اسْمِ الْأَخِ فَلَمْ يَجِدْهُ. فَهِمَ الْأَخُ سَبَبَ الْحَيْرَةِ وَقَالَ «أَخْبَرَنِي خَلِيلٌ أَنَّهُ تَرَكَ قُمَاشَهُ هُنَا وَنَسِيَ قَلَمَهُ». أَخْرَجَ الْخَيَّاطُ قَلَمًا مِنْ دَاخِلِ لَفَّةِ قُمَاشٍ عَلَيْهَا اسْمُ خَلِيلٍ.',
      'Khalil told his brother, “I left my cloth at the tailor’s and forgot my pen there.” His brother went into the shop and said, “I left my cloth here.” The tailor looked in the ledger for the brother’s name and couldn’t find it. The brother realised why he was puzzled and said, “Khalil told me he left his cloth here and forgot his pen.” The tailor took a pen out of a roll of cloth labelled with Khalil’s name.',
      'Why did the tailor look for the wrong name first?',
      'The brother used Khalil’s “my” as if it were his own.',
      'Both brothers had left identical cloth.',
      'The name on the cloth had been erased.',
      'Who did “my” point to when the brother spoke?',
    ],
  },
  {
    id: 'PAT-106',
    title: 'He told me to',
    brief:
      'The librarian asks a girl to give her brother a message. He gets a good account of the librarian’s afternoon but has no idea what he needs to do.',
    ask: 'How can the messenger pass on a request?',
    options: [
      'Name the request, then use an with the action',
      'Put all actions in the past',
      'Only describe the person making it',
    ],
    why: 'Ṭalaba minnī an aktuba reports a request for me to write. Amaranī an aktuba reports a direction. Compare akhbaranī annahu kataba, which tells me that he wrote. A lighter n and the person on the next verb both matter.',
    tip: 'Is there still a job for the listener? Look for a request or direction and the verb after an.',
    question: 'Was the listener given a job?',
    bins: ['A request to carry out', 'News alone'],
    finish:
      'At the library door the brother says the message back to his sister. This time she can point to the book, the shelf and the person who is to put it there.',
    example: [
      [
        0,
        'طَلَبَتْ مِنِّي أَمِينَةُ الْمَكْتَبَةِ أَنْ أُعِيدَ الْكِتَابَ غَدًا.',
        'The librarian asked me to return the book tomorrow.',
      ],
      [
        1,
        'أَخْبَرَتْنِي أَمِينَةُ الْمَكْتَبَةِ أَنَّهَا أَعَادَتِ الْكِتَابَ إِلَى الرَّفِّ.',
        'The librarian told me that she had put the book back on the shelf.',
      ],
      [
        1,
        'قَالَ الْمُعَلِّمُ إِنَّهُ كَتَبَ أَسْمَاءَ التَّلَامِيذِ عَلَى الْبِطَاقَاتِ.',
        'The teacher said he had written the pupils’ names on the cards.',
      ],
      [
        0,
        'أَمَرَنِي الْمُعَلِّمُ أَنْ أَكْتُبَ اسْمِي عَلَى ظَهْرِ الْبِطَاقَةِ.',
        'The teacher directed me to write my name on the back of the card.',
      ],
      [
        0,
        'طَلَبَ أَبِي مِنْ أَخِي أَنْ يُغْلِقَ بَابَ الْمَخْزَنِ قَبْلَ رَحِيلِهِ.',
        'Father asked my brother to close the store door before leaving.',
      ],
      [
        1,
        'أَخْبَرَنِي أَبِي أَنَّ أَخِي أَغْلَقَ بَابَ الْمَخْزَنِ قَبْلَ رَحِيلِهِ.',
        'Father told me my brother had closed the store door before leaving.',
      ],
    ],
    sort: [
      [0, 'طَلَبَتْ مِنِّي أَنْ أَنْتَظِرَ هُنَا.', 'She asked me to wait here.'],
      [1, 'قَالَتْ إِنَّهَا تَنْتَظِرُ جَارَتَهَا.', 'She said she was waiting for her neighbour.'],
      [0, 'أَمَرَنَا الْمُعَلِّمُ أَنْ نَجْلِسَ.', 'The teacher told us to sit.'],
      [1, 'أَخْبَرَنَا بِأَنَّهُ وَجَدَ الْكِتَابَ.', 'He told us he had found the book.'],
      [1, 'قَالَ الْحَارِسُ إِنَّ الْقَاعَةَ فَارِغَةٌ.', 'The guard said the hall was empty.'],
      [0, 'طَلَبَ مِنْهَا أَنْ تَقْرَأَ السَّطْرَ.', 'He asked her to read the line.'],
      [1, 'أَخْبَرَتْنِي أُخْتِي أَنَّهَا قَرَأَتْهُ.', 'My sister told me she had read it.'],
      [0, 'طَلَبُوا مِنَّا أَنْ نَعُودَ غَدًا.', 'They asked us to return tomorrow.'],
    ],
    ink: [
      [
        'The librarian asked me to write my name in the log.',
        'طَلَبَتْ مِنِّي أَمِينَةُ الْمَكْتَبَةِ أَنْ أَكْتُبَ اسْمِي فِي السِّجِلِّ.',
        'أَنَّ',
      ],
      [
        'My brother told me the book was on the top shelf.',
        'أَخْبَرَنِي أَخِي أَنَّ الْكِتَابَ عَلَى الرَّفِّ الْأَعْلَى.',
        'أَنْ',
      ],
      [
        'Father asked us to close the shop door before sunset.',
        'طَلَبَ مِنَّا أَبِي أَنْ نُغْلِقَ بَابَ الدُّكَّانِ قَبْلَ الْغُرُوبِ.',
        'نُغْلِقُ',
      ],
      [
        'The teacher directed me to read the last line aloud.',
        'أَمَرَنِي الْمُعَلِّمُ أَنْ أَقْرَأَ السَّطْرَ الْأَخِيرَ بِصَوْتٍ عَالٍ.',
        'أَقْرَأُ',
      ],
      [
        'My sister told me that she had put the book back in its place.',
        'أَخْبَرَتْنِي أُخْتِي أَنَّهَا أَعَادَتِ الْكِتَابَ إِلَى مَكَانِهِ.',
        'أَنْ',
      ],
      [
        'The guard asked the visitor to wait beside the little door.',
        'طَلَبَ الْحَارِسُ مِنَ الزَّائِرِ أَنْ يَنْتَظِرَ بِجَانِبِ الْبَابِ الصَّغِيرِ.',
        'يَنْتَظِرُ',
      ],
    ],
    note: [
      'قَالَتْ أَمِينَةُ الْمَكْتَبَةِ لِهُدَى «أَخْبِرِي أَخَاكِ أَنِّي وَجَدْتُ كِتَابَهُ. وَاطْلُبِي مِنْهُ أَنْ يَضَعَهُ عَلَى رَفِّ الْكُتُبِ الْعَائِدَةِ». رَجَعَتْ هُدَى إِلَى الْبَيْتِ وَقَالَتْ لِأَخِيهَا «وَجَدَتِ الْأَمِينَةُ كِتَابَكَ». فَرِحَ الْوَلَدُ وَجَلَسَ لِيَأْكُلَ. بَعْدَ الْغَدَاءِ رَأَتْ هُدَى الْبِطَاقَةَ فِي يَدِهِ فَتَذَكَّرَتْ أَنَّهَا نَقَلَتْ نِصْفَ الرِّسَالَةِ فَقَطْ. أَخَذَتْهُ مَعَهَا إِلَى الْمَكْتَبَةِ.',
      'The librarian told Huda, “Tell your brother I’ve found his book. Ask him to put it on the returns shelf.” Huda went home and told her brother that the librarian had found his book. The boy was glad and sat down to eat. After lunch Huda saw the card in his hand and remembered she had passed on only half the message. She took him to the library with her.',
      'What had Huda left out?',
      'Her brother had to put the book on the returns shelf.',
      'The librarian had found his book.',
      'The librarian wanted him to have lunch first.',
      'Which part of the message describes a job for him?',
    ],
  },
];
