// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-109',
    title: 'What I saw',
    brief:
      'A watchman puts three things in a drawer for the morning clerk. His note does not name a single object. Each place where a name might go has a little sentence instead.',
    ask: 'What does the expression beginning with mā mean here?',
    options: ['The thing that someone saw or did', 'A command to come closer', 'Always a question'],
    why: 'Mā can stand for “what” or “that which”. In “I wrote down what I saw”, the whole group after “wrote down” does the job of a noun. Compare it with naming the incident directly. In these sentences mā is neither a question nor a denial.',
    tip: 'Can you replace the words beginning with mā with a single thing? Which version gives you that thing’s name?',
    question: 'How does the speaker identify the object?',
    bins: ['Names it directly', 'Tells what someone did'],
    finish:
      'The clerk keeps the watchman’s note in the drawer beside its three objects. It is the only record of the night that says how they got there.',
    example: [
      [
        1,
        'سَجَّلَ الْحَارِسُ مَا رَآهُ مِنْ نَافِذَةِ الْغُرْفَةِ عِنْدَ الْفَجْرِ.',
        'The keeper recorded what he saw from the window at dawn.',
      ],
      [
        0,
        'سَجَّلَ الْحَارِسُ وُصُولَ الْعَرَبَةِ الْحَمْرَاءِ عِنْدَ طُلُوعِ الْفَجْرِ.',
        'The keeper recorded the arrival of the red cart at daybreak.',
      ],
      [
        0,
        'حَفِظْتُ رِسَالَةَ السَّائِقِ فِي الدُّرْجِ الصَّغِيرِ تَحْتَ الْمَكْتَبِ.',
        'I kept the driver’s letter in the little drawer under the desk.',
      ],
      [
        1,
        'حَفِظْتُ مَا كَتَبَهُ السَّائِقُ فِي الدُّرْجِ الصَّغِيرِ تَحْتَ الْمَكْتَبِ.',
        'I kept what the driver wrote in the little drawer under the desk.',
      ],
      [
        1,
        'فَهِمَتِ الْكَاتِبَةُ مَا قَصَدَهُ الْحَارِسُ بِكَلِمَاتِهِ الْقَلِيلَةِ.',
        'The clerk understood what the keeper meant by his few words.',
      ],
      [
        0,
        'فَهِمَتِ الْكَاتِبَةُ قَصْدَ الْحَارِسِ بَعْدَ قِرَاءَةِ سَطْرَيْنِ فَقَطْ.',
        'The clerk understood the keeper’s intention after reading just two lines.',
      ],
    ],
    sort: [
      [0, 'قَرَأْتُ رِسَالَةَ أُخْتِي الْقَصِيرَةَ.', 'I read my sister’s short letter.'],
      [1, 'قَرَأْتُ مَا كَتَبَتْهُ أُخْتِي.', 'I read what my sister wrote.'],
      [1, 'أَعَدْتُ مَا وَجَدْتُهُ لِصَاحِبِهِ.', 'I returned what I found to its owner.'],
      [0, 'أَعَدْتُ الْمِفْتَاحَ إِلَى صَاحِبِهِ.', 'I returned the key to its owner.'],
      [0, 'وَصَفَ الْوَلَدُ الْعَرَبَةَ الْحَمْرَاءَ.', 'The boy described the red cart.'],
      [1, 'وَصَفَ الْوَلَدُ مَا سَمِعَهُ.', 'The boy described what he heard.'],
      [1, 'خُذْ مَا تَحْتَاجُ إِلَيْهِ.', 'Take what you need.'],
      [0, 'خُذْ هٰذَا الصُّنْدُوقَ الصَّغِيرَ.', 'Take this little chest.'],
    ],
    ink: [
      [
        'I recorded what I saw from the window of my room at dawn.',
        'سَجَّلْتُ مَا رَأَيْتُهُ مِنْ نَافِذَةِ غُرْفَتِي عِنْدَ الْفَجْرِ.',
        'مَنْ',
      ],
      [
        'The clerk understood what the keeper meant in his letter.',
        'فَهِمَتِ الْكَاتِبَةُ مَا قَصَدَهُ الْحَارِسُ فِي رِسَالَتِهِ.',
        'لَمْ',
      ],
      [
        'I returned what I found under the desk to its owner.',
        'أَعَدْتُ مَا وَجَدْتُهُ تَحْتَ الْمَكْتَبِ إِلَى صَاحِبِهِ.',
        'مَنْ',
      ],
      [
        'The boy described the red cart at the village gate.',
        'وَصَفَ الْوَلَدُ الْعَرَبَةَ الْحَمْرَاءَ عِنْدَ بَابِ الْقَرْيَةِ.',
        'مَا',
      ],
      [
        'Read what your sister wrote on the back of the card. Address a man.',
        'اِقْرَأْ مَا كَتَبَتْهُ أُخْتُكَ عَلَى ظَهْرِ الْبِطَاقَةِ.',
        'لَا',
      ],
      [
        'Take what you need from this little drawer.',
        'خُذْ مَا تَحْتَاجُ إِلَيْهِ مِنْ هٰذَا الدُّرْجِ الصَّغِيرِ.',
        'كَيْ',
      ],
    ],
    note: [
      'فَتَحَتِ الْكَاتِبَةُ الدُّرْجَ فَوَجَدَتْ مِفْتَاحًا وَرِسَالَةً وَرَسْمًا لِعَرَبَةٍ. قَرَأَتْ وَرَقَةَ الْحَارِسِ «أَعِيدِي مَا وَجَدْتُهُ عِنْدَ الْبَابِ إِلَى السَّائِقِ. اِحْفَظِي مَا كَتَبَهُ فِي الْمِلَفِّ. وَعَلِّقِي مَا رَسَمَهُ ابْنُهُ قُرْبَ النَّافِذَةِ». نَظَرَتْ إِلَى ظَهْرِ الرَّسْمِ فَوَجَدَتْ عَلَيْهِ اسْمَ الصَّبِيِّ. وَفِي آخِرِ الرِّسَالَةِ قَرَأَتْ رَجَاءً مِنَ السَّائِقِ أَنْ يَبْحَثُوا عَنْ مِفْتَاحِهِ.',
      'The clerk opened the drawer and found a key, a letter and a drawing of a cart. The keeper’s sheet read, “Give what I found by the door back to the driver. File what he wrote. Hang what his son drew near the window.” The boy’s name was on the back of the drawing. At the end of the letter the driver asked them to look for his key.',
      'What should go in the file?',
      'The letter',
      'The key',
      'The drawing of the cart',
      'Which object was something the driver wrote?',
    ],
  },
  {
    id: 'PAT-110',
    title: 'The action first, or the person?',
    brief:
      'A reporter and a neighbour describe the same cart arriving at the gate. The reporter wants to say what happened. The neighbour has been waiting all morning for news of the driver.',
    ask: 'What can change without changing the event?',
    options: ['Which idea the speaker puts first', 'The number of carts', 'The place of arrival'],
    why: 'Waṣala s-sāʾiqu begins with arrival. As-sāʾiqu waṣala makes the driver the starting topic. Both can be true of the same arrival. The first can suit news of an event. The second can suit a conversation already about the driver.',
    tip: 'Look at the first whole word. Does it give an action or put a person or thing up for discussion?',
    question: 'What starts the line?',
    bins: ['An action', 'A person or thing'],
    finish:
      'The two accounts fit side by side in the newspaper. Its headline announces an arrival. The smaller letter below begins with the name of the driver.',
    example: [
      [
        0,
        'وَصَلَ السَّائِقُ إِلَى بَابِ الْمَدِينَةِ قَبْلَ الظُّهْرِ بِقَلِيلٍ.',
        'The driver reached the city gate just before noon.',
      ],
      [
        1,
        'السَّائِقُ وَصَلَ إِلَى بَابِ الْمَدِينَةِ قَبْلَ الظُّهْرِ بِقَلِيلٍ.',
        'As for the driver, he reached the city gate just before noon.',
      ],
      [
        0,
        'فَتَحَ الْحَارِسُ الْبَابَ الْخَشَبِيَّ لِلْعَرَبَةِ الْمُحَمَّلَةِ بِالْكُتُبِ.',
        'The guard opened the wooden gate for the cart loaded with books.',
      ],
      [
        1,
        'الْحَارِسُ فَتَحَ الْبَابَ الْخَشَبِيَّ لِلْعَرَبَةِ الْمُحَمَّلَةِ بِالْكُتُبِ.',
        'The guard, he opened the wooden gate for the cart loaded with books.',
      ],
      [
        1,
        'الْعَرَبَةُ تَوَقَّفَتْ عِنْدَ بَابِ الْمَكْتَبَةِ فِي وَسَطِ الْمَدِينَةِ.',
        'The cart, it stopped at the library door in the town centre.',
      ],
      [
        0,
        'تَوَقَّفَتِ الْعَرَبَةُ عِنْدَ بَابِ الْمَكْتَبَةِ فِي وَسَطِ الْمَدِينَةِ.',
        'The cart stopped at the library door in the town centre.',
      ],
    ],
    sort: [
      [1, 'الْبَائِعُ أَغْلَقَ دُكَّانَهُ مُبَكِّرًا.', 'As for the seller, he closed early.'],
      [0, 'خَرَجَتْ سَلْمَى مِنَ الْمَكْتَبَةِ.', 'Salma left the library.'],
      [0, 'دَارَ الْحَارِسُ حَوْلَ السُّورِ.', 'The guard went round the wall.'],
      [1, 'الْقَارِبُ عَادَ بَعْدَ الظُّهْرِ.', 'As for the boat, it came back in the afternoon.'],
      [0, 'وَصَلَ الْخَبَرُ إِلَى الْقَرْيَةِ.', 'The news reached the village.'],
      [1, 'زَيْدٌ حَمَلَ الصُّنْدُوقَ وَحْدَهُ.', 'Zayd, he carried the chest alone.'],
      [1, 'الْحَمَّالُ سَأَلَ عَنِ الطَّرِيقِ.', 'The porter, he asked the way.'],
      [0, 'رَحَلَ الْمُسَافِرُ مَعَ الْفَجْرِ.', 'The traveller left at dawn.'],
    ],
    ink: [
      [
        'The driver arrived at the village gate before sunset. Begin with arrival.',
        'وَصَلَ السَّائِقُ إِلَى بَابِ الْقَرْيَةِ قَبْلَ الْغُرُوبِ.',
        'وَصَلَتْ',
      ],
      [
        'The driver arrived at the village gate before sunset. Begin with the driver.',
        'السَّائِقُ وَصَلَ إِلَى بَابِ الْقَرْيَةِ قَبْلَ الْغُرُوبِ.',
        'وَصَلَتْ',
      ],
      [
        'Salma came out of the old library this morning. Begin with Salma.',
        'سَلْمَى خَرَجَتْ مِنَ الْمَكْتَبَةِ الْقَدِيمَةِ هٰذَا الصَّبَاحَ.',
        'خَرَجَ',
      ],
      [
        'Salma came out of the old library this morning. Begin with coming out.',
        'خَرَجَتْ سَلْمَى مِنَ الْمَكْتَبَةِ الْقَدِيمَةِ هٰذَا الصَّبَاحَ.',
        'خَرَجَ',
      ],
      [
        'The cart stopped beside the big wooden gate at noon. Begin with stopping.',
        'تَوَقَّفَتِ الْعَرَبَةُ بِجَانِبِ الْبَابِ الْخَشَبِيِّ الْكَبِيرِ عِنْدَ الظُّهْرِ.',
        'تَوَقَّفَ',
      ],
      [
        'The cart stopped beside the big wooden gate at noon. Begin with the cart.',
        'الْعَرَبَةُ تَوَقَّفَتْ بِجَانِبِ الْبَابِ الْخَشَبِيِّ الْكَبِيرِ عِنْدَ الظُّهْرِ.',
        'تَوَقَّفَ',
      ],
    ],
    note: [
      'سَأَلَتِ الْجَدَّةُ عَنْ وَلَدَيْهَا اللَّذَيْنِ سَافَرَا فِي الصَّبَاحِ. كَتَبَ حَفِيدُهَا «وَصَلَ خَالِي خَلِيلٌ إِلَى الْمَدِينَةِ. وَوَصَلَتْ عَرَبَةُ الْكُتُبِ. وَوَصَلَ الْبَرِيدُ». قَرَأَتِ الرِّسَالَةَ مَرَّتَيْنِ ثُمَّ سَأَلَتْ «وَأَيْنَ خَالُكَ سَعِيدٌ؟» أَخَذَ الْحَفِيدُ الْقَلَمَ وَبَدَأَ سَطْرًا جَدِيدًا «خَالِي سَعِيدٌ وَصَلَ قَبْلَ الْجَمِيعِ وَهُوَ الْآنَ يَنْتَظِرُنَا فِي الْخَانِ». وَضَعَتِ الْجَدَّةُ إِصْبَعَهَا عَلَى أَوَّلِ كَلِمَتَيْنِ مِنَ السَّطْرِ الْجَدِيدِ.',
      'Grandmother asked about her two sons who had travelled in the morning. Her grandson wrote, “My uncle Khalil arrived in town. The book cart arrived. The post arrived.” She read the letter twice and asked, “Where is your uncle Said?” Her grandson began another line, “My uncle Said arrived before everyone else and is waiting at the inn.” Grandmother put her finger on the first two words of the new line.',
      'Why did the new line suit Grandmother’s question?',
      'It started with the person whose news was missing.',
      'She had been asking for the book cart’s arrival time.',
      'She wanted the same three arrivals written again.',
      'Which of her sons was missing from the first part of the letter?',
    ],
  },
];
