import { request, path, line, again } from './form.js';
export const libraryPost = [
  request(
    'SCR-LIB-01',
    'Library',
    23,
    'letter',
    'muhla',
    0,
    'The fourth reason',
    'Idris',
    'Three excuses are written on Idris’s cuff. The ink has smudged. His notebook, however, is full of careful corrections and a blank final page.',
    line(
      'تَأَخَّرَ الْبَرِيدُ وَهَطَلَ الْمَطَرُ وَانْتَهَى الْحِبْرُ.',
      'Taʾakhkhara l-barīdu wa-haṭala l-maṭaru wa-ntaha l-ḥibr.',
      'The post was late, it rained and I ran out of ink.'
    ),
    path(
      2,
      'trade',
      line(
        'مَا السَّبَبُ الَّذِي لَمْ تَذْكُرْهُ؟',
        'Mā s-sababu lladhī lam tadhkurh?',
        'What’s the reason you left out?'
      ),
      line(
        'لَمْ أَفْهَمِ السُّؤَالَ الْأَخِيرَ.',
        'Lam afhami s-suʾāla l-akhīr.',
        'I didn’t understand the last question.'
      ),
      line(
        'أَحْتَاجُ إِلَى وَقْتٍ لِفَهْمِ السُّؤَالِ الْأَخِيرِ.',
        'Aḥtāju ilā waqtin li-fahmi s-suʾāli l-akhīr.',
        'I need time to understand the last question.'
      ),
      line(
        'هَذَا هُوَ السَّبَبُ الْحَقِيقِيُّ.',
        'Hādhā huwa s-sababu l-ḥaqīqī.',
        'That’s the real reason.'
      ),
      'Idris washes the ink off his cuff. He keeps the question number in the letter.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يُمْكِنُهُ أَنْ يَشْرَحَ لَكَ السُّؤَالَ؟',
        'Man yumkinuhu an yashraḥa laka s-suʾāl?',
        'Who could explain the question to you?'
      ),
      line(
        'مُعَلِّمِي، إِنْ وَجَدَ وَقْتًا غَدًا.',
        'Muʿallimī, in wajada waqtan ghadan.',
        'My teacher, if he has time tomorrow.'
      ),
      line(
        'هَلْ تَشْرَحُ لِي السُّؤَالَ غَدًا قَبْلَ التَّسْلِيمِ؟',
        'Hal tashraḥu lī s-suʾāla ghadan qabla t-taslīm?',
        'Could you explain the question tomorrow before I hand it in?'
      ),
      line('سَأُحْضِرُ دَفْتَرِي مَعِي.', 'Sa-uḥḍiru daftarī maʿī.', 'I’ll bring my notebook.'),
      'A small paper tab marks the last page. Idris practises asking his question aloud.'
    ),
    again(
      24,
      4,
      'A new pupil has a question about the library rules. Help him find someone who can explain them.',
      line('لِمَنْ أَتَوَجَّهُ؟', 'Li-man atawajjah?', 'Who should I turn to?'),
      1,
      'The question about a person will help the pupil choose whom to approach.'
    ),
    [
      line('أَشْكُرُكَ عَلَى صَبْرِكَ.', 'Ashkuruka ʿalā ṣabrik.', 'Thank you for your patience.'),
      line(
        'أَتَمَنَّى أَنْ تُعْطِيَنِي يَوْمًا آخَرَ.',
        'Atamannā an tuʿṭiyanī yawman ākhar.',
        'I hope you’ll give me one more day.'
      ),
    ]
  ),
  request(
    'SCR-LIB-02',
    'Library',
    24,
    'book',
    'mulahaza',
    0,
    'More than praise',
    'Khalaf',
    'His son’s teacher writes “Excellent” every week. Khalaf has brought the latest page to see if you can find what his son still needs to practise.',
    line(
      'أُحِبُّ أَنْ يُشَجِّعَهُ الْمُعَلِّمُ، وَلَكِنْ كَيْفَ أُسَاعِدُهُ فِي الْبَيْتِ؟',
      'Uḥibbu an yushajjiʿahu l-muʿallimu, wa-lākin kayfa usāʿiduhu fi l-bayt?',
      'I like the teacher encouraging him, but how do I help him at home?'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الْمُهَارَةُ الَّتِي يُرِيدُ تَحْسِينَهَا؟',
        'Mā l-mahāratu llatī yurīdu taḥsīnahā?',
        'Which skill would he like to improve?'
      ),
      line(
        'كِتَابَةُ الْهَمْزَةِ. يَسْأَلُنِي عَنْهَا دَائِمًا.',
        'Kitābatu l-hamza. Yasʾalunī ʿanhā dāʾiman.',
        'Writing the hamza. He always asks me about it.'
      ),
      line(
        'هَلْ تَدُلُّنَا عَلَى تَمْرِينٍ لِكِتَابَةِ الْهَمْزَةِ؟',
        'Hal tadullunā ʿalā tamrīnin li-kitābati l-hamza?',
        'Could you suggest an exercise for writing the hamza?'
      ),
      line(
        'سَيَفْرَحُ لِأَنَّنِي تَذَكَّرْتُ سُؤَالَهُ.',
        'Sayafraḥu li-annanī tadhakkartu suʾālah.',
        'He’ll be pleased I remembered his question.'
      ),
      'Khalaf leaves a practice page for his son. The first word on it is the word for question.'
    ),
    path(
      3,
      'share',
      line(
        'مَا الَّذِي يُفِيدُكَ مَعَ الثَّنَاءِ؟',
        'Mā lladhī yufīduka maʿa th-thanāʾ?',
        'What would help you alongside the praise?'
      ),
      line(
        'مِثَالٌ وَاحِدٌ لِمَا نَحْتَاجُ إِلَى تَحْسِينِهِ.',
        'Mithālun wāḥidun li-mā naḥtāju ilā taḥsīnih.',
        'One example of what we need to improve.'
      ),
      line(
        'نَرْجُو مِثَالًا وَاحِدًا مَعَ التَّشْجِيعِ.',
        'Narjū mithālan wāḥidan maʿa t-tashjīʿ.',
        'We’d welcome one example with the encouragement.'
      ),
      line(
        'يَكْفِي سَطْرٌ فِي الْهَامِشِ.',
        'Yakfī saṭrun fi l-hāmish.',
        'One line in the margin will do.'
      ),
      'Two headings appear on next week’s page. The boy reads what went well and circles the thing to try next.'
    ),
    again(
      23,
      2,
      'A scribe wants a penmanship lesson for his apprentice. Ask which skill the apprentice is working on.',
      line(
        'يُرِيدُ تِلْمِيذِي دَرْسًا خَاصًّا.',
        'Yurīdu tilmīdhī darsan khāṣṣan.',
        'My pupil would like an individual lesson.'
      ),
      0,
      'An exercise can be chosen once the skill is clear.'
    ),
    [
      line(
        'أُقَدِّرُ تَشْجِيعَكَ لِابْنِي.',
        'Uqaddiru tashjīʿaka li-bnī.',
        'I appreciate your encouragement of my son.'
      ),
      line(
        'سَنَتَدَرَّبُ مَعًا فِي الْبَيْتِ.',
        'Sanatadarrabu maʿan fi l-bayt.',
        'We’ll practise together at home.'
      ),
    ]
  ),
  request(
    'SCR-LIB-03',
    'Library',
    25,
    'book',
    'palaceChanceryExpression',
    0,
    'An honest congratulations',
    'Ruqayya',
    'Ruqayya and a colleague spent years disagreeing over a word. His newly published example has settled it. She wants her congratulations to sound as glad as she feels.',
    line(
      'أُهَنِّئُهُ مِنْ قَلْبِي، وَلَكِنَّهُ يَعْرِفُ كَمْ خَالَفْتُهُ.',
      'Uhanniʾuhu min qalbī, wa-lākinnahu yaʿrifu kam khālaftuh.',
      'I’m congratulating him sincerely, but he knows how often I disagreed with him.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي أَقْنَعَكِ فِي كِتَابِهِ؟',
        'Mā lladhī aqnaʿaki fī kitābih?',
        'What convinced you in his book?'
      ),
      line(
        'مِثَالٌ وَاحِدٌ فِي الصَّفْحَةِ الْأُولَى.',
        'Mithālun wāḥidun fi ṣ-ṣafḥati l-ūlā.',
        'One example on the very first page.'
      ),
      line(
        'أَقْنَعَنِي مِثَالُكَ فِي الصَّفْحَةِ الْأُولَى.',
        'Aqnaʿanī mithāluka fi ṣ-ṣafḥati l-ūlā.',
        'Your example on the first page convinced me.'
      ),
      line(
        'سَأَقْتَبِسُ سَطْرًا مِنْهُ.',
        'Sa-aqtabisu saṭran minh.',
        'I’ll quote a line from it.'
      ),
      'Ruqayya marks the exact passage and copies the page number beneath her note.'
    ),
    path(
      3,
      'share',
      line(
        'لِمَنْ قَرَأْتِ الْمِثَالَ؟',
        'Li-man qaraʾti l-mithāl?',
        'Who did you read the example to?'
      ),
      line(
        'لِطُلَّابِي هَذَا الصَّبَاحَ.',
        'Li-ṭullābī hādha ṣ-ṣabāḥ.',
        'My students this morning.'
      ),
      line(
        'شَرَحْتُ لِطُلَّابِي هَذَا الصَّبَاحَ مَا تَعَلَّمْتُهُ مِنْكَ.',
        'Sharaḥtu li-ṭullābī hādha ṣ-ṣabāḥa mā taʿallamtuhu mink.',
        'This morning I explained to my students what I learnt from you.'
      ),
      line(
        'هَذِهِ أَصْدَقُ تَهْنِئَةٍ.',
        'Hādhihi aṣdaqu tahniʾa.',
        'That’s the most sincere congratulations.'
      ),
      'She sends a copy of today’s class exercise along with the letter.'
    ),
    again(
      24,
      1,
      'A teacher is collecting examples shared with different audiences. Ask a woman who heard her reading.',
      line(
        'قَرَأْتُ الْمِثَالَ بِصَوْتٍ عَالٍ.',
        'Qaraʾtu l-mithāla bi-ṣawtin ʿāl.',
        'I read the example aloud.'
      ),
      1,
      'The question beginning “to whom” identifies her listeners.'
    ),
    [
      line(
        'أُهَنِّئُكَ عَلَى كِتَابِكَ.',
        'Uhanniʾuka ʿalā kitābik.',
        'Congratulations on your book.'
      ),
      line('سُرِرْتُ بِاكْتِشَافِكَ.', 'Surirtu bi-ktishāfik.', 'I’m delighted by your discovery.'),
    ]
  ),
  request(
    'SCR-LIB-04',
    'Library',
    22,
    'book',
    'muallif',
    0,
    'A letter kept in a book',
    'Ahlam',
    'Ahlam knows the writer died centuries ago. She still wants a polite thank-you on a loose sheet to keep inside the book.',
    line(
      'أَعْلَمُ أَنَّ الْمُؤَلِّفَ مَاتَ مُنْذُ قُرُونٍ. أُرِيدُ أَنْ أَشْكُرَهُ عَلَى هَذَا الْفَصْلِ.',
      'Aʿlamu anna l-muʾallifa māta mundhu qurūn. Urīdu an ashkurahu ʿalā hādha l-faṣl.',
      'I know the author died centuries ago. I want to thank him for this chapter.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا تَعَلَّمْتِ مِنَ الْفَصْلِ؟',
        'Mādhā taʿallamti mina l-faṣl?',
        'What did you learn from the chapter?'
      ),
      line(
        'تَعَلَّمْتُ أَنْ أَقْرَأَ السَّطْرَ مَرَّتَيْنِ.',
        'Taʿallamtu an aqraʾa s-saṭra marratayn.',
        'I learnt to read a line twice.'
      ),
      line(
        'شُكْرًا لَكَ عَلَى دَرْسِ الصَّبْرِ.',
        'Shukran laka ʿalā darsi ṣ-ṣabr.',
        'Thank you for the lesson in patience.'
      ),
      line(
        'سَأَقْرَأُ رِسَالَتِي مَرَّتَيْنِ أَيْضًا.',
        'Sa-aqraʾu risālatī marratayni ayḍan.',
        'I’ll read my letter twice too.'
      ),
      'Ahlam reads the line again and slips the page into her own copy.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَكْتُبُ إِلَى مَنْ يَقْرَأُ بَعْدَكِ؟',
        'Hal naktubu ilā man yaqraʾu baʿdak?',
        'Shall we write to the person who reads after you?'
      ),
      line(
        'نَعَمْ، لِيَعْرِفَ سَبَبَ شُكْرِي.',
        'Naʿam, li-yaʿrifa sababa shukrī.',
        'Yes, so they know why I’m grateful.'
      ),
      line(
        'أَشْكُرُ الْمُؤَلِّفَ عَلَى هَذَا الْفَصْلِ.',
        'Ashkuru l-muʾallifa ʿalā hādha l-faṣl.',
        'I thank the author for this chapter.'
      ),
      line(
        'سَأُعِيرُ الْكِتَابَ لِأُخْتِي غَدًا.',
        'Sa-uʿīru l-kitāba li-ukhtī ghadan.',
        'I’ll lend the book to my sister tomorrow.'
      ),
      'The binder folds the note into a bookmark. Ahlam’s sister will find it at the start of the chapter.'
    ),
    again(
      21,
      4,
      'A binder wants a reader to introduce an annotated copy to the next person. Suggest a note.',
      line(
        'لَعَلَّ الْقَارِئَ التَّالِي يَحْتَاجُ إِلَى شَرْحٍ.',
        'Laʿalla l-qāriʾa t-tāliya yaḥtāju ilā sharḥ.',
        'The next reader may need an explanation.'
      ),
      1,
      'The question about the next reader passes knowledge on.'
    ),
    [
      line(
        'سَأَعُودُ إِلَى هَذِهِ الصَّفْحَةِ.',
        'Sa-aʿūdu ilā hādhihi ṣ-ṣafḥa.',
        'I’ll come back to this page.'
      ),
      line('كَتَبْتُهَا امْتِنَانًا.', 'Katabtuhā imtinānan.', 'I wrote it in gratitude.'),
    ]
  ),
  request(
    'SCR-LIB-05',
    'Library',
    23,
    'letter',
    'palaceAudienceExperience',
    0,
    'The missing skill',
    'Tariq',
    'Tariq applies for a library job. He has listed the years of his schooling and forgotten the year he spent turning loose letters into a catalogue for his village.',
    line(
      'لَيْسَ لَدَيَّ خِبْرَةٌ فِي مَكْتَبَةٍ. هَلْ أَتْرُكُ هَذَا السَّطْرَ فَارِغًا؟',
      'Laysa ladayya khibratun fī maktaba. Hal atruku hādha s-saṭra fārighan?',
      'I haven’t worked in a library. Should I leave this line blank?'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا فَعَلْتَ بِرَسَائِلِ الْقَرْيَةِ؟',
        'Mādhā faʿalta bi-rasāʾili l-qarya?',
        'What did you do with the village letters?'
      ),
      line(
        'رَتَّبْتُهَا حَسَبَ السَّنَةِ وَالْمَوْضُوعِ.',
        'Rattabtuhā ḥasaba s-sanati wa-l-mawḍūʿ.',
        'I sorted them by year and subject.'
      ),
      line(
        'رَتَّبْتُ رَسَائِلَ الْقَرْيَةِ وَوَضَعْتُ لَهَا فِهْرِسًا.',
        'Rattabtu rasāʾila l-qaryati wa-waḍaʿtu lahā fihrisan.',
        'I sorted the village letters and made an index for them.'
      ),
      line(
        'هَذَا أَحَبُّ عَمَلٍ إِلَيَّ.',
        'Hādhā aḥabbu ʿamalin ilayy.',
        'That’s my favourite work.'
      ),
      'A description of the index replaces the blank line. The original letters stay in the village.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَسْتَطِيعُ إِعْدَادَ نَمُوذَجٍ؟',
        'Hal tastaṭīʿu iʿdāda namūdhaj?',
        'Can you prepare a sample?'
      ),
      line(
        'نَعَمْ، مِنْ دُونِ ذِكْرِ أَسْمَاءِ النَّاسِ.',
        'Naʿam, min dūni dhikri asmāʾi n-nās.',
        'Yes, without naming anyone.'
      ),
      line(
        'أُرْفِقُ نَمُوذَجًا مِنْ عَمَلِي.',
        'Urfiqu namūdhajan min ʿamalī.',
        'I enclose a sample of my work.'
      ),
      line(
        'سَأَخْتَارُ صَفْحَةَ الْمَوْضُوعَاتِ.',
        'Sa-akhtāru ṣafḥata l-mawḍūʿāt.',
        'I’ll choose the subject page.'
      ),
      'The archivist copies a page of headings. Nobody’s private letters leave the drawer.'
    ),
    again(
      26,
      4,
      'An archivist is considering a new filing system. Ask for a sample before making a decision.',
      line('أُرِيدُ أَنْ أَرَى مِثَالًا.', 'Urīdu an arā mithālan.', 'I’d like to see an example.'),
      1,
      'A sample makes the idea easy to judge.'
    ),
    [
      line(
        'أَتَطَلَّعُ إِلَى لِقَائِكُمْ.',
        'Ataṭallaʿu ilā liqāʾikum.',
        'I look forward to meeting you.'
      ),
      line(
        'أَشْكُرُكُمْ عَلَى قِرَاءَةِ طَلَبِي.',
        'Ashkurukum ʿalā qirāʾati ṭalabī.',
        'Thank you for reading my application.'
      ),
    ]
  ),
  request(
    'SCR-LIB-06',
    'Library',
    26,
    'book',
    'nuskha',
    0,
    'A stain like a boat',
    'Wafa',
    'There is an original map, a copy and a copy of that copy. Wafa wants a new copy of the one with the stain near the river. The clerk holds up two stained maps.',
    line(
      'لَا أُرِيدُ الْأَصْلَ. أُرِيدُ نُسْخَةً مِنَ النُّسْخَةِ الَّتِي عَرَفْتُهَا صَغِيرَةً.',
      'Lā urīdu l-aṣl. Urīdu nuskhatan mina n-nuskhati llatī ʿaraftuhā ṣaghīra.',
      'I don’t want the original. I want a copy of the one I knew as a child.'
    ),
    path(
      4,
      'trade',
      line(
        'أَيْنَ وَقَعَتِ الْبُقْعَةُ بِالضَّبْطِ؟',
        'Ayna waqaʿati l-buqʿatu bi-ḍ-ḍabṭ?',
        'Where exactly is the stain?'
      ),
      line(
        'عَلَى الضِّفَّةِ الْيُمْنَى تَحْتَ الْجِسْرِ.',
        'ʿAla ḍ-ḍiffati l-yumnā taḥta l-jisr.',
        'On the right bank below the bridge.'
      ),
      line(
        'أَطْلُبُ نُسْخَةَ الْخَرِيطَةِ ذَاتَ الْبُقْعَةِ تَحْتَ الْجِسْرِ.',
        'Aṭlubu nuskhata l-kharīṭati dhāta l-buqʿati taḥta l-jisr.',
        'I request the copy of the map with the stain below the bridge.'
      ),
      line(
        'هُنَاكَ كُنْتُ أَبْدَأُ رِحْلَتِي.',
        'Hunāka kuntu abdaʾu riḥlatī.',
        'That’s where I used to start my journey.'
      ),
      'The keeper puts a paper arrow beside the bridge. Wafa recognises the starting point at once.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا تُشْبِهُ الْبُقْعَةُ؟',
        'Mādhā tushbihu l-buqʿa?',
        'What does the stain look like?'
      ),
      line(
        'قَارِبًا صَغِيرًا لَهُ شِرَاعٌ.',
        'Qāriban ṣaghīran lahu shirāʿ.',
        'A small boat with a sail.'
      ),
      line(
        'أُرِيدُ الْخَرِيطَةَ الَّتِي تُشْبِهُ بُقْعَتُهَا قَارِبًا.',
        'Urīdu l-kharīṭata llatī tushbihu buqʿatuhā qāriban.',
        'I want the map whose stain looks like a boat.'
      ),
      line(
        'كُنْتُ أَظُنُّهُ قَارِبًا حَقًّا.',
        'Kuntu aẓunnuhu qāriban ḥaqqan.',
        'I used to think it really was a boat.'
      ),
      'The illustrator copies a small outline of the stain onto the order slip. The second mark looks like a circle.'
    ),
    again(
      27,
      2,
      'An illustrator wants to copy an ink mark’s outline. Ask about its shape.',
      line('هَلْ أَرْسُمُ دَائِرَةً؟', 'Hal arsumu dāʾira?', 'Shall I draw a circle?'),
      1,
      'Ask what the shape resembles.'
    ),
    [
      line('أَرْجُو إِبْقَاءَ الْبُقْعَةِ.', 'Arjū ibqāʾa l-buqʿa.', 'Please keep the stain.'),
      line(
        'هَذِهِ خَرِيطَةُ طُفُولَتِي.',
        'Hādhihi kharīṭatu ṭufūlatī.',
        'This is the map of my childhood.'
      ),
    ]
  ),
  request(
    'SCR-LIB-07',
    'Library',
    33,
    'letter',
    'iada',
    0,
    'A letter already opened',
    'Nabil',
    'Nabil wrote in anger. The letter has been delivered, and its reader has opened it. His hand is still out for the envelope.',
    line(
      'هَلْ أَسْتَطِيعُ أَنْ أَسْتَرِدَّ الرِّسَالَةَ؟ لَمْ أَعُدْ أَعْنِي مَا كَتَبْتُ.',
      'Hal astaṭīʿu an astaridda r-risāla? Lam aʿud aʿnī mā katabt.',
      'Can I get the letter back? I no longer mean what I wrote.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا تُرِيدُ أَنْ تَسْحَبَ مِنْ كَلَامِكَ؟',
        'Mādhā turīdu an tasḥaba min kalāmik?',
        'Which of your words would you like to take back?'
      ),
      line(
        'الْجُمْلَةَ الْأَخِيرَةَ. لَمْ أَكُنْ مُنْصِفًا.',
        'Al-jumlata l-akhīra. Lam akun munṣifan.',
        'The last sentence. I wasn’t fair.'
      ),
      line(
        'أَسْحَبُ جُمْلَتِي الْأَخِيرَةَ وَأَعْتَذِرُ عَنْهَا.',
        'Asḥabu jumlatī l-akhīrata wa-aʿtadhiru ʿanhā.',
        'I take back my last sentence and apologise for it.'
      ),
      line(
        'أَرْسِلْ هَذِهِ بَدَلًا مِنْ طَلَبِ الْإِعَادَةِ.',
        'Arsil hādhihi badalan min ṭalabi l-iʿāda.',
        'Send this instead of asking for the letter back.'
      ),
      'The second envelope carries the retraction. Nabil keeps his first draft to remind him where he went too far.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَطْلُبُ مِنْهُ لِقَاءً؟',
        'Hal taṭlubu minhu liqāʾan?',
        'Will you ask him for a meeting?'
      ),
      line(
        'نَعَمْ، إِنْ أَرَادَ أَنْ يَسْمَعَنِي.',
        'Naʿam, in arāda an yasmaʿanī.',
        'Yes, if he wants to hear me.'
      ),
      line(
        'أَعْتَذِرُ عَنْ كَلَامِي، فَهَلْ نَلْتَقِي؟',
        'Aʿtadhiru ʿan kalāmī, fa-hal naltaqī?',
        'I’m sorry for my words. Could we meet?'
      ),
      line('سَأَنْتَظِرُ جَوَابَهُ.', 'Sa-antaẓiru jawābah.', 'I’ll wait for his answer.'),
      'The steward puts two cups aside. No meeting goes on the calendar until both people agree.'
    ),
    again(
      38,
      4,
      'A steward is helping two neighbours talk through a misunderstanding. Suggest asking for a meeting.',
      line(
        'يَصْعُبُ الشَّرْحُ فِي رِسَالَةٍ.',
        'Yaṣʿubu sh-sharḥu fī risāla.',
        'It’s hard to explain in a letter.'
      ),
      1,
      'Asking for a meeting lets the other person decide.'
    ),
    [
      line('لَمْ أُنْصِفْكَ.', 'Lam unṣifk.', 'I wasn’t fair to you.'),
      line(
        'خُذْ مَا تَحْتَاجُ إِلَيْهِ مِنْ وَقْتٍ.',
        'Khudh mā taḥtāju ilayhi min waqt.',
        'Take all the time you need.'
      ),
    ]
  ),
  request(
    'SCR-LIB-08',
    'Library',
    23,
    'letter',
    'shahid',
    0,
    'One afternoon of evidence',
    'Ayman',
    'Ayman wants you to say you have known him for years. You met at noon. Since then you have watched him return a purse and sort a difficult set of records.',
    line(
      'اُكْتُبْ أَنَّكَ تَعْرِفُنِي مُنْذُ سَنَوَاتٍ. أَلَا تَثِقُ بِي؟',
      'Uktub annaka taʿrifunī mundhu sanawāt. A-lā tathiqu bī?',
      'Write that you’ve known me for years. Don’t you trust me?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ أَذْكُرُ مَا شَهِدْتُهُ الْيَوْمَ؟',
        'Hal adhkuru mā shahidtuhu l-yawm?',
        'Shall I mention what I saw today?'
      ),
      line(
        'أَتَعْنِي حِينَ أَعَدْتُ الْكِيسَ إِلَى صَاحِبِهِ؟',
        'A-taʿnī ḥīna aʿadtu l-kīsa ilā ṣāḥibih?',
        'Do you mean when I returned the purse to its owner?'
      ),
      line(
        'رَأَيْتُ أَيْمَنَ يُعِيدُ الْكِيسَ إِلَى صَاحِبِهِ.',
        'Raʾaytu Aymana yuʿīdu l-kīsa ilā ṣāḥibih.',
        'I saw Ayman return the purse to its owner.'
      ),
      line(
        'هَذَا أَفْضَلُ مِنْ عِبَارَةٍ عَامَّةٍ.',
        'Hādhā afḍalu min ʿibāratin ʿāmma.',
        'That’s better than a general phrase.'
      ),
      'The reference contains one specific act of honesty and today’s date.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تُرِيدُ وَصْفًا لِعَمَلِكَ؟',
        'Hal turīdu waṣfan li-ʿamalik?',
        'Would you like a description of your work?'
      ),
      line(
        'نَعَمْ، شَاهَدْتَنِي وَأَنَا أُرَتِّبُ السِّجِلَّاتِ.',
        'Naʿam, shāhadtanī wa-anā urattibu s-sijillāt.',
        'Yes, you saw me sorting the records.'
      ),
      line(
        'شَاهَدْتُ أَيْمَنَ يُرَتِّبُ السِّجِلَّاتِ بِدِقَّةٍ.',
        'Shāhadtu Aymana yurattibu s-sijillāti bi-diqqa.',
        'I watched Ayman sort the records carefully.'
      ),
      line(
        'يُمْكِنُ لِلْأَمِينِ أَنْ يَشْهَدَ بِذَلِكَ أَيْضًا.',
        'Yumkinu li-l-amīni an yashhada bi-dhālika ayḍan.',
        'The keeper can confirm that too.'
      ),
      'The archivist signs beside a dated example of the filing work. There’s no claim about earlier years.'
    ),
    again(
      26,
      2,
      'An archivist is helping a student present his skills. Offer a written account of the work.',
      line(
        'أُرِيدُ شَيْئًا يَصِفُ مَهَارَتِي.',
        'Urīdu shayʾan yaṣifu mahāratī.',
        'I’d like something that describes my skill.'
      ),
      1,
      'A description can show what the student can do.'
    ),
    [
      line('تَعَارَفْنَا الْيَوْمَ.', 'Taʿārafnā l-yawm.', 'We met today.'),
      line('أَشْهَدُ بِمَا رَأَيْتُ.', 'Ashhadu bi-mā raʾayt.', 'I attest to what I saw.'),
    ]
  ),
  request(
    'SCR-LIB-09',
    'Library',
    23,
    'letter',
    'layl',
    0,
    'Nine messages on one sheet',
    'Bashir',
    'The night watch pooled their last sheet of paper for letters home. Nine men all want to say they are well. All nine would like warm socks.',
    line(
      'عِنْدِي وَرَقَةٌ وَاحِدَةٌ وَتِسْعُ رَسَائِلَ قَصِيرَةٍ.',
      'ʿIndī waraqatun wāḥidatun wa-tisʿu rasāʾila qaṣīra.',
      'I have one sheet and nine short messages.'
    ),
    path(
      2,
      'trade',
      line(
        'مَا الْجُمْلَةُ الَّتِي يَشْتَرِكُ فِيهَا الْجَمِيعُ؟',
        'Mā l-jumlatu llatī yashtariku fīha l-jamīʿ?',
        'Which sentence do they all have in common?'
      ),
      line(
        'نَحْنُ بِخَيْرٍ وَلَكِنَّ اللَّيْلَ بَارِدٌ.',
        'Naḥnu bi-khayrin wa-lākinna l-layla bārid.',
        'We’re well but the night is cold.'
      ),
      line(
        'نَحْنُ جَمِيعًا بِخَيْرٍ وَنَحْتَاجُ إِلَى جَوَارِبَ.',
        'Naḥnu jamīʿan bi-khayrin wa-naḥtāju ilā jawārib.',
        'We’re all well and need socks.'
      ),
      line(
        'تَحْتَ هَذَا السَّطْرِ مَكَانٌ لِأَسْمَائِنَا.',
        'Taḥta hādha s-saṭri makānun li-asmāʾinā.',
        'There’s room for our names under this line.'
      ),
      'Nine men sign below the shared message. The courier reads it to each family.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نُقَسِّمُ الْوَرَقَةَ إِلَى تِسْعَةِ أَجْزَاءٍ؟',
        'Hal nuqassimu l-waraqata ilā tisʿati ajzāʾ?',
        'Shall we divide the sheet into nine pieces?'
      ),
      line(
        'نَعَمْ، لِيَكْتُبَ كُلُّ وَاحِدٍ لِأَهْلِهِ.',
        'Naʿam, li-yaktuba kullu wāḥidin li-ahlih.',
        'Yes, so everyone can write to their own family.'
      ),
      line(
        'أَنَا بِخَيْرٍ، أَرْسِلُوا لِي جَوْرَبَيْنِ.',
        'Anā bi-khayrin, arsilū lī jawrabayn.',
        'I’m well. Send me a pair of socks.'
      ),
      line(
        'سَأَكْتُبُ بِخَطٍّ صَغِيرٍ.',
        'Sa-aktubu bi-khaṭṭin ṣaghīr.',
        'I’ll write in small letters.'
      ),
      'The courier bundles the slips in a strip of cloth. Each family gets a separate note.'
    ),
    again(
      33,
      4,
      'A courier has a bundle of similar notices. Ask which line stays the same.',
      line(
        'تَتَشَابَهُ الرَّسَائِلُ فِي سَطْرٍ وَاحِدٍ.',
        'Tatashābahu r-rasāʾilu fī saṭrin wāḥid.',
        'The messages have one line in common.'
      ),
      0,
      'Find the shared sentence before copying the rest.'
    ),
    [
      line(
        'سَلَامٌ لِأَهْلِ الْبَيْتِ.',
        'Salāmun li-ahli l-bayt.',
        'Greetings to everyone at home.'
      ),
      line('اللَّيْلُ هَادِئٌ هُنَا.', 'Al-laylu hādiʾun hunā.', 'The night is quiet here.'),
    ]
  ),
  request(
    'SCR-LIB-10',
    'Library',
    25,
    'book',
    'diqqa',
    0,
    'A fair question for five experts',
    'Nasma',
    'Nasma needs five opinions on a damaged page. The first expert described the paper, the second the ink. Her question simply said “How old is it?”',
    line(
      'أَسْأَلُ سُؤَالًا وَاحِدًا فَأَحْصُلُ عَلَى أَجْوِبَةٍ عَنْ أَشْيَاءَ مُخْتَلِفَةٍ.',
      'Asʾalu suʾālan wāḥidan fa-aḥṣulu ʿalā ajwibatin ʿan ashyāʾa mukhtalifa.',
      'I ask one question and get answers about different things.'
    ),
    path(
      2,
      'trade',
      line(
        'إِلَى أَيِّ شَيْءٍ يَعُودُ الضَّمِيرُ؟',
        'Ilā ayyi shayʾin yaʿūdu ḍ-ḍamīr?',
        'What does the pronoun refer to?'
      ),
      line('إِلَى الْوَرَقِ نَفْسِهِ.', 'Ila l-waraqi nafsih.', 'The paper itself.'),
      line(
        'مَا الْعُمْرُ التَّقْرِيبِيُّ لِهَذَا الْوَرَقِ؟',
        'Mā l-ʿumru t-taqrībiyyu li-hādha l-waraq?',
        'Roughly how old is this paper?'
      ),
      line(
        'لَنْ يَخْتَلِطَ الْوَرَقُ بِالْحِبْرِ الْآنَ.',
        'Lan yakhtaliṭa l-waraqu bi-l-ḥibri l-ān.',
        'Nobody will confuse paper with ink now.'
      ),
      'Nasma copies the same noun onto every slip. All five experts will date the paper.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نُرْفِقُ صُورَةً مُحَدَّدَةً؟',
        'Hal nurfiqu ṣūratan muḥaddada?',
        'Shall we include a specific picture?'
      ),
      line(
        'نَعَمْ، صُورَةَ طَرَفِ الْوَرَقَةِ الْخَالِي مِنَ الْحِبْرِ.',
        'Naʿam, ṣūrata ṭarafi l-waraqati l-khālī mina l-ḥibr.',
        'Yes, a picture of the edge of the sheet without ink.'
      ),
      line(
        'مَا عُمْرُ الْوَرَقِ الظَّاهِرِ فِي الصُّورَةِ؟',
        'Mā ʿumru l-waraqi ẓ-ẓāhiri fi ṣ-ṣūra?',
        'How old is the paper shown in the picture?'
      ),
      line(
        'سَأُرْسِلُ الصُّورَةَ نَفْسَهَا لِلْخَمْسَةِ.',
        'Sa-ursilu ṣ-ṣūrata nafsahā li-l-khamsa.',
        'I’ll send the same picture to all five.'
      ),
      'The illustrator frames the unmarked edge. Each expert receives the identical detail.'
    ),
    again(
      27,
      7,
      'An illustrator has a choice of three sketches for an application. Ask if one specific image should go with it.',
      line(
        'أَمَامِي ثَلَاثُ صُوَرٍ.',
        'Amāmī thalāthu ṣuwar.',
        'I have three pictures in front of me.'
      ),
      1,
      'A question about the attachment settles which image to enclose.'
    ),
    [
      line('أَرْجُو ذِكْرَ السَّبَبِ.', 'Arjū dhikra s-sabab.', 'Please give your reason.'),
      line(
        'يَكْفِينِي تَقْدِيرٌ تَقْرِيبِيٌّ.',
        'Yakfīnī taqdīrun taqrībī.',
        'An estimate will do.'
      ),
    ]
  ),
  request(
    'SCR-LIB-11',
    'Library',
    23,
    'letter',
    'wasf',
    0,
    'The ear in the notice',
    'Sawsan',
    'Sawsan’s lost dog is loyal, curious and fond of naps. Three of the neighbours could put that description on their own front doors. The notice needs something a passer-by can see.',
    line(
      'يَنْتَظِرُنِي كَلْبِي أَمَامَ الْمَكْتَبَةِ كُلَّ يَوْمٍ. لَمْ أَجِدْهُ الْيَوْمَ.',
      'Yantaẓirunī kalbī amāma l-maktabati kulla yawm. Lam ajidhu l-yawm.',
      'My dog waits for me outside the library every day. I couldn’t find him today.'
    ),
    path(
      2,
      'trade',
      line(
        'كَيْفَ نَصِفُ أُذُنَيْهِ؟',
        'Kayfa naṣifu udhunayh?',
        'How shall we describe his ears?'
      ),
      line(
        'إِحْدَاهُمَا بَيْضَاءُ وَالْأُخْرَى سَوْدَاءُ.',
        'Iḥdāhumā bayḍāʾu wa-l-ukhrā sawdāʾ.',
        'One is white and the other is black.'
      ),
      line(
        'لَهُ أُذُنٌ بَيْضَاءُ وَأُذُنٌ سَوْدَاءُ.',
        'Lahu udhunun bayḍāʾu wa-udhunun sawdāʾ.',
        'He has one white ear and one black ear.'
      ),
      line(
        'الْيُمْنَى هِيَ الْبَيْضَاءُ.',
        'Al-yumnā hiya l-bayḍāʾ.',
        'The right one is the white one.'
      ),
      'Sawsan adds “right” over the word “white”. The new notice goes up beside the door.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ فِي عُنُقِهِ عَلَامَةٌ؟',
        'Hal fī ʿunuqihi ʿalāma?',
        'Is there a distinguishing mark on his neck?'
      ),
      line(
        'فِي عُنُقِهِ طَوْقٌ أَزْرَقُ عَلَيْهِ اسْمُهُ.',
        'Fī ʿunuqihi ṭawqun azraqu ʿalayhi smuh.',
        'He has a blue collar with his name on it.'
      ),
      line('فِي عُنُقِهِ طَوْقٌ أَزْرَقُ.', 'Fī ʿunuqihi ṭawqun azraq.', 'He wears a blue collar.'),
      line(
        'سَأَصِفُ لَهُمْ أُذُنَيْهِ أَيْضًا.',
        'Sa-aṣifu lahum udhunayhi ayḍan.',
        'I’ll also describe his ears to them.'
      ),
      'The librarian ties a blue thread to the notice. A visitor asks if the dog also has a white ear.'
    ),
    again(
      22,
      4,
      'A librarian is comparing two reports about a dog. Ask about a collar.',
      line('هَلْ لَهُ طَوْقٌ؟', 'Hal lahu ṭawq?', 'Does he have a collar?'),
      1,
      'The neck is the place to look for a collar.'
    ),
    [
      line(
        'آخِرُ مَنْ رَآهُ كَانَ عِنْدَ الْبَابِ.',
        'Ākhiru man raʾāhu kāna ʿinda l-bāb.',
        'The last person to see him was at the door.'
      ),
      line(
        'أَرْجُو إِخْبَارَ أَمِينِ الْمَكْتَبَةِ.',
        'Arjū ikhbāra amīni l-maktaba.',
        'Please tell the librarian.'
      ),
    ]
  ),
  request(
    'SCR-LIB-12',
    'Library',
    23,
    'letter',
    'mustaqbal',
    0,
    'Open in ten years',
    'Rana',
    'Rana is eleven. She has brought an envelope marked “Open in ten years”. Today’s date is beneath it, in handwriting she thinks she will no longer recognise.',
    line(
      'أُرِيدُ أَنْ أَكْتُبَ إِلَى نَفْسِي حِينَ أَبْلُغُ الْحَادِيَةَ وَالْعِشْرِينَ.',
      'Urīdu an aktuba ilā nafsī ḥīna ablughu l-ḥādiyata wa-l-ʿishrīn.',
      'I want to write to myself at twenty-one.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا تُرِيدِينَ أَنْ تَتَذَكَّرِي؟',
        'Mādhā turīdīna an tatadhakkarī?',
        'What do you want to remember?'
      ),
      line(
        'أَنَّنِي قَرَأْتُ أَوَّلَ كِتَابٍ طَوِيلٍ الْيَوْمَ.',
        'Annanī qaraʾtu awwala kitābin ṭawīlin al-yawm.',
        'That I read my first long book today.'
      ),
      line(
        'أَنْهَيْتُ الْيَوْمَ أَوَّلَ كِتَابٍ طَوِيلٍ.',
        'Anhaytu l-yawma awwala kitābin ṭawīl.',
        'Today I finished my first long book.'
      ),
      line(
        'سَأَكْتُبُ عُنْوَانَهُ بِخَطِّي.',
        'Sa-aktubu ʿunwānahu bi-khaṭṭī.',
        'I’ll write its title in my own hand.'
      ),
      'The title takes up half the sheet. Rana folds it twice so it fits.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ لَدَيْكِ سُؤَالٌ لِنَفْسِكِ؟',
        'Hal ladayki suʾālun li-nafsik?',
        'Do you have a question for yourself?'
      ),
      line(
        'أَتُرَانِي أَعْمَلُ فِي مَكْتَبَةٍ؟',
        'A-turānī aʿmalu fī maktaba?',
        'I wonder if I’ll be working in a library.'
      ),
      line(
        'هَلْ صِرْتِ أَمِينَةَ مَكْتَبَةٍ يَا رَنَا؟',
        'Hal ṣirti amīnata maktabatin yā Ranā?',
        'Have you become a librarian, Rana?'
      ),
      line(
        'سَأَتْرُكُ مَكَانًا لِلْجَوَابِ.',
        'Sa-atruku makānan li-l-jawāb.',
        'I’ll leave room for the answer.'
      ),
      'The librarian finds a case for the envelope. Rana puts the key beside her favourite bookmark.'
    ),
    again(
      22,
      4,
      'A librarian is helping a girl write a diary entry about a trip. Ask what she wants to keep in mind.',
      line('رَأَيْتُ أَشْيَاءَ كَثِيرَةً.', 'Raʾaytu ashyāʾa kathīra.', 'I saw many things.'),
      0,
      'Remembering is the aim of the diary entry.'
    ),
    [
      line('مِنْ رَنَا الصَّغِيرَةِ.', 'Min Ranā ṣ-ṣaghīra.', 'From little Rana.'),
      line(
        'نَلْتَقِي بَعْدَ عَشْرِ سَنَوَاتٍ.',
        'Naltaqī baʿda ʿashri sanawāt.',
        'We’ll meet in ten years.'
      ),
    ]
  ),
];
