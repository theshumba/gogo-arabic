// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-119',
    title: 'Polite, plain and rude',
    brief:
      'The same visitor asks three times for a cup of water. The words become shorter. The clerk at the inn wants to show a new helper which request has a greeting, which is direct and which puts someone down.',
    ask: 'Can a direct request be civil?',
    options: [
      'Yes, look at the whole wording and the situation',
      'Every short instruction is an insult',
      'Adding a clock time makes any request polite',
    ],
    why: 'A question or “please” can soften a request. A plain instruction can be normal among people working together. The harsh examples add impatience or a personal put-down. Tone and situation matter. The clerk wants you to recognise the insult so you can avoid it.',
    tip: 'A direct verb alone is not enough. Look for explicit courtesy, an ordinary task, or words that belittle someone.',
    question: 'How does the wording sound in this scene?',
    bins: ['Courteous', 'Plain', 'Hurtful'],
    finish:
      'The next person through the door is the helper’s own father. He adds “please” and waits for her to put the heavy tray down before holding out his cup.',
    example: [
      [
        0,
        'هَلْ تُحْضِرُ لِي كُوبًا مِنَ الْمَاءِ مِنْ فَضْلِكَ؟',
        'Would you bring me a cup of water, please?',
      ],
      [
        1,
        'أَحْضِرْ لِي كُوبًا مِنَ الْمَاءِ عِنْدَمَا تَفْرُغُ مِنْ عَمَلِكَ.',
        'Bring me a glass of water when you finish work.',
      ],
      [
        2,
        'أَحْضِرِ الْمَاءَ الْآنَ يَا كَسُولُ، كَمْ مَرَّةً أَطْلُبُهُ؟',
        'Get the water now, lazybones. How many times must I ask?',
      ],
      [
        2,
        'نَاوِلْنِي الْكُوبَ يَا بَطِيءُ، لَقَدْ أَضَعْتَ وَقْتِي كُلَّهُ.',
        'Pass the cup, slowcoach. You’ve wasted all my time.',
      ],
      [
        0,
        'لَوْ سَمَحْتَ، هَلْ يُمْكِنُ أَنْ تُنَاوِلَنِي هٰذَا الْكُوبَ؟',
        'Excuse me, could you pass me this cup?',
      ],
      [
        1,
        'نَاوِلْنِي الْكُوبَ الَّذِي عَلَى الطَّاوِلَةِ بِجَانِبِ الْإِبْرِيقِ.',
        'Pass me the cup on the table beside the jug.',
      ],
    ],
    sort: [
      [0, 'مِنْ فَضْلِكَ، أَغْلِقِ الْبَابَ.', 'Please close the door.'],
      [
        2,
        'تَحَرَّكْ يَا كَسُولُ، ضَيَّعْتَ وَقْتَنَا.',
        'Get moving, lazybones, you wasted our time.',
      ],
      [1, 'ضَعِ الْكُوبَ هُنَا يَا سَعِيدُ.', 'Put the cup here, Said.'],
      [1, 'خُذِ الْإِبْرِيقَ إِلَى الْمَطْبَخِ.', 'Take the jug to the kitchen.'],
      [0, 'هَلْ تُسَاعِدُنِي مِنْ فَضْلِكِ؟', 'Will you help me, please?'],
      [2, 'أَسْرِعْ يَا بَطِيءُ، مَا أَبْطَأَكَ!', 'Hurry, slowcoach. How slow you are!'],
      [0, 'لَوْ سَمَحْتِ، أَعْطِينِي مَاءً.', 'If you please, give me water.'],
      [1, 'اِفْتَحِي النَّافِذَةَ بَعْدَ الْفَطُورِ.', 'Open the window after breakfast.'],
    ],
    ink: [
      [
        'Would you bring me a small cup of water, please? Address a man.',
        'هَلْ تُحْضِرُ لِي كُوبًا صَغِيرًا مِنَ الْمَاءِ مِنْ فَضْلِكَ؟',
        'فَضْلِكِ',
      ],
      [
        'Pass me the cup beside the big jug. Address a man plainly.',
        'نَاوِلْنِي الْكُوبَ الَّذِي بِجَانِبِ الْإِبْرِيقِ الْكَبِيرِ.',
        'يَا',
      ],
      [
        'Please put the full jug on the table. Address a woman.',
        'مِنْ فَضْلِكِ ضَعِي الْإِبْرِيقَ الْمَمْلُوءَ عَلَى الطَّاوِلَةِ.',
        'فَضْلِكَ',
      ],
      [
        'Would you help me carry this heavy tray, please? Address a man.',
        'هَلْ تُسَاعِدُنِي فِي حَمْلِ هٰذِهِ الصِّينِيَّةِ الثَّقِيلَةِ مِنْ فَضْلِكَ؟',
        'تُسَاعِدِينَنِي',
      ],
      [
        'Take the empty cups to the kitchen after lunch. Address a man plainly.',
        'خُذِ الْأَكْوَابَ الْفَارِغَةَ إِلَى الْمَطْبَخِ بَعْدَ الْغَدَاءِ.',
        'خُذِي',
      ],
      [
        'If you please, open the big window beside the door. Address a woman.',
        'لَوْ سَمَحْتِ، اِفْتَحِي النَّافِذَةَ الْكَبِيرَةَ بِجَانِبِ الْبَابِ.',
        'سَمَحْتَ',
      ],
    ],
    note: [
      'كَانَتِ الْفَتَاةُ تَحْمِلُ صِينِيَّةً ثَقِيلَةً بِكِلْتَا يَدَيْهَا. قَالَ لَهَا ضَيْفٌ «أَسْرِعِي يَا بَطِيئَةُ». وَقَالَ آخَرُ «ضَعِي الصِّينِيَّةَ عَلَى الطَّاوِلَةِ». أَمَّا الضَّيْفُ الثَّالِثُ فَأَبْعَدَ الْكُتُبَ عَنِ الطَّاوِلَةِ لِيَتْرُكَ لَهَا مَكَانًا. ثُمَّ قَالَ «هَلْ تُنَاوِلِينَنِي كُوبًا مِنَ الْمَاءِ مِنْ فَضْلِكِ عِنْدَمَا تَفْرُغِينَ؟» وَضَعَتِ الْفَتَاةُ الصِّينِيَّةَ وَشَكَرَتْهُ عَلَى مَا فَعَلَ قَبْلَ أَنْ يَتَكَلَّمَ.',
      'The girl was holding a heavy tray in both hands. One guest called her slow. Another told her to put the tray on the table. The third moved the books to make space for her. Then he asked if she would pass him a cup of water when she was free, please. The girl put down the tray and thanked him for what he had done before he spoke.',
      'What was she thanking him for?',
      'Clearing room for the tray',
      'Asking for water twice',
      'Telling her she was slow',
      'What did the third guest do with his hands?',
    ],
  },
  {
    id: 'PAT-120',
    title: 'A bare page',
    brief:
      'The printer has run out of room for the little marks. Read the whole line around the same three letters. You can put the marks back whenever you need them.',
    ask: 'How can one shape lead to different readings?',
    options: [
      'Nearby words and the meaning of the passage give clues',
      'It must always name a book',
      'Choose the longest reading every time',
    ],
    why: 'Kataba is “he wrote”, kutiba is “it was written” and kutub is “books”. Here each has the same three bare letters. Use who did what, the ending on a neighbouring noun and the larger story. Some real lines remain ambiguous. Ask for the marks if you need them.',
    tip: 'Look for an author, something recorded without its author or a group of books. Try each possible reading and see whether the rest makes sense.',
    question: 'How should the three letters k t b be read here?',
    bins: ['He wrote', 'It was written', 'Books'],
    finish:
      'The printer sends two copies to the school, one with marks and one without. Tasnim lays them side by side and writes your name on the next clean page.',
    example: [
      [
        0,
        'كَتَبَ جَدِّي رِسَالَةً قَصِيرَةً إِلَى صَدِيقِهِ فِي الْمِينَاءِ.',
        'Grandfather wrote a short letter to his friend in the harbour.',
      ],
      [
        1,
        'كُتِبَ تَارِيخُ الرِّسَالَةِ فِي أَعْلَى الصَّفْحَةِ قَبْلَ التَّحِيَّةِ.',
        'The date of the letter was written at the top of the page before the greeting.',
      ],
      [
        2,
        'عَلَى الرَّفِّ ثَلَاثَةُ كُتُبٍ قَدِيمَةٍ عَنْ تَارِيخِ الْمِينَاءِ.',
        'On the shelf are three old books about the history of the harbour.',
      ],
      [
        2,
        'هٰذِهِ كُتُبُ الْأَطْفَالِ الَّتِي أَعَادُوهَا إِلَى الْمَكْتَبَةِ صَبَاحًا.',
        'These are the children’s books that they returned to the library this morning.',
      ],
      [
        1,
        'كُتِبَ عَلَى الْبَابِ أَنَّ الْمَكْتَبَةَ مُغْلَقَةٌ يَوْمَ الْجُمُعَةِ.',
        'It was written on the door that the library is closed on Friday.',
      ],
      [
        0,
        'كَتَبَ الطِّفْلُ اسْمَهُ عَلَى وَرَقَةٍ وَوَضَعَهَا بَيْنَ الصَّفَحَاتِ.',
        'The child wrote his name on a sheet and put it between the pages.',
      ],
    ],
    sort: [
      [1, 'كُتِبَ هُنَا أَنَّ الْبَابَ مُغْلَقٌ.', 'It was written here that the door is closed.'],
      [0, 'كَتَبَ خَالِدٌ رِسَالَتَهُ بِنَفْسِهِ.', 'Khalid wrote his letter himself.'],
      [2, 'هٰذِهِ كُتُبٌ لِلْقِرَاءَةِ فِي الْبَيْتِ.', 'These are books to read at home.'],
      [2, 'اِشْتَرَيْتُ خَمْسَةَ كُتُبٍ لِأُخْتِي.', 'I bought five books for my sister.'],
      [
        1,
        'كُتِبَ فِي الْإِعْلَانِ أَنَّنَا سَنَعُودُ.',
        'It was written in the notice that we would return.',
      ],
      [0, 'أَخِي كَتَبَ هٰذِهِ الْقِصَّةَ أَمْسِ.', 'My brother wrote this story yesterday.'],
      [
        0,
        'كَتَبَ أَبِي اسْمَهُ بِيَدِهِ الْيُسْرَى.',
        'My father wrote his name with his left hand.',
      ],
      [2, 'فِي سَلَّتِي كُتُبٌ كَثِيرَةٌ.', 'There are many books in my basket.'],
    ],
    ink: [
      [
        'My grandfather wrote this letter to his friend at the harbour.',
        'كَتَبَ جَدِّي هٰذِهِ الرِّسَالَةَ إِلَى صَدِيقِهِ فِي الْمِينَاءِ.',
        'كُتِبَ',
        'كُتُبٌ',
      ],
      [
        'It was written on the door that the shop is closed today.',
        'كُتِبَ عَلَى الْبَابِ أَنَّ الدُّكَّانَ مُغْلَقٌ الْيَوْمَ.',
        'كَتَبَ',
        'كُتُبٌ',
      ],
      [
        'On the top shelf are three little books for children.',
        'عَلَى الرَّفِّ الْأَعْلَى ثَلَاثَةُ كُتُبٍ صَغِيرَةٍ لِلْأَطْفَالِ.',
        'كُتِبَ',
        'كَتَبَ',
      ],
      [
        'The boy wrote his name at the top of the white page.',
        'كَتَبَ الْوَلَدُ اسْمَهُ فِي أَعْلَى الصَّفْحَةِ الْبَيْضَاءِ.',
        'كُتِبَ',
        'كُتُبٌ',
      ],
      [
        'It was written here that the village library opens tomorrow.',
        'كُتِبَ هُنَا أَنَّ مَكْتَبَةَ الْقَرْيَةِ تَفْتَحُ غَدًا.',
        'كَتَبَ',
        'كُتُبٌ',
      ],
      [
        'These are the books my mother gave me on the day of the trip.',
        'هٰذِهِ كُتُبٌ أَعْطَتْنِيهَا أُمِّي يَوْمَ الرِّحْلَةِ.',
        'كُتِبَ',
        'كَتَبَ',
      ],
    ],
    note: [
      'فِي صَبَاحِ الْخَمِيسِ كَتَبَ الطِّفْلُ رِسَالَةً إِلَى أُمِّهِ فِي الْقَرْيَةِ. وَضَعَهَا فِي صُنْدُوقٍ صَغِيرٍ مَعَ ثَلَاثَةِ كُتُبٍ اشْتَرَاهَا لَهَا مِنْ سُوقِ الْوَرَّاقِينَ. كُتِبَ عَلَى غِطَاءِ الصُّنْدُوقِ أَنَّ فِيهِ كُتُبًا فَقَطْ. لَمَّا وَصَلَ الصُّنْدُوقُ قَرَأَتِ الْأُمُّ مَا عَلَى الْغِطَاءِ وَأَخَذَتِ الْكُتُبَ وَاحِدًا وَاحِدًا. تَحْتَ الْكِتَابِ الْأَخِيرِ وَجَدَتْ شَيْئًا لَمْ يُذْكَرْ عَلَى الْغِطَاءِ.',
      'On Thursday morning the boy wrote a letter to his mother in the village. He put it in a small chest with three books he had bought her in the booksellers’ market. The lid said it contained only books. When the chest arrived, Mother read the lid and took out the books one by one. Beneath the last book she found something that hadn’t been mentioned on the lid.',
      'What was under the last book?',
      'The letter her son had written',
      'A fourth printed book',
      'The sign from the library door',
      'What did the boy do before packing the three books?',
    ],
  },
];
