import { request, path, line, again } from './form.js';
export const libraryCouncil = [
  request(
    'PET-LIB-1',
    'Library',
    22,
    'book',
    'misbah',
    0,
    'One more hour of light',
    'Siham',
    'Readers want the library open an hour longer in winter. The keeper sets three lamps on the table. Only one has oil left.',
    line(
      'يَقْصُرُ النَّهَارُ فِي الشِّتَاءِ. هَلْ نَبْقَى بَعْدَ الْغُرُوبِ؟',
      'Yaqṣuru n-nahāru fi sh-shitāʾ. Hal nabqā baʿda l-ghurūb?',
      'The days get shorter in winter. Can we stay after sunset?'
    ),
    path(
      1,
      'trade',
      line(
        'كَمْ مِصْبَاحًا نَحْتَاجُ فِي قَاعَةٍ وَاحِدَةٍ؟',
        'Kam miṣbāḥan naḥtāju fī qāʿatin wāḥida?',
        'How many lamps do we need in one room?'
      ),
      line(
        'يَكْفِي مِصْبَاحٌ فَوْقَ الطَّاوِلَةِ.',
        'Yakfī miṣbāḥun fawqa ṭ-ṭāwila.',
        'One lamp above the table is enough.'
      ),
      line(
        'نَفْتَحُ قَاعَةً وَاحِدَةً بَعْدَ الْغُرُوبِ.',
        'Naftaḥu qāʿatan wāḥidatan baʿda l-ghurūb.',
        'We’ll open one room after sunset.'
      ),
      line(
        'سَأَنْقُلُ الْكُتُبَ إِلَيْهَا مُبَكِّرًا.',
        'Sa-anqulu l-kutuba ilayhā mubakkiran.',
        'I’ll move the books there early.'
      ),
      'The long table becomes an evening reading table. Siham collects book requests before dark.'
    ),
    path(
      3,
      'share',
      line(
        'أَيُّ لَيْلَةٍ تُنَاسِبُ الْقُرَّاءَ؟',
        'Ayyu laylatin tunāsibu l-qurrāʾ?',
        'Which night suits the readers?'
      ),
      line(
        'يَجْتَمِعُ أَكْثَرُهُمْ لَيْلَةَ الْخَمِيسِ.',
        'Yajtamiʿu aktharuhum laylata l-khamīs.',
        'Most of them meet on the night before Thursday.'
      ),
      line(
        'نَخْتَارُ لَيْلَةً وَاحِدَةً كُلَّ أُسْبُوعٍ.',
        'Nakhtāru laylatan wāḥidatan kulla usbūʿ.',
        'We choose one night each week.'
      ),
      line('يَكْفِينَا الزَّيْتُ إِذَنْ.', 'Yakfīnā z-zaytu idhan.', 'Then we have enough oil.'),
      'One evening a week the reading club brings tea for the keeper and the late readers.'
    ),
    again(
      38,
      2,
      'A steward is pricing light for a meeting in a single hall. Ask about lamps.',
      line('مَا تَكْلِفَةُ الْإِضَاءَةِ؟', 'Mā taklifatu l-iḍāʾa?', 'What does the lighting cost?'),
      0,
      'The lamp count is a useful start for the estimate.'
    )
  ),
  request(
    'PET-LIB-2',
    'Library',
    22,
    'book',
    'hudu',
    0,
    'An enormous whisper',
    'Adil',
    'The demand for permission to whisper is written in letters as tall as your hand. A smaller hand has added a question about reading with a friend.',
    line(
      'كَيْفَ أَشْرَحُ كَلِمَةً لِصَدِيقِي إِذَا مَنَعْتُمُ الْكَلَامَ؟',
      'Kayfa ashraḥu kalimatan li-ṣadīqī idhā manaʿtumu l-kalām?',
      'How can I explain a word to my friend if you forbid talking?'
    ),
    path(
      6,
      'share',
      line(
        'هَلْ يَكْفِيكُمَا مَكَانٌ عِنْدَ الْبَابِ؟',
        'Hal yakfīkumā makānun ʿinda l-bāb?',
        'Would a place by the door do for you both?'
      ),
      line(
        'نَعَمْ، إِذَا سَمَحْتُمْ لَنَا بِالْهَمْسِ.',
        'Naʿam, idhā samaḥtum lanā bi-l-hams.',
        'Yes, if you let us whisper.'
      ),
      line(
        'نَسْمَحُ بِالْهَمْسِ عِنْدَ الْبَابِ.',
        'Nasmaḥu bi-l-hamsi ʿinda l-bāb.',
        'We allow whispering by the door.'
      ),
      line(
        'سَأُصَغِّرُ الْحُرُوفَ قَلِيلًا.',
        'Sa-uṣaghghiru l-ḥurūfa qalīlan.',
        'I’ll make the letters a little smaller.'
      ),
      'Two readers share the seat by the door. The sign above it is small enough to fit on a bookmark.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ تَسْتَطِيعُ كِتَابَةَ الْمَعْنَى؟',
        'Hal tastaṭīʿu kitābata l-maʿnā?',
        'Can you write the meaning down?'
      ),
      line(
        'نَعَمْ، وَلَكِنَّنِي أَحْتَاجُ إِلَى وَرَقٍ.',
        'Naʿam, wa-lākinnanī aḥtāju ilā waraq.',
        'Yes, but I need paper.'
      ),
      line(
        'نَتْرُكُ وَرَقًا عَلَى كُلِّ طَاوِلَةٍ.',
        'Natruku waraqan ʿalā kulli ṭāwila.',
        'We leave paper on every table.'
      ),
      line(
        'سَأَكْتُبُ مِثَالًا تَحْتَ الْكَلِمَةِ.',
        'Sa-aktubu mithālan taḥta l-kalima.',
        'I’ll write an example below the word.'
      ),
      'The first slip has an example. A reader on the opposite side of the table adds another.'
    ),
    again(
      25,
      4,
      'A translator needs to leave a definition for someone who will arrive later. Ask for it in writing.',
      line('لَنْ نَلْتَقِيَ الْيَوْمَ.', 'Lan naltaqiya l-yawm.', 'We won’t meet today.'),
      1,
      'A written meaning will still be there when the reader arrives.'
    )
  ),
  request(
    'PET-LIB-3',
    'Library',
    26,
    'book',
    'sijill',
    0,
    'Sixty years on a shelf',
    'Latifa',
    'The family recognise their grandmother’s blue binding. It has stayed in the library for sixty years. They want it back, and the keeper wants to know how it first arrived.',
    line(
      'هَذَا كِتَابُ جَدَّتِي. مَتَى جَاءَ إِلَى الْمَكْتَبَةِ؟',
      'Hādhā kitābu jaddatī. Matā jāʾa ila l-maktaba?',
      'This is my grandmother’s book. When did it come to the library?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ فِي السِّجِلِّ تَارِيخٌ؟',
        'Hal fi s-sijilli tārīkh?',
        'Is there a date in the register?'
      ),
      line(
        'نَعَمْ، قَبْلَ سِتِّينَ سَنَةً. وَهُنَا كَلِمَةُ «أَمَانَةٍ».',
        'Naʿam, qabla sittīna sana. Wa-hunā kalimatu “amāna”.',
        'Yes, sixty years ago. And here is the word “safekeeping”.'
      ),
      line(
        'نُرَاجِعُ السِّجِلَّ مَعَ الْأُسْرَةِ.',
        'Nurājiʿu s-sijilla maʿa l-usra.',
        'We’ll review the register with the family.'
      ),
      line(
        'سَأَدْعُو خَالَتِي إِلَى اللِّقَاءِ.',
        'Sa-adʿū khālatī ila l-liqāʾ.',
        'I’ll invite my aunt to the meeting.'
      ),
      'A blue tab marks the entry. Latifa’s aunt brings the matching slip to the keeper.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا بَقِيَ عِنْدَكُمْ مِنْ أَوْرَاقِهَا؟',
        'Mādhā baqiya ʿindakum min awrāqihā?',
        'Which of her papers do you still have?'
      ),
      line(
        'رِسَالَةٌ تَصِفُ الْغِلَافَ وَالْخَتْمَ.',
        'Risālatun taṣifu l-ghilāfa wa-l-khatm.',
        'A letter describing the cover and seal.'
      ),
      line(
        'نُقَارِنُ الْخَتْمَ بِالْوَصْفِ الْمَكْتُوبِ.',
        'Nuqārinu l-khatma bi-l-waṣfi l-maktūb.',
        'We compare the seal with the written description.'
      ),
      line(
        'كَانَتْ جَدَّتِي تَخْتِمُ كُلَّ كِتَابٍ.',
        'Kānat jaddatī takhtimu kulla kitāb.',
        'My grandmother put her seal in every book.'
      ),
      'Latifa recognises the small break in the seal. The keeper places a copy of the letter in the book’s case for the meeting.'
    ),
    again(
      22,
      7,
      'A librarian has traced a missing volume to an entry. Ask when the entry was made.',
      line('وَجَدْتُ رَقْمَ الْكِتَابِ.', 'Wajadtu raqma l-kitāb.', 'I found the book number.'),
      0,
      'Ask for a date in the register.'
    )
  ),
  request(
    'PET-LIB-4',
    'Library',
    38,
    'bench',
    'kursi',
    0,
    'A place at the table',
    'Huda',
    'Four pages explain how the reading circle grew. The last line finally asks for two chairs. It is almost time for the meeting.',
    line(
      'نَبْدَأُ بِسِتَّةِ قُرَّاءٍ وَنَنْتَهِي بِثَمَانِيَةٍ.',
      'Nabdaʾu bi-sittati qurrāʾin wa-nantahī bi-thamāniya.',
      'We start with six readers and end with eight.'
    ),
    path(
      1,
      'trade',
      line(
        'كَمْ كُرْسِيًّا فِي الْقَاعَةِ؟',
        'Kam kursiyyan fi l-qāʿa?',
        'How many chairs are in the room?'
      ),
      line(
        'سِتَّةٌ، وَفِي الْمَخْزَنِ اثْنَانِ.',
        'Sitta, wa-fi l-makhzani ithnān.',
        'Six, and there are two in the store.'
      ),
      line(
        'نَحْتَاجُ إِلَى كُرْسِيَّيْنِ مِنَ الْمَخْزَنِ.',
        'Naḥtāju ilā kursiyyayni mina l-makhzan.',
        'We need two chairs from the store.'
      ),
      line(
        'سَأُعِيدُهُمَا بَعْدَ اللِّقَاءِ.',
        'Sa-uʿīduhumā baʿda l-liqāʾ.',
        'I’ll return them after the meeting.'
      ),
      'The borrowed chairs complete the circle. Huda puts a return slip under each seat.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى يَصِلُ آخِرُ قَارِئَيْنِ؟',
        'Matā yaṣilu ākhiru qāriʾayn?',
        'When do the last two readers arrive?'
      ),
      line(
        'بَعْدَ انْتِهَاءِ دَرْسِ الْخَطِّ.',
        'Baʿda intihāʾi darsi l-khaṭṭ.',
        'After the handwriting class ends.'
      ),
      line(
        'نَسْتَعِيرُ كُرْسِيَّيْنِ بَعْدَ الدَّرْسِ.',
        'Nastaʿīru kursiyyayni baʿda d-dars.',
        'We borrow two chairs after class.'
      ),
      line(
        'سَيَحْمِلُ كُلُّ قَارِئٍ كُرْسِيَّهُ.',
        'Sayaḥmilu kullu qāriʾin kursiyyah.',
        'Each reader will carry their own chair.'
      ),
      'The last two readers walk in carrying chairs. Huda saves two cups of tea for them.'
    ),
    again(
      5,
      2,
      'A caterer can bring tea in two rounds. Ask about the late arrivals.',
      line(
        'مَتَى أُقَدِّمُ آخِرَ كُوبَيْنِ؟',
        'Matā uqaddimu ākhira kūbayn?',
        'When should I serve the last two cups?'
      ),
      1,
      'Ask when the last two people will arrive.'
    )
  ),
  request(
    'PET-LIB-5',
    'Library',
    21,
    'book',
    'hashiya',
    0,
    'Grandfather’s margin',
    'Nabil',
    'Readers want to write in the margins. Their petition includes three lovely examples. Two were written by the grandfathers of people reading the petition today.',
    line(
      'جَدِّي كَتَبَ هُنَا. هَلْ أَكْتُبُ تَحْتَ كَلَامِهِ؟',
      'Jaddī kataba hunā. Hal aktubu taḥta kalāmih?',
      'My grandfather wrote here. May I write under his words?'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ يَتَّسِعُ الْهَامِشُ لِوَرَقَةٍ؟',
        'Hal yattasiʿu l-hāmishu li-waraqa?',
        'Is the margin wide enough for a slip of paper?'
      ),
      line(
        'نَعَمْ، وَيَبْقَى خَطُّ جَدِّي ظَاهِرًا.',
        'Naʿam, wa-yabqā khaṭṭu jaddī ẓāhiran.',
        'Yes, and Grandfather’s handwriting will still show.'
      ),
      line(
        'نَضَعُ وَرَقَةً صَغِيرَةً بَيْنَ الصَّفَحَاتِ.',
        'Naḍaʿu waraqatan ṣaghīratan bayna ṣ-ṣafaḥāt.',
        'We put a little slip between the pages.'
      ),
      line(
        'سَأَكْتُبُ عَلَيْهَا رَقْمَ الصَّفْحَةِ.',
        'Sa-aktubu ʿalayhā raqama ṣ-ṣafḥa.',
        'I’ll write the page number on it.'
      ),
      'The note opens beside the old writing. Its page number tells the binder where to put it if it slips out.'
    ),
    path(
      3,
      'share',
      line(
        'مَا رَأْيُكَ فِي دَفْتَرٍ لِلْقُرَّاءِ؟',
        'Mā raʾyuka fī daftarin li-l-qurrāʾ?',
        'How about a notebook for readers?'
      ),
      line(
        'أُحِبُّ أَنْ أَقْرَأَ تَعْلِيقَاتِهِمْ أَيْضًا.',
        'Uḥibbu an aqraʾa taʿlīqātihim ayḍan.',
        'I’d love to read their comments too.'
      ),
      line(
        'نَجْمَعُ تَعْلِيقَاتِ الْقُرَّاءِ فِي دَفْتَرٍ.',
        'Najmaʿu taʿlīqāti l-qurrāʾi fī daftar.',
        'We collect readers’ comments in a notebook.'
      ),
      line(
        'سَأَبْدَأُ بِسُؤَالِ جَدِّي.',
        'Sa-abdaʾu bi-suʾāli jaddī.',
        'I’ll begin with my grandfather’s question.'
      ),
      'The notebook opens with a question from the margin. A council member writes the first reply.'
    ),
    again(
      22,
      7,
      'A librarian needs a single place to collect ideas from a reading group.',
      line(
        'أَيْنَ نَجْمَعُ آرَاءَ الْقُرَّاءِ؟',
        'Ayna najmaʿu ārāʾa l-qurrāʾ?',
        'Where can we collect readers’ opinions?'
      ),
      1,
      'A shared notebook keeps the replies together.'
    )
  ),
  request(
    'PET-LIB-6',
    'Library',
    26,
    'wax',
    'tasheeh',
    0,
    'Her own name at last',
    'Hana',
    'Her birth register says Huda. Every copy since has said Huda too. At the desk she writes her own name in a steady hand.',
    line(
      'اِسْمِي هَنَاءُ. يُنَادُونَنِي هُدَى كُلَّمَا دَخَلْتُ هُنَا.',
      'Ismī Hanāʾ. Yunādūnanī Hudā kullamā dakhaltu hunā.',
      'My name is Hana. They call me Huda every time I come in here.'
    ),
    path(
      2,
      'trade',
      line('كَيْفَ تَكْتُبِينَ اسْمَكِ؟', 'Kayfa taktubīna ismak?', 'How do you write your name?'),
      line(
        'هَاءٌ، ثُمَّ نُونٌ، ثُمَّ أَلِفٌ، ثُمَّ هَمْزَةٌ.',
        'Hāʾ, thumma nūn, thumma alif, thumma hamza.',
        'Hāʾ, then nūn, then alif, then hamza.'
      ),
      line(
        'نُرْفِقُ نَمُوذَجًا بِخَطِّ هَنَاءَ.',
        'Nurfiqu namūdhajan bi-khaṭṭi Hanāʾ.',
        'We attach a sample in Hana’s handwriting.'
      ),
      line(
        'هَذِهِ أَوَّلُ مَرَّةٍ يَسْأَلُنِي أَحَدٌ.',
        'Hādhihi awwalu marratin yasʾalunī aḥad.',
        'This is the first time anyone has asked me.'
      ),
      'Hana signs the sample. This time the office calls her name correctly when her application is ready.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ ظَهَرَ الْخَطَأُ أَوَّلًا؟',
        'Ayna ẓahara l-khaṭaʾu awwalan?',
        'Where did the mistake first appear?'
      ),
      line('فِي سِجِلِّ الْمَوَالِيدِ.', 'Fī sijilli l-mawālīd.', 'In the birth register.'),
      line(
        'نَطْلُبُ تَصْحِيحَ اسْمِهَا فِي الْأَصْلِ.',
        'Naṭlubu taṣḥīḥa ismihā fi l-aṣl.',
        'We ask for the name to be corrected in the original.'
      ),
      line(
        'حَتَّى لَا يَنْتَقِلَ الْخَطَأُ مَرَّةً أُخْرَى.',
        'Ḥattā lā yantaqila l-khaṭaʾu marratan ukhrā.',
        'So the mistake won’t be passed on again.'
      ),
      'The archivist tags the original entry for correction and records which copies will need updating.'
    ),
    again(
      17,
      4,
      'A customer wants her own name embroidered on a sleeve. Ask her to show you the spelling.',
      line(
        'أُرِيدُ اسْمِي عَلَى الْكُمِّ.',
        'Urīdu ismī ʿala l-kumm.',
        'I want my name on the sleeve.'
      ),
      0,
      'Ask her how she writes it before stitching the first letter.'
    )
  ),
];
export const libraryCouncilStops = {
  'PET-LIB-1': {
    station: 4,
    title: 'The oil cupboard',
    prompt: 'Choose the available supply first and the number of lamps it can light tonight.',
    speech: line(
      'بَقِيَ زَيْتٌ لِمِصْبَاحٍ وَاحِدٍ.',
      'Baqiya zaytun li-miṣbāḥin wāḥid.',
      'There’s oil left for one lamp.'
    ),
    options: ['zayt', 'num_3', 'num_1'],
    sequence: [0, 2],
    outcome: 'There are three lamps and only enough oil to light one.',
  },
  'PET-LIB-2': {
    station: 4,
    title: 'A smaller sign',
    prompt: 'Label the voice the friends are asking to use.',
    speech: line(
      'نُرِيدُ أَنْ نَتَكَلَّمَ بِصَوْتٍ خَافِتٍ.',
      'Nurīdu an natakallama bi-ṣawtin khāfit.',
      'We want to speak in a low voice.'
    ),
    options: [
      line('صِيَاحٌ', 'Ṣiyāḥ', 'Shouting'),
      line('هَمْسٌ', 'Hams', 'Whispering'),
      line('صَمْتٌ', 'Ṣamt', 'Silence'),
    ],
    sequence: [1],
    outcome: 'The letters are large but the requested voice is quiet.',
  },
  'PET-LIB-3': {
    station: 2,
    title: 'How long ago',
    prompt: 'Write the duration the family remembers.',
    speech: line(
      'مَضَتْ سِتُّونَ سَنَةً عَلَى ذَلِكَ.',
      'Maḍat sittūna sanatan ʿalā dhālik.',
      'Sixty years have passed since then.'
    ),
    options: [
      line('سِتُّ سَنَوَاتٍ', 'Sittu sanawāt', 'Six years'),
      line('سِتُّونَ سَنَةً', 'Sittūna sana', 'Sixty years'),
    ],
    sequence: [1],
    outcome: 'The family spans three generations and the wait is sixty years.',
  },
  'PET-LIB-4': {
    station: 4,
    title: 'A short summary',
    prompt: 'Choose the number of readers at the end, then the number of additional seats.',
    speech: line(
      'عِنْدَنَا سِتَّةُ كَرَاسِيَّ لِثَمَانِيَةِ قُرَّاءٍ.',
      'ʿIndanā sittatu karāsiyya li-thamāniyati qurrāʾ.',
      'We have six chairs for eight readers.'
    ),
    options: ['num_2', 'num_6', 'num_8'],
    sequence: [2, 0],
    outcome: 'Six seats plus two makes eight.',
  },
  'PET-LIB-5': {
    station: 4,
    title: 'Protect the old ink',
    prompt: 'What does the reader want to keep visible?',
    speech: line(
      'لَا نُغَطِّي خَطَّ الْجَدِّ.',
      'Lā nughaṭṭī khaṭṭa l-jadd.',
      'We don’t cover Grandfather’s writing.'
    ),
    options: [
      line('خَطُّ الْجَدِّ', 'Khaṭṭu l-jadd', 'Grandfather’s writing'),
      line('غِلَافُ الدَّفْتَرِ', 'Ghilāfu d-daftar', 'The notebook cover'),
    ],
    sequence: [0],
    outcome: 'The old question has to be visible for anyone to answer it.',
  },
  'PET-LIB-6': {
    station: 4,
    title: 'Read it back',
    prompt: 'Pick the name the visitor gave you.',
    speech: line(
      'هَذَا اسْمِي بِخَطِّي. هَنَاءُ.',
      'Hādhā ismī bi-khaṭṭī. Hanāʾ.',
      'Here is my name in my own hand. Hana.'
    ),
    options: [
      line('هُدَى', 'Hudā', 'Huda'),
      line('هِنْدٌ', 'Hind', 'Hind'),
      line('هَنَاءُ', 'Hanāʾ', 'Hana'),
    ],
    sequence: [2],
    outcome: 'Hana spells out the last hamza as well as the alif.',
  },
};
