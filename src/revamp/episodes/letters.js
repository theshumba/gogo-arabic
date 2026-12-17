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
];
export function carried(s, n) {
  const letter = letters.find(([id, at]) => s.active === id && at === n);
  if (!letter) return null;
  const [, , earlier, turn, from, all] = letter;
  const pick = s.records[earlier]?.route?.[turn];
  return pick === undefined || !all[pick] ? null : { from, pair: all[pick] };
}
