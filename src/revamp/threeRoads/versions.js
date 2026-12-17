// These conversations replace individual turns of the final job. Their
// answers have the same index in storage. Their screen positions vary.
import { orders } from './orders.js';
const noRight = {
  who: 'Baker',
  ar: 'قَالَ لِي صَاحِبُ الْجَرَّةِ إِنَّ الْخَمِيرَةَ لِي، وَإِنَّ الْعَلَامَةَ لَكِ وَحْدَكِ. أَخَذْتُهَا لِيَحْسَبَ الْمُشْتَرِي أَنَّكِ خَبَزْتِ الرَّغِيفَ. أَعُدُّهَا هَدِيَّةً أَمْ سَرِقَةً؟',
  en: 'The man with the jar told me the leaven was mine and the mark yours alone. I took it so the buyer would think you baked the loaf. Was the mark a gift or was that theft?',
  task: 'He has changed his account. Name what was taken without permission.',
  choices: [
    [
      'أَخَذْتَ الْخَمِيرَةَ بِغَيْرِ إِذْنٍ.',
      'You took leaven without permission.',
      'He did receive the leaven as a gift.',
    ],
    [
      'سَرَقْتَ الْعَلَامَةَ وَخَدَعْتَ الْمُشْتَرِيَ.',
      'You stole the mark and misled the buyer.',
      'He agrees to correct the label and let buyers return their loaves for the full price.',
    ],
    [
      'سُرِقَ الْخُبْزُ مِنْ سَلَّتِي.',
      'Bread was stolen from my basket.',
      'You counted your bread. Every loaf was present.',
    ],
  ],
  right: 1,
};
const noRightEnd = [
  'رَدَّ الْخَبَّازُ إِلَى الْمُشْتَرِي ثَمَنَ الرَّغِيفِ وَمَحَا الْعَلَامَةَ.',
  'The baker returned the price of the loaf to the buyer and removed the mark. A fresh loaf came to you that evening with the baker’s own name on the wrapping.',
];
const thanks = {
  who: 'Baker',
  ar: 'أَرْسَلَ رِضًا نَسْخَةً أُخْرَى مَعَ الْمِلْعَقَةِ. لِكُلِّ جَائِعٍ رَغِيفٌ بِلَا ثَمَنٍ، وَالدَّائِرَةُ عَلَيْهِ شُكْرٌ لِأَمَلَ. تِلْكَ الْأَرْغِفَةُ الثَّلَاثَةُ عَلَى الْعَرَبَةِ لِلْعَابِرِينَ بِلَا ثَمَنٍ. أَنَأْخُذُ عَلَيْهَا مَالًا؟',
  en: 'Rida sent another copy with the spoon. A free loaf for anyone hungry, with a circle of thanks to Amal. Those three loaves on the cart are for passers-by at no charge. Shall we take money for them?',
  task: 'Remember what you allowed Rida to share. Separate his gift from the loaves for sale.',
  choices: [
    ['خُذُوا نِصْفَ الثَّمَنِ.', 'Take half price.', 'The invitation promised a free loaf.'],
    [
      'لَا، هِيَ هَدِيَّةٌ وَالدَّائِرَةُ شُكْرٌ.',
      'No. They’re a gift and the circle means thanks.',
      'Mahir moves the three loaves out of the sale basket. The sisters tie a little spoon to the handle.',
    ],
    [
      'بِيعُوهَا بِاسْمِي.',
      'Sell them in my name.',
      'That would turn the gift into something else.',
    ],
  ],
  right: 1,
};
const grateful = [
  'عَلَى طَبَقِ الْعَابِرِينَ ثَلَاثَةُ أَرْغِفَةٍ، عَلَى كُلِّ رَغِيفٍ دَائِرَةٌ.',
  'Three free loaves lie on the travellers’ platter. Each bears a circle. Someone has tied Rida’s little spoon beside them.',
];
export const versions = {
  'ROA-TRV-6': {
    0: {
      replace: {
        2: {
          ...orders['ROA-TRV-6'].rounds[2],
          ar: 'رَدَدْتِ النُّقَطَ فِي طَلَبِ حَمِيدٍ فَأَكَلَ الْحَرَسُ خُبْزًا. أَتَجْعَلِينَ فِي سَطْرِ سَكِينَةَ عَنِ الْبَيْتِ خُبْزًا أَيْضًا؟',
          en: 'You put the dots back and the watch got bread. Bread again in Sakina’s line about home?',
          task: 'This line needs news and it belongs to its author.',
          choices: [
            [
              'لَا، كَتَبَتْ أَنَّهُ لَا خَبَرَ مِنَ الْبَيْتِ.',
              'No. She wrote that there was no news from home.',
              'He leaves the line untouched.',
            ],
            ['نَعَمْ، خُبْزٌ سَاخِنٌ.', 'Yes, warm bread.', 'This is a letter about a family.'],
            ['أَجْعَلُ فِيهَا حِبْرًا.', 'I’ll put ink in it.', 'Ink was in a different line.'],
          ],
        },
      },
      ending: [
        'نَظَرَتْ إِلَى آخِرِ الْخَيْطِ وَقَرَأَتِ اسْمَهُ. أَخَذَتْ مِنِّي الرِّسَالَتَيْنِ فِي يَدَيْهَا وَقَالَتْ لِعَادِلٍ عَلَيْكَ أَنْتَ أَنْ تَقْسِمَ الْخُبْزَ الْيَوْمَ.',
        'At the end of the thread she read his name. A letter in each hand. Adil, you’ll have to share out the bread today.',
      ],
    },
    1: {
      replace: {
        2: {
          ...orders['ROA-TRV-6'].rounds[2],
          ar: 'حَمَلْتِ يَوْمًا خُبْزًا وَحِبْرًا مَعًا إِلَى السَّطْحِ. فَهَلْ تَحْمِلِينَ إِلَى سَكِينَةَ الْيَوْمَ شَيْئًا غَيْرَهُمَا؟',
          en: 'You once carried both bread and ink up to the roof. Anything different for Sakina today?',
          task: 'Tell him about the delivery without opening anything.',
          choices: [
            [
              'نَعَمْ، مَعِي خَبَرٌ مِنَ الْبَيْتِ.',
              'Yes. I have news from home.',
              'He puts a very small dot on his page.',
            ],
            [
              'سَأَقْرَأُ لَكَ مَا كَتَبَتْ أُخْتُهَا.',
              'I’ll read you what her sister wrote.',
              'For Sakina’s eyes.',
            ],
            [
              'لَا، خُبْزٌ وَحِبْرٌ فَقَطْ.',
              'No. Just bread and ink.',
              'The bag holds two more letters.',
            ],
          ],
        },
      },
      ending: [
        'قَرَأَتِ اسْمَهُ وَضَمَّتْ رِسَالَتَيْ أُخْتِهَا إِلَى صَدْرِهَا ثُمَّ نَادَتْ عَادِلًا. يَا عَادِلُ، قَدْ فَرَغَ الْحِبْرُ عِنْدِي مَرَّةً أُخْرَى.',
        'She read his name. She held her sister’s letters to her chest. Adil, she called. I’ve run out of ink again.',
      ],
    },
  },
  'ROA-TRV-5': {
    0: {
      replace: {
        0: {
          ...orders['ROA-TRV-5'].rounds[0],
          ar: 'فِي وَرَقَةِ الْوَاحَةِ فَرَاغٌ فِي الْوَسَطِ. أَتَتْرُكِينَ لَنَا فَرَاغًا مِثْلَهُ هُنَا؟',
          en: 'A gap at the centre of the Oasis sheet. Are you going to leave us one here too?',
          task: 'There’s one thing you actually saw this time.',
          choices: [
            [
              'لَمْ أَرَ مِنَ اللَّوْحِ شَيْئًا.',
              'I saw nothing of the board.',
              'You set it up yourself.',
            ],
            ['أَكْتُبُ مَا فِي الرِّسَالَةِ.', 'I’ll copy the letter.', 'Not yours to read.'],
            [
              'أَكْتُبُ مَا رَأَيْتُهُ تَحْتَ الطِّينِ.',
              'I’ll record what I saw beneath the mud.',
              'The boy points out two words.',
            ],
          ],
        },
      },
      ending: [
        'تَرَكْتُ بَيْنَ السَّطْرَيْنِ مَكَانًا لِمَا رَأَيْتُهُ بِنَفْسِي. هٰذِهِ الْمَرَّةَ مَلَأْتُهُ بِكَلِمَتَيْنِ. بِدَلْوِ الْبِئْرِ.',
        'I left a space between the lines for what I’d seen myself. This time I filled it with two words. With the well’s bucket.',
      ],
    },
    1: {
      replace: {
        0: {
          ...orders['ROA-TRV-5'].rounds[0],
          ar: 'مِنْ بَلَلِ حِذَاءِ عَادِلٍ جَاءَنَا مَرْكَبٌ. وَمِنْ بُقْعَةِ الْمَرَقِ جَاءَنَا خَبَرُ رِسَالَةٍ مَفْتُوحَةٍ. مَا الَّذِي رَأَيْتِهِ أَنْتِ؟',
          en: 'From Adil’s wet shoes we got a boat. From a spot of broth we got news of an opened letter. What did you see?',
          task: 'Name the evidence, now and then.',
          choices: [
            [
              'مَرْكَبًا وَرِسَالَةً مَفْتُوحَةً.',
              'A boat and an open letter.',
              'Those are other people’s additions.',
            ],
            ['بُقْعَةً عَلَى الْمَرْكَبِ.', 'A spot on the boat.', 'Where did the boat come from?'],
            [
              'بَلَلًا عَلَى الْحِذَاءِ وَبُقْعَةً عَلَى الْغِلَافِ.',
              'Wet shoes and a spot on an envelope.',
              'He studies the two small marks.',
            ],
          ],
        },
      },
      ending: [
        'نَظَرَ عَادِلٌ إِلَى حِذَائِهِ وَقَالَ بِلَا مُقَدِّمَةٍ إِنَّهُ اشْتَرَى حِذَاءً جَدِيدًا. أَمَّا الْمَرْكَبُ فَلَا يَزَالُ يَنْتَظِرُهُ.',
        'Out of nowhere Adil looked down at his feet and announced he’d bought new shoes. Still waiting for the boat.',
      ],
    },
  },
  'ROA-TRV-4': {
    0: {
      replace: {
        2: {
          ...orders['ROA-TRV-4'].rounds[2],
          who: 'Safiya',
          ar: 'طَلَبْتِ مِنِّي مَرَّةً أَنْ أُمْهِلَ زَكِيًّا. أَتُخْبِرِينَنِي الْآنَ بِالسَّبَبِ؟',
          en: 'You asked me once to give Zaki more time. Will you tell me why now?',
          task: 'The story is still his to tell.',
          choices: [
            ['كَانَ يَخَافُ مِنَ الْبَحْرِ.', 'He was afraid of the sea.', 'He trusted you.'],
            [
              'لَمْ أَطْلُبْ مِنْكِ شَيْئًا.',
              'I asked for nothing.',
              'She remembers what you asked.',
            ],
            [
              'سَلِيهِ إِنْ شَاءَ أَنْ يَقُولَ.',
              'Ask him if he’d like to say.',
              'The question goes to Zaki.',
            ],
          ],
        },
      },
      ending: [
        'سَأَلَتْهُ صَفِيَّةُ أَيَحْتَاجُ إِلَى وَقْتٍ آخَرَ. قَالَ نَعَمْ، نَسِيتُ أَنْ أَضَعَ نُقْطَةَ الزَّايِ.',
        'Safiya asked him if he needed more time. Yes, he said. I forgot to dot the first letter of my name.',
      ],
    },
    1: {
      replace: {
        2: {
          ...orders['ROA-TRV-4'].rounds[2],
          who: 'Zaki',
          ar: 'عَدَدْنَا الْحِبَالَ ذَاتَ يَوْمٍ عِنْدَ هٰذَا الْعَمُودِ. أَتَذْكُرِينَ مَا فَعَلْتُ عِنْدَ الْأَخِيرِ؟',
          en: 'We counted ropes one day at this post. Remember what I did when we got to the last one?',
          task: 'He’s asking you quietly. Answer just him.',
          choices: [
            ['أَخَذْتَ الْمِصْبَاحَ.', 'You took the lamp.', 'You were on the quay.'],
            ['قَطَعْتَ الْحَبْلَ.', 'You cut the rope.', 'No rope went missing that day.'],
            ['أَشَرْتَ إِلَيْهِ بِيَدِكَ.', 'You pointed to it.', 'He remembers the number too.'],
          ],
        },
      },
      ending: [
        'عَدَدْنَا هٰذِهِ الْمَرَّةَ نُقَطَ اسْمِهِ. قَالَ لِي ثَلَاثٌ وَأَشَارَ إِلَى الْأُولَى ثُمَّ إِلَى الْأُخْرَيَيْنِ.',
        'This time we counted the dots in his name. Three, he said, pointing first to one and then to the other two.',
      ],
    },
  },
  'ROA-TRV-3': {
    0: {
      replace: {
        0: {
          ...orders['ROA-TRV-3'].rounds[0],
          ar: 'وَصَلَتْنَا رِوَايَاتُ النَّافُورَةِ الْأَرْبَعُ وَفِي الْوَسَطِ فَرَاغٌ. مَا الَّذِي سَقَطَ مِنَ النُّسْخَةِ؟',
          en: 'We received four accounts of the fountain with a gap between. What went missing when it was copied?',
          task: 'Explain the gap in the register.',
          choices: [
            [
              'لَمْ يَسْقُطْ شَيْءٌ. تَرَكْتُ مَوْضِعِي فَارِغًا لِأَنِّي لَمْ أَشْهَدْ ذٰلِكَ.',
              'Nothing. I left my place blank. I didn’t see it.',
              'The clerk will leave it blank too.',
            ],
            ['سَقَطَ قِيَاسُ الْعُمْقِ.', 'The depth measurement.', 'No measurement was taken.'],
            [
              'سَقَطَ اِسْمُ الشَّاهِدِ الْخَامِسِ.',
              'The fifth witness’s name.',
              'There was no fifth witness.',
            ],
          ],
        },
      },
      ending: [
        'تَرَكَ الْكَاتِبُ بَيَاضًا فِي وَسَطِ الْوَرَقَةِ وَرَسَمَ لَبِيبٌ فِي الْهَامِشِ دَائِرَةً صَغِيرَةً لِي وَحْدِي.',
        'The clerk left a space at the centre. Labib drew a small circle in the margin for me alone.',
      ],
    },
    1: {
      replace: {
        0: {
          ...orders['ROA-TRV-3'].rounds[0],
          ar: 'فِي النُّسْخَةِ عِنْدِي حِذَاءٌ وَمَرْكَبٌ. أَيَّهُمَا رَأَيْتِ أَنْتِ يَوْمَئِذٍ عِنْدَ عَادِلٍ؟',
          en: 'My copy has a shoe and a boat. Which did you see that day with Adil?',
          task: 'Remember the small detail you gave to the Archives.',
          choices: [
            [
              'رَأَيْتُ الْبَلَلَ عَلَى حِذَائِهِ.',
              'I saw his shoes were wet.',
              'A smaller caption even here on the far side of the well.',
            ],
            [
              'رَأَيْتُهُ فِي الْمَرْكَبِ.',
              'I saw him in the boat.',
              'Somebody else added the boat later.',
            ],
            [
              'رَأَيْتُهُ يَقِيسُ عُمْقَ الْمَاءِ.',
              'I saw him measure the depth.',
              'Your record didn’t mention that.',
            ],
          ],
        },
      },
      ending: [
        'رَسَمَ لَبِيبٌ فِي آخِرِ السَّطْرِ حِذَاءً صَغِيرًا وَنَظَرَ إِلَيَّ. رَسَمْتُ لَهُ دَائِرَةً وَمَضَيْنَا إِلَى السَّاحِلِ.',
        'Labib drew a little shoe at the end of the line and looked up at me. I gave him a circle and we went on to the Coast.',
      ],
    },
  },
  'ROA-TRV-2': {
    0: {
      replace: {
        1: {
          ...orders['ROA-TRV-2'].rounds[1],
          ar: 'رَسَمْتِ سَهْمًا صَغِيرًا فِي مِثْلِ هٰذَا الْمَوْضِعِ مِنْ قَبْلُ. إِلَى الْغَرْبِ يَتَّجِهُ سَهْمِي عِنْدَ الشَّجَرَةِ. فَأَيْنَ الصَّخْرَةُ؟',
          en: 'You drew a little arrow like this once. Mine points west at the tree. Where is the rock?',
        },
      },
      ending: [
        'أَخَذَ الصَّبِيُّ قَلَمِي وَرَسَمَ سَهْمَ الْعَوْدَةِ مِنَ الْبِئْرِ إِلَى الْوَادِي. هٰذَا مَا كُنْتُ أَقْصِدُهُ يَا سِهَامُ.',
        'The boy took my pencil and drew the return arrow from the well to the valley. That was what I meant, Siham.',
      ],
    },
    1: {
      replace: {
        1: {
          ...orders['ROA-TRV-2'].rounds[1],
          ar: 'أَتَذْكُرِينَ الرَّسْمَيْنِ اللَّذَيْنِ صَارَ فِيهِمَا التَّلُّ تَلَّيْنِ؟ نَحْنُ الْآنَ عِنْدَ الشَّجَرَةِ نَنْظُرُ إِلَى الْغَرْبِ. أَيْنَ الصَّخْرَةُ؟',
          en: 'Remember the two sketches that made one hill into two? We face west at the tree. Where’s the rock?',
        },
      },
      ending: [
        'وَضَعَتْ سِهَامُ رَسْمَ الصَّبِيِّ عَلَى رَسْمِي وَقَرَّبَتْهُمَا مِنَ الْمِصْبَاحِ. ضَحِكَتْ وَقَالَتْ هٰذِهِ الْمَرَّةَ بَقِيَ التَّلُّ وَاحِدًا.',
        'Siham held the boy’s sketch over mine by the lamp. She laughed. This time we still have only one hill.',
      ],
    },
  },
  'ROA-TRV-1': {
    0: {
      replace: {
        2: {
          ...orders['ROA-TRV-1'].rounds[2],
          ar: 'قَرَأْتُ أَرْبَعَ رِوَايَاتٍ فِي السِّجِلِّ وَبَيْنَهَا بَيَاضٌ. أَأَكْتُبُ فِيهِ أَنَّكِ رَأَيْتِ الْمَاءَ يَبْلُغُ سَطْحَ الْخَانِ؟',
          en: 'Four reports in the book, a space between them. Shall I put you down as seeing water reach the roof of the inn?',
        },
      },
      ending: [
        'قَالَ عَادِلٌ إِنَّ الرَّجُلَ أَعَادَ السِّجِلَّ إِلَى مَكَانِهِ. مَا زَالَ بَيْنَ الرِّوَايَاتِ بَيَاضٌ يَسَعُ رِوَايَةً خَامِسَةً.',
        'Adil said the man put the book back. Between the four reports, room for a fifth.',
      ],
    },
    1: {
      replace: {
        2: {
          ...orders['ROA-TRV-1'].rounds[2],
          ar: 'رَأَيْتِ الْبَلَلَ عَلَى حِذَاءِ عَادِلٍ. قِيلَ لِي إِنَّ الْمَاءَ بَلَغَ سَطْحَ الْخَانِ. أَرَأَيْتِ ذٰلِكَ أَيْضًا؟',
          en: 'You saw how wet Adil’s shoes were. Someone told me the water reached the roof of the inn. Did you see that too?',
        },
      },
      ending: [
        'أَشَارَ عَادِلٌ إِلَى حِذَائِهِ وَقَالَ لَا تَنْسَيْ أَنْ تَذْكُرِي أَنَّهُ جَافٌّ هٰذَا الْمَسَاءَ.',
        'Adil pointed at his shoes. Remember to put down that they’re dry this evening.',
      ],
    },
  },
  'ROA-TEA-6': {
    0: {
      replace: {
        3: {
          ...orders['ROA-TEA-6'].rounds[3],
          who: 'Yahya',
          ar: 'قَرَأْنَا مَعًا عِنْدَ الْمَاءِ سَطْرًا. وَالْيَوْمَ سَأَقْرَأُ مَعَ حَنَانَ. أَتَبْقَيْنَ لِتَسْمَعِي مَا فِي رِسَالَتِي؟',
          en: 'We read a line together by the water. Today I’ll read with Hanan. Are you staying to hear what’s in my letter?',
        },
      },
      ending: [
        'جَلَسَ يَحْيَى إِلَى جَانِبِ حَنَانَ. بَلَغَ إِصْبَعُهُ آخِرَ السَّطْرِ قَبْلَ إِصْبَعِهَا. عَرَفْتُ هٰذِهِ الْحَرَكَةَ مِنْ قَبْلُ.',
        'Yahya sat down beside Hanan. His finger beat hers to the end of the line. I’d seen that happen before.',
      ],
    },
    1: {
      replace: {
        2: {
          ...orders['ROA-TEA-6'].rounds[2],
          who: 'Yahya',
          ar: 'طَلَبْتُ مِنْكِ أَنْ تَرْسُمِيَ الشَّعِيرَ مَرَّتَيْنِ. أُرِيدُ الْيَوْمَ أَنْ أَرْسُمَ لِحَنَانَ عَلَامَةً يَفْهَمُهَا مَنْ لَا يَقْرَأُ. مَاذَا أَرْسُمُ؟',
          en: 'I made you draw the barley twice. Today I’d like to make a sign for Hanan that someone who doesn’t read could follow. What shall I draw?',
          choices: [
            [
              'اُنْشُرْ أَسْمَاءَ مَنْ يَحْتَاجُ إِلَيْهَا.',
              'Publish their names.',
              'People should choose for themselves.',
            ],
            [
              'اِرْسُمْ رِسَالَةً وَمَقْعَدًا خَالِيًا.',
              'Draw a letter and an empty seat.',
              'The sign is ready in a single attempt.',
            ],
            [
              'اُكْتُبِ الشُّرُوطَ بِخَطٍّ دَقِيقٍ.',
              'Write the conditions in small letters.',
              'Someone unable to read the letter might not be able to read this.',
            ],
          ],
        },
      },
      ending: [
        'وَضَعَ يَحْيَى عَلَامَتَهُ عَلَى الْمَقْعَدِ وَمَضَى مَعِي. سَأَلْتُهُ كَمْ مَرَّةً رَسَمَ الرِّسَالَةَ فَأَرَانِي إِصْبَعًا وَاحِدًا.',
        'Yahya stood his sign on the bench and walked away with me. I asked how many tries he needed to draw the letter. He held up just one finger.',
      ],
    },
  },
  'ROA-TEA-4': {
    0: {
      replace: {
        3: {
          ...orders['ROA-TEA-4'].rounds[3],
          ar: 'كَلَّمْتِ نَدِيمًا عَنِ الْحَرَكَةِ فِي مَكَانٍ هَادِئٍ. جَرَّبْتُ مِثْلَ ذٰلِكَ مَعَ الْكَاتِبِ. أَعْطَيْتُهُ طَلَبًا آخَرَ فَأَصَابَ وَحْدَهُ. مَا دَرْسِي عِنْدَكِ؟',
          en: 'You spoke to Nadim about the vowel in private. I tried the same with the clerk. He got another request right. What was my lesson?',
        },
      },
      ending: [
        'جَلَسَتْ فَرَحٌ مَعِي فِي الرُّكْنِ الْهَادِئِ. أَخْرَجَتْ بِطَاقَةً عَلَيْهَا حَرَكَةٌ وَاحِدَةٌ تَحْتَاجُ إِلَى نَظَرٍ.',
        'Farah sat with me in the quiet corner. She took out a card. There was one vowel we ought to look at.',
      ],
    },
    1: {
      replace: {
        3: {
          ...orders['ROA-TEA-4'].rounds[3],
          ar: 'تَرَكْتِ لِبَاسِلٍ أَنْ يَدُلَّ نَدِيمًا عَلَى الْغِلَافِ. تَرَكْتُ لِلْكَاتِبِ أَنْ يُرِيَنِي الْخَطَأَ فَأَصَابَ فِي الطَّلَبِ التَّالِي. مَا الَّذِي تَعَلَّمْتُهُ مِنْكِ؟',
          en: 'You let Basil show Nadim the cover. I let the clerk show me his mistake. He got the next one right. What did I learn from you?',
        },
      },
      ending: [
        'وَجَدْتُ فِي صَدْرِ الْمَجْلِسِ مَكَانًا لِلْكَاتِبِ الْجَدِيدِ. سَيَعْرِضُ الْمِثَالَ الْأَوَّلَ غَدًا.',
        'Farah had saved the front place for the new clerk. He’d be giving the first example tomorrow.',
      ],
    },
  },
  'ROA-TEA-3': Object.fromEntries(
    Array.from({ length: 8 }, (_, i) => {
      const oasis = Math.floor((i + 1) / 3) - 1,
        mountain = ((i + 1) % 3) - 1;
      const replace = {},
        ending = [];
      if (mountain !== -1) {
        const [ar, en, end, enEnd] = [
          [
            'دَلَّنِي رَسْمُ الْكِتَابِ الْمَفْتُوحِ عَلَى آخِرِ صَفْحَةٍ عَلَى صَاحِبَةِ الرِّسَالَةِ الَّتِي بَعَثْتِ بِهَا مِنَ الْجَبَلِ. صِفِي لِي الْآنَ لَيْلَى الَّتِي تَذْكُرُ كَلَامَ الْأُمِّ.',
            'That open book at the last page showed me who your mountain letter was for. Now describe the Layla who can give the mother’s words.',
            'رَسَمَتِ الصَّيَّادَةُ كِتَابًا مَفْتُوحًا عَلَى غِلَافِ رِسَالَتِهَا إِلَى صَاحِبَتِهَا.',
            'The fisher drew an open book on her next letter to her friend.',
          ],
          [
            'بَلَغَتْنِي رِسَالَتُكِ مِنَ الْجَبَلِ وَعَلَيْهَا اِسْمِي وَحْدَهُ فَقَرَأْتُهَا مَرَّتَيْنِ. أَيُّ لَيْلَى تَقْصِدِينَ الْيَوْمَ لِرِوَايَةِ كَلَامِ الْأُمِّ؟',
            'Your mountain letter came with just my name. I read it twice. Which Layla do you mean today to tell the mother’s words?',
            'كَتَبَتِ الصَّيَّادَةُ عَلَى رِسَالَتِهَا الْجَدِيدَةِ إِلَى لَيْلَى الَّتِي تَعْرِفُ آخِرَ الْحِكَايَةِ.',
            'The fisher addressed her next letter to Layla who knows the end of the story.',
          ],
        ][mountain];
        replace[0] = { ...orders['ROA-TEA-3'].rounds[0], ar, en };
        ending.push([end, enEnd]);
      }
      if (oasis !== -1) {
        const [ar, en, end, enEnd] = [
          [
            'طَلَبْتِ مِنِّي يَوْمَ الْوَاحَةِ أَنْ أَبْدَأَ بِالْبِدَايَةِ. أُرِيدُ الْيَوْمَ أَنْ أَبْدَأَ مِنَ الْبَيْتِ. مَا الَّذِي يَجُوزُ لِي أَنْ أَقُولَهُ عَنِ الْأُمِّ؟',
            'You asked for the beginning that day in the Oasis. Today I want to start with the house. What can I say about the mother?',
            'قَالَتْ صَاحِبَةُ الطَّرِيقِ إِنَّهَا تَعْرِفُ الْبِدَايَةَ أَيْضًا.',
            'The traveller said she knew the beginning too.',
          ],
          [
            'حِينَ قَلَبْتِ كِتَابَكِ فِي الْوَاحَةِ حَفِظْتِ لِي سِرِّي. أُرِيدُ أَنْ أَحْفَظَ لِلْمَرْأَةِ سِرَّهَا. مَا الَّذِي أَقُولُهُ عِنْدَ الْبَابِ؟',
            'When you turned your book in the Oasis you kept my secret. I want to keep the woman’s. What can I say at the door?',
            'قَلَبَتْ صَاحِبَةُ الطَّرِيقِ وَرَقَةً عَلَى ظَهْرِهَا وَكَتَبَتْ حَرْفَهَا فِي مَكَانٍ لَا يَرَاهُ سِوَاهُمَا.',
            'The traveller turned a sheet over and wrote her letter where only the pair could see.',
          ],
        ][oasis];
        replace[1] = { ...orders['ROA-TEA-3'].rounds[1], ar, en };
        ending.push([end, enEnd]);
      }
      return [i, { replace, ending: [0, 1].map((k) => ending.map((v) => v[k]).join(' ')) }];
    })
  ),
  'ROA-TEA-2': {
    0: {
      replace: {
        3: {
          ...orders['ROA-TEA-2'].rounds[3],
          ar: 'سَمِعْتُ أَنَّكِ رَسَمْتِ لِسَامٍ طَرِيقَ الْمَاءِ عَلَى قِطْعَةٍ مِنَ الْقُمَاشِ. إِذَا دَخَلَ أَبِي مِنَ الْبَابِ الْخَشَبِيِّ فَرَأَى الْمَجْلِسَ أَوَّلًا فَكَيْفَ أَدُلُّهُ عَلَى الْحَوْضِ بِغَيْرِ رَسْمٍ؟',
          en: 'I heard you drew Sami the way to water on a cloth. How do I guide Dad to the pool without drawing if he comes through the wooden door and sees the room first?',
        },
      },
      ending: [
        'خَاطَ الصَّبِيُّ الْحَوْضَ بِخَيْطٍ أَزْرَقَ عَلَى قِطْعَةِ قُمَاشٍ وَبَعَثَ بِهَا إِلَى سَامٍ.',
        'The boy embroidered the pool in blue thread on a scrap of cloth and sent it to Sami.',
      ],
    },
    1: {
      replace: {
        3: {
          ...orders['ROA-TEA-2'].rounds[3],
          ar: 'تَرَكْتِ لِسَامٍ حَجَرَيْنِ. لَيْسَ عِنْدِي حَجَرٌ وَاحِدٌ. مَاذَا أَقُولُ لِأَبِي عَنِ الْحَوْضِ إِذَا دَخَلَ مِنَ الْبَابِ الْخَشَبِيِّ وَرَأَى الْمَجْلِسَ أَوَّلًا؟',
          en: 'You left Sami two stones. I haven’t one. What shall I say about the pool if Dad comes through the wooden door and sees the room first?',
        },
      },
      ending: [
        'عَادَ أَبُوهُمَا بِحَجَرَيْنِ مَلْسَاوَيْنِ. وَضَعَ الصَّبِيُّ أَحَدَهُمَا خَلْفَ الْآخَرِ فِي كَفِّ أَبِيهِ.',
        'Their father returned with two smooth stones. The boy set one behind the other in his father’s palm.',
      ],
    },
  },
  'ROA-TEA-1': Object.fromEntries(
    Array.from({ length: 8 }, (_, i) => {
      const y = Math.floor((i + 1) / 3) - 1,
        l = ((i + 1) % 3) - 1;
      const replace = {},
        ending = [];
      if (y !== -1) {
        const [ar, en, detail, detailEn] = [
          [
            'مُنْذُ قَرَأْنَا السَّطْرَ الْأَوَّلَ بِصَوْتٍ خَافِتٍ وَأَنَا أُرِيدُ أَنْ أَقْرَأَ مَعَ صَاحِبِي وَحْدَهُ. هَلْ آتِي بِهِ؟',
            'Ever since we read that first line quietly I’ve wanted to read alone with my friend. Can I bring him?',
            'دَخَلَ يَحْيَى بِصَاحِبِهِ وَقَرَأَ لَهُ أَوَّلَ سَطْرٍ كَمَا قَرَأْنَاهُ عِنْدَ الْمَاءِ.',
            'Yahya came in with his friend and read him the first line just as we read together by the water.',
          ],
          [
            'وَضَعْتُ اِسْمًا إِلَى جَانِبِ كُلِّ رَسْمٍ. صَاحِبِي وَأَنَا نُرِيدُ أَنْ نَقْرَأَ هٰذِهِ الْأَسْمَاءَ وَحْدَنَا عِنْدَ الْبَابِ.',
            'I’ve put a name beside every drawing. My friend and I want to read them in private by the door.',
            'بَقِيَ يَحْيَى عِنْدَ الْبَابِ وَدَخَلَ صَاحِبُهُ يُرِينَا رَسْمَيْنِ لِلشَّعِيرِ.',
            'Yahya stayed by the door. His friend came in to show us two drawings of barley.',
          ],
        ][y];
        replace[1] = { ...orders['ROA-TEA-1'].rounds[1], who: 'Yahya', ar, en };
        ending.push([detail, detailEn]);
      }
      if (l !== -1) {
        const [ar, en, detail, detailEn] = [
          [
            'سَأَلْتِنِي عَنِ الْبِدَايَةِ فِي الطَّرِيقِ فَأَغْلَقْتُ الْكِتَابَ. أَتَسْمَحِينَ لِي بِأَنْ أَحْكِيَ لَكُمْ مَرَّةً أُخْرَى مِنْ غَيْرِ كِتَابٍ؟',
            'You asked me for the beginning on the road and I shut the book. May I tell another story without a book?',
            'دَخَلَتْ لَيْلَى وَحْدَهَا وَتَرَكَتِ الْكِتَابَ عِنْدَ الْبَابِ. قَالَتْ إِنَّهَا تَحْفَظُ الْبِدَايَةَ هٰذِهِ الْمَرَّةَ.',
            'Layla came in alone, leaving her book outside. This time, she said, she knew the beginning by heart.',
          ],
          [
            'لِينٌ مَعِي. أَتَذْكُرِينَ يَوْمَ قَلَبْنَا الْكُتُبَ الثَّلَاثَةَ؟ أُحِبُّ أَنْ أَحْكِيَ لَهُمْ عَنْ ذٰلِكَ الْيَوْمِ.',
            'Leen’s with me. Remember the day we turned all three books upside down? I’d like to tell them about that.',
            'دَخَلَتْ لَيْلَى وَمَعَهَا لِينٌ. مَا كَادَتْ لَيْلَى تَبْدَأُ حَتَّى قَلَبَتْ لِينٌ كِتَابَهَا وَضَحِكَتْ.',
            'Layla came in with Leen. She’d hardly begun when Leen turned her book upside down and laughed.',
          ],
        ][l];
        replace[2] = { ...orders['ROA-TEA-1'].rounds[2], who: 'Layla of the road', ar, en };
        ending.push([detail, detailEn]);
      }
      return [i, { replace, ending: [0, 1].map((k) => ending.map((v) => v[k]).join(' ')) }];
    })
  ),
  'ROA-TRD-6': {
    0: {
      replace: {
        2: {
          ...orders['ROA-TRD-6'].rounds[2],
          ar: 'سَتَرْتِ عَنِ النَّاسِ خَطَئِي فِي عَدِّ أَرْبَعَةِ دَرَاهِمَ. لَا أَسْتَطِيعُ أَنْ أَسْتُرَ عَنْهُمْ مَا رَأَيْتُ عِنْدَ الْبَابِ. فَمَاذَا أَقُولُ؟',
          en: 'You spared me the embarrassment of a mistake over four coins. I can’t hide what I saw at the door. What do I say?',
        },
      },
      ending: [
        'أَخْرَجَ كَمَالٌ مِنْ كُمِّهِ وَرَقَةً مَطْوِيَّةً. فِيهَا ثَمَنُ فِنْجَانَيْنِ، وَعَلَى ظَهْرِهَا طَلَبٌ جَدِيدٌ مِنَ التَّاجِرَةِ. الْمُعْتَادُ.',
        'Kamal took a paper twist out of his sleeve. Inside, the cost of two coffees. On the back a new order from the merchant. The usual.',
      ],
    },
    1: {
      replace: {
        2: {
          ...orders['ROA-TRD-6'].rounds[2],
          ar: 'طَلَبْتِ أَنْ نَعُدَّ الدَّرَاهِمَ مَرَّةً أُخْرَى أَمَامَ أَهْلِ السُّوقِ. عَدَدْتُهَا هٰذِهِ الْمَرَّةَ مَرَّتَيْنِ بِلَا طَلَبٍ. فَبِمَ أَشْهَدُ؟',
          en: 'You asked for a recount in front of the market. This time I counted twice without being asked. What can I testify to?',
        },
      },
      ending: [
        'قَالَ كَمَالٌ أَرْبَعَ كَلِمَاتٍ. فِي جَيْبِي طَلَبٌ لَكِ. وَمَدَّ إِلَيَّ وَرَقَةَ التَّاجِرَةِ. الْمُعْتَادُ.',
        'Kamal had just four words for you in Arabic. An order for you in my pocket. He handed you the merchant’s slip. The usual.',
      ],
    },
  },
  'ROA-TRD-5': {
    0: {
      replace: {
        3: {
          ...orders['ROA-TRD-5'].rounds[3],
          who: 'Kamal',
          ar: 'أَحْفَظُ لَكِ مَا صَنَعْتِ يَوْمَ وَضَعْتِ الدَّرَاهِمَ الْأَرْبَعَةَ تَحْتَ حِسَابِي. أَتَشْرَبِينَ الْقَهْوَةَ أَوَّلًا أَمْ تُخْبِرِينَنِي مَتَى يَجِبُ أَنْ تَصِلَ الْعَرَبَةُ الْأُولَى؟',
          en: 'I remember how you slipped those four dirhams under my bill. Coffee first, or will you tell me when the first cart must arrive?',
        },
      },
      ending: [
        'وَضَعَ كَمَالٌ فِنْجَانِي إِلَى جَانِبِ لَوْحِهِ. وَتَوَقَّفَتِ الْعَرَبَةُ عِنْدَ الْمُنْعَطَفِ.',
        'Kamal set my cup beside his slate. The cart stopped at the bend.',
      ],
    },
    1: {
      replace: {
        3: {
          ...orders['ROA-TRD-5'].rounds[3],
          who: 'Kamal',
          ar: 'مَتَى تَصِلُ الْعَرَبَةُ الْأُولَى؟',
          en: 'When must the first cart arrive?',
          task: 'Four words from Kamal, as few as the coins. Give him the deadline.',
        },
      },
      ending: [
        'رَسَمَ كَمَالٌ عَلَمًا عَلَى لَوْحِهِ وَسَكَتَ. عِنْدَ الْمُنْعَطَفِ تَوَقَّفَتِ الْعَرَبَةُ.',
        'Kamal drew a flag on the slate and said nothing else. The cart stopped at the bend.',
      ],
    },
  },
  'ROA-TRD-4': {
    0: {
      replace: {
        1: {
          ...orders['ROA-TRD-4'].rounds[1],
          ar: 'سَأَلْتِ عَنِ الْمِقْدَارِ يَوْمَئِذٍ فَجَاءَتْنِي أَرْبَعُ عَرَبَاتٍ حَتَّى مَلَأْتُ الْإِسْطَبْلَ مِلْحًا. وَمَا الَّذِي يَعُودُ إِلَيْنَا الْيَوْمَ؟',
          en: 'When you asked for the measure last time, four carts came and I filled my stable with salt. What comes back to us today?',
        },
      },
      ending: [
        'حَفِظَ نَعِيمٌ نَصِيبَ كُلِّ بَلْدَةٍ فِي مَكَانٍ وَتَرَكَ الْإِسْطَبْلَ لِلْخَيْلِ.',
        'Naim put each town’s share in its own place. This time he left the stable to the horses.',
      ],
    },
    1: {
      replace: {
        1: {
          ...orders['ROA-TRD-4'].rounds[1],
          ar: 'وَضَعْنَا يَوْمَئِذٍ عَلَى كُلِّ عَرَبَةٍ كِيسًا وَاحِدًا وَانْتَظَرْنَا رِسَالَةَ رِيمٍ. مَاذَا تَكْتُبِينَ الْيَوْمَ حَتَّى لَا نَنْتَظِرَ؟',
          en: 'That day we put one sack on each cart and waited for Rim’s correction. What will you write today so we needn’t wait?',
        },
      },
      ending: [
        'لَمْ تَحْتَجْ رِيمٌ إِلَى أَنْ تَبْعَثَ بِوَرَقَةٍ ثَانِيَةٍ. حَمَلَ كُلُّ سَائِقٍ سِتَّةَ أَكْيَاسٍ.',
        'Rim didn’t need to send a second sheet. Each driver brought six sacks home.',
      ],
    },
  },
  'ROA-TRD-3': {
    0: { replace: { 1: noRight }, ending: noRightEnd },
    1: { replace: { 1: thanks }, ending: grateful },
    2: { replace: { 1: noRight }, ending: noRightEnd },
  },
};

export function orderFor(id, witness) {
  const original = orders[id],
    variant = versions[id]?.[witness];
  if (!variant) return original;
  return {
    ...original,
    ...variant,
    rounds: original.rounds.map((turn, i) => variant.replace[i] ?? turn),
  };
}
