import { file, letter, note } from '../paper.js';
// CAS-OAS-01. The eighth letter is an older paper found by the player.
export const ladder = file(
  'ladder',
  'oasis',
  'The borrowed ladder',
  'سُلَّمٌ',
  'ladder',
  'By sunset the dates have to be indoors. Three households have lent one ladder to one another. All three say the same thing when you knock. Try next door.',
  [
    letter(
      'A',
      'Three doors',
      'Omar',
      [
        note(
          'Omar',
          'أَخَذَتْ حُسْنَى السُّلَّمَ مِنْ بَيْتِي صَبَاحًا.|Husna took the ladder from my house in the morning.'
        ),
        note(
          'Husna',
          'نَعَمْ، وَلَكِنِّي أَعَرْتُهُ لِجَارَتِي قَبْلَ الظُّهْرِ.|Yes, but I lent it to my neighbour before noon.'
        ),
        note(
          'Her neighbour',
          'كَانَ هُنَا، ثُمَّ حَمَلَهُ رَجُلَانِ إِلَى السُّوقِ.|It was here. Then two men carried it to the market.'
        ),
      ],
      'Where do the accounts put the ladder last?',
      [
        'فِي السُّوقِ|At the market.',
        'فِي بَيْتِ عُمَرَ|At Omar’s house.',
        'عِنْدَ جَارَةِ حُسْنَى|At Husna’s neighbour’s house.',
      ],
      'حَمَلَ رَجُلَانِ السُّلَّمَ إِلَى السُّوقِ.|Two men carried the ladder to the market.',
      'Omar folds up the map of the three houses. He draws two little feet on the edge pointing towards the awnings.'
    ),
    letter(
      'C',
      'The shutter is down',
      'Maryam',
      [
        note(
          'The weaver’s door',
          'ذَهَبَتْ مَرْيَمُ إِلَى بَيْتِ أُخْتِهَا. سَتَعُودُ غَدًا.|Maryam went to her sister’s house. She will return tomorrow.'
        ),
        note(
          'Her apprentice',
          'أَعْرِفُ بَيْتَ أُخْتِهَا. مَاذَا أَقُولُ لَهَا؟|I know where her sister lives. What should I tell her?'
        ),
        note(
          'Omar',
          'أُرِيدُ أَنْ أَعْرِفَ اسْمَ مَنْ حَمَلَ السُّلَّمَ.|I want to know the name of whoever carried the ladder.'
        ),
      ],
      'What should the apprentice ask Maryam?',
      [
        'مَنْ حَمَلَ السُّلَّمَ؟|Who carried the ladder?',
        'مَتَى تَعُودِينَ؟|When will you return?',
        'أَيْنَ تَسْكُنُ أُخْتُكِ؟|Where does your sister live?',
      ],
      'يَسْأَلُ عُمَرُ عَمَّنْ حَمَلَ السُّلَّمَ.|Omar is asking who carried the ladder.',
      'The apprentice runs off. Before you have tied the shutter back, he returns with two names. One is Hassan. The other has been rubbed away by a very sticky thumb.'
    ),
    letter(
      'D',
      'A little honey',
      'Hassan',
      [
        note(
          'Hassan',
          'سَقَطَ قَلِيلٌ مِنَ الْعَسَلِ عَلَى السُّلَّمِ.|A little honey fell on the ladder.'
        ),
        note(
          'The apprentice',
          'غَسَلَهُ حَسَنٌ وَتَرَكَهُ لِيَجِفَّ.|Hassan washed it and left it to dry.'
        ),
        note(
          'Hassan',
          'لَا أُرِيدُ أَنْ يَظُنَّ عُمَرُ أَنِّي كَسَرْتُهُ.|I don’t want Omar to think I broke it.'
        ),
      ],
      'What can you safely tell Omar now?',
      [
        'السُّلَّمُ سَلِيمٌ.|The ladder is intact.',
        'كَسَرَ حَسَنٌ السُّلَّمَ.|Hassan broke the ladder.',
        'ضَاعَ الْعَسَلُ كُلُّهُ.|All the honey was lost.',
      ],
      'غَسَلَ حَسَنٌ السُّلَّمَ وَلَمْ يَكْسِرْهُ.|Hassan washed the ladder and did not break it.',
      'Hassan offers you a spoonful. His boy was at the wash trough when the ladder left a second time.'
    ),
    letter(
      'F',
      'Who saw it go?',
      'Husna',
      [
        note(
          'Hassan',
          'قَالَ لِي ابْنِي إِنَّ السُّلَّمَ عِنْدَ الْخَبَّازَةِ.|My son told me the ladder was with the baker.'
        ),
        note(
          'His son',
          'أَخْبَرَتْنِي مَرْيَمُ بِذَلِكَ. لَمْ أَرَهُ.|Maryam told me that. I did not see it.'
        ),
        note(
          'Maryam',
          'رَأَيْتُهُ بِعَيْنِي عِنْدَ بَابِ الْفُرْنِ.|I saw it myself at the bakery door.'
        ),
      ],
      'Whose account is first-hand?',
      [
        'قَوْلُ مَرْيَمَ|Maryam’s account.',
        'قَوْلُ حَسَنٍ|Hassan’s account.',
        'قَوْلُ ابْنِ حَسَنٍ|Hassan’s son’s account.',
      ],
      'رَأَتْ مَرْيَمُ السُّلَّمَ عِنْدَ بَابِ الْفُرْنِ.|Maryam saw the ladder at the bakery door.',
      'Maryam was drawing the pattern of a tile. One end of the ladder is in her drawing, right across the step.'
    ),
    letter(
      'G',
      'The tray',
      'Fatima',
      [
        note(
          'Fatima',
          'سَأَخْرُجُ بِصِينِيَّةِ الْخُبْزِ الْآنَ.|I am coming out with the bread tray now.'
        ),
        note(
          'Maryam',
          'السُّلَّمُ عَلَى الْأَرْضِ أَمَامَ الْبَابِ.|The ladder is on the ground in front of the door.'
        ),
      ],
      'Fatima cannot see over the tray. What does she need first?',
      ['تَوَقَّفِي!|Stop!', 'تَفَضَّلِي!|Go ahead!', 'أَسْرِعِي!|Hurry!'],
      'أَمَامَ الْبَابِ سُلَّمٌ.|There is a ladder in front of the door. Begin with the place.',
      'The tray comes to rest on the sill. Fatima leans round it and sees what you have been looking for. She would like to keep it a little longer.'
    ),
    letter(
      'I',
      'A high shelf',
      'Omar',
      [
        note(
          'Fatima',
          'أَحْتَاجُ إِلَى السُّلَّمِ حَتَّى الْمَسَاءِ.|I need the ladder until evening.'
        ),
        note('Amal', 'لِمَاذَا تَحْتَاجِينَ إِلَيْهِ؟|Why do you need it?'),
        note(
          'Fatima',
          'أُرِيدُ السَّلَّةَ الَّتِي عَلَى الرَّفِّ الْعَالِي.|I want the basket on the high shelf.'
        ),
      ],
      'What could be brought down now so both can finish their work?',
      ['السَّلَّةُ|The basket.', 'الرَّفُّ|The shelf.', 'الصِّينِيَّةُ|The tray.'],
      'تُرِيدُ فَاطِمَةُ السَّلَّةَ الَّتِي عَلَى الرَّفِّ.|Fatima wants the basket that is on the shelf.',
      'There is flour in the basket and a strip of paper under it. Fatima shakes the flour off and calls the two men back.'
    ),
    letter(
      'J',
      'Two men at the wrong door',
      'The carriers',
      [
        note(
          'The first carrier',
          'سَنَحْمِلُ السُّلَّمَ إِلَى بَيْتِ حُسْنَى.|We will carry the ladder to Husna’s house.'
        ),
        note(
          'Husna',
          'تَغَيَّرَتِ الْخُطَّةُ أَمْسِ. عُمَرُ فِي بُسْتَانِهِ الْيَوْمَ.|The plan changed yesterday. Omar is in his orchard today.'
        ),
        note(
          'Omar',
          'أَنَا عِنْدَ أَوَّلِ نَخْلَةٍ بَعْدَ الْبِئْرِ.|I am at the first palm after the well.'
        ),
      ],
      'Which direction should the carriers take now?',
      [
        'إِلَى الْبُسْتَانِ|To the orchard.',
        'إِلَى بَيْتِ حُسْنَى|To Husna’s house.',
        'إِلَى آخِرِ السُّوقِ|To the far end of the market.',
      ],
      'عُمَرُ عِنْدَ أَوَّلِ نَخْلَةٍ بَعْدَ الْبِئْرِ.|Omar is at the first palm after the well.',
      'At dusk the dates are in the store. Omar is still leaning out of the door, counting hands instead of baskets. Someone has asked again about the ladder.'
    ),
    letter(
      'B',
      'The scrap under the flour',
      'Husna',
      [
        note(
          'An old slip',
          'يُعَادُ السُّلَّمُ إِلَى بَيْتِ حُسْنَى كُلَّ مَسَاءٍ.|The ladder is to be returned to Husna’s house every evening.'
        ),
        note(
          'Husna',
          'كَتَبْتُ هَذَا قَبْلَ أَنْ نَبْنِيَ الْمَخْزَنَ.|I wrote this before we built the storehouse.'
        ),
        note(
          'The new slip',
          'مُنْذُ افْتِتَاحِ الْمَخْزَنِ نَتْرُكُ السُّلَّمَ فِيهِ.|Since the storehouse opened, we have left the ladder there.'
        ),
      ],
      'Why do the papers disagree?',
      [
        'تَغَيَّرَ الْمَكَانُ.|The place changed.',
        'تَغَيَّرَ الْمَسَاءُ.|The evening changed.',
        'تَغَيَّرَ السُّلَّمُ.|The ladder changed.',
      ],
      'نَتْرُكُ السُّلَّمَ فِي الْمَخْزَنِ الْآنَ.|We leave the ladder in the storehouse now.',
      'Husna hangs both papers on the same nail. You turn the older one over. There is a list on the back of every house that helped build the store.'
    ),
  ],
  'What will help the next borrower?',
  [
    [
      'Hang a slate in the store',
      'Husna keeps the chalk on a string. Beside the first name someone has drawn a palm.',
      'A little chalk comes off on your sleeve the next time you sign for something.',
    ],
    [
      'Make a tag for the ladder',
      'The apprentice cuts a hole in a scrap of leather. The two men carry it back with the ladder.',
      'Every time a neighbour returns the ladder, someone adds a stitch to the tag.',
    ],
  ],
  {
    find: 7,
    source: 'CAS-OAS-01',
    person: 'Husna',
    place: 'date-store',
    object: 'storage jars',
    mark: 'ladder',
  }
);
