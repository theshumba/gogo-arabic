// A return route, a council petition and a letter have different audiences.
// A second stop brings the player back to the earlier clue in context.
import { request, path, line, again } from './form.js';
export const away = [
  request(
    'JOU-OAS-1',
    'Oasis',
    20,
    'cart',
    'araba',
    0,
    'A wheel on the hill',
    'Hassan',
    'Hassan can afford one thing in the next village. He has spent the walk describing everything he would buy if he could afford two.',
    line(
      'اشْتَرَيْنَا الْعَجَلَةَ، وَبَقِيَ أَنْ نَعُودَ بِهَا.',
      'Ishtaraynā l-ʿajala, wa-baqiya an naʿūda bihā.',
      'We’ve bought the wheel. Now we have to get it home.'
    ),
    path(
      2,
      'trade',
      line('هَلْ نَحْمِلُهَا مَعًا؟', 'Hal naḥmiluhā maʿan?', 'Shall we carry it together?'),
      line(
        'نَعَمْ. تَدَحْرَجَتْ مِنِّي مَرَّتَيْنِ عَلَى الْمُنْحَدَرِ.',
        'Naʿam. Tadaḥrajat minnī marratayni ʿala l-munḥadar.',
        'Yes. It rolled away from me twice on the slope.'
      ),
      line(
        'سَنَحْمِلُهَا حَتَّى أَسْفَلِ التَّلِّ.',
        'Sanaḥmiluhā ḥattā asfali t-tall.',
        'We’ll carry it to the foot of the hill.'
      ),
      line(
        'وَصَلْنَا قَبْلَ الْعَجَلَةِ هَذِهِ الْمَرَّةَ!',
        'Waṣalnā qabla l-ʿajalati hādhihi l-marra!',
        'This time we got here ahead of the wheel!'
      ),
      'Hassan writes “Two carriers” beneath the wheel on the shopping list.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى تَعُودُ عَرَبَةُ الْقَرْيَةِ؟',
        'Matā taʿūdu ʿarabatu l-qarya?',
        'When does the village cart return?'
      ),
      line(
        'بَعْدَ قَلِيلٍ. أَعْرِفُ السَّائِقَ.',
        'Baʿda qalīl. Aʿrifu s-sāʾiq.',
        'In a little while. I know the driver.'
      ),
      line(
        'سَنَنْتَظِرُ الْعَرَبَةَ عِنْدَ التَّلِّ.',
        'Sanantaẓiru l-ʿarabata ʿinda t-tall.',
        'We’ll wait for the cart by the hill.'
      ),
      line(
        'عُدْنَا عَلَى ثَلَاثِ عَجَلَاتٍ. وَاحِدَةٌ لَنَا!',
        'ʿUdnā ʿalā thalāthi ʿajalāt. Wāḥidatun lanā!',
        'We came back on three wheels. One of them was ours!'
      ),
      'The porter saves a space on the village cart for the next repair job.'
    ),
    again(
      31,
      3,
      'A porter is beside a heavy case. Offer to share the load.',
      line(
        'هَذِهِ الْحَقِيبَةُ ثَقِيلَةٌ جِدًّا. لَا أَسْتَطِيعُ حَمْلَهَا وَحْدِي.',
        'Hādhihi l-ḥaqībatu thaqīlatun jiddan. Lā astaṭīʿu ḥamlahā waḥdī.',
        'This bag is very heavy. I can’t carry it by myself.'
      ),
      0,
      'The feminine pronoun can point to a bag here, just as it pointed to a wheel on the hill.'
    )
  ),
  request(
    'JOU-LIB-5',
    'Library',
    22,
    'road',
    'hashiya',
    7,
    'In the margin',
    'Amir',
    'Beside the drawing of a gate, a reader has left a route in very small writing. Amir has a free afternoon.',
    line(
      'مِنَ الْبَابِ إِلَى الْبِئْرِ، ثُمَّ إِلَى الْحَدِيقَةِ. هَلْ نُجَرِّبُ؟',
      'Mina l-bābi ila l-biʾr, thumma ila l-ḥadīqa. Hal nujarrib?',
      'From the door to the well, then to the garden. Shall we try it?'
    ),
    path(
      4,
      'share',
      line('أَيَّ بَابٍ نَقْصِدُ؟', 'Ayya bābin naqṣid?', 'Which door are we looking for?'),
      line(
        'الْبَابُ الَّذِي عَلَيْهِ نَخْلَةٌ صَغِيرَةٌ.',
        'Al-bābu lladhī ʿalayhi nakhlatun ṣaghīra.',
        'The door with a little palm tree on it.'
      ),
      line(
        'عَلَى الْبَابِ رَسْمُ نَخْلَةٍ.',
        'ʿAla l-bābi rasmu nakhla.',
        'There’s a drawing of a palm tree on the door.'
      ),
      line(
        'الْآنَ لَنْ يَضِيعَ الْقَارِئُ التَّالِي.',
        'Al-āna lan yaḍīʿa l-qāriʾu t-tālī.',
        'Now the next reader won’t get lost.'
      ),
      'The illustrator adds a tiny palm to the catalogue card. The original page stays clean.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا نَرَى عِنْدَ الْبِئْرِ؟',
        'Mādhā narā ʿinda l-biʾr?',
        'What can we see by the well?'
      ),
      line(
        'دَرَجًا يَنْزِلُ إِلَى الْحَدِيقَةِ مُبَاشَرَةً.',
        'Darajan yanzilu ila l-ḥadīqati mubāsharatan.',
        'Steps leading straight down to the garden.'
      ),
      line(
        'عِنْدَ الْبِئْرِ دَرَجٌ قَصِيرٌ.',
        'ʿInda l-biʾri darajun qaṣīr.',
        'There’s a short flight of steps by the well.'
      ),
      line(
        'سَأَضَعُ هَذِهِ الْوَرَقَةَ بَيْنَ الصَّفَحَاتِ.',
        'Sa-aḍaʿu hādhihi l-waraqata bayna ṣ-ṣafaḥāt.',
        'I’ll put your note between the pages.'
      ),
      'Amir slips a loose bookmark into the book. Its bottom edge is cut like a staircase.'
    ),
    again(
      27,
      1,
      'An illustrator has drawn the start and end of the route. Ask about the middle.',
      line(
        'رَسَمْتُ الْبَابَ وَالْحَدِيقَةَ، وَبَيْنَهُمَا فَرَاغٌ.',
        'Rasamtu l-bāba wa-l-ḥadīqa, wa-baynahumā farāgh.',
        'I’ve drawn the door and the garden. There’s a gap between them.'
      ),
      1,
      'The well was between the door and the garden.'
    )
  ),
  request(
    'PET-OAS-3',
    'Oasis',
    39,
    'wax',
    'bir',
    0,
    'Forty names',
    'Reem',
    'A petition for a second well reaches the planning table. Some of the names have a careful thumbprint beside them.',
    line(
      'فِي الْقَائِمَةِ أَرْبَعُونَ اسْمًا، مِنْهَا أَحَدَ عَشَرَ اسْمًا لِأَطْفَالٍ.',
      'Fi l-qāʾimati arbaʿūna isman, minhā aḥada ʿashara isman li-aṭfāl.',
      'There are forty names on the list, including eleven children’s names.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَحْمِلُ الْمَاءَ إِلَى الْبُيُوتِ؟',
        'Man yaḥmilu l-māʾa ila l-buyūt?',
        'Who carries the water to the houses?'
      ),
      line(
        'يَحْمِلُهُ الْكِبَارُ، وَيَنْتَظِرُ الصِّغَارُ فِي الصَّفِّ.',
        'Yaḥmiluhu l-kibār, wa-yantaẓiru ṣ-ṣighāru fi ṣ-ṣaff.',
        'The adults carry it. The children wait in line.'
      ),
      line(
        'سَنَسْأَلُ الْأَطْفَالَ عَنِ الصَّفِّ.',
        'Sanasʾalu l-aṭfāla ʿani ṣ-ṣaff.',
        'We’ll ask the children about the queue.'
      ),
      line(
        'أَخِيرًا سَيَسْمَعُ الْمَجْلِسُ أَصْوَاتَهُمْ.',
        'Akhīran sayasmaʿu l-majlisu aṣwātahum.',
        'At last the council will hear their voices.'
      ),
      'The coordinator leaves eleven short speaking turns in the council book.'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ عَدَدُ الْكِبَارِ فِي الْقَائِمَةِ؟',
        'Kam ʿadadu l-kibāri fi l-qāʾima?',
        'How many adults are on the list?'
      ),
      line(
        'تِسْعَةٌ وَعِشْرُونَ. لَا تَحْذِفُوا بَقِيَّةَ الْأَسْمَاءِ.',
        'Tisʿatun wa-ʿishrūn. Lā taḥdhifū baqiyyata l-asmāʾ.',
        'Twenty-nine. Please don’t remove the other names.'
      ),
      line(
        'سَنَحْفَظُ الْأَسْمَاءَ كُلَّهَا.',
        'Sanaḥfaẓu l-asmāʾa kullahā.',
        'We’ll keep all the names.'
      ),
      line(
        'إِذَنْ سَآخُذُ نُسْخَةً إِلَى الْمَدْرَسَةِ.',
        'Idhan sa-ākhudhu nuskhatan ila l-madrasa.',
        'Then I’ll take a copy to the school.'
      ),
      'The plan records 29 adults and 11 children separately. The school gets a copy with every name.'
    ),
    again(
      40,
      4,
      'The coordinator is counting seats at an evening meeting. Ask for a number.',
      line(
        'حَجَزْنَا مَقَاعِدَ لِلْأَطْفَالِ. بَقِيَ الْكِبَارُ.',
        'Ḥajaznā maqāʿida li-l-aṭfāl. Baqiya l-kibār.',
        'We have reserved seats for the children. That leaves the adults.'
      ),
      1,
      'A question about how many adults helps the coordinator finish the seating plan.'
    )
  ),
  request(
    'SCR-OAS-08',
    'Oasis',
    23,
    'letter',
    'shajara',
    0,
    'A letter to a house',
    'Anwar',
    'He remembers the street and the blue door. For the person now living there, he has no name.',
    line(
      'وُلِدْتُ فِي ذَلِكَ الْبَيْتِ. أُرِيدُ أَنْ أَسْأَلَ عَنْ شَجَرَةٍ.',
      'Wulidtu fī dhālika l-bayt. Urīdu an asʾala ʿan shajara.',
      'I was born in that house. I want to ask about a tree.'
    ),
    path(
      2,
      'trade',
      line('أَيْنَ كَانَتِ الشَّجَرَةُ؟', 'Ayna kānati sh-shajara?', 'Where was the tree?'),
      line(
        'فِي وَسَطِ الْفِنَاءِ. كُنْتُ أَلْعَبُ فِي ظِلِّهَا.',
        'Fī wasaṭi l-fināʾ. Kuntu alʿabu fī ẓillihā.',
        'In the middle of the courtyard. I used to play in its shade.'
      ),
      line(
        'هَلْ مَا زَالَتِ الشَّجَرَةُ فِي الْفِنَاءِ؟',
        'Hal mā zālati sh-shajaratu fi l-fināʾ?',
        'Is the tree still in the courtyard?'
      ),
      line(
        'نَعَمْ، هَذَا سُؤَالِي كُلُّهُ.',
        'Naʿam, hādhā suʾālī kulluh.',
        'Yes. That’s all I wanted to ask.'
      ),
      'The envelope goes out addressed to “The people of the blue door”. Anwar leaves room for their names.'
    ),
    path(
      3,
      'share',
      line('مَا نَوْعُ الشَّجَرَةِ؟', 'Mā nawʿu sh-shajara?', 'What kind of tree was it?'),
      line(
        'شَجَرَةُ تِينٍ. كَانَ أَبِي يَقْطِفُ أَوَّلَ تِينَةٍ لِي.',
        'Shajaratu tīn. Kāna abī yaqṭifu awwala tīnatin lī.',
        'A fig tree. My father used to pick the first fig for me.'
      ),
      line(
        'هَلْ مَا زَالَ التِّينُ يُثْمِرُ؟',
        'Hal mā zāla t-tīnu yuthmir?',
        'Does the fig tree still bear fruit?'
      ),
      line(
        'أَضِيفُوا أَنَّنِي أَذْكُرُ طَعْمَهُ.',
        'Aḍīfū annanī adhkuru ṭaʿmah.',
        'Add that I remember its taste.'
      ),
      'The gardener ties the letter to a little pressed fig leaf. Anwar can recognise the shape by touch.'
    ),
    again(
      8,
      2,
      'An orchard notebook already shows the tree on a plan. Ask for the missing species.',
      line(
        'رَسَمْتُ مَكَانَهَا، وَلَكِنِّي نَسِيتُ اسْمَهَا.',
        'Rasamtu makānahā, wa-lākinnī nasītu smahā.',
        'I drew its location, but I forgot its name.'
      ),
      1,
      'The kind of tree belongs in the empty column. Its location is already on the plan.'
    ),
    [
      line(
        'أَرْجُو أَنْ تَكْتُبُوا إِلَيَّ.',
        'Arjū an taktubū ilayy.',
        'I hope you’ll write back.'
      ),
      line(
        'لَا أَزَالُ أَذْكُرُ ظِلَّهَا.',
        'Lā azālu adhkuru ẓillahā.',
        'I still remember its shade.'
      ),
    ]
  ),
];
