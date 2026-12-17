// Read-only context. The thread is the original journey. Practice routes
// can diverge without ever writing a decision or a reply back to it.
const road = {
  'STO-LIB-1': [
    'LIB-3',
    'You added a line to the letter before it left.',
    'You sent Mazin’s words exactly as he wrote them.',
    'You left Mazin to send a blank sheet.',
  ],
  'STO-MKT-1': [
    'MKT-1',
    'You entrusted the jar to Mazhar.',
    'Rida has the jar in your thread.',
    'You asked Munawar to repeat the instructions.',
    'The leaven stayed with Sanaa.',
  ],
  'STO-MKT-3': [
    'MKT-6',
    'You tucked the clay nail into soft wool.',
    'You took an iron nail from Idris.',
    'The clay nail waited on Salma’s shelf.',
  ],
  'STO-MKT-4': [
    'MKT-3',
    'You slipped the change under Kamal’s bill.',
    'You asked for a count in front of the crowd.',
    'Adnan sent Kamal a note.',
  ],
  'STO-MKT-5': [
    'MKT-4',
    'You gave Kamal the seat.',
    'You kept the seat and sent back a blanket.',
    'Neither of you took the place.',
  ],
  'STO-MKT-6': [
    'MKT-2',
    'You asked which measure Naim meant.',
    'You wrote four sacks of salt.',
    'Fadila signed the order.',
  ],
  'STO-FRM-2': [
    'FRM-1',
    'You watched for the water’s first touch.',
    'You watched the shadow on the step.',
    'You left the two gates shut.',
  ],
  'STO-FRM-3': [
    'FRM-3',
    'You wrote what each fruit was for.',
    'You drew a sun and a pot.',
    'Dalia put the same word on all the jars.',
  ],
  'STO-FRM-5': [
    'FRM-4',
    'You measured the oven with string.',
    'You used Imran’s hand.',
    'Nuh included the chimney.',
  ],
  'STO-FRM-6': [
    'FRM-5',
    'At supper you asked Munawar to show you.',
    'You let Munawar’s word stand.',
    'Someone else ruled it out.',
  ],
  'MAS-FRM': [
    'FRM-2',
    'You stretched a string between the pegs.',
    'You followed the old wall.',
    'Akram planted on his own.',
  ],
  'STO-CMP-1': [
    'CMP-2',
    'You let Rania decide when to speak.',
    'You asked Sahm about the blue cup.',
    'He found the cup outside her tent.',
  ],
  'STO-CMP-3': [
    'CMP-5',
    'You gave Haniya a count of hard days.',
    'You showed Haniya the first hard day and the last.',
    'The strip at the edge of the tent is still plain.',
  ],
  'STO-CMP-4': [
    'CMP-1',
    'You kept a line for the next fire.',
    'You told Yusra the last line in the dark.',
    'Yusra confused the basket and the loaf.',
  ],
  'STO-CMP-5': [
    'CMP-3',
    'You marked the direction you were facing.',
    'You sketched the bend from memory.',
    'Lamis walked out for you.',
  ],
  'STO-CMP-6': [
    'CMP-4',
    'You left a spare cord under the stone.',
    'You left your good spoon.',
    'Murad decided what to leave.',
  ],
  'STO-MTN-1': [
    'MTN-4',
    'You told Latifa where Kamal was.',
    'You walked slowly together.',
    'Mahir brought Kamal round the bend.',
  ],
  'STO-MTN-2': [
    'MTN-6',
    'You gave Badr Ruqayya’s own words.',
    'You invited Badr to the doorway.',
    'Muna asked Badr to wait.',
  ],
  'STO-MTN-4': [
    'MTN-5',
    'You sent the possibility with both reports.',
    'You announced a certain storm.',
    'Bushra read both notes.',
  ],
  'STO-MTN-5': [
    'MTN-2',
    'You called out that there was room.',
    'You asked who was there.',
    'Rahat opened the door.',
  ],
  'STO-MTN-6': [
    'MTN-1',
    'You spoke to each traveller separately.',
    'You left the message on the slate.',
    'Iyad called it from the wall.',
  ],
  'MAS-MTN': [
    'MTN-3',
    'You described the storyteller on the cover.',
    'You wrote just the name.',
    'No letter went in the bag.',
  ],
  'STO-CST-1': [
    'CST-1',
    'You planned to ask Mum about Fadil’s empty line.',
    'You took a rubbing of the old mark.',
    'Fadil left a line across the gap.',
  ],
  'STO-CST-2': [
    'CST-5',
    'You wrote down what happened to the boat.',
    'You gave Yasir the pen.',
    'Marwan put down a short account.',
  ],
  'STO-CST-3': [
    'CST-3',
    'You began with what Layla heard.',
    'You began with what you read.',
    'Layla interrupted the account of your road.',
  ],
  'STO-CST-4': [
    'MTN-3',
    'You described the storyteller on the cover.',
    'You gave Ruba just the name.',
    'The bag went without a letter.',
  ],
  'STO-CST-5': [
    'CST-4',
    'You told Suhaila only what you knew.',
    'You asked her to record what she could feel.',
    'Suhaila closed the lining.',
  ],
  'STO-CST-6': [
    'CST-2',
    'You asked the captain for time.',
    'You sat with Zaki until the ramp went quiet.',
    'Zaki decided for himself.',
  ],
  'MAS-CST': [
    'CST-3',
    'You started with what Layla heard.',
    'You started with the written notice.',
    'You went first. Layla kept interrupting.',
  ],
};
export function original(s, j) {
  const info = road[s.active];
  if (!info) return '';
  const r = j?.records?.[info[0]];
  if (!r) return '';
  const line = r.left ? info.at(-1) : r.step && Number.isInteger(r.pick) ? info[r.pick + 1] : '';
  return line ? 'Your thread · ' + line : '';
}
// Scripts are indexed by the earlier decision, never user prose.
export const letters = [
  [
    'STO-MKT-1',
    9,
    'STO-LIB-1',
    10,
    'From Mazin’s mother',
    [
      [
        'أَنْتَظِرُكَ عِنْدَ الْبِئْرِ يَوْمَ تَعُودُ. وَضَعْتُ لَكَ كُرْسِيًّا فِي الظِّلِّ.',
        'I’ll wait by the well on the day you return. I’ve set a chair in the shade for you.',
      ],
      [
        'تَقُولُ إِنَّكَ بِخَيْرٍ. أَحْبَبْتُ أَنْ أَرَى ذَلِكَ بِنَفْسِي. أَيْنَ أَضَعُ حَقِيبَتِي؟',
        'You say you’re well. I thought I’d see for myself. Where can I put my bag?',
      ],
      [
        'يَا مَازِنُ، وَصَلَنِي شُكْرُكَ. أَمَّا الثَّوْبُ فَقَدْ نَسِيتَهُ عِنْدِي مَرَّةً أُخْرَى.',
        'Your thanks reached me, Mazin. You’ve left that garment at my house again.',
      ],
    ],
  ],
  [
    'STO-MKT-2',
    9,
    'STO-MKT-1',
    6,
    'A note on Sanaa’s plates',
    [
      [
        'أُرْسِلُ مَعَ صَاحِبِ الْجَرَّةِ رَغِيفًا يَأْكُلُهُ بَيْنَ الْقَرْيَتَيْنِ.',
        'I’ll send the man carrying the jar a loaf for the road between the villages.',
      ],
      [
        'مِنْ خَمِيرَتِكِ خَبَزْنَا لِأَرْبَعِينَ ضَيْفًا. تَرَكْتُ لِلُبَابَةَ مِنْهَا قَدْرَ كُوبٍ.',
        'We baked for forty from your leaven. I saved a cupful for Lubaba.',
      ],
    ],
  ],
  [
    'STO-MKT-3',
    8,
    'STO-MKT-2',
    9,
    'Nabil’s next repair',
    [
      [
        'نُرِيدُ أَنْ نَجْمَعَ نِصْفَيِ اللَّوْحِ. بَشِيرٌ وَهَارُونُ.',
        'We want to put the two halves of the sign back together. Bashir and Harun.',
      ],
      [
        'تَحْتَاجُ سَنَاءُ إِلَى مَقْعَدٍ لِضَيْفٍ لَمْ يَكُنْ فِي الْحِسَابِ.',
        'Sanaa needs a seat for a guest she hadn’t counted.',
      ],
    ],
  ],
  [
    'STO-MKT-4',
    9,
    'STO-MKT-4',
    5,
    'The last line in Adnan’s book',
    [
      [
        'أَخَذَ الرَّجُلُ حَقَّهُ وَفِي كُمِّهِ أَرْبَعَةُ دَرَاهِمَ.',
        'The man received what he was owed. Four dirhams in his sleeve.',
      ],
      [
        'أَخَذَهَا الْوَلَدُ بِإِذْنِ صَاحِبِهَا. وَأَمَّا الْعَنْزُ فَلَمْ أَرَهَا.',
        'The boy took them with the owner’s permission. I never saw the goat myself.',
      ],
      [
        'أَرْسَلْنَا مَا بَقِيَ لَهُ فِي طَلَبِهِ الثَّانِي مَعَ وَرَقَةٍ فِي الْجَرَّةِ.',
        'We sent the change in his second order, with a note in the jar.',
      ],
      [
        'عَدَدْنَاهَا مَرَّتَيْنِ عِنْدَ بَابِ الْمَقْهَى وَوَصَلَتْ إِلَى صَاحِبِهَا.',
        'Counted twice at the coffee house door and delivered to the owner.',
      ],
    ],
  ],
  [
    'STO-MKT-5',
    6,
    'STO-MKT-4',
    5,
    'A whisper across two cushions',
    [
      [
        'لَا يَعْرِفُ أَحَدٌ غَيْرُنَا أَيْنَ وَضَعْتُ الدَّرَاهِمَ.',
        'Nobody but us knows where I put the change.',
      ],
      [
        'سَمِعْتُ أَنَّ الْوَلَدَ اشْتَرَى عَنْزًا. وَهَلْ تَعْرِفِينَ أَنَا كَمْ عَنْزًا اشْتَرَيْتُ فِي حَيَاتِي؟',
        'I hear the boy bought a goat. Do you know how many goats I’ve bought in my life?',
      ],
      [
        'لِي جَرَّةٌ ذَاهِبَةٌ إِلَى الْمِينَاءِ. أَحْسَبُ أَنَّ فِيهَا شَيْئًا.',
        'I have a jar bound for the harbour. I suspect there’s something inside.',
      ],
      [
        'هَلْ يَعُدُّ عَدْنَانُ الْمَالَ مَرَّتَيْنِ لِكُلِّ مَنْ يَعْرِفُهُ؟',
        'Does Adnan count money twice for everybody he knows?',
      ],
    ],
  ],
  [
    'STO-MKT-6',
    5,
    'STO-MKT-1',
    6,
    'Suhayl’s cargo list',
    [
      [
        'رَحَلَ صَاحِبُ الْجَرَّةِ. مَا بَقِيَ عِنْدَنَا مِنَ الْجَرَّةِ إِلَّا خَيْطٌ.',
        'The carrier has left. A piece of string is all that remains here of the jar.',
      ],
      [
        'كُوبٌ بَيْنَ أَكْيَاسِ الْمِلْحِ. كَتَبَتْ سَنَاءُ عَلَى وَرَقَةٍ صَغِيرَةٍ خُبْزٌ؟',
        'One cup among the salt sacks. On a little card Sanaa’s written “Bread?”',
      ],
    ],
  ],
  [
    'MAS-MKT',
    15,
    'STO-MKT-6',
    4,
    'A message for Tahir',
    [
      [
        'كَفَانَا سُؤَالٌ وَاحِدٌ أَمَامَ الْمَجْلِسِ لِنَعْرِفَ أَنَّنَا نَحْتَاجُ إِلَى ثَلَاثِ عَرَبَاتٍ أُخْرَى.',
        'One question to the council told us we needed three more carts.',
      ],
      [
        'لَوْ لَمْ تَهْمِسْ فِي أُذُنِي لَمَا عَرَفْتُ أَنَّ سُهَيْلًا يَقْصِدُ الْأَكْيَاسَ.',
        'Without her whisper in my ear I’d never have known Suhayl meant sacks.',
      ],
      [
        'تَرَكْنَا الرَّقْمَ وَحْدَهُ. لَمْ يَبْقَ لَنَا إِلَّا أَنْ نَسْأَلَ نَعِيمًا عِنْدَ وُصُولِ الْعَرَبَةِ.',
        'We left the numeral on its own. We can only ask Naim when the cart arrives.',
      ],
    ],
  ],
  [
    'STO-FRM-1',
    0,
    'STO-MKT-6',
    4,
    'Rim · at the gate',
    [
      [
        'سَأَلْتِ فِي الْمَجْلِسِ. عِنْدَمَا تَصِلُ الْعَرَبَةُ الْأُولَى اِنْتَظِرِي الثَّلَاثَ الْبَاقِيَاتِ.',
        'You asked in council. When the first cart arrives wait for the other three.',
      ],
      [
        'سَمِعْتُ مَا قُلْتِهِ فِي أُذُنِي. جَمَعْنَا مِنَ السُّوقِ أَرْبَعَ عَرَبَاتٍ.',
        'I heard what you whispered. We found four carts at the market.',
      ],
      [
        'تَرَكْنَا الْعَدَدَ وَحْدَهُ. عَلَى عَرَبَةِ سُهَيْلٍ أَرْبَعَةُ أَكْيَاسٍ مِنَ الْمِلْحِ.',
        'We left the number on its own. On Suhayl’s cart there are four sacks of salt.',
      ],
    ],
  ],
  [
    'STO-FRM-2',
    1,
    'STO-FRM-1',
    4,
    'Naim · between the pages',
    [
      [
        'شَكَرْتُهَا لِأَنَّهَا ذَكَرَتْ لِي مَا جَرَى فِي الْمَجْلِسِ.',
        'I thanked her for telling me what happened in council.',
      ],
      [
        'مَا زِلْتُ أَقْرَأُ وَجْهَيِ الْوَرَقَةِ. وَجْهٌ عَلَيْهِ اسْمُهَا وَوَجْهٌ بِلَا اسْمٍ.',
        'I’m still reading both sides of the sheet. Her name on one side, no name on the other.',
      ],
      [
        'وَضَعْتُ مِعْزَقَتَهَا عِنْدَ الْبَابِ. لَنْ أَنْسَى يَوْمَ الْعَمَلِ هَذَا.',
        'I left her hoe at the gate. I won’t forget this day’s work.',
      ],
    ],
  ],
  [
    'STO-FRM-3',
    3,
    'STO-FRM-2',
    10,
    'Husam · inside a fruit basket',
    [
      [
        'جَاءَنِي الْمَاءُ مِنْ جِهَتَيْنِ. تَفَضَّلِي، هَذِهِ أَوَّلُ ثَمَرَةٍ مِنْ آخِرِ شَجَرَةٍ.',
        'The water came from two sides. Here, the first fruit from the last tree.',
      ],
      [
        'بَقِيَ عِنْدِي صَفٌّ بِلَا مَاءٍ. هَذِهِ ثَمَرَةٌ مِنْ أَوَّلِ الْبُسْتَانِ.',
        'I still have a dry row. This piece of fruit comes from the beginning of the orchard.',
      ],
    ],
  ],
  [
    'STO-FRM-4',
    5,
    'STO-FRM-3',
    6,
    'Asma · on a folded label',
    [
      [
        'كَلِمَتَانِ عَلَى الْغِطَاءِ. رُمَّانٌ حَامِضٌ. لَمْ يَسْأَلْنِي أَحَدٌ عَنْهُ.',
        'Two words on the lid. Sour pomegranate. Nobody had to ask me.',
      ],
      [
        'أَعْجَبَتْهُمُ الْجُمْلَةُ الطَّوِيلَةُ، فَوَضَعُوا الْغِطَاءَ عَلَى رَفِّ الْمَطْبَخِ.',
        'They liked the long sentence, so they put the lid up on the kitchen shelf.',
      ],
      [
        'أَعَادَ الْمُسَافِرُ الْغِطَاءَ إِلَيْنَا وَعَلَيْهِ كَلِمَةٌ وَاحِدَةٌ. حَامِضٌ.',
        'The traveller sent the lid back with just one word on it. Sour.',
      ],
    ],
  ],
  [
    'STO-FRM-5',
    4,
    'STO-FRM-4',
    9,
    'Yahya · back of a tally',
    [
      [
        'ثَلَاثٌ وَثَلَاثٌ وَثَلَاثٌ. أَسْتَطِيعُ أَنْ أَعُدَّهَا فِي الظَّلَامِ بِيَدِي.',
        'Three, three, three. I can count them by touch in the dark.',
      ],
      [
        'تَرَكْتُ الْعَلَامَاتِ كُلَّهَا فِي صَفٍّ وَاحِدٍ، وَوَضَعْتُ أُصْبُعِي عَلَى التَّاسِعَةِ.',
        'I left all the marks in one row and rested a finger on the ninth.',
      ],
    ],
  ],
  [
    'STO-FRM-6',
    6,
    'STO-FRM-5',
    6,
    'Samah · waiting for flour',
    [
      [
        'جَاءَتِ الصِّينِيَّةُ عَلَى قَدْرِ الْفَتْحَةِ. أَنْتَظِرُ الْقَمْحَ الْآنَ.',
        'The tray was just the size of the opening. Now I’m waiting for wheat.',
      ],
      [
        'أَرْسِلُوا مَعَ الدَّقِيقِ رَجُلَيْنِ لِيَحْمِلَا الرَّغِيفَ الطَّوِيلَ إِلَى السَّاحَةِ.',
        'Send two men along with the flour to carry the long loaf to the green.',
      ],
    ],
  ],
  [
    'MAS-FRM',
    2,
    'STO-FRM-6',
    7,
    'Fathi · one last instruction',
    [
      [
        'أَحْسَنْتِ حِينَ ذَكَرْتِ الْأَسْمَاءَ. وَالْيَوْمَ يَكْفِيكِ اسْمٌ وَاحِدٌ، نُوحٌ.',
        'It helped when you named everyone. Today you need just one name, Nuh.',
      ],
      [
        'تَذَكَّرِي الْبَصَلَةَ. إِذَا أَرَدْتِ شَيْئًا مِنْ نُوحٍ فَقُولِي لَهُ مَا هُوَ.',
        'Remember the onion. If you want something of Nuh, tell him what it is.',
      ],
    ],
  ],
  [
    'STO-CMP-1',
    8,
    'MAS-FRM',
    9,
    'A note inside a bag of grain',
    [
      [
        'اِنْتَظَرْنَا أَنْ تَمُرَّ الْعَنْزَةُ. وَفِي الْيَوْمِ التَّالِي وَجَدْتُهَا مُنْتَظِرَةً عِنْدَ طَرَفِ الصَّفِّ.',
        'We waited for the goat to pass. Next day I found her waiting at the end of the row.',
      ],
      [
        'يَسْأَلُنِي الطَّحَّانُ لِمَاذَا تَأْتِي النَّبَاتَاتُ نَحْوَهُ ثُمَّ تَعُودُ.',
        'The miller asks why the plants come towards him and turn back.',
      ],
      [
        'مِنَ النَّافِذَةِ أَرَى أَنَّ الصَّفَّ يَقْتَرِبُ مِنِّي فِي الْوَسَطِ. كَأَنَّهُ يَنْظُرُ إِلَيَّ.',
        'From the window I see the middle of the row coming towards me as if it were looking at me.',
      ],
    ],
  ],
  [
    'STO-CMP-2',
    8,
    'STO-FRM-4',
    1,
    'Yahya · how to count',
    [
      [
        'لَمْ تَقُولِي إِلَّا مَا رَأَيْتِهِ عِنْدَ الْحَوْضِ. كَتَبْتُ مِثْلَ ذَلِكَ فِي دَفْتَرِي.',
        'You only said what you saw at the trough. I wrote it that way too.',
      ],
      [
        'حِينَ قُلْتِ إِنَّهَا مَرِيضَةٌ صَدَّقْتُكِ. وَالْيَوْمَ أَعُدُّ عِجْلًا صَغِيرًا مَعَهَا.',
        'When you said she was ill I believed you. Now I count a calf beside her.',
      ],
    ],
  ],
  [
    'STO-CMP-3',
    9,
    'STO-CMP-1',
    4,
    'On a twist of blue wool',
    [
      [
        'شَكَرْتُكِ عَلَى السُّكُوتِ فِي اللَّيْلَةِ الْأُولَى. لَا أَدْرِي إِنْ كُنْتِ سَمِعْتِنِي.',
        'I thanked you for staying quiet the first night. I don’t know if you heard me.',
      ],
      [
        'تَرَكْتُ قِطْعَةَ قُمَاشٍ بِجَانِبِ الدَّلَّةِ إِنْ فَاضَ الْفِنْجَانُ مَرَّةً أُخْرَى.',
        'I’ve left a cloth by the coffee pot in case the cup overflows again.',
      ],
      [
        'رَأَيْتُ اسْمِي فِي ضَوْءِ الْمِصْبَاحِ قَبْلَ أَنْ يَرَاهُ سَهْمٌ.',
        'I saw my name in the lamplight before Sahm did.',
      ],
    ],
  ],
  [
    'STO-CMP-4',
    8,
    'STO-CMP-3',
    4,
    'Haniya · beside the rug',
    [
      [
        'رَأَيْتُ الْخَطَّ الْأَحْمَرَ بَيْنَ الْخُطُوطِ. هَلْ تَحْكِينَ عَنْ ذَلِكَ الْيَوْمِ؟',
        'I saw the red stripe among the others. Will you talk about that day?',
      ],
      [
        'لَيْسَ عَلَيْكِ أَنْ تَذْكُرِي الْيَوْمَ الَّذِي تَرَكْنَاهُ.',
        'You needn’t mention the day we left out.',
      ],
      [
        'اِطْمَئِنِّي، لَمْ يَسْأَلْنِي أَحَدٌ عَنِ الْعُقْدَةِ.',
        'Don’t worry. Nobody has asked about the knot.',
      ],
    ],
  ],
  [
    'STO-CMP-5',
    9,
    'STO-LIB-5',
    8,
    'From the roof · a card Lamis kept',
    [
      [
        'كَتَبْتِ مَا رَأَيْتِهِ فَقَطْ. سَأَضَعُ عَلَى الْخَرِيطَةِ كُلَّ تَلٍّ تَصِفِينَهُ.',
        'You wrote only what you saw. I’ll put in every hill you describe.',
      ],
      [
        'وَقَّعْتِ عَنِ اللَّيْلِ كُلِّهِ. سَأَمْشِي إِلَى كُلِّ تَلٍّ قَبْلَ أَنْ أُوَقِّعَ.',
        'You signed for the whole night. I’ll walk out to every hill before I sign.',
      ],
      [
        'ذَكَرْتِ السَّاعَةَ الَّتِي فَاتَتْنَا. أَثِقُ بِكَلَامِكِ عَنِ الطَّرِيقِ.',
        'You mentioned the hour we missed. I trust your account of the path.',
      ],
    ],
  ],
  [
    'STO-CMP-6',
    10,
    'STO-CMP-4',
    12,
    'Husam · last fire',
    [
      [
        'عَرَفْنَا النِّهَايَةَ عِنْدَ الْبِئْرِ. بَقِيَ عَلَيْنَا أَنْ نَجِدَ الرَّجُلَ الَّذِي غَادَرَ قَبْلَنَا.',
        'We got the ending at the well. We still have to find the man who left before us.',
      ],
      [
        'وَضَعْنَا لَكِ حَطَبًا تَحْتَ الْبِسَاطِ. لَمْ تَحْتَجِ الْحِكَايَةُ إِلَّا إِلَى عُودٍ وَاحِدٍ.',
        'We left firewood under the rug for you. The story needed just one stick.',
      ],
    ],
  ],
  [
    'MAS-CMP',
    15,
    'STO-CMP-6',
    8,
    'Aziza’s stone',
    [
      [
        'رَأَيْتُ طَرَفَ خَيْطٍ يَخْرُجُ مِنْ تَحْتِ الْحَجَرِ. سَيَجِدُونَهُ بِسُهُولَةٍ.',
        'I saw a thread coming out from under the stone. They’ll find it easily.',
      ],
      [
        'لَا تَخَافِي عَلَى الْجَرَّةِ. دَفَنْتُهَا فِي الرَّمْلِ وَتَرَكْتُ عُنُقَهَا ظَاهِرًا.',
        'Don’t worry about the jar. I buried it in the sand and left the neck showing.',
      ],
      [
        'حَفِظْتُ طَرِيقَ الْبِئْرِ مِنْ وَرَقَتِكِ وَأَنَا أَعْرِفُهُ مِنْ قَبْلُ.',
        'I learned the way to the well from your note and I knew it already.',
      ],
    ],
  ],
  [
    'STO-MTN-1',
    0,
    'STO-MKT-5',
    5,
    'Kamal · the last seat',
    [
      [
        'تَرَكْتِ لِي آخِرَ مَقْعَدٍ فِي الْعَرَبَةِ. هَذِهِ الْمَرَّةَ الْمَقْعَدُ لَكِ.',
        'You left me the last seat in the cart. This time the seat’s yours.',
      ],
      [
        'سَافَرْتِ فِي الْعَرَبَةِ وَبَقِيتُ فِي السُّوقِ. وَالْآنَ سَبَقْتُكِ إِلَى الْمَقْعَدِ.',
        'You rode off and I stayed in the market. Now I’ve beaten you to the seat.',
      ],
      [
        'تَرَكْنَا الْمَقْعَدَ لِغَيْرِنَا. هَلْ بَقِيَ عِنْدَكِ لُغْزٌ لِلطَّرِيقِ؟',
        'We left the seat for somebody else. Got one more riddle for the road?',
      ],
    ],
  ],
  [
    'STO-MTN-2',
    9,
    'STO-MTN-1',
    6,
    'Latifa · the bench',
    [
      [
        'أَحْسَنْتِ حِينَ تَرَكْتِ لَهُ أَنْ يَذْكُرَ اسْمَهُ. عَرَفْتُهُ مِنْ خُطُوَاتِهِ.',
        'Glad you let him say his own name. I knew him by his steps.',
      ],
      [
        'لَمَّا قُلْتِ اسْمَهُ خَرَجْتُ أَبْحَثُ عَنْهُ. نَسِيتُ أَنَّ فِي يَدِي طَبَقًا.',
        'When you said his name I went out to look for him. I forgot I was holding a plate.',
      ],
      [
        'حَتَّى وَهُوَ يَمْشِي بِبُطْءٍ أَعْرِفُ خُطُوَاتِهِ مِنْ بَعِيدٍ.',
        'Even walking slowly, I know his steps from a distance.',
      ],
    ],
  ],
  [
    'STO-MTN-3',
    8,
    'STO-FRM-3',
    6,
    'Salwa · beneath your label',
    [
      [
        'قَرَأْنَا كَلِمَةَ حَامِضٍ فَتَرَكْنَا الرُّمَّانَ لِلْقِدْرِ. فِي هَذِهِ الْجَرَّةِ تِينٌ حُلْوٌ.',
        'We read “sour” and left the pomegranate for the pot. This jar’s full of sweet figs.',
      ],
      [
        'كَتَبْتِ أَنَّ الرُّمَّانَ يَصْلُحُ لِلْعَدَسِ. قَالَ فَوْزِيٌّ إِنَّ هَذِهِ الْجَرَّةَ لِلْمُسَافِرِ وَفِيهَا تِينٌ.',
        'You wrote that pomegranate goes with lentils. Fawzi says this is the traveller’s jar and it’s full of figs.',
      ],
      [
        'قُلْتِ حُلْوٌ. مَا رَأَيْتُ أَهْلَ بَيْتَيْنِ يُغْمِضُونَ أَعْيُنَهُمْ فِي لَحْظَةٍ وَاحِدَةٍ قَبْلَ الْيَوْمِ. مَا أَحْمَضَهُ!',
        'You said sweet. I’d never seen two families squeeze their eyes shut at the same instant before today. It’s so sour!',
      ],
    ],
  ],
  [
    'STO-MTN-3',
    11,
    'STO-FRM-5',
    6,
    'Imran · a line under the loaf',
    [
      [
        'عَادَتْ إِلَيَّ الْخَشَبَةُ وَعَلَيْهَا مَقَاسُ الْفُرْنِ. هَلْ وَصَلَ الرَّغِيفُ كَامِلًا؟',
        'The board came back with the oven’s length marked on it. Did the loaf arrive whole?',
      ],
      [
        'رَجَاءً، مَنْ يَجِدُ الطَّرَفَ الْآخَرَ مِنَ الرَّغِيفِ فَلْيُخْبِرْنِي. مَا زِلْتُ أَبْحَثُ عَنْهُ.',
        'Please tell me if anyone finds the other end of this loaf. I’m still looking for it.',
      ],
    ],
  ],
  [
    'STO-MTN-4',
    8,
    'STO-MTN-2',
    5,
    'Badr · the evening call',
    [
      [
        'بَلَّغَتْنِي كَلَامَ أُخْتِي كَمَا قَالَتْهُ. أَسْمَعُونِي مَا قَالَتْهُ وِدَادُ أَيْضًا.',
        'She gave me my sister’s words just as she said them. Let me hear what Widad said too.',
      ],
      [
        'خُطُوَاتِي سَرِيعَةٌ. أَعِيدُوا الْكَلَامَ حَتَّى لَا أَسْبِقَهُ مَرَّةً أُخْرَى.',
        'My feet are quick. Say it again so I don’t get ahead of the words this time.',
      ],
      [
        'لَا تُخِيفُ أَحَدًا وَلَا تَحْكِي لَنَا حِكَايَاتٍ. أَنَا أَعْرِفُهَا.',
        'She doesn’t frighten anyone and she doesn’t tell us stories. I know her.',
      ],
    ],
  ],
  [
    'STO-MTN-5',
    4,
    'STO-OAS-5',
    4,
    'The one thing the wind didn’t take',
    [
      [
        'جَلَسْتِ إِلَى جَانِبِي. كَانَ الْكِتَابُ مَقْلُوبًا!',
        'You sat beside me. The book was upside down!',
      ],
      [
        'أَدَرْنَا الْكِتَابَ مَعًا فَعَادَ مَقْلُوبًا مَرَّةً أُخْرَى!',
        'We turned the book round together and it ended up upside down again!',
      ],
      [
        'أَخْبَرْتِ الْجَمِيعَ! بَقِيَ لِي عِنْدَكِ بَابٌ تَفْتَحِينَهُ لِي.',
        'You told everybody! You owe me a door. Open it for me.',
      ],
    ],
  ],
  [
    'STO-MTN-6',
    1,
    'STO-CMP-5',
    6,
    'Mariam · Siham’s chart',
    [
      [
        'كَانَتِ الْعَلَامَةُ فِي الْغَرْبِ. لَمْ تَذْكُرِ الْخَرِيطَةُ مَتَى يَعْلُو الْمَاءُ.',
        'The mark was in the west. The map didn’t say when the water would rise.',
      ],
      [
        'ذَهَبْتُ شَرْقًا كَمَا رَسَمْتِ. وَصَلَ التَّصْحِيحُ بَعْدَ أَنْ تَبَلَّلَ حِذَائِي.',
        'I went east as you drew it. The correction arrived once my boots were soaked.',
      ],
    ],
  ],
  [
    'STO-MTN-6',
    4,
    'STO-MTN-4',
    5,
    'Rana · one boot on',
    [
      [
        'أَنْتِ الَّتِي وَعَدْتِنَا بِعَاصِفَةٍ. نُرِيدُ أَنْ نَسْمَعَ خَبَرَ الْيَوْمِ مَرَّتَيْنِ.',
        'You’re the one who promised us a storm. We want to hear today’s news twice.',
      ],
      [
        'قُلْتِ رُبَّمَا فَانْتَظَرْنَا. مَا الَّذِي نَنْتَظِرُهُ الْيَوْمَ؟',
        'You said perhaps so we waited. What are we waiting for today?',
      ],
      [
        'عَرَفْنَا مِنْ رِسَالَتِكِ أَنَّ السَّمَاءَ صَافِيَةٌ. هَلْ مَا زَالَتْ كَذَلِكَ؟',
        'We knew from your note that the sky was clear. Is it still clear now?',
      ],
    ],
  ],
  [
    'MAS-MTN',
    9,
    'STO-MTN-6',
    7,
    'Ruba · the traveller who nodded',
    [
      [
        'طَلَبْتِ مِنْ حُسَامٍ أَنْ يَقُولَ مَا فَهِمَ. اِسْأَلِي صَاحِبَ الصَّوْتِ الثَّالِثِ أَيْضًا.',
        'You asked Husam to say what he understood. Ask the third voice too.',
      ],
      [
        'هَزَّ حُسَامٌ رَأْسَهُ فَتَرَكْنَاهُ يَرْحَلُ. مَاذَا لَوْ سَأَلْنَاهُ مَاذَا فَهِمَ؟',
        'Husam nodded and we let him go. What if we’d asked him what he understood?',
      ],
      [
        'مَشَى حُسَامٌ بِإِصْبَعَيْهِ. حَاوَلْتُ أَنْ أَمْشِي مِثْلَهُ فَابْتَلَّ كُمِّي.',
        'Husam walked with his fingers. I tried to walk like him and got my sleeve wet.',
      ],
    ],
  ],
  [
    'STO-CST-1',
    1,
    'STO-MTN-6',
    5,
    'Rana · at the gate',
    [
      [
        'خُذِي طَرِيقَ الْجَرْفِ. هَذَا مَا قُلْتِ لِي وَهَذَا مَا فَعَلْتُ.',
        'Take the cliff road. That’s what you told me and that’s what I did.',
      ],
      [
        'مَرَرْتُ بِإِيَادٍ عِنْدَ السُّورِ. الطَّرِيقُ الطَّوِيلُ جَمِيلٌ جِدًّا وَطَوِيلٌ جِدًّا.',
        'I passed Iyad by the wall. The long road’s very lovely and very long.',
      ],
    ],
  ],
  [
    'STO-CST-1',
    4,
    'STO-MTN-6',
    7,
    'Husam · the recipe',
    [
      [
        'سَأَلْتِنِي مَاذَا فَهِمْتُ. جِئْتُ مِنَ الطَّرِيقِ الْقَصِيرِ وَأَكَلْتُ هُنَا مَعَ الطَّبَّاخِ.',
        'You asked what I’d understood. I came the short way and ate here with the cook.',
      ],
      [
        'هَزَزْتُ رَأْسِي. وَصَلْتُ عِنْدَ الْغُرُوبِ وَقَدِ احْمَرَّ وَجْهِي. صَارَ لِي ثَلَاثَةُ أَصْدِقَاءَ وَوَصْفَةٌ لِلْحَسَاءِ.',
        'I nodded. I got in at sunset with a red face, three new friends and a recipe for soup.',
      ],
      [
        'مَشَيْتُ بِقَدَمَيَّ كَمَا مَشَيْتُ بِإِصْبَعَيَّ. سَبَقْتُ صَاحِبَيَّ إِلَى الْمَطْبَخِ.',
        'I walked with my feet just the way I’d walked with my fingers. Beat the other two to the kitchen.',
      ],
    ],
  ],
  [
    'STO-CST-1',
    6,
    'STO-MKT-4',
    5,
    'Kamal · a short account',
    [
      [
        'أَعْرِفُهَا. أَعَادَتْ إِلَيَّ مَالِي وَمَا عَلِمَ أَحَدٌ. أَجْلِسْهَا عِنْدَكَ يَا فَاضِلُ.',
        'I know her. She returned my money without anyone knowing. Give her a seat, Fadil.',
      ],
      [
        'رَأَيْتُهَا. وَسَمِعْتُهَا أَنَا وَنِصْفُ السُّوقِ.',
        'I saw her. I heard her too. So did half the market.',
      ],
      [
        'رَأَيْتُهَا وَسَافَرْتُ بِجَرَّةٍ تَحْمِلُ أَرْبَعَةَ دَرَاهِمَ فِي طَيَّةٍ صَغِيرَةٍ.',
        'I saw her. I went away with a jar carrying four dirhams in a little fold.',
      ],
      [
        'رَأَيْتُهَا. وَعِنْدَ عَدْنَانَ لِي حِسَابٌ مَا زِلْتُ أُرِيدُ أَنْ أَرَاهُ.',
        'I saw her. Adnan still has an account I want to see.',
      ],
    ],
  ],
  [
    'STO-CST-2',
    4,
    'STO-CST-1',
    9,
    'Fadil · space for another hand',
    [
      [
        'تَرَكْنَا السَّطْرَ لِأُمِّكِ. هَلْ نَتْرُكُ سَطْرًا لِيَاسِرٍ؟',
        'We left your mother her line. Shall we leave Yasir one?',
      ],
      [
        'عِنْدَكِ نُسْخَةٌ مِنْ عَلَامَةِ السُّنْبُلَةِ. عِنْدِي السَّطْرُ نَفْسُهُ دُونَ زِيَادَةٍ.',
        'You have a copy of the wheat mark. I have the very same line, nothing added.',
      ],
      [
        'تَرَكْتِ لِي الْفَرَاغَ. وَالْآنَ يَسْأَلُنِي يَاسِرٌ مَاذَا نَكْتُبُ فِيهِ.',
        'You left the space for me. Now Yasir’s asking what to put in it.',
      ],
    ],
  ],
  [
    'STO-CST-3',
    6,
    'STO-OAS-5',
    4,
    'Layla remembers Samira’s class',
    [
      [
        'جَلَسْتِ مَعِي قُرْبَ الْكِتَابِ. هَذِهِ الْمَرَّةَ عِنْدَنَا بَحْرٌ.',
        'You sat with me by the book. This time we have the sea.',
      ],
      [
        'لَوْ أَدَرْنَا اللَّوْحَةَ كَمَا أَدَرْنَا الْكِتَابَ هَلْ يَعُودُ الصَّبَاحُ؟',
        'If we turn the board like we turned the book, will the morning come back?',
      ],
      [
        'قُلْتِ لَهُمْ إِنَّ الْكِتَابَ مَقْلُوبٌ. هَذِهِ الْمَرَّةَ اِسْأَلِينِي أَنَا أَوَّلًا.',
        'You told them the book was upside down. This time please ask me first.',
      ],
    ],
  ],
  [
    'STO-CST-4',
    5,
    'STO-MTN-5',
    1,
    'Out of the rock',
    [
      [
        'تَفَضَّلِي. أَفْتَحُ لَكِ حَتَّى قَبْلَ أَنْ أَعْرِفَ مَنْ أَنْتِ!',
        'Come in. I’ll open it for you before I even know who you are!',
      ],
      [
        'أُوقِظُ بَاسِمًا لِيَسْمَعَ. هَلْ أُوقِظُهُ مَرَّةً أُخْرَى؟',
        'I’ll wake Basim to listen. Shall I wake him up again?',
      ],
      ['مَنْ بِالْبَابِ؟ أَنَا. وَمَنْ أَنَا؟', 'Who’s at the door? Me. And who’s me?'],
    ],
  ],
  [
    'STO-CST-5',
    10,
    'STO-MTN-3',
    4,
    'A line from Fawzi on the wrapping',
    [
      [
        'قُلْتِ لِي يَوْمَهَا إِنَّكِ تُرِيدِينَ مَزِيدًا مِنَ الْأَمَلِ. أَرْسَلْتُهُ لَكِ فِي كُوبٍ صَغِيرٍ.',
        'You wanted a little more hope that day. I sent it to you in a small cup.',
      ],
      [
        'مَا زِلْنَا نَخْبِزُ بِالْحَطَبِ الَّذِي حَمَلْتِهِ. سَمَّاهُ الصِّغَارُ أَمَلًا.',
        'We’re still baking with the wood you brought in. The children named it Hope.',
      ],
    ],
  ],
  [
    'STO-CST-6',
    8,
    'STO-CMP-6',
    8,
    'Safiya · what travelled further than you',
    [
      [
        'وَجَدْنَا خَيْطَكِ تَحْتَ الْحَجَرِ. أَصْلَحْنَا بِهِ طَرَفَ الشِّرَاعِ وَأَصْلَحْنَا الْبَكَرَةَ لَكِ.',
        'We found your thread under the stone. We mended the edge of the sail with it and mended the spool for you.',
      ],
      [
        'فِي الْجَرَّةِ الَّتِي تَرَكْتِهَا تَحْتَ الْحَجَرِ مَاءٌ. أَصْلَحَ يُونُسُ مِقْبَضَهَا.',
        'There’s water in the jar you left under the stone. Yunus mended the handle.',
      ],
      [
        'تَتَبَّعْنَا وَرَقَتَكِ حَتَّى الْبِئْرِ. أَعَدْنَا إِلَيْهَا طَرَفًا كَانَ قَدْ تَمَزَّقَ.',
        'We followed your note to the well. We put back the corner that had torn off.',
      ],
    ],
  ],
  [
    'MAS-CST',
    13,
    'STO-OAS-1',
    1,
    'Layla · at Fatima’s',
    [
      [
        'قُلْتِ أُرِيدُ خُبْزًا. قَالَتْ فَاطِمَةُ إِنَّهَا سَمِعَتِ الْكَلِمَةَ مِنْ آخِرِ الدُّكَّانِ.',
        'You said “I want bread.” Fatima said she could hear you from the far end of the shop.',
      ],
      [
        'قُلْتِ أُرِيدُ مَاءً. أَتَذْكُرِينَ كَمْ مَرَّةً طَلَبْتِ الْمَاءَ فِي الطَّرِيقِ بَعْدَ ذَلِكَ؟',
        'You said “I want water.” Remember how often you asked for water on the road after that?',
      ],
    ],
  ],
  [
    'MAS-CST',
    16,
    'STO-CST-5',
    5,
    'Layla · the jar on the rug',
    [
      [
        'حَكَى لِي مَظْهَرٌ عَنْ أَكْيَاسِ الدَّقِيقِ الصَّغِيرَةِ. كَانَ يَعُدُّهَا عَلَى أَصَابِعِهِ.',
        'Mazhar told me about his little bags of flour. He counted them on his fingers.',
      ],
      [
        'مَضَى رِضًا وَتَرَكَ لَنَا دَلْوًا تَكْفِي لِأَهْلِ الْجُزُرِ.',
        'Rida went on and left us enough in the bucket for all the islands.',
      ],
      [
        'لَمْ يَقُلْ مُنَوَّرٌ إِلَّا نَعَمْ. عَرَفْتُ الْبَقِيَّةَ مِنْ ثِيَابِهِ.',
        'Munawar only said yes. I could tell the rest from his clothes.',
      ],
      [
        'أَكَلْتُ رَغِيفًا مِنْ خُبْزِ سَنَاءَ. بَقِيَ عِنْدِي مِلْحٌ مِنَ الْكِيسِ.',
        'I had one of Sanaa’s loaves. I’ve still got salt from the sack.',
      ],
      [
        'قَالَ مَظْهَرٌ إِنَّهُ سَمِعَ الصَّبَاحَ مَرَّةً وَاحِدَةً. كَانَ يَسْتَمِعُ إِلَيْكِ جَيِّدًا.',
        'Mazhar said he heard morning only once. He was listening very carefully to you.',
      ],
    ],
  ],
];
export function carried(s, n) {
  const letter = letters.find(([id, at]) => s.active === id && at === n);
  if (!letter) return null;
  const [, , earlier, turn, from, all] = letter;
  const pick = s.records[earlier]?.route?.[turn];
  if (s.active === 'STO-MTN-5' && n === 4 && pick === undefined)
    return { from, pair: ['كَانَ الْكِتَابُ مَقْلُوبًا!', 'The book was upside down!'] };
  return pick === undefined || !all[pick] ? null : { from, pair: all[pick] };
}
