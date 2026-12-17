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
  'ROA-TEA-2': {
    name: 'No hands',
    goal: 'Try it in Arabic alone. Each reply goes straight to the boy. You can step out of the lesson to check a meaning.',
    quiet: true,
    rounds: [
      {
        who: 'Dima’s brother',
        ar: 'أَنَا أَمَامَ الصُّنْدُوقِ. مَا وَضَعَتْهُ أُخْتِي عَلَى الْمَائِدَةِ لَا أَرَاهُ إِلَّا إِذَا دُرْتُ حَوْلَ الصُّنْدُوقِ. فَأَيْنَ هُوَ؟',
        en: 'I’m in front of the box. I can only see what my sister put on the table by going around the box. Where is it?',
        task: 'Say where it is.',
        choices: [
          ['هُوَ فَوْقَ الصُّنْدُوقِ.', 'On the box.', 'He would see it from here.'],
          ['هُوَ تَحْتَ الصُّنْدُوقِ.', 'Under the box.', 'He needn’t lift the box.'],
          ['هُوَ خَلْفَ الصُّنْدُوقِ.', 'Behind the box.', 'He goes round and finds it.'],
        ],
        right: 2,
      },
      {
        who: 'Dima’s brother',
        ar: 'صِرْتُ أَنَا وَمَا وَضَعَتْهُ أُخْتِي فِي جَانِبٍ وَاحِدٍ. أَرَاهُ بَيْنِي وَبَيْنَ الصُّنْدُوقِ. أَيْنَ الصُّنْدُوقُ الْآنَ؟',
        en: 'I’m on the side with the thing my sister put down. It’s between me and the box. Where’s the box now?',
        task: 'Look with his eyes.',
        choices: [
          ['الصُّنْدُوقُ خَلْفَهُ.', 'The box is behind it.', 'He stays on this side.'],
          [
            'الصُّنْدُوقُ أَمَامَهُ.',
            'The box is in front of it.',
            'That was true before he walked around.',
          ],
          ['الصُّنْدُوقُ تَحْتَهُ.', 'The box is under it.', 'Both are on the table.'],
        ],
        right: 0,
      },
      {
        who: 'Dima’s brother',
        ar: 'عُدْتُ فَوَقَفْتُ أَمَامَ الصُّنْدُوقِ. أَخَذَتْ أُخْتِي مَا وَضَعَتْهُ. مِنْ أَيْنَ أَخَذَتْهُ؟',
        en: 'I came back to stand in front of the box. My sister took back what she’d put there. Where from?',
        task: 'Choose the ending that goes with min.',
        choices: [
          [
            'مِنْ خَلْفَ الصُّنْدُوقِ.',
            'From behind, ending with a.',
            'The word before it changes the final vowel.',
          ],
          [
            'مِنْ خَلْفِ الصُّنْدُوقِ.',
            'From behind, ending with i.',
            'He writes a short stroke below the final letter.',
          ],
          [
            'مِنْ خَلْفُ الصُّنْدُوقِ.',
            'From behind, ending with u.',
            'The mark belongs under the letter.',
          ],
        ],
        right: 1,
      },
      {
        who: 'Dima’s brother',
        ar: 'وَالْآنَ أُرِيدُ أَنْ أَصِفَ لِأَبِي مَكَانَ الْحَوْضِ إِذَا أَقْبَلَ مِنَ الْبَابِ الْخَشَبِيِّ وَرَأَى الْمَجْلِسَ أَوَّلًا. مَاذَا أَقُولُ؟',
        en: 'What should I tell Dad about the pool if he comes through the wooden door and sees the room first?',
        task: 'Remember the order, starting from the road.',
        choices: [
          [
            'الْحَوْضُ خَلْفَ الْمَجْلِسِ.',
            'The pool is behind the room.',
            'He leaves a new line by the gate.',
          ],
          [
            'الْمَجْلِسُ خَلْفَ الْحَوْضِ.',
            'The room is behind the pool.',
            'The room comes first.',
          ],
          [
            'الْحَوْضُ خَلْفَ الْجِدَارِ.',
            'The pool is behind the wall.',
            'The water runs from the wall into the pool.',
          ],
        ],
        right: 0,
      },
    ],
    ending: [
      'دَخَلَ أَبُوهُمَا وَفِي يَدَيْهِ كُوبَانِ. دَلَّهُمَا عَلَى مَكَانِهِ مِنْ غَيْرِ أَنْ يَرْفَعَ إِصْبَعًا.',
      'Their father came in with two cups. He told them where to find him without lifting a finger.',
    ],
  },
  'ROA-TEA-3': {
    name: 'The story comes back',
    goal: 'An audience member has mixed up the sea and the house. Pass the story between the two Laylas one last time.',
    rounds: [
      {
        who: 'The fisher',
        ar: 'وَجَدْتُ اِسْمِي عَلَى وَرَقَةٍ عِنْدَ الْمِصْبَاحِ. أَيُّ لَيْلَى تَقْصِدِينَ أَنْ تُخْبِرَ النَّاسَ عَنْ كَلَامِ الْأُمِّ؟',
        en: 'I found my name on a slip by the lamp. Which Layla should give the mother’s words?',
        task: 'Identify a woman by her place in the story.',
        choices: [
          [
            'لَيْلَى الَّتِي قَرَأَتِ الدَّفْتَرَ.',
            'Layla who read the book.',
            'She brought the crossing.',
          ],
          [
            'لَيْلَى الَّتِي سَمِعَتِ الْأُمَّ عِنْدَ الْبَابِ.',
            'Layla who heard the mother at the door.',
            'The fisher passes the ladle.',
          ],
          [
            'لَيْلَى الَّتِي سَافَرَتْ مَعَ بِلَالٍ.',
            'Layla who sailed with Bilal.',
            'Neither woman made that crossing.',
          ],
        ],
        right: 1,
      },
      {
        who: 'The traveller',
        ar: 'أُحِبُّ أَنْ أَبْدَأَ بِالْخَبَرِ الْأَخِيرِ. أَيُّ خَبَرٍ أَسْتَطِيعُ أَنْ أَقُولَ لِلنَّاسِ مِنْ غَيْرِ أَنْ أُخْلِفَ وَعْدِي لِلْأُمِّ؟',
        en: 'I like to start at the end. Which news can I give without breaking my promise to the mother?',
        task: 'Protect the answer and keep the line true.',
        choices: [
          [
            'سَأَلَتْ عَنْ أُخْتِهَا قَبْلَ الْعَشَاءِ.',
            'She asked about her sister before supper.',
            'A question without its answer.',
          ],
          [
            'أُخْبِرُكُمْ بِجَوَابِهِ عَنْ خَالَتِهِ.',
            'I’ll give you his answer about his aunt.',
            'They agreed to keep the answer at home.',
          ],
          [
            'كَانَ أَوَّلُ سُؤَالٍ عَنِ الْكَسْرِ.',
            'Her first question was about the break.',
            'She didn’t ask about the break at all.',
          ],
        ],
        right: 0,
      },
      {
        who: 'Zaki',
        ar: 'قَالَتْ لِي الصَّيَّادَةُ إِنَّ طَبَقًا مِنَ الْأَرْبَعَةِ اِنْكَسَرَ. مَنْ تَعْرِفُ أَنَّ الْقَدِيمَ سَلِمَ وَمَا دَلِيلُهَا؟',
        en: 'The fisher told me one of the four plates broke. Who knows the old one survived and what’s her evidence?',
        task: 'Give him a witness and an observation.',
        choices: [
          [
            'الصَّيَّادَةُ، لِأَنَّهَا قَرَأَتِ الْعَدَدَ.',
            'The fisher, because she read the count.',
            'The count identifies no plate.',
          ],
          [
            'الصَّيَّادَةُ، لِأَنَّهَا تَنَاوَلَتِ الْعَشَاءَ هُنَاكَ.',
            'The fisher. She ate there.',
            'She knows the mother but wasn’t present.',
          ],
          [
            'صَاحِبَةُ الطَّرِيقِ، لِأَنَّهَا رَأَتْ أَثَرَ النَّارِ.',
            'The traveller. She saw the scorch.',
            'Zaki turns both pieces over once more.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Safiya',
        ar: 'اُنْظُرِي، لَقَدْ بَدَأَتِ الْحِكَايَةُ مِنْ جَدِيدٍ. إِنْ نَسِيَتِ الصَّيَّادَةُ آخِرَهَا عِنْدَ النَّافِذَةِ فَكَيْفَ تُعِينُهَا صَاحِبَتُهَا؟',
        en: 'Look, the story has started again. If the fisher forgets the end at the window, how will her friend help?',
        task: 'Use the lesson the traveller gave her.',
        choices: [
          [
            'تَقْرَأُ لَهَا آخِرَ السَّطْرِ.',
            'Read her the last line.',
            'The traveller has just begun to learn letters.',
          ],
          [
            'تُذَكِّرُهَا بِبَابِ الشَّاطِئِ.',
            'Remind her of the beach door.',
            'The fisher finishes without looking down.',
          ],
          [
            'تَسْأَلُهَا عَنْ أَوَّلِ حَرْفٍ فِي اِسْمِهَا.',
            'Ask the first letter of her name.',
            'That was the other lesson.',
          ],
        ],
        right: 1,
      },
    ],
    ending: [
      'رَجَعْتُ إِلَى الرَّصِيفِ أَطْلُبُ سَلَّتِي فَسَمِعْتُ لَيْلَى تَقُولُ لِلَيْلَى إِنَّ عِنْدَهَا لِلْغَدِ نِصْفَ حِكَايَةٍ أُخْرَى.',
      'I came back for my basket and heard one Layla telling the other she had half another story for tomorrow.',
    ],
  },
  'ROA-TEA-4': {
    name: 'At the Archives gate',
    goal: 'Farah’s lesson goes live. The clerk reads beautifully. He still needs an answer at the third circle.',
    rounds: [
      {
        who: 'The new clerk',
        ar: 'مَاذَا أَحْضِرُ لَكُمَا مِنَ الدَّارِ قَبْلَ الدَّرْسِ؟',
        en: 'What should I bring you from the Archives before the lesson?',
        task: 'Start with his actual work while protecting the applicant.',
        choices: [
          [
            'اِئْتِنَا بِطَلَبٍ يَحْمِلُ اِسْمَ صَاحِبِهِ وَعُنْوَانَهُ.',
            'Bring a request with the writer’s name and address.',
            'Leave personal details out.',
          ],
          [
            'هَاتِ مُعْجَمًا وَكِتَابَ النَّحْوِ.',
            'Bring a dictionary and grammar book.',
            'A sample of real work will tell you more.',
          ],
          [
            'هَاتِ مِثَالًا لِطَلَبٍ بِلَا أَسْمَاءٍ.',
            'Bring an example request without names.',
            'He brings one about a delivery of cloth.',
          ],
        ],
        right: 2,
      },
      {
        who: 'The new clerk',
        ar: 'وَصَلَ الْيَوْمَ، يَوْمَ السَّبْتِ. كُتِبَ يَوْمَ الْخَمِيسِ. مَطْلُوبٌ سِجِلُّ الْيَوْمِ الَّذِي سَبَقَ الْكِتَابَةَ بِيَوْمَيْنِ. أَطْلُبُ سِجِلَّ الْخَمِيسِ. أَصَبْتُ؟',
        en: 'In today, Saturday. Written Thursday. They want two days before writing. Shall I ask for Thursday?',
        task: 'Find the mistake before supplying an answer.',
        choices: [
          [
            'مِنْ أَيِّ تَارِيخٍ بَدَأْتَ الْحِسَابَ؟',
            'Which date did you count back from?',
            'He says Saturday. Farah asks him to show the date of writing.',
          ],
          [
            'اِطْلُبْ سِجِلَّ الثُّلَاثَاءِ فَوْرًا.',
            'Fetch Tuesday’s book immediately.',
            'Right book. He still needs to work out why.',
          ],
          [
            'نَعَمْ، أَصَبْتَ.',
            'Yes, that’s right.',
            'Two days before he received it. Read the request again.',
          ],
        ],
        right: 0,
      },
      {
        who: 'The new clerk',
        ar: 'إِذَنْ، الْخَمِيسُ يَوْمُ الْكِتَابَةِ. أَرْجِعُ يَوْمَيْنِ وَلَا أَعُدُّ الْخَمِيسَ. أَيُّ يَوْمَيْنِ أَعُدُّ؟',
        en: 'Thursday is the writing day. Count back two without counting Thursday. Which days?',
        task: 'Walk back with him.',
        choices: [
          ['الْجُمُعَةَ ثُمَّ الْخَمِيسَ.', 'Friday then Thursday.', 'That starts from arrival.'],
          [
            'الْأَرْبِعَاءَ ثُمَّ الثُّلَاثَاءَ.',
            'Wednesday then Tuesday.',
            'The clerk chooses Tuesday’s book.',
          ],
          [
            'الْخَمِيسَ ثُمَّ الْأَرْبِعَاءَ.',
            'Thursday then Wednesday.',
            'Leave out Thursday itself.',
          ],
        ],
        right: 1,
      },
      {
        who: 'Farah',
        ar: 'أَعْطَيْتُهُ طَلَبًا جَدِيدًا فَاخْتَارَ السِّجِلَّ الصَّحِيحَ وَحْدَهُ. فَمَا الَّذِي عَلَّمْتِنِيهِ وَأَنْتِ أَبْطَأُ مِنِّي فِي الْقِرَاءَةِ؟',
        en: 'Another request. He chose the right book on his own. What did you teach me, slow reader that you are?',
        task: 'Answer the question from the tea table.',
        choices: [
          [
            'عَلَّمْتُكِ أَنْ تَقْرَئِي عَنْهُ كُلَّ طَلَبٍ.',
            'To read every request in his place.',
            'Tomorrow he’ll be alone at the gate.',
          ],
          ['عَلَّمْتُكِ الْحِسَابَ.', 'How to count.', 'She already knew.'],
          [
            'أَنْ تَرَيْ مَا يَفْعَلُهُ بِنَفْسِهِ ثُمَّ تُغَيِّرِي دَرْسَكِ.',
            'To see what he does for himself and change your lesson.',
            'Farah opens her exercise book for a second lesson.',
          ],
        ],
        right: 2,
      },
    ],
    ending: [
      'كَتَبَتْ فَرَحٌ فِي أَعْلَى الصَّفْحَةِ الثَّانِيَةِ سُؤَالًا. مَا الَّذِي تَقْرَئِينَهُ فِي عَمَلِكِ يَا أَمَلُ؟',
      'At the top of her second page Farah wrote a question. What do you read for work, Amal?',
    ],
  },
  'ROA-TEA-5': {
    name: 'The forty-first page',
    goal: 'Everyone has a correction. Now see what Nawal is about to copy for tomorrow’s market.',
    rounds: [
      {
        who: 'Nawal',
        ar: 'قَرَأْنَا سِتًّا ثُمَّ سِتًّا ثُمَّ ثَمَانِيًا مَرَّتَيْنِ ثُمَّ سِتًّا ثُمَّ سِتًّا. كَمْ نُسْخَةً مَعَنَا؟',
        en: 'Six, six, eight twice, six and six. How many copies in our hands?',
        task: 'Count only the copies that went out.',
        choices: [
          [
            'إِحْدَى وَأَرْبَعُونَ مَعَ الْأَصْلِ.',
            'Forty-one with the original.',
            'She’s asking about copies.',
          ],
          [
            'أَرْبَعُونَ نُسْخَةً.',
            'Forty copies.',
            'The last child and the last stall are both accounted for.',
          ],
          ['اِثْنَتَانِ وَثَلَاثُونَ نُسْخَةً.', 'Thirty-two.', 'Count the group of eight twice.'],
        ],
        right: 1,
      },
      {
        who: 'The copyist',
        ar: 'أَبْدَأُ نَسْخَ الْأَصْلِ لِقَرْيَةٍ أُخْرَى؟',
        en: 'Shall I copy the original for another village?',
        task: 'One line still needs your pen.',
        choices: [
          [
            'نَعَمْ، لَقَدْ صَوَّبْنَا كُلَّ نُسْخَةٍ.',
            'Yes, we corrected every copy.',
            'The source page still carries your rule.',
          ],
          [
            'اِمْحُوهُ مِنْ كُلِّ وَرَقَةٍ.',
            'Erase it from every sheet.',
            'Readers asked to keep the old line visible.',
          ],
          [
            'اِنْتَظِرْ حَتَّى أَكْتُبَ التَّصْوِيبَ فِي الْأَصْلِ.',
            'Wait while I correct the original.',
            'Nawal puts the original next to your pen.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Abeer',
        ar: 'فَمَاذَا نَكْتُبُ إِلَى جَانِبِ السَّطْرِ الْأَحْمَرِ؟',
        en: 'What goes beside the red line?',
        task: 'Make it work for Muna’s example too.',
        choices: [
          [
            'لَا يَكْفِي الْمَكَانُ وَحْدَهُ. اُنْظُرْ فِي الْعَلَامَاتِ وَالْمَعْنَى.',
            'Position alone isn’t enough. Look at signs and meaning.',
            'Muna adds her example with the wāw.',
          ],
          [
            'اِبْحَثْ عَنِ الضَّمَّةِ وَحْدَهَا.',
            'Look only for a final ḍamma.',
            'No final ḍamma on brother in that example.',
          ],
          [
            'اِخْتَرِ الِاسْمَ الْأَخِيرَ.',
            'Pick the last noun.',
            'That won’t work in every sentence either.',
          ],
        ],
        right: 0,
      },
      {
        who: 'Hassan’s son',
        ar: 'إِذَا طَرَقَ الْبَابَ عِنْدَ الْفَجْرِ جَارُنَا فَمَنْ طَرَقَهُ؟',
        en: 'If our neighbour knocked on the door at dawn, who did the knocking?',
        task: 'Let the boy test you on the new rule.',
        choices: [
          ['الْفَجْرُ.', 'Dawn.', 'He’s too clever for that now.'],
          ['الْبَابُ.', 'The door.', 'It received the knock.'],
          [
            'جَارُكُمْ.',
            'Your neighbour.',
            'The child solemnly draws a circle around your answer.',
          ],
        ],
        right: 2,
      },
    ],
    ending: [
      'فِي الصَّبَاحِ جَاءَتْ وَرَقَةٌ مِنَ الْقَرْيَةِ عَلَيْهَا خَطُّ صَبِيٍّ. فِيهَا سُؤَالٌ عَنِ الْفَجْرِ وَسَطْرٌ فَارِغٌ لِجَوَابِي.',
      'Morning brought a page from the village in a child’s hand. A question about dawn, and a blank line for my answer.',
    ],
  },
  'ROA-TEA-6': {
    name: 'Before the bell',
    goal: 'The villages are waiting. Send out one reader, give another a fair chance and make a sign for the bench.',
    rounds: [
      {
        who: 'Sadiq',
        ar: 'أَمَامِي مَقْعَدَانِ فَارِغَانِ فِي سُوقَيْنِ. مَنْ يَذْهَبُ غَدًا؟',
        en: 'Two empty seats in two markets. Who goes tomorrow?',
        task: 'Appoint from the evidence, even with so many benches to fill.',
        choices: [
          [
            'زُبَيْرٌ وَحَنَانُ مَعًا.',
            'Both readers.',
            'The gate was one of the agreed conditions.',
          ],
          ['زُبَيْرٌ وَحْدَهُ لِسُرْعَتِهِ.', 'Only Zubayr for his speed.', 'No bonus for speed.'],
          [
            'حَنَانُ لِلسُّوقِ الْمُشْتَرَكَةِ.',
            'Hanan to the shared market.',
            'Two villages will have a reader in the morning.',
          ],
        ],
        right: 2,
      },
      {
        who: 'Sumayya',
        ar: 'يَأْتِي زُبَيْرٌ يَوْمَ الْأَحَدِ. مَاذَا أُحَضِّرُ لَهُ؟',
        en: 'Zubayr is coming on Sunday. What shall I prepare?',
        task: 'Give a fresh chance with an equivalent test.',
        choices: [
          [
            'رِسَالَةً جَدِيدَةً بِالشُّرُوطِ الْأَرْبَعَةِ.',
            'A new letter with all four conditions.',
            'Sumayya writes a letter about the loan of a plough.',
          ],
          [
            'رِسَالَةَ الْمَقَاعِدِ مَرَّةً أُخْرَى.',
            'The same letter about benches.',
            'He knows this one by heart now.',
          ],
          [
            'رِسَالَةً مِنْ جَارِكِ بِغَيْرِ إِذْنِهِ.',
            'A neighbour’s letter without his permission.',
            'The test itself would give a confidence away.',
          ],
        ],
        right: 0,
      },
      {
        who: 'Hanan',
        ar: 'كَيْفَ أَدْعُو مَنْ يَحْتَاجُ إِلَى قَارِئٍ دُونَ أَنْ أَسْأَلَ كُلَّ وَاحِدٍ إِنْ كَانَ يَقْرَأُ؟',
        en: 'How do I invite someone needing a reader without asking each person whether they can read?',
        task: 'Offer privacy without requiring a public answer or the ability to read.',
        choices: [
          [
            'اُنْشُرِي أَسْمَاءَ مَنْ يَحْتَاجُ إِلَيْكِ.',
            'Publish the names.',
            'People should choose for themselves.',
          ],
          [
            'ضَعِي رَسْمَ رِسَالَةٍ وَمَقْعَدٍ خَالٍ.',
            'Draw a letter and an empty seat.',
            'Sadiq brings a board and the reader starts her sign.',
          ],
          [
            'اُكْتُبِي الشُّرُوطَ كُلَّهَا بِخَطٍّ دَقِيقٍ.',
            'Write every condition in fine script.',
            'The people Hanan hopes to reach may not read the sign.',
          ],
        ],
        right: 1,
      },
      {
        who: 'The first visitor',
        ar: 'شُكْرًا لَكِ. سَأَجْلِسُ مَعَ حَنَانَ. أَتَبْقَيْنَ أَنْتِ لِتَسْمَعِيَ الرِّسَالَةَ؟',
        en: 'Thank you. I’ll sit with Hanan. Will you be staying to listen?',
        task: 'Leave the lesson in the new reader’s hands.',
        choices: [
          [
            'لَا، سَأَتْرُكُكُمَا وَحْدَكُمَا.',
            'No. I’ll leave you two alone.',
            'Hanan asks which parts of the letter to read.',
          ],
          [
            'سَأَبْقَى لِأَكْتُبَ مَا أَسْمَعُهُ.',
            'I’ll stay to write down what I hear.',
            'No copy was requested.',
          ],
          [
            'سَأَدْعُو الصَّفَّ لِيَتَعَلَّمَ.',
            'I’ll bring the class to learn.',
            'This is a real letter. The class can practise on made-up ones.',
          ],
        ],
        right: 0,
      },
    ],
    ending: [
      'رَأَيْتُ حَنَانَ تُسَوِّي طَيَّ الْوَرَقَةِ بِإِصْبَعِهَا. وَمَضَيْتُ فِي طَرِيقِي قَبْلَ أَنْ تَقْرَأَ الْكَلِمَةَ الْأُولَى.',
      'I saw Hanan smoothing the fold with a fingertip. I was on my way before she read the first word.',
    ],
  },
};
