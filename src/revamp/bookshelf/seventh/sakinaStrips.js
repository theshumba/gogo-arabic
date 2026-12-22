// Three lines in any order. The fourth slip offers another route to the same hearing.
export const rehearsals = {
  9: {
    title: 'Bishr’s seat',
    prompt: 'Explain the change, show its effect and ask the council for a repair.',
    slips: [
      {
        role: 1,
        ar: 'فَرَشُوا الطَّرِيقَ بِالْحَصَى فَارْتَفَعَ.',
        en: 'They covered the road with gravel, raising it.',
      },
      {
        role: 2,
        ar: 'أَمُدُّ سَاقِي فِي طَرِيقِ الْمَارَّةِ.',
        en: 'I have to stretch out a leg in the path of passers-by.',
      },
      { role: 3, ar: 'اِرْفَعُوا مَقْعَدِي قَدْرَ شِبْرٍ.', en: 'Raise my seat a handspan.' },
      {
        role: 2,
        ar: 'لَا يَثْبُتُ الْجِلْدُ عَلَى رُكْبَتَيَّ.',
        en: 'The leather won’t stay on my knees.',
        after: {
          ar: 'خُذْ قِطْعَةَ الْجِلْدِ مَعَكَ لِنُجَرِّبَ ارْتِفَاعَ الْمَقْعَدِ الْجَدِيدِ.',
          en: 'Bring your leather so we can try out the height of the new seat.',
        },
      },
      {
        role: 0,
        ar: 'قَصُرَ الْحَجَرُ مَعَ السِّنِّ.',
        en: 'The stone has shrunk with age.',
        hint: 'Didn’t Bishr say the stone itself was unchanged?',
      },
      {
        role: 0,
        ar: 'وُلِدْتُ فَوْقَ مَخْبَزٍ قَدِيمٍ.',
        en: 'I was born above an old bakery.',
        hint: 'Does the councillor need the birthplace to mend the seat?',
      },
    ],
    questions: [
      {
        ar: 'مَاذَا فَعَلَ الْعُمَّالُ بِالطَّرِيقِ؟',
        en: 'What did the workers do to the street?',
      },
      { ar: 'مَا الَّذِي يَتَعَذَّرُ عَلَيْكَ الْآنَ؟', en: 'What can’t you do now?' },
      { ar: 'مَا الَّذِي تَطْلُبُهُ مِنَ الْمَجْلِسِ؟', en: 'What do you want from the council?' },
    ],
    after: {
      ar: 'نَرْفَعُ لَكَ مَقْعَدَكَ وَنَفْسَحُ الطَّرِيقَ لِلنَّاسِ.',
      en: 'We’ll raise your seat and open the path for everyone.',
    },
  },
  11: {
    title: 'A bridge in the oven',
    prompt: 'Thank the builders, explain the gap and ask for a specific remedy.',
    slips: [
      {
        role: 1,
        ar: 'نَشْكُرُ الْبَنَّائِينَ عَلَى جُهْدِهِمْ.',
        en: 'We thank the builders for their work.',
      },
      {
        role: 2,
        ar: 'لَا يَبْلُغُ طَرَفُ الْجِسْرِ الضِّفَّةَ.',
        en: 'The end of the bridge doesn’t reach the bank.',
      },
      { role: 3, ar: 'مُدُّوا الْجِسْرَ إِلَى الْبَرِّ.', en: 'Extend the bridge to dry land.' },
      {
        role: 3,
        ar: 'ضَعُوا مَمَرًّا مُؤَقَّتًا بَيْنَ الطَّرَفِ وَالضِّفَّةِ.',
        en: 'Put in a temporary walkway between the end and the bank.',
        after: {
          ar: 'يَذْهَبُ النَّجَّارُ مَعَكُمْ لِيَرَى أَيْنَ يَضَعُ الْمَمَرَّ.',
          en: 'The carpenter will come with you to see where to put the walkway.',
        },
      },
      {
        role: 0,
        ar: 'يَضَعُ الْعُمَّالُ الدَّقِيقَ فِي الطَّرِيقِ.',
        en: 'The workers put flour on the road.',
        hint: 'Is there any evidence outside Sakina’s hurried reading for this?',
      },
      {
        role: 0,
        ar: 'نَشْتَرِي الدَّقِيقَ فِي كُلِّ أُسْبُوعٍ.',
        en: 'We buy flour every week.',
        hint: 'Can a regular order tell the council what’s wrong with the bridge?',
      },
    ],
    questions: [
      {
        ar: 'أَيْنَ كَلِمَةُ الشُّكْرِ الَّتِي وَعَدْتَ بِهَا؟',
        en: 'Where are the words of thanks you promised?',
      },
      {
        ar: 'أَيْنَ تَنْقَطِعُ الطَّرِيقُ بِالنَّاسِ؟',
        en: 'Where does the route come to an end for travellers?',
      },
      { ar: 'مَاذَا نَصْنَعُ لِيَعْبُرَ النَّاسُ؟', en: 'What should we do to let people cross?' },
    ],
    after: {
      ar: 'سَيَجِيءُ الْبَنَّاءُ غَدًا لِيَقِيسَ مَا بَقِيَ بَيْنَ الْجِسْرِ وَالْبَرِّ.',
      en: 'The builder will come tomorrow to measure the gap to the bank.',
    },
  },
  16: {
    title: 'A notice in charcoal',
    prompt: 'Welcome a speaker, explain the change of pen and let them know they have time.',
    slips: [
      { role: 1, ar: 'نُرَحِّبُ بِكُمْ فِي الْمَجْلِسِ.', en: 'Welcome to the council.' },
      {
        role: 2,
        ar: 'آخُذُ قَلَمًا آخَرَ لِأَكْتُبَ طَلَبَكُمْ.',
        en: 'I pick up another pen to write down your request.',
      },
      {
        role: 3,
        ar: 'لَكُمْ أَنْ تَتَكَلَّمُوا عَلَى مَهْلِكُمْ.',
        en: 'You can speak at your own pace.',
      },
      {
        role: 3,
        ar: 'سَنَنْتَظِرُ حَتَّى تَفْرُغُوا مِنَ الْكَلَامِ.',
        en: 'We will wait until you’ve finished speaking.',
        after: {
          ar: 'عَادَتْ صَاحِبَةُ الْحَاجَةِ لِتُتِمَّ مَا أَرَادَتْ قَوْلَهُ.',
          en: 'The petitioner came back to finish what she had wanted to say.',
        },
      },
      {
        role: 0,
        ar: 'أَتِمُّوا حَدِيثَكُمْ رَجَاءً.',
        en: 'Please finish speaking.',
        hint: 'Asma’s three words bothered one man at the door. How else could the words be heard?',
      },
      {
        role: 0,
        ar: 'اِسْأَلُوا الْكَاتِبَ عَنِ الْقَلَمِ.',
        en: 'Ask the clerk about the pen.',
        hint: 'Will the clerk have to write a second notice to explain the first one?',
      },
    ],
    questions: [
      { ar: 'كَيْفَ نَسْتَقْبِلُ الضُّيُوفَ؟', en: 'How do we greet our guests?' },
      {
        ar: 'لِمَاذَا تُغَيِّرُ الْكَاتِبَةُ قَلَمَهَا؟',
        en: 'Why does the clerk change her pen?',
      },
      { ar: 'هَلْ يُمْكِنُنِي أَنْ أَتَمَهَّلَ؟', en: 'May I take my time?' },
    ],
    after: {
      ar: 'تَقَدَّمَ رَجُلٌ وَنَشَرَ وَرَقَتَهُ دُونَ عَجَلَةٍ.',
      en: 'A man came forward and unfolded his page at leisure.',
    },
  },
  21: {
    title: 'Two trades',
    prompt:
      'Ask for a seat for both craftsmen, say what each provides and leave the clerk a complete entry.',
    slips: [
      {
        role: 1,
        ar: 'نَطْلُبُ مَقْعَدًا لِرَجُلَيْنِ عِنْدَ السُّورِ.',
        en: 'We request a seat for two by the wall.',
      },
      {
        role: 2,
        ar: 'يَأْتِي بِشْرٌ بِالْخَشَبِ لِلْمَقْعَدِ.',
        en: 'Bishr will supply the wood for the seat.',
      },
      {
        role: 3,
        ar: 'نَجْمَعُ الْعُدَّةَ فِي عُلْبَةِ صَالِحٍ.',
        en: 'We’ll store our tools together in Salih’s case.',
      },
      {
        role: 1,
        ar: 'نَسْتَأْذِنُ فِي بِنَاءِ مَقْعَدٍ مُشْتَرَكٍ لَنَا.',
        en: 'We ask permission to build our own shared seat.',
        after: {
          ar: 'اِبْنِيَا مَقْعَدَكُمَا وَدَعَا تَحْتَهُ مُتَّسَعًا لِلْعُلْبَةِ.',
          en: 'Build your seat and leave room for the case underneath.',
        },
      },
      {
        role: 0,
        ar: 'نَرْفَعُ الْحَلْقَةَ لِنَرْبِطَ الْحِمَارَ.',
        en: 'We will raise the ring to tether the donkey.',
        hint: 'Which proposal did both men actually read?',
      },
      {
        role: 0,
        ar: 'يَبِيعُ صَالِحٌ نِصْفَ دُكَّانِهِ لِبِشْرٍ.',
        en: 'Salih is selling Bishr half of his shop.',
        hint: 'Who is going to reclaim that space?',
      },
    ],
    questions: [
      { ar: 'مَاذَا تَطْلُبَانِ مَعًا؟', en: 'What do the two of you ask for together?' },
      { ar: 'مَنْ عِنْدَهُ خَشَبُ الْمَقْعَدِ؟', en: 'Who has the wood for the seat?' },
      { ar: 'أَيْنَ تَضَعَانِ الْعُدَّةَ؟', en: 'Where will you both put your tools?' },
    ],
    after: {
      ar: 'يَدُلُّكُمَا الْبَنَّاءُ عَلَى مَكَانٍ عِنْدَ السُّورِ لَا تَضِيقُ بِهِ الطَّرِيقُ.',
      en: 'The mason will show you a spot by the wall that leaves the road clear.',
    },
  },
  24: {
    title: 'The potter’s jar',
    prompt: 'Say how the jar stood, give evidence about the shelf and ask for the kitchen to act.',
    slips: [
      {
        role: 1,
        ar: 'ثَبَتَتِ الْجَرَّةُ عَلَى الْعَتَبَةِ.',
        en: 'The jar stood firmly on the step.',
      },
      {
        role: 2,
        ar: 'تَدَحْرَجَتِ الْبَصَلَةُ إِلَى طَرَفِ الرَّفِّ.',
        en: 'The onion rolled to the end of the shelf.',
      },
      {
        role: 3,
        ar: 'اِرْفَعُوا الطَّرَفَ الْمُنْخَفِضَ مِنَ الرَّفِّ.',
        en: 'Raise the lower end of the shelf.',
      },
      {
        role: 3,
        ar: 'ضَعُوا الْجَرَّةَ عَلَى رَفٍّ مُسْتَوٍ.',
        en: 'Put the jar on a level shelf.',
        after: {
          ar: 'نَقَلْنَا الْجِرَارَ إِلَى الرَّفِّ الْمُقَابِلِ وَتَرَكْنَا هَذَا لِلنَّجَّارِ.',
          en: 'We moved the jars to the opposite shelf and left this one for the carpenter.',
        },
      },
      {
        role: 0,
        ar: 'جَفَّتِ الْبِئْرُ مُنْذُ شَهْرٍ.',
        en: 'The well dried up a month ago.',
        hint: 'Which of the characters actually visited this well?',
      },
      {
        role: 0,
        ar: 'دَخَلَ الرَّمْلُ مَعَ مَاءِ الْبِئْرِ.',
        en: 'The sand came in with the well water.',
        hint: 'Who deliberately put the sand in this jar?',
      },
    ],
    questions: [
      { ar: 'مَاذَا جَرَى لِلْجَرَّةِ عِنْدَ الْبَابِ؟', en: 'How did the jar stand at the door?' },
      {
        ar: 'بِمَ عَرَفْتُمْ أَنَّ الرَّفَّ مَائِلٌ؟',
        en: 'How did you know the shelf was tilted?',
      },
      { ar: 'مَاذَا نَفْعَلُ فِي الْمَطْبَخِ؟', en: 'What should we do in the kitchen?' },
    ],
    after: {
      ar: 'أَعَادَ النَّجَّارُ تَثْبِيتَ الرَّفِّ فَبَقِيَتِ الْبَصَلَةُ حَيْثُ وَضَعْنَاهَا.',
      en: 'The carpenter refitted the shelf. The onion stayed where we put it.',
    },
  },
  28: {
    title: 'Asma’s hour',
    prompt:
      'Say which lesson Asma missed, who took her place and how the listener now checks a request.',
    slips: [
      {
        role: 1,
        ar: 'غَابَتْ أَسْمَاءُ عَنْ دَرْسِ الْخَطِّ.',
        en: 'Asma missed her writing lesson.',
      },
      { role: 2, ar: 'جَلَسَتْ سَلِيمَةُ مَكَانَ أَسْمَاءَ.', en: 'Salima took Asma’s place.' },
      {
        role: 3,
        ar: 'تُعِيدُ حَلِيمَةُ عَلَى الزَّائِرِ مَا فَهِمَتْهُ.',
        en: 'Halima tells the visitor what she understood.',
      },
      {
        role: 3,
        ar: 'يُصَحِّحُ الزَّائِرُ مَا فَهِمَتْهُ حَلِيمَةُ مِنْهُ.',
        en: 'The visitor corrects Halima’s account of what he meant.',
        after: {
          ar: 'أَخَذَتْ أَسْمَاءُ قَلَمِي فَصَحَّحَتْ لِي اسْمَ سَلِيمَةَ.',
          en: 'Asma took my pen and corrected my spelling of Salima.',
        },
      },
      {
        role: 0,
        ar: 'قَصَّتْ حَلِيمَةُ الْقُمَاشَ فِي مَكَانِ أَسْمَاءَ.',
        en: 'Halima cut the cloth in Asma’s place.',
        hint: 'Was her mother indoors or out on the step?',
      },
      {
        role: 0,
        ar: 'يَكْتُبُ الرَّئِيسُ اسْمَ الْفَتَاةِ.',
        en: 'The chairman writes down the girl’s name.',
        hint: 'Can the name alone tell anyone whether the council has heard the whole story?',
      },
    ],
    questions: [
      { ar: 'أَيَّ دَرْسٍ فَاتَ الْفَتَاةَ؟', en: 'Which lesson did the girl miss?' },
      { ar: 'مَنْ جَلَسَ عَلَى الْحَصِيرِ؟', en: 'Who sat on the mat?' },
      {
        ar: 'كَيْفَ نَعْرِفُ أَنَّنَا أَحْسَنَّا الْإِنْصَاتَ؟',
        en: 'How can we tell whether we listened closely?',
      },
    ],
    after: {
      ar: 'رَدَّدْتُ عَلَى أَسْمَاءَ كَلَامَهَا فَقَالَتْ إِنِّي أَحْسَنْتُ.',
      en: 'I repeated Asma’s words to her. She said I’d got them right.',
    },
  },
};
