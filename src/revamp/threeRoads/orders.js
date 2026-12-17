// The last test is a job in the world of each chapter, outside the bank of replies.
export const orders = {
  'ROA-TRD-1': {
    name: 'The quiet sale',
    goal: 'Two loaves, one sheet, one customer. Say the price once, then wait.',
    rounds: [
      {
        who: 'Hassan',
        ar: 'كَمْ أَدْفَعُ لِلرَّغِيفَيْنِ؟',
        en: 'How much for the two loaves?',
        task: 'Name the price of the pair.',
        choices: [
          [
            'ثَلَاثَةُ دَرَاهِمَ',
            'Three dirhams',
            'Hassan moves one loaf aside. You named the price of one.',
          ],
          ['سِتَّةُ دَرَاهِمَ', 'Six dirhams', 'Hassan puts five coins on your side of the table.'],
          ['سَبْعَةُ دَرَاهِمَ', 'Seven dirhams', 'There was no extra charge for wrapping.'],
        ],
        right: 1,
      },
      {
        who: 'Hassan',
        ar: 'وَلَوْ حَمَلْتُهُمَا بِنَفْسِي؟',
        en: 'Even if I carry them myself?',
        task: 'Give him space. The rules of silence have no clock.',
        choices: [
          [
            'أَنْتَظِرُ.',
            'Wait.',
            'The last coin rolls onto the table. He covers it with his hand.',
          ],
          [
            'خَمْسَةٌ إِذَنْ.',
            'Five, then.',
            'Would carrying it change the cost of baking? Leave the price alone.',
          ],
          [
            'قُلْتُ سِتَّةً!',
            'I said six!',
            'His fingers close around the coins. The question can hang in the air.',
          ],
        ],
        right: 0,
      },
      {
        who: 'Hassan',
        ar: 'وَإِنْ وَعَدْتُكِ بِالْعَوْدَةِ غَدًا؟',
        en: 'And if I promise I’ll be back tomorrow?',
        task: 'He still has a hand on the coin.',
        choices: [
          [
            'كَمْ رَغِيفًا غَدًا؟',
            'How many tomorrow?',
            'The next order can wait. Let him decide this one.',
          ],
          [
            'أَطْوِي الْوَرَقَةَ فِي صَمْتٍ.',
            'Fold the paper quietly.',
            'He lifts his hand. All six coins lie free.',
          ],
          [
            'أُقَرِّبُ الدَّرَاهِمَ مِنِّي.',
            'Pull the money closer.',
            'The coin is still under his hand. Wait for his decision.',
          ],
        ],
        right: 1,
      },
      {
        who: 'Hassan',
        ar: 'رَضِيتُ. هَاتِي الرَّغِيفَيْنِ مِنْ فَضْلِكِ.',
        en: 'Agreed. Both loaves, please.',
        task: 'Put six more coins in the bakery purse. Close the account.',
        choices: [
          ['سِتَّةٌ', 'Six', 'Add the six from this sale to the coins already in the purse.'],
          ['أَحَدَ عَشَرَ', 'Eleven', 'One of the coins rolled under the chair. He found it.'],
          [
            'اِثْنَا عَشَرَ',
            'Twelve',
            'Eight for flour, wood and salt. Four remain for your work.',
          ],
        ],
        right: 2,
      },
    ],
    ending: [
      'أَخَذَ حَسَنٌ خُبْزَهُ. وَبَقِيَتِ الدَّائِرَةُ عَلَى الْمَائِدَةِ.',
      'Hassan took his bread. The circle stayed on the table. On market day Sanaa will know that mark and ask for the usual.',
    ],
  },
  'ROA-TRD-2': {
    name: 'What to say at the kitchen door',
    goal: 'It’s market day. Sanaa needs you to check the basket before the boy sets off.',
    rounds: [
      {
        who: 'Sanaa',
        ar: 'مَتَى أَنْتَظِرُ وُصُولَ الْخُبْزِ؟',
        en: 'When should I expect my bread?',
        task: 'Choose the point halfway between cart and guests.',
        choices: [
          [
            'مَعَ الْعَرَبَةِ.',
            'With the cart.',
            'Too early. They won’t have unpacked the plates.',
          ],
          ['عِنْدَ الظُّهْرِ.', 'At noon.', 'Then the guests will arrive with it.'],
          [
            'قَبْلَ الظُّهْرِ بِنِصْفِ سَاعَةٍ.',
            'Half an hour before noon.',
            'The plates are in place and the guests are still on the way.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Nawal',
        ar: 'أَلِكُلِّ مَائِدَةٍ مِنَ الْمَوَائِدِ الْأَرْبَعِ حُزْمَةٌ؟',
        en: 'A bundle for each of the four tables?',
        task: 'Leave space for the neighbours’ contribution.',
        choices: [
          [
            'ثَلَاثُ حُزَمٍ فَقَطْ.',
            'Only three bundles.',
            'Each of the three coils gets a bundle.',
          ],
          ['أَرْبَعُ حُزَمٍ.', 'Four bundles.', 'The last table will be bringing their own bread.'],
          ['سِتُّ حُزَمٍ.', 'Six bundles.', 'Six is the number of loaves, not bundles.'],
        ],
        right: 0,
      },
      {
        who: 'Boy',
        ar: 'اِنْحَلَّتْ عُقْدَةٌ مِنَ الْخَيْطِ الْأَخْضَرِ. لِأَيِّ مَائِدَةٍ هٰذِهِ الْحُزْمَةُ؟',
        en: 'One knot in the green string has come undone. Which table is this for?',
        task: 'Retie the knot and send him to the right place.',
        choices: [
          [
            'لِمَائِدَةِ الْعَمُودِ.',
            'Column table.',
            'The loose knot changes the count. How many before it came undone?',
          ],
          [
            'لِمَائِدَةِ النَّافِذَةِ.',
            'Window table.',
            'Three knots once more. The bundle goes to the open window.',
          ],
          ['لِمَائِدَةِ الْبَابِ.', 'Door table.', 'That bundle has a yellow string.'],
        ],
        right: 1,
      },
      {
        who: 'Sanaa',
        ar: 'كَمْ بَقِيَ لَكِ عِنْدِي؟',
        en: 'What do I still owe you?',
        task: 'Read the word Nawal asked you to add.',
        choices: [
          [
            'لَا شَيْءَ، فَقَدْ دَفَعْتِ الثَّمَنَ كُلَّهُ.',
            'Nothing. You paid in full.',
            'The little girl raises her piece of crust and looks at you through the circle.',
          ],
          [
            'ثَمَانِيَةَ عَشَرَ دِرْهَمًا.',
            'Eighteen dirhams.',
            'You counted that much yesterday.',
          ],
          ['دِرْهَمًا وَاحِدًا.', 'One dirham.', 'The boy has his coin back.'],
        ],
        right: 0,
      },
    ],
    ending: [
      'كَتَبَتْ سَنَاءُ فِي دَفْتَرِي طَلَبَهَا لِلْأُسْبُوعِ الْمُقْبِلِ. الْمُعْتَادُ.',
      'Sanaa wrote her order for next week in my book. The usual.',
    ],
  },
  'ROA-TRD-3': {
    name: 'Who owns the circle?',
    goal: 'The woodcutter has opened the letter. Separate the gift, the sale and the right to use your name.',
    rounds: [
      {
        who: 'Woodcutter',
        ar: 'كَتَبَ الْمُرْسِلُ أَنَّ الْجَرَّةَ لَكُمْ وَمَا فِيهَا، وَلَمْ يَذْكُرِ الدَّائِرَةَ. وَلَا تَوْقِيعَ تَحْتَ كَلَامِهِ.',
        en: 'The sender writes that the jar and its contents are yours. There is no mention of the circle, and no signature.',
        task: 'What does the letter authorise?',
        choices: [
          [
            'اِسْتِعْمَالَ الْخَمِيرَةِ.',
            'Use of the leaven.',
            'Mahir passes the letter to the sisters.',
          ],
          [
            'الْبَيْعَ بِاسْمِ أَمَلَ.',
            'Selling under Amal’s name.',
            'Her name doesn’t appear in it.',
          ],
          ['وَضْعَ الدَّائِرَةِ.', 'Applying the circle.', 'No mention of the circle.'],
        ],
        right: 0,
      },
      {
        who: 'Baker',
        ar: 'لَمْ نَعْرِفْ مَنْ حَمَلَهَا، وَلَمْ نَجِدْ إِذْنًا بِاسْتِعْمَالِ الْعَلَامَةِ. مَا الَّذِي يَبْقَى مُعَلَّقًا؟',
        en: 'We don’t know who carried it and can’t find permission to use the mark. What remains undecided?',
        task: 'Record what you can say without speaking for an absent sender.',
        choices: [
          [
            'نَعْرِفُ أَنَّهُ رِضًا.',
            'We know it was Rida.',
            'The block has his name. The letter does not.',
          ],
          [
            'لَا نَعْرِفُ مَنْ أَرْسَلَ الْجَرَّةَ.',
            'We don’t know who sent the jar.',
            'The sisters leave room in the ledger for a name.',
          ],
          [
            'لَا نَعْرِفُ مَنْ عَرَضَ الْخُبْزَ.',
            'We don’t know who displayed the bread.',
            'You met Mahir beside his cart.',
          ],
        ],
        right: 1,
      },
      {
        who: 'Mahir',
        ar: 'وَمَاذَا أَكْتُبُ عَلَى خُبْزِ الصَّخْرَةِ حَتَّى يَعْرِفَ النَّاسُ مَنْ صَنَعَهُ؟',
        en: 'What shall I write on the Rock bread so people will know who made it?',
        task: 'Give credit to both workers.',
        choices: [
          ['خُبْزُ أَمَلَ.', 'Amal’s bread.', 'Amal had a loaf in her own basket. This wasn’t it.'],
          [
            'خُبْزُ فُرْنِ الصَّخْرَةِ.',
            'From the Rock oven.',
            'Rock’s dough took a short journey.',
          ],
          [
            'عَجِينُ الصَّخْرَةِ وَفُرْنُ الْجِسْرِ.',
            'Rock dough, Bridge oven.',
            'He underlines both names.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Kamal',
        ar: 'أَتَبْقَى عَلَامَتُكِ عَلَى الْخُبْزِ الَّذِي يُبَاعُ غَدًا فِي الْقُرَى الثَّلَاثِ؟',
        en: 'Will your mark stay on the bread for sale tomorrow in the three villages?',
        task: 'Choose the rule the caravan should hear.',
        choices: [
          [
            'لَا، عَلَى كُلِّ رَغِيفٍ اسْمُ صَانِعِهِ.',
            'No. Each loaf will carry its maker’s name.',
            'Nobody has to guess where their bread comes from.',
          ],
          [
            'نَعَمْ، فَكُلُّهُ مِنْ فُرْنِي.',
            'Yes. It’s all from my oven.',
            'The name would be wrong on every loaf.',
          ],
        ],
        right: 0,
      },
    ],
    ending: [
      'نَتَقَاسَمُ الْخُبْزَ وَنَحْفَظُ لِكُلِّ صَانِعٍ اسْمَهُ.',
      'We share bread and keep each baker’s name on their work. The unsigned letter goes back to the woodcutter.',
    ],
  },
  'ROA-TRD-4': {
    name: 'Write the two facing pages',
    goal: 'The growers have come to sign. Choose a precise clause for each gap. Give the drivers an agreement they can use a year from now.',
    rounds: [
      {
        who: 'Well grower',
        ar: 'مَا الَّذِي نَحْمِلُهُ إِلَى السَّاحِلِ؟',
        en: 'What do we take to the coast?',
        task: 'Fix the number of sacks in each outgoing cart.',
        choices: [
          [
            'عَرَبَتَانِ فِيهِمَا مَعًا سِتَّةُ أَكْيَاسٍ مِنَ الْقَمْحِ.',
            'Two carts with six wheat sacks between them.',
            'That only covers Well’s wheat.',
          ],
          [
            'عَرَبَتَانِ فِي كُلٍّ مِنْهُمَا سِتَّةُ أَكْيَاسٍ مِنَ الْقَمْحِ.',
            'Two carts each carrying six wheat sacks.',
            'Forty-eight level measures. The grower signs the first page.',
          ],
        ],
        right: 1,
      },
      {
        who: 'Naim',
        ar: 'وَمَا الَّذِي يَعُودُ إِلَيْنَا بَعْدَ تَسْلِيمِ الْقَمْحِ؟',
        en: 'What comes back once the wheat is delivered?',
        task: 'Resolve the old ambiguity after four.',
        choices: [
          [
            'أَرْبَعُ عَرَبَاتٍ مِنَ الْمِلْحِ لِلْبَلَدَاتِ الثَّلَاثِ مَعًا.',
            'Four carts of salt for all three towns together.',
            'He sets his grains down on the second page.',
          ],
          [
            'أَرْبَعَةُ أَكْيَاسٍ مِنَ الْمِلْحِ لِلْبَلَدَاتِ الثَّلَاثِ مَعًا.',
            'Four sacks of salt for all three towns together.',
            'Four sacks would leave space on one cart.',
          ],
          [
            'أَرْبَعُ عَرَبَاتٍ مِنَ الْمِلْحِ لِكُلِّ بَلْدَةٍ.',
            'Four carts of salt for each town.',
            'You would need to borrow eight extra carts.',
          ],
        ],
        right: 0,
      },
      {
        who: 'Marwan',
        ar: 'لِمَنْ أُسَلِّمُ نِصْفَ الْمِلْحِ؟ وَلِمَنْ أُسَلِّمُ الرُّبْعَيْنِ؟',
        en: 'Who gets half the salt and who gets the quarters?',
        task: 'Mark each town’s share.',
        choices: [
          [
            'لِلرَّحَى النِّصْفُ وَالْبَاقِي لِلْبِئْرِ وَالسَّاقِيَةِ.',
            'Half to Millstone. The rest to Well and Waterwheel.',
            'The mill received a quarter.',
          ],
          [
            'لِلْبِئْرِ النِّصْفُ وَالْبَاقِي بَعْدَ الْحَصَادِ.',
            'Half to Well, the rest after harvest.',
            'That leaves two towns waiting with no share fixed.',
          ],
          [
            'لِلْبِئْرِ النِّصْفُ وَلِلسَّاقِيَةِ الرُّبْعُ وَلِلرَّحَى الرُّبْعُ.',
            'Half to Well, one quarter to Waterwheel and one to Millstone.',
            'He writes the cart numbers against the names.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Sadiq',
        ar: 'مَتَى وَأَيْنَ يَسْتَلِمُ التَّاجِرُ الْقَمْحَ وَيُسَلِّمُ الْمِلْحَ؟',
        en: 'When and where will the merchant accept the wheat and hand over the salt?',
        task: 'The month is written at the top of the page. Choose two precise dates and a place.',
        choices: [
          [
            'الْقَمْحُ غَدًا وَالْمِلْحُ بَعْدَ غَدٍ عِنْدَ مَخْزَنِ السَّاحِلِ.',
            'Wheat tomorrow and salt the day after at the coast storehouse.',
            'When is tomorrow if you’re reading this next week?',
          ],
          [
            'الْقَمْحُ ظُهْرَ السَّادِسِ وَالْمِلْحُ فَجْرَ السَّابِعِ عِنْدَ مَخْزَنِ السَّاحِلِ.',
            'Wheat at noon on the sixth. Salt at dawn on the seventh. Both at the coastal storehouse.',
            'The signature lines fill up. Nobody covers a single letter.',
          ],
        ],
        right: 1,
      },
    ],
    ending: [
      'تَحَرَّكَتِ الْعَرَبَاتُ فِي الْيَوْمِ السَّابِعِ، وَمَا اِحْتَاجَ مَرْوَانُ إِلَى الرِّحْلَةِ الثَّانِيَةِ.',
      'The carts moved on the seventh day. Marwan never needed to make a second trip.',
    ],
  },
  'ROA-TRD-5': {
    name: 'At the first interruption',
    goal: 'Stop the conversation each time a figure or a condition changes. Make sure you leave the three merchants with the order you actually agreed.',
    rounds: [
      {
        who: 'Third merchant',
        ar: 'خُذِي هٰذِهِ النَّعْلَ وَزِيدِينِي رَغِيفًا. رَضِيتِ؟',
        en: 'Take the sandal and give me another loaf. Agreed?',
        task: 'He’s trying to change the price and the amount. Keep the agreement.',
        choices: [
          [
            'أَزِيدُكَ رَغِيفًا وَأَرُدُّ النَّعْلَ.',
            'I’ll add a loaf and return the sandal.',
            'You’d be taking bread from Sanaa.',
          ],
          [
            'أَرْبَعَةُ أَرْغِفَةٍ وَالنَّقْلُ بِثَلَاثَةَ عَشَرَ دِرْهَمًا.',
            'Four loaves with transport for thirteen.',
            'He puts the sandal back under the chair.',
          ],
        ],
        right: 1,
      },
      {
        who: 'Second merchant',
        ar: 'وَسَأَجِدُ الْخُبْزَ دَافِئًا حِينَ أَدْخُلُ عَلَى أُمِّي كَمَا وَعَدْتِنِي.',
        en: 'And the bread will be warm when I go in to see my mother, as you promised.',
        task: 'Which promise did you keep in writing?',
        choices: [
          [
            'وَعَدْتُكَ بِخُبْزِ الْيَوْمِ.',
            'I promised bread baked today.',
            'He checks the change to his slip. You did.',
          ],
          [
            'وَعَدْتُكَ بِخُبْزٍ دَافِئٍ.',
            'I promised warm bread.',
            'You don’t know when he’ll go home.',
          ],
        ],
        right: 0,
      },
      {
        who: 'First merchant',
        ar: 'إِنْ وَصَلَنِي رَغِيفَانِ مُبْتَلَّانِ وَاخْتَرْتُ الثَّمَنَ فَكَمْ تَرُدِّينَ إِلَيَّ؟',
        en: 'Two loaves arrive wet. If I choose a refund how much will you give me?',
        task: 'Apply the agreed remedy to those two loaves only.',
        choices: [
          [
            'ثَمَانِيَةَ دَرَاهِمَ.',
            'Eight dirhams.',
            'The fare isn’t part of the price of two loaves.',
          ],
          ['ثَلَاثَةَ دَرَاهِمَ.', 'Three dirhams.', 'That would cover just one.'],
          [
            'سِتَّةَ دَرَاهِمَ.',
            'Six dirhams.',
            'She writes down the figure beside the condition.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Safiya',
        ar: 'مَتَى يَجِبُ أَنْ تَصِلَ حُمُولَةُ الْعَرَبَةِ الْأُولَى؟',
        en: 'When must the first load arrive?',
        task: 'Give the exact deadline. Kamal will be watching.',
        choices: [
          [
            'قَبْلَ رَفْعِ الْعَلَمِ الْأَزْرَقِ.',
            'Before the blue flag goes up.',
            'The white flag rises. The carrier sets off.',
          ],
          [
            'عِنْدَ رَفْعِ الْعَلَمِ الْأَزْرَقِ.',
            'As the blue flag goes up.',
            'Too late. Check the word before the flag.',
          ],
          [
            'قَبْلَ رَفْعِ الْعَلَمِ الْأَبْيَضِ.',
            'Before the white flag goes up.',
            'The cart can’t arrive before it sets off.',
          ],
        ],
        right: 0,
      },
    ],
    ending: [
      'عِنْدَ الْمُنْعَطَفِ تَوَقَّفَتِ الْعَرَبَةُ. وَقَفَ كَمَالٌ وَفِي يَدِهِ لَوْحٌ صَغِيرٌ.',
      'At the turn in the road the cart stopped. Kamal stood up with a small slate in his hand.',
    ],
  },
  'ROA-TRD-6': {
    name: 'Both pages, in their order',
    goal: 'Start with the merchant, then answer in your own name. One witness can confirm the order of events. Finish with terms the two of you can live with.',
    rounds: [
      {
        who: 'First merchant',
        ar: 'قُولِي مَا فِي صَفْحَتِي كَأَنَّكِ أَنَا، قَبْلَ أَنْ تَقُولِي مَا فِي صَفْحَتِكِ.',
        en: 'Tell my page in my own voice before you tell yours.',
        task: 'Say what she paid and what she lost.',
        choices: [
          [
            'تَوَقَّفْتُ عِنْدَ الْمُنْعَطَفِ لِأَجْمَعَ رَسَائِلَ سَالِمٍ.',
            'I stopped to gather Salim’s letters.',
            'That belongs on the second page.',
          ],
          [
            'دَفَعْتُ لِلنَّقْلِ، فَلَمَّا تَأَخَّرَ الْخُبْزُ حَمَلْتُهُ بِنَفْسِي.',
            'I paid for transport. When the bread was late I carried it myself.',
            'She nods. You have her part of the story.',
          ],
          [
            'خَسِرْتُ ثَمَانِيَةَ أَرْغِفَةٍ أَصَابَهَا مَاءُ الْبَحْرِ.',
            'I lost eight loaves to seawater.',
            'The bread reached her dry. Name the extra work she did.',
          ],
        ],
        right: 1,
      },
      {
        who: 'Sadiqa',
        ar: 'وَالْآنَ قُولِي مَا فِي صَفْحَتِكِ. مَا الَّذِي فَعَلْتِهِ وَمَا نَتِيجَتُهُ؟',
        en: 'Now your page. What did you do and what was the result?',
        task: 'Take responsibility for the decision as well as the result.',
        choices: [
          [
            'أَمَرَ سَالِمٌ بِالتَّوَقُّفِ فَخَالَفْتُهُ.',
            'Salim ordered a stop. I refused.',
            'Salim was on the ground. Who spoke to the driver?',
          ],
          [
            'تَوَقَّفَ السَّائِقُ وَلَا أَعْرِفُ السَّبَبَ.',
            'The driver stopped. I don’t know why.',
            'Your page holds the reason.',
          ],
          [
            'طَلَبْتُ التَّوَقُّفَ لِأُعِينَ سَالِمًا فَأَخْلَفْتُ الْمَوْعِدَ.',
            'I asked to stop to help Salim and missed the deadline.',
            'The two pages can now be read together.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Kamal',
        ar: 'أَرْبَعَةُ دَرَاهِمَ فِي يَدِي، وَعَلَمٌ وَعَرَبَةٌ. مَا الَّذِي أَشْهَدُ بِهِ؟',
        en: 'Four coins in my hand, a flag and a cart. What can I testify to?',
        task: 'Separate a good intention from something he saw.',
        choices: [
          [
            'اِرْتَفَعَ الْعَلَمُ قَبْلَ أَنْ تَصِلَ الْعَرَبَةُ.',
            'The flag rose before the cart arrived.',
            'The order is clear even without a clock.',
          ],
          [
            'مَضَتْ أَرْبَعُ دَقَائِقَ بَيْنَهُمَا.',
            'It was four minutes between them.',
            'Counting four coins cannot measure four minutes.',
          ],
          [
            'رَأَيْتُ أَمَلَ تَجْمَعُ الرَّسَائِلَ.',
            'I saw Amal gather up letters.',
            'The bend was behind the wall.',
          ],
        ],
        right: 0,
      },
      {
        who: 'Sadiqa',
        ar: 'تَرَاضَيْتُمَا عَلَى أُجْرَةِ الْمَشْيِ إِلَى السُّفُنِ. مَنْ يَدْفَعُهَا وَكَمْ يَبْقَى مِنْ ثَمَنِ الْخُبْزِ الْبَالِغِ أَرْبَعَةً وَخَمْسِينَ دِرْهَمًا؟',
        en: 'You’ve agreed a fee for the walk. Who pays it and how much of your fifty-four dirhams in bread sales is left?',
        task: 'Honour both the carrier’s work and the merchant’s time.',
        choices: [
          [
            'يُعِيدُ السَّائِقُ دِرْهَمَيْنِ وَيَبْقَى لِي أَرْبَعَةٌ وَخَمْسُونَ.',
            'The driver returns two. I keep fifty-four.',
            'The driver only stopped because you asked.',
          ],
          [
            'أَدْفَعُ دِرْهَمَيْنِ وَيَبْقَى لِي اِثْنَانِ وَخَمْسُونَ.',
            'I pay two and keep fifty-two.',
            'The merchant accepts the two dirhams. Sadiqa closes the book.',
          ],
          [
            'أَدْفَعُ أَرْبَعَةً وَيَبْقَى لِي خَمْسُونَ.',
            'I pay four and keep fifty.',
            'The four on the table were the witness’s own coins.',
          ],
        ],
        right: 1,
      },
    ],
    ending: [
      'وَفِي يَوْمِ السُّوقِ التَّالِي جَاءَتْنِي مِنْ صَاحِبَةِ النَّعْلِ وَرَقَةٌ صَغِيرَةٌ. الْمُعْتَادُ.',
      'Next market day a slip came from the woman with the sandal. The usual.',
    ],
  },
  'ROA-TEA-1': {
    name: 'Other people’s places',
    goal: 'Meet the people who stayed outside. Follow their wishes as carefully as the words on the page.',
    rounds: [
      {
        who: 'The boy',
        ar: 'نَسِيتُ كَيْفَ أُدِيرُ الْكِتَابَ لِأَقْرَأَ مَا فِيهِ. هَلْ تَعْرِفِينَ عَلَامَةً مِنْ كَلِمَةِ بَابٍ؟',
        en: 'I forget which way to turn the book. Can you tell from the word for door?',
        task: 'Use the two dots in that word.',
        choices: [
          [
            'اِجْعَلِ النُّقْطَتَيْنِ فَوْقَ الْحَرْفَيْنِ.',
            'Put both dots above.',
            'Then the page would be upside down.',
          ],
          [
            'اِجْعَلِ النُّقْطَتَيْنِ تَحْتَ الْحَرْفَيْنِ.',
            'Put both dots below.',
            'The page turns. Both dots line up with the grain.',
          ],
          ['ضَعْ نُقْطَةً فَوْقَ الْأَلِفِ.', 'Put a dot above the alif.', 'Alif has no dot here.'],
        ],
        right: 1,
      },
      {
        who: 'The boy',
        ar: 'أُرِيدُ أَنْ أَقْرَأَ مَعَ صَاحِبِي وَحْدَهُ. أَيْنَ نَجْلِسُ؟',
        en: 'I want to read alone with my friend. Where can we sit?',
        task: 'Keep two readers together, privately.',
        choices: [
          [
            'هُنَا مَكَانٌ لَكُمَا عَلَى انْفِرَادٍ.',
            'Here’s a place for the two of you in private.',
            'Two cushions move close together.',
          ],
          [
            'هُنَا مَكَانٌ لَكَ وَحْدَكَ.',
            'There’s room for you alone.',
            'The friend needs a seat.',
          ],
          [
            'نَقْرَأُ جَمِيعًا حَوْلَكُمَا.',
            'We’ll all read around you.',
            'Two people want quiet.',
          ],
        ],
        right: 0,
      },
      {
        who: 'The girl',
        ar: 'لَا أُرِيدُ أَنْ أَقْرَأَ الْآنَ. أُحِبُّ أَنْ أَرْوِيَ لَكُمْ قِصَّةً.',
        en: 'I don’t want to read yet. I’d love to tell you a story.',
        task: 'Invite one storyteller to take the window place.',
        choices: [
          [
            'اِقْرَئِي مِنَ الْكِتَابِ هُنَا.',
            'Read from the book here.',
            'She wants a turn without the book.',
          ],
          [
            'تَعَالَوْا نَقْرَأْ عِنْدَ الْبَابِ.',
            'Come and let’s all read at the door.',
            'There’s just one storyteller.',
          ],
          [
            'تَفَضَّلِي عِنْدَ النَّافِذَةِ وَاحْكِي لَنَا.',
            'Come tell us by the window.',
            'A storyteller settles by the window.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Abeer',
        ar: 'وَمَنْ يُرِيدُ أَنْ يَسْمَعَ الْحِكَايَةَ وَلَا يَدْخُلَ؟',
        en: 'What about people who want to listen without coming inside?',
        task: 'Keep the way clear.',
        choices: [
          [
            'تَبْقَى الْعَتَبَةُ كُلُّهَا لَهُمْ.',
            'The whole threshold is theirs.',
            'The way through must stay clear.',
          ],
          [
            'لَهُمْ مَكَانٌ فِي الْمَمَرِّ بِجَانِبِ الْبَابِ.',
            'They have a place in the passage beside the door.',
            'A breeze comes in from the passage.',
          ],
          [
            'يَجْلِسُونَ فِي وَسَطِ الْغُرْفَةِ.',
            'They’ll sit in the middle of the room.',
            'They asked to listen outside.',
          ],
        ],
        right: 1,
      },
    ],
    ending: [
      'فِي الصَّبَاحِ جَلَسَ الْأَخَوَانِ عِنْدَ الْبَابِ. هٰذِهِ الْمَرَّةَ كَانَتْ أُخْتُهُ هِيَ الَّتِي تَضْحَكُ.',
      'In the morning brother and sister sat by the door. This time it was his sister laughing.',
    ],
  },
};
