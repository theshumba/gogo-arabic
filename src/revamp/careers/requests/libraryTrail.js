import { request, path, line, again } from './form.js';
export const libraryTrail = [
  request(
    'JOU-LIB-1',
    'Library',
    21,
    'book',
    'waraqa',
    0,
    'Forty dry sheets',
    'Nasma',
    'At the mill Nasma got a better price by speaking so quietly that the seller leaned closer. Now you must get all forty sheets back through a shower.',
    line(
      'اِشْتَرَيْنَا أَرْبَعِينَ وَرَقَةً بِثَمَنٍ جَيِّدٍ. هَلْ هَذَا مَطَرٌ؟',
      'Ishtaraynā arbaʿīna waraqatan bi-thamanin jayyid. Hal hādhā maṭar?',
      'We bought forty sheets at a good price. Is that rain?'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ نَعُودُ إِلَى الْمَطْحَنَةِ قَلِيلًا؟',
        'Hal naʿūdu ila l-maṭḥanati qalīlan?',
        'Shall we go back to the mill for a bit?'
      ),
      line(
        'نَعَمْ، عِنْدَهُمْ قُمَاشٌ نَلُفُّ فِيهِ الْوَرَقَ.',
        'Naʿam, ʿindahum qumāshun naluffu fīhi l-waraq.',
        'Yes. They’ve got cloth we can wrap the paper in.'
      ),
      line(
        'نَنْتَظِرُ هُنَا حَتَّى يَقِفَ الْمَطَرُ.',
        'Nantaẓiru hunā ḥattā yaqifa l-maṭar.',
        'We’ll wait here until the rain stops.'
      ),
      line(
        'سَأَطْلُبُ الْقُمَاشَ بِصَوْتٍ أَعْلَى هَذِهِ الْمَرَّةَ.',
        'Sa-aṭlubu l-qumāsha bi-ṣawtin aʿlā hādhihi l-marra.',
        'I’ll ask for the cloth a little louder this time.'
      ),
      'The cloth gets a small tag so the library can send it back. Nasma’s whisper is finally audible over the rain.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ فِي الْعَرَبَةِ صُنْدُوقٌ فَارِغٌ؟',
        'Hal fi l-ʿarabati ṣundūqun fārigh?',
        'Is there an empty box in the cart?'
      ),
      line(
        'نَعَمْ، صُنْدُوقٌ يَتَّسِعُ لِعِشْرِينَ وَرَقَةً فَقَطْ.',
        'Naʿam, ṣundūqun yattasiʿu li-ʿishrīna waraqatan faqaṭ.',
        'Yes, a box that holds just twenty sheets.'
      ),
      line(
        'نَحْتَاجُ إِلَى صُنْدُوقٍ ثَانٍ.',
        'Naḥtāju ilā ṣundūqin thān.',
        'We need a second box.'
      ),
      line(
        'وَجَدَ الْحَمَّالُ صُنْدُوقًا مِثْلَهُ.',
        'Wajada l-ḥammālu ṣundūqan mithlah.',
        'The porter found another one just like it.'
      ),
      'Two boxes go to the library under the cart cover. Nasma writes twenty on each lid.'
    ),
    again(
      31,
      2,
      'A porter has a full cart and a loose bundle of paper. Ask whether he has a spare box.',
      line(
        'أَيْنَ أَضَعُ هَذِهِ الْأَوْرَاقَ؟',
        'Ayna aḍaʿu hādhihi l-awrāq?',
        'Where do I put these papers?'
      ),
      1,
      'The question about the cart asks for a container rather than a destination.'
    )
  ),
  request(
    'JOU-LIB-2',
    'Library',
    22,
    'book',
    'kitab',
    0,
    'One story per book',
    'Dima',
    'Forty books went out on the donkey’s back. Dima told you something about every reader. On the return there are thirty-one. You ask her to count again.',
    line(
      'كَانَ مَعَنَا أَرْبَعُونَ كِتَابًا. بَقِيَ وَاحِدٌ وَثَلَاثُونَ.',
      'Kāna maʿanā arbaʿūna kitāba. Baqiya wāḥidun wa-thalāthūn.',
      'We had forty books. We have thirty-one left.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ طَلَبَ كِتَابًا آخَرَ؟',
        'Man ṭalaba kitāban ākhar?',
        'Who asked for another book?'
      ),
      line(
        'تِسْعَةُ قُرَّاءٍ. أَعْطَيْتُ كُلَّ وَاحِدٍ كِتَابًا فِي طَرِيقِ الْعَوْدَةِ.',
        'Tisʿatu qurrāʾ. Aʿṭaytu kulla wāḥidin kitāban fī ṭarīqi l-ʿawda.',
        'Nine readers. I gave each one a book on our way back.'
      ),
      line(
        'نُسَجِّلُ تِسْعَ إِعَارَاتٍ جَدِيدَةٍ.',
        'Nusajjilu tisʿa iʿārātin jadīda.',
        'We’ll register nine new loans.'
      ),
      line(
        'أَعْرِفُ أَسْمَاءَهُمْ وَقِصَصَهُمْ أَيْضًا.',
        'Aʿrifu asmāʾahum wa-qiṣaṣahum ayḍan.',
        'I know their names and their stories too.'
      ),
      'The scribe records nine loans and leaves the personal stories off the register.'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ كِتَابًا تَرَكْنَا فِي الْمَدْرَسَةِ؟',
        'Kam kitāban taraknā fi l-madrasa?',
        'How many books did we leave at school?'
      ),
      line(
        'ثَلَاثَ رُزَمٍ. فِي كُلِّ رُزْمَةٍ ثَلَاثَةُ كُتُبٍ.',
        'Thalātha ruzam. Fī kulli ruzmatin thalāthatu kutub.',
        'Three bundles. Each one has three books.'
      ),
      line(
        'تِسْعَةُ كُتُبٍ فِي الْمَدْرَسَةِ.',
        'Tisʿatu kutubin fi l-madrasa.',
        'Nine books at school.'
      ),
      line(
        'إِذًا لَمْ نَفْقِدْ شَيْئًا!',
        'Idhan lam nafqid shayʾan!',
        'Then we haven’t lost anything!'
      ),
      'Three bundles have their own entry under the school’s name. Dima can finish her last story.'
    ),
    again(
      23,
      2,
      'A scribe is preparing the school’s receipt. Ask for the number of books left there.',
      line(
        'أُرِيدُ عَدَدَ الْكُتُبِ لِلْإِيصَالِ.',
        'Urīdu ʿadada l-kutubi li-l-īṣāl.',
        'I need the number of books for the receipt.'
      ),
      1,
      'Ask for the school total. The names of the readers won’t give the quantity here.'
    )
  ),
  request(
    'JOU-LIB-3',
    'Library',
    24,
    'book',
    'qari',
    0,
    'An empty second shelf',
    'Tasnim',
    'A school has one book. Everyone has memorised the first paragraph. On the way back you have a second book, still warm from the children’s hands.',
    line(
      'عِنْدَنَا كِتَابٌ وَاحِدٌ لِلصَّفِّ كُلِّهِ. مَاذَا نَقْرَأُ غَدًا؟',
      'ʿIndanā kitābun wāḥidun li-ṣ-ṣaffi kullih. Mādhā naqraʾu ghadan?',
      'We have one book for the whole class. What shall we read tomorrow?'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ يَكْتُبُ كُلُّ تِلْمِيذٍ سَطْرًا؟',
        'Hal yaktubu kullu tilmīdhin saṭran?',
        'Could every pupil write a line?'
      ),
      line(
        'نَعَمْ، وَنَجْمَعُ السُّطُورَ فِي قِصَّةٍ وَاحِدَةٍ.',
        'Naʿam, wa-najmaʿu s-suṭūra fī qiṣṣatin wāḥida.',
        'Yes. We’ll put the lines together into a single story.'
      ),
      line(
        'لِكُلِّ تِلْمِيذٍ سَطْرٌ فِي الْقِصَّةِ.',
        'Li-kulli tilmīdhin saṭrun fi l-qiṣṣa.',
        'A line for each pupil in the story.'
      ),
      line(
        'كَتَبُوا لَكَ نُسْخَةً أُخْرَى!',
        'Katabū laka nuskhatan ukhrā!',
        'They wrote another copy for you!'
      ),
      'The bookbinder gathers the lines into two copies. The class keeps one and you take the other home.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا رَسَمَ الْأَطْفَالُ الْيَوْمَ؟',
        'Mādhā rasama l-aṭfālu l-yawm?',
        'What did the children draw today?'
      ),
      line(
        'رَسَمَ كُلُّ وَاحِدٍ بَيْتَهُ وَكَتَبَ جُمْلَةً عَنْهُ.',
        'Rasama kullu wāḥidin baytahu wa-kataba jumlatan ʿanh.',
        'Each drew their house and wrote a sentence about it.'
      ),
      line(
        'نَجْمَعُ رُسُومَ الْبُيُوتِ فِي كِتَابٍ.',
        'Najmaʿu rusūma l-buyūti fī kitāb.',
        'We’ll gather the house drawings into a book.'
      ),
      line(
        'سَمَّوْهُ قَرْيَتَنَا وَأَهْدَوْهُ إِلَيْكَ.',
        'Sammawhu qaryatanā wa-ahdawhu ilayk.',
        'They called it Our Village and gave it to you.'
      ),
      'The children’s illustrated village goes on loan for one night. Tomorrow you’ll bring it back and read it to them.'
    ),
    again(
      21,
      4,
      'The binder has one blank line per child on the new endpaper. Suggest a way to fill them.',
      line(
        'أَمَامَ كُلِّ اسْمٍ سَطْرٌ فَارِغٌ.',
        'Amāma kulli smin saṭrun fārigh.',
        'There’s an empty line beside every name.'
      ),
      0,
      'Offer a line to every pupil. The question invites them to write.'
    )
  ),
  request(
    'JOU-LIB-4',
    'Library',
    27,
    'leaf',
    'rasm',
    0,
    'Before the rain',
    'Hisham',
    'Library drawings have blown into the trees. With Hisham you gather the loose pages after the storm. Most of the ink has run.',
    line(
      'بَقِيَتْ خُطُوطٌ قَلِيلَةٌ. هَلْ تَذْكُرُ مَا رَسَمْتُهُ قَبْلَ الْمَطَرِ؟',
      'Baqiyat khuṭūṭun qalīla. Hal tadhkuru mā rasamtuhu qabla l-maṭar?',
      'Only a few lines remain. Do you remember what I drew before the rain?'
    ),
    path(
      2,
      'trade',
      line('أَكَانَتْ هَذِهِ شَجَرَةً؟', 'A-kānat hādhihi shajara?', 'Was this a tree?'),
      line(
        'نَعَمْ، وَتَحْتَهَا بَابٌ صَغِيرٌ.',
        'Naʿam, wa-taḥtahā bābun ṣaghīr.',
        'Yes, with a little door underneath.'
      ),
      line(
        'شَجَرَةٌ فَوْقَ بَابٍ صَغِيرٍ.',
        'Shajaratun fawqa bābin ṣaghīr.',
        'A tree above a little door.'
      ),
      line(
        'هَذِهِ إِذًا صُورَةُ بَيْتِ جَدِّي.',
        'Hādhihi idhan ṣūratu bayti jaddī.',
        'Then this is the picture of my grandfather’s house.'
      ),
      'Hisham places the faded page beside the sketch of his grandfather’s door. The two outlines meet.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَكْتُبُ مَا نَتَذَكَّرُهُ فَقَطْ؟',
        'Hal naktubu mā natadhakkaruhu faqaṭ?',
        'Shall we write down just what we remember?'
      ),
      line(
        'أَذْكُرُ قَارِبًا. لَا أَذْكُرُ لَوْنَهُ.',
        'Adhkuru qāriban. Lā adhkuru lawnah.',
        'I remember a boat. I don’t remember its colour.'
      ),
      line(
        'قَارِبٌ صَغِيرٌ لَوْنُهُ مَجْهُولٌ.',
        'Qāribun ṣaghīrun lawnuhu majhūl.',
        'A small boat of unknown colour.'
      ),
      line(
        'لِنَتْرُكْ مَكَانَ اللَّوْنِ فَارِغًا.',
        'Li-natruk makāna l-lawni fārighan.',
        'Let’s leave the colour blank.'
      ),
      'The archivist keeps a separate description beside each page. The boat has an empty colour box.'
    ),
    again(
      26,
      1,
      'A reader has lost the name of a place in an old travel diary. Suggest keeping to memory.',
      line(
        'أَعْرِفُ شَكْلَ الْقَرْيَةِ وَلَا أَعْرِفُ اسْمَهَا.',
        'Aʿrifu shakla l-qaryati wa-lā aʿrifu smahā.',
        'I know what the village looked like, but not its name.'
      ),
      1,
      'A question about memory leaves room for an honest gap.'
    )
  ),
  request(
    'JOU-LIB-6',
    'Library',
    24,
    'letter',
    'sukun',
    2,
    'A slate for the walk',
    'Leen',
    'A small slate waits under the desk. Leen has brought two pieces of chalk. She wants to walk in silence on the way out.',
    line(
      'سَنَكْتُبُ فِي الذَّهَابِ. هَلْ نَسْتَطِيعُ الْمَشْيَ بِلَا كَلَامٍ؟',
      'Sanaktubu fi dh-dhahāb. Hal nastaṭīʿu l-mashya bi-lā kalām?',
      'We’ll write on the way out. Can we walk without talking?'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ نَكْتُبُ كَلِمَةً وَاحِدَةً عِنْدَ كُلِّ بَابٍ؟',
        'Hal naktubu kalimatan wāḥidatan ʿinda kulli bāb?',
        'Shall we write one word at each door?'
      ),
      line(
        'نَعَمْ، وَنَقْرَأُ الْكَلِمَاتِ عِنْدَ الرُّجُوعِ.',
        'Naʿam, wa-naqraʾu l-kalimāti ʿinda r-rujūʿ.',
        'Yes, and we’ll read the words on the way back.'
      ),
      line('عِنْدَ كُلِّ بَابٍ كَلِمَةٌ.', 'ʿInda kulli bābin kalima.', 'One word at each door.'),
      line(
        'بَاتَتِ الْكَلِمَاتُ جُمْلَةً كَامِلَةً!',
        'Bātati l-kalimātu jumlatan kāmila!',
        'The words have become a whole sentence!'
      ),
      'The first thing Leen says on the way back is the sentence from the slate.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أَرْسُمُ وَتَكْتُبِينَ أَنْتِ؟',
        'Hal arsumu wa-taktubīna anti?',
        'Shall I draw while you write?'
      ),
      line(
        'اِرْسُمْ مَا تَرَاهُ وَسَأَكْتُبُ اسْمَهُ.',
        'Irsum mā tarāhu wa-sa-aktubu smah.',
        'Draw what you see. I’ll write its name.'
      ),
      line(
        'لِكُلِّ رَسْمٍ اسْمٌ عَلَى اللَّوْحِ.',
        'Li-kulli rasmin ismun ʿala l-lawḥ.',
        'Each drawing has a name on the slate.'
      ),
      line(
        'الْآنَ سَأَحْكِي لَكَ قِصَّةَ كُلِّ رَسْمٍ.',
        'Al-āna sa-aḥkī laka qiṣṣata kulli rasm.',
        'Now I’ll tell you the story of every drawing.'
      ),
      'The librarian copies the labels. On the way home Leen turns three of them into a story.'
    ),
    again(
      22,
      7,
      'A woman at the library needs a partner to illustrate the words she is writing.',
      line(
        'أَسْتَطِيعُ الْكِتَابَةَ وَلَكِنَّنِي لَا أُحْسِنُ الرَّسْمَ.',
        'Astaṭīʿu l-kitābata wa-lākinnanī lā uḥsinu r-rasm.',
        'I can write, but I’m not good at drawing.'
      ),
      1,
      'Offer to draw. The feminine ending is directed to the writer.'
    )
  ),
];
export const libraryTrailStops = {
  'JOU-LIB-1': {
    station: 4,
    route: [4, 6],
    title: 'A count in the rain',
    prompt: 'Mark the total and then the number in each half.',
    speech: line(
      'نَقْسِمُ الْأَرْبَعِينَ إِلَى نِصْفَيْنِ مُتَسَاوِيَيْنِ.',
      'Naqsimu l-arbaʿīna ilā niṣfayni mutasāwiyayn.',
      'We’ll divide the forty into two equal halves.'
    ),
    options: [
      line('أَرْبَعُونَ وَرَقَةً', 'Arbaʿūna waraqa', 'Forty sheets'),
      line('عِشْرُونَ وَرَقَةً', 'ʿIshrūna waraqa', 'Twenty sheets'),
      line('عَشْرُ وَرَقَاتٍ', 'ʿAshru waraqāt', 'Ten sheets'),
    ],
    sequence: [0, 1],
    outcome: 'Forty sheets make two equal bundles of twenty.',
  },
  'JOU-LIB-2': {
    station: 1,
    route: [1, 6],
    title: 'The return count',
    prompt: 'First mark the books still with Dima, then those left behind.',
    speech: line(
      'نَطْرَحُ وَاحِدًا وَثَلَاثِينَ مِنْ أَرْبَعِينَ.',
      'Naṭraḥu wāḥidan wa-thalāthīna min arbaʿīn.',
      'We subtract thirty-one from forty.'
    ),
    options: [
      line('وَاحِدٌ وَثَلَاثُونَ', 'Wāḥidun wa-thalāthūn', 'Thirty-one'),
      line('أَرْبَعُونَ', 'Arbaʿūn', 'Forty'),
      line('تِسْعَةٌ', 'Tisʿa', 'Nine'),
    ],
    sequence: [0, 2],
    outcome: 'Thirty-one plus the nine left behind accounts for all forty.',
  },
  'JOU-LIB-3': {
    station: 1,
    title: 'Tomorrow’s book',
    prompt: 'Choose a title that includes the whole class.',
    speech: line(
      'لَا نُرِيدُ اسْمَ تِلْمِيذٍ وَاحِدٍ فَقَطْ.',
      'Lā nurīdu sma tilmīdhin wāḥidin faqaṭ.',
      'We don’t want just one pupil’s name.'
    ),
    options: [
      line('كِتَابِي', 'Kitābī', 'My book'),
      line('كِتَابُنَا', 'Kitābunā', 'Our book'),
      line('كِتَابُهُ', 'Kitābuh', 'His book'),
    ],
    sequence: [1],
    outcome: 'The ending for “our” includes every child.',
  },
  'JOU-LIB-4': {
    station: 1,
    route: [1, 4, 6],
    title: 'Labels for three sheets',
    prompt: 'Choose the object Hisham describes on each sheet.',
    speech: line(
      'فِي الْأُولَى أَغْصَانٌ، وَفِي الثَّانِيَةِ شِرَاعٌ، وَفِي الثَّالِثَةِ مِقْبَضٌ وَمِفْتَاحٌ.',
      'Fi l-ūlā aghṣān, wa-fi th-thāniyati shirāʿ, wa-fi th-thālithati miqbaḍun wa-miftāḥ.',
      'Branches on the first, a sail on the second, a handle and key on the third.'
    ),
    options: ['qarib', 'bab', 'shajara'],
    sequence: [2, 0, 1],
    outcome:
      'Branches suggest a tree, the sail belongs to the boat, the handle and key go with the door.',
  },
  'JOU-LIB-6': {
    station: 4,
    route: [4, 6, 7],
    title: 'The slate',
    prompt: 'Rebuild the sentence Leen wrote at three doors.',
    speech: line(
      'الْكِتَابُ فَوْقَ الْمَائِدَةِ.',
      'Al-kitābu fawqa l-māʾida.',
      'The book is on the table.'
    ),
    options: [
      line('الْمَائِدَةِ', 'al-māʾidati', 'the table'),
      line('الْكِتَابُ', 'Al-kitābu', 'The book'),
      line('فَوْقَ', 'fawqa', 'on'),
    ],
    sequence: [1, 2, 0],
    outcome: 'First the book, then its position, then the table.',
  },
};
