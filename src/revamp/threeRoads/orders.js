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
};
