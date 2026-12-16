import { request, path, line, again } from './form.js';
export const coastPost = [
  request(
    'SCR-CST-01',
    'Coast',
    33,
    'letter',
    'taqsim',
    0,
    'The sailor’s three folds',
    'Hani',
    'One sheet must serve his mother, sister and brother. Hani has already made three folds. Each person needs to know which part to read.',
    line(
      'أُرِيدُ أَنْ يَجِدَ كُلُّ وَاحِدٍ مِنْهُمْ رِسَالَتَهُ.',
      'Urīdu an yajida kullu wāḥidin minhum risālatah.',
      'I want each of them to find their own letter.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَضَعُ اسْمًا فَوْقَ كُلِّ جُزْءٍ؟',
        'Hal naḍaʿu sman fawqa kulli juzʾ?',
        'Shall we put a name over each part?'
      ),
      line(
        'نَعَمْ، وَنَبْدَأُ بِأُمِّي.',
        'Naʿam, wa-nabdaʾu bi-ummī.',
        'Yes, starting with Mother.'
      ),
      line(
        'لِكُلِّ وَاحِدٍ رِسَالَةٌ تَحْتَ اسْمِهِ.',
        'Li-kulli wāḥidin risālatun taḥta smih.',
        'Each person has a letter under their name.'
      ),
      line(
        'سَأَكْتُبُ الْأَسْمَاءَ بِخَطٍّ كَبِيرٍ.',
        'Sa-aktubu l-asmāʾa bi-khaṭṭin kabīr.',
        'I’ll write the names in large letters.'
      ),
      'Three headings appear above the folds. His mother gets the first part.'
    ),
    path(
      3,
      'share',
      line('هَلْ نُرَقِّمُ الْأَجْزَاءَ؟', 'Hal nuraqqimu l-ajzāʾ?', 'Shall we number the parts?'),
      line(
        'الْأَوَّلُ لِأُمِّي وَالثَّانِي لِأُخْتِي وَالثَّالِثُ لِأَخِي.',
        'Al-awwalu li-ummī wa-th-thānī li-ukhtī wa-th-thālithu li-akhī.',
        'First for Mother, second for my sister and third for my brother.'
      ),
      line(
        'التَّرْتِيبُ أُمِّي ثُمَّ أُخْتِي ثُمَّ أَخِي.',
        'At-tartību ummī thumma ukhtī thumma akhī.',
        'The order is Mother, my sister, then my brother.'
      ),
      line(
        'سَأَضَعُ الْأَرْقَامَ عِنْدَ الطَّيَّاتِ.',
        'Sa-aḍaʿu l-arqāma ʿinda ṭ-ṭayyāt.',
        'I’ll put the numbers at the folds.'
      ),
      'The scribe gives each fold a number. Hani reads the order back.'
    ),
    again(
      23,
      4,
      'A scribe has several sections of an account to keep in order. Suggest numbering them.',
      line(
        'لَا أُرِيدُ أَنْ تَخْتَلِطَ الْأَجْزَاءُ.',
        'Lā urīdu an takhtaliṭa l-ajzāʾ.',
        'I don’t want the sections mixed up.'
      ),
      1,
      'Numbers preserve the reading order.'
    ),
    [
      line('سَلَامِي لَكُمْ جَمِيعًا.', 'Salāmī lakum jamīʿan.', 'My greetings to you all.'),
      line(
        'أَنْتَظِرُ ثَلَاثَ رَسَائِلَ.',
        'Antaẓiru thalātha rasāʾil.',
        'I’m waiting for three letters.'
      ),
    ]
  ),
  request(
    'SCR-CST-02',
    'Coast',
    33,
    'letter',
    'takhir',
    0,
    'Two more days in port',
    'Mays',
    'Mays expected to return in time for a builder’s visit. Fog has kept the ship in port. A neighbour can let the builder see the roof.',
    line(
      'تَأَخَّرْنَا بِسَبَبِ الضَّبَابِ. وَمَاذَا عَنِ السَّقْفِ؟',
      'Taʾakhkharnā bi-sababi ḍ-ḍabāb. Wa-mādhā ʿani s-saqf?',
      'We’re delayed by fog. What about the roof?'
    ),
    path(
      2,
      'trade',
      line('كَمْ يَوْمًا نَنْتَظِرُ؟', 'Kam yawman nantaẓir?', 'How many days do we wait?'),
      line('يَوْمَيْنِ عَلَى الْأَقَلِّ.', 'Yawmayni ʿala l-aqall.', 'At least two days.'),
      line(
        'أَخَّرَنَا الضَّبَابُ يَوْمَيْنِ عَلَى الْأَقَلِّ.',
        'Akhkharanā ḍ-ḍabābu yawmayni ʿala l-aqall.',
        'Fog has delayed us by at least two days.'
      ),
      line(
        'سَأَطْلُبُ تَأْجِيلَ زِيَارَةِ الْبَنَّاءِ.',
        'Sa-aṭlubu taʾjīla ziyārati l-bannāʾ.',
        'I’ll ask to move the builder’s visit.'
      ),
      'A second slip requests a later visit. The letter leaves the exact sailing day open.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَسْتَقْبِلُ الْبَنَّاءَ؟',
        'Man yastaqbilu l-bannāʾ?',
        'Who will meet the builder?'
      ),
      line('جَارَتِي تَسْتَطِيعُ ذَلِكَ.', 'Jāratī tastaṭīʿu dhālik.', 'My neighbour can.'),
      line(
        'دَعُوا جَارَتِي تُرِي الْبَنَّاءَ السَّقْفَ.',
        'Daʿū jāratī turī l-bannāʾa s-saqf.',
        'Let my neighbour show the builder the roof.'
      ),
      line(
        'سَأُضِيفُ سَبَبَ التَّأْخِيرِ وَمُدَّتَهُ.',
        'Sa-uḍīfu sababa t-taʾkhīri wa-muddatah.',
        'I’ll add the cause and duration of the delay.'
      ),
      'The builder’s appointment stays on the sheet with the neighbour’s name.'
    ),
    again(
      18,
      4,
      'A builder has arrived for a visit. Ask who is expecting him.',
      line('حَضَرَ الْبَنَّاءُ الْآنَ.', 'Ḥaḍara l-bannāʾu l-ān.', 'The builder is here now.'),
      1,
      'The question asks for the person who can receive him.'
    ),
    [
      line(
        'سَنَكْتُبُ عِنْدَ الرَّحِيلِ.',
        'Sanaktubu ʿinda r-raḥīl.',
        'We’ll write when we leave.'
      ),
      line('شُكْرًا لِمُسَاعَدَتِكُمْ.', 'Shukran li-musāʿadatikum.', 'Thank you for helping.'),
    ]
  ),
  request(
    'SCR-CST-03',
    'Coast',
    30,
    'letter',
    'qarib',
    0,
    'A visitor with no crew',
    'Bilal',
    'A crewless boat drifted into the harbour. Bilal has looked after it for two nights. A small covered basket remains under the seat.',
    line(
      'وَجَدْنَا قَارِبًا خَالِيًا وَفِيهِ شَيْءٌ يَخُصُّ صَاحِبَهُ.',
      'Wajadnā qāriban khāliyan wa-fīhi shayʾun yakhuṣṣu ṣāḥibah.',
      'We found an empty boat with something belonging to its owner.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيْنَ حَفِظْتُمُ الْقَارِبَ؟',
        'Ayna ḥafiẓtumu l-qārib?',
        'Where have you kept the boat?'
      ),
      line('عِنْدَ أَمِينِ الْمَرْسَى.', 'ʿInda amīni l-marsā.', 'With the landing keeper.'),
      line(
        'قَارِبُكَ مَحْفُوظٌ عِنْدَ أَمِينِ الْمَرْسَى.',
        'Qāribuka maḥfūẓun ʿinda amīni l-marsā.',
        'Your boat is in the care of the landing keeper.'
      ),
      line(
        'وَالسَّلَّةُ فِي مَكَانِهَا.',
        'Wa-s-sallatu fī makānihā.',
        'And the basket is where it was.'
      ),
      'The keeper puts up a notice giving the place. The contents of the boat stay private.'
    ),
    path(
      3,
      'share',
      line(
        'كَيْفَ نَعْرِفُ صَاحِبَهُ؟',
        'Kayfa naʿrifu ṣāḥibah?',
        'How do we recognise its owner?'
      ),
      line(
        'يَصِفُ مَا تَرَكَهُ تَحْتَ الْمَقْعَدِ.',
        'Yaṣifu mā tarakahu taḥta l-maqʿad.',
        'He describes what he left under the seat.'
      ),
      line(
        'صِفْ لَنَا مَا تَرَكْتَهُ فِي الْقَارِبِ.',
        'Ṣif lanā mā taraktahu fi l-qārib.',
        'Describe what you left in the boat.'
      ),
      line(
        'سَنَرُدُّهُ إِلَى صَاحِبِهِ.',
        'Sanarudduhu ilā ṣāḥibih.',
        'We’ll return it to the owner.'
      ),
      'The steward keeps a separate record of the basket. The public note asks for a description.'
    ),
    again(
      38,
      4,
      'A steward has found a lost bag. Ask how to recognise the owner.',
      line(
        'لِمَنْ نُسَلِّمُ الْكِيسَ؟',
        'Li-man nusallimu l-kīs?',
        'Who should we give the bag to?'
      ),
      1,
      'The same pronoun refers to the owner of the bag.'
    ),
    [
      line('لَمْ نَفْتَحْ شَيْئًا.', 'Lam naftaḥ shayʾan.', 'We haven’t opened anything.'),
      line(
        'نَنْتَظِرُكَ عِنْدَ الْمَرْسَى.',
        'Nantaẓiruka ʿinda l-marsā.',
        'We’ll wait for you at the landing.'
      ),
    ]
  ),
  request(
    'SCR-CST-04',
    'Coast',
    35,
    'letter',
    'hisab',
    0,
    'The price of the box',
    'Walid',
    'How much for a lost box? The office has one blank square. His grandfather carved the lid.',
    line(
      'كَيْفَ أَضَعُ ثَمَنًا لِعَمَلِ جَدِّي؟',
      'Kayfa aḍaʿu thamanan li-ʿamali jaddī?',
      'How do I put a price on my grandfather’s work?'
    ),
    path(
      2,
      'trade',
      line('كَمْ كَلَّفَكَ الْخَشَبُ؟', 'Kam kallafaka l-khashab?', 'What did the wood cost you?'),
      line('دِرْهَمَيْنِ فَقَطْ.', 'Dirhamayni faqaṭ.', 'Just two dirhams.'),
      line(
        'ثَمَنُ الْخَشَبِ دِرْهَمَانِ.',
        'Thamanu l-khashabi dirhamān.',
        'The wood costs two dirhams.'
      ),
      line('وَالْحَفْرُ هَدِيَّةٌ.', 'Wa-l-ḥafru hadiyyah.', 'And the carving was a gift.'),
      'The clerk enters the timber cost. A small arrow leads from the number to a note on the gift.'
    ),
    path(
      4,
      'share',
      line('هَلْ نَطْلُبُ تَقْدِيرًا؟', 'Hal naṭlubu taqdīran?', 'Shall we ask for an estimate?'),
      line('نَعَمْ، مِنَ النَّجَّارِ.', 'Naʿam, mina n-najjār.', 'Yes, from the carpenter.'),
      line(
        'نَرْجُو تَقْدِيرَ تَكْلِفَةِ الصُّنْدُوقِ.',
        'Narjū taqdīra taklifati ṣ-ṣundūq.',
        'Please estimate the cost of the box.'
      ),
      line(
        'عِنْدِي رَسْمٌ لِلْغِطَاءِ.',
        'ʿIndī rasmun li-l-ghiṭāʾ.',
        'I have a drawing of the lid.'
      ),
      'A sketch goes to the carpenter. The square stays open until his written estimate arrives.'
    ),
    again(
      14,
      7,
      'At a repair table ask about the cost of the timber.',
      line(
        'أُرِيدُ حِسَابَ نَفَقَاتِي.',
        'Urīdu ḥisāba nafaqātī.',
        'I want to work out my expenses.'
      ),
      0,
      'The maker knows the original cost.'
    ),
    [
      line('لِي صُورَةٌ لِلصُّنْدُوقِ.', 'Lī ṣūratun li-ṣ-ṣundūq.', 'I have a picture of the box.'),
      line(
        'وَلَهُ عِنْدِي قِيمَةٌ خَاصَّةٌ.',
        'Wa-lahu ʿindī qīmatun khāṣṣah.',
        'It has a special value to me.'
      ),
    ]
  ),
  request(
    'SCR-CST-05',
    'Coast',
    2,
    'letter',
    'mighrafa',
    0,
    'A ladle at sea',
    'Hamza',
    'The cook can feed a whole quay on a little lentil soup. He wants his first job on a boat.',
    line(
      'لَمْ أُبْحِرْ قَطُّ، وَلَكِنَّنِي أُجِيدُ الطَّبْخَ.',
      'Lam ubḥir qaṭṭu, wa-lākinnanī ujīdu ṭ-ṭabkh.',
      'I’ve never sailed, but I can cook well.'
    ),
    path(
      6,
      'share',
      line(
        'مَاذَا نُقَدِّمُ لِلطَّاقَمِ؟',
        'Mādhā nuqaddimu li-ṭ-ṭāqam?',
        'What shall we serve the crew?'
      ),
      line('حَسَاءَ الْعَدَسِ.', 'Ḥasāʾa l-ʿadas.', 'Lentil soup.'),
      line(
        'أَدْعُوكُمْ إِلَى تَذَوُّقِ حَسَائِي.',
        'Adʿūkum ilā tadhawwuqi ḥasāʾī.',
        'I invite you to taste my soup.'
      ),
      line('وَعِنْدِي خُبْزٌ طَازَجٌ.', 'Wa-ʿindī khubzun ṭāzaj.', 'And I have fresh bread.'),
      'A crew table appears beside the soup pot. The captain can ask questions over lunch.'
    ),
    path(
      7,
      'trade',
      line('أَيَّ رِحْلَةٍ تُفَضِّلُ؟', 'Ayya riḥlatin tufaḍḍil?', 'Which trip would you prefer?'),
      line('رِحْلَةً قَصِيرَةً.', 'Riḥlatan qaṣīrah.', 'A short one.'),
      line(
        'أَطْلُبُ التَّجْرِبَةَ فِي رِحْلَةٍ قَصِيرَةٍ.',
        'Aṭlubu t-tajribata fī riḥlatin qaṣīrah.',
        'I ask for a trial on a short trip.'
      ),
      line(
        'سَأَتَعَلَّمُ مِنَ الطَّاقَمِ.',
        'Saʾataʿallamu mina ṭ-ṭāqam.',
        'I’ll learn from the crew.'
      ),
      'The application goes into the coastal run folder, together with the cook’s list of provisions.'
    ),
    again(
      32,
      5,
      'A visitor asks you to choose between two guided walks. Find their preference.',
      line(
        'عِنْدَكُمْ رِحْلَتَانِ غَدًا؟',
        'ʿIndakum riḥlatāni ghadan?',
        'Do you have two trips tomorrow?'
      ),
      1,
      'The question offers a choice of trips.'
    ),
    [
      line('هَذِهِ رِحْلَتِي الْأُولَى.', 'Hādhihi riḥlatī l-ūlā.', 'This is my first trip.'),
      line('أَحْمِلُ مِغْرَفَتِي مَعِي.', 'Aḥmilu mighrafatī maʿī.', 'I bring my own ladle.'),
    ]
  ),
  request(
    'SCR-CST-06',
    'Coast',
    32,
    'letter',
    'intizar',
    0,
    'Across the water',
    'Hind',
    'She has spent three days holding a hat above her head on the wrong quay. Somebody opposite has a matching hat.',
    line(
      'كُنْتُ أَنْتَظِرُكُمْ عَلَى الرَّصِيفِ الْآخَرِ.',
      'Kuntu antaẓirukum ʿalā r-raṣīfi l-ākhar.',
      'I was waiting for you on the other quay.'
    ),
    path(
      5,
      'trade',
      line('أَيْنَ نَلْتَقِي الْآنَ؟', 'Ayna naltaqī l-ān?', 'Where shall we meet now?'),
      line('عِنْدَ بَابِ السُّوقِ.', 'ʿInda bābi s-sūq.', 'At the market gate.'),
      line(
        'نَلْتَقِي عِنْدَ بَابِ السُّوقِ.',
        'Naltaqī ʿinda bābi s-sūq.',
        'Let’s meet at the market gate.'
      ),
      line('لِلسُّوقِ بَابٌ وَاحِدٌ.', 'Li-s-sūqi bābun wāḥid.', 'The market has one gate.'),
      'Both quays receive the same note. Two hats finally appear under a single arch.'
    ),
    path(
      3,
      'share',
      line('مَنْ يَعْبُرُ إِلَى مَنْ؟', 'Man yaʿburu ilā man?', 'Who will cross to whom?'),
      line('أَنَا أَعْبُرُ إِلَيْهِمْ.', 'Anā aʿburu ilayhim.', 'I’ll cross to them.'),
      line('سَأَعْبُرُ إِلَيْكُمْ الْآنَ.', 'Saʾaʿburu ilaykumu l-ān.', 'I’ll cross to you now.'),
      line('سَأَرْفَعُ قُبَّعَتِي.', 'Saʾarfaʿu qubbaʿatī.', 'I’ll hold up my hat.'),
      'One party stays on the bench. A straw hat bobs towards them on the ferry.'
    ),
    again(
      33,
      3,
      'Two couriers need a new meeting place. Ask where.',
      line(
        'تَغَيَّرَ مَكَانُ اللِّقَاءِ.',
        'Taghayyara makānu l-liqāʾ.',
        'The meeting place has changed.'
      ),
      0,
      'A place settles the new handoff.'
    ),
    [
      line('أَنَا بِخَيْرٍ.', 'Anā bi-khayr.', 'I’m fine.'),
      line('سَتَعْرِفُونَ قُبَّعَتِي.', 'Sataʿrifūna qubbaʿatī.', 'You’ll recognise my hat.'),
    ]
  ),
  request(
    'SCR-CST-07',
    'Coast',
    35,
    'letter',
    'ithbat',
    0,
    'This time, a receipt',
    'Abbas',
    'Twice he promised to send his sister the money. Today the transfer has actually left, with a stamped slip.',
    line(
      'سَتَقْرَأُ وَعْدِي وَتَتَنَهَّدُ.',
      'Sataqraʾu waʿdī wa-tatanahhad.',
      'She’ll read my promise and sigh.'
    ),
    path(
      4,
      'trade',
      line('مَا دَلِيلُ الْإِرْسَالِ؟', 'Mā dalīlu l-irsāl?', 'What proves it was sent?'),
      line('هَذَا الْإِيصَالُ الْمَخْتُومُ.', 'Hādhā l-īṣālu l-makhtūm.', 'This stamped receipt.'),
      line(
        'أُرْفِقُ صُورَةً مِنَ الْإِيصَالِ.',
        'Urfiqu ṣūratan mina l-īṣāl.',
        'I enclose a copy of the receipt.'
      ),
      line('وَالتَّارِيخُ وَاضِحٌ.', 'Wa-t-tārīkhu wāḍiḥ.', 'The date is clear.'),
      'His sister can compare the stamped date with her own record. The original stays inland.'
    ),
    path(
      3,
      'share',
      line('هَلْ نَذْكُرُ التَّأْخِيرَ؟', 'Hal nadhkuru t-taʾkhīr?', 'Shall we mention the delay?'),
      line(
        'بَلْ أَعْتَذِرُ عَنْهُ.',
        'Bal aʿtadhiru ʿanh.',
        'Better still, I’ll apologise for it.'
      ),
      line(
        'أَعْتَذِرُ عَنِ التَّأْخِيرِ، وَقَدْ أَرْسَلْتُ الْمَبْلَغَ.',
        'Aʿtadhiru ʿani t-taʾkhīri, wa-qad arsaltu l-mablagh.',
        'I’m sorry for the delay. I have sent the money.'
      ),
      line('أَخِيرًا فَعَلْتُ ذَلِكَ.', 'Akhīran faʿaltu dhālik.', 'At last I’ve done it.'),
      'The letter opens with an apology. His sister gets the transfer number in the margin.'
    ),
    again(
      41,
      1,
      'A warehouse needs evidence of dispatch for two missing bales.',
      line(
        'لَمْ تَصِلِ الْحُزْمَتَانِ.',
        'Lam taṣili l-ḥuzmatān.',
        'The two bales haven’t arrived.'
      ),
      0,
      'Proof of sending can help trace the bales.'
    ),
    [
      line('أَشْكُرُكِ عَلَى صَبْرِكِ.', 'Ashkuruki ʿalā ṣabrik.', 'Thank you for your patience.'),
      line(
        'أُخْتِي، لَكِ مِنِّي تَحِيَّةٌ.',
        'Ukhtī, laki minnī taḥiyyah.',
        'My greetings to you, sister.'
      ),
    ]
  ),
  request(
    'SCR-CST-08',
    'Coast',
    28,
    'letter',
    'dabab',
    0,
    'A quiet crossing',
    'Captain Samir',
    'The report form asks about damage. The captain has none to report. For a moment in the fog he could hear another crew talking.',
    line(
      'لَمْ يَحْدُثْ شَيْءٌ، وَلَكِنَّنَا كِدْنَا نَصْطَدِمُ.',
      'Lam yaḥduth shayʾun, wa-lākinnanā kidnā naṣṭadim.',
      'Nothing happened, but we nearly collided.'
    ),
    path(
      4,
      'trade',
      line('مَا نَتِيجَةُ الْفَحْصِ؟', 'Mā natījatu l-faḥṣ?', 'What did the inspection find?'),
      line('لَا ضَرَرَ فِي الْقَارِبِ.', 'Lā ḍarara fi l-qārib.', 'No damage to the boat.'),
      line(
        'تَقَارَبَ الْقَارِبَانِ وَلَمْ يَتَصَادَمَا.',
        'Taqāraba l-qāribāni wa-lam yataṣādamā.',
        'The boats came close and did not collide.'
      ),
      line('هَذَا وَصْفٌ دَقِيقٌ.', 'Hādhā waṣfun daqīq.', 'That’s an accurate account.'),
      'The inspector files a clear account of the near miss with the undamaged boat’s papers.'
    ),
    path(
      7,
      'share',
      line('مَتَى ظَهَرَ الضَّبَابُ؟', 'Matā ẓahara ḍ-ḍabāb?', 'When did the fog appear?'),
      line('قُبَيْلَ الْفَجْرِ.', 'Qubayla l-fajr.', 'Just before dawn.'),
      line(
        'كَادَ الْقَارِبَانِ يَتَصَادَمَانِ فِي الضَّبَابِ.',
        'Kāda l-qāribāni yataṣādamāni fi ḍ-ḍabāb.',
        'The boats nearly collided in the fog.'
      ),
      line(
        'سَأُضِيفُ وَقْتَ الْحَادِثَةِ.',
        'Saʾuḍīfu waqta l-ḥādithah.',
        'I’ll add the time of the incident.'
      ),
      'A timed account of the near miss reaches the weather desk alongside the damage report.'
    ),
    again(
      13,
      4,
      'A weather observer wants the start of the fog on record.',
      line(
        'أَحْتَاجُ إِلَى وَقْتٍ مُحَدَّدٍ.',
        'Aḥtāju ilā waqtin muḥaddad.',
        'I need a specific time.'
      ),
      1,
      'The weather log needs a time.'
    ),
    [
      line('وَالْجَمِيعُ بِخَيْرٍ.', 'Wa-l-jamīʿu bi-khayr.', 'Everyone is well.'),
      line('وَالطَّاقَمُ شَاهِدٌ.', 'Wa-ṭ-ṭāqamu shāhid.', 'The crew witnessed it.'),
    ]
  ),
  request(
    'SCR-CST-09',
    'Coast',
    38,
    'letter',
    'aman',
    0,
    'A very small passenger',
    'Khalid',
    'A twelve-year-old has come out of hiding on a boat. The captain has called his mother and offers him a pen.',
    line(
      'أُمِّي تَعْرِفُ الْآنَ، فَمَاذَا أَكْتُبُ؟',
      'Ummī taʿrifu l-āna, fa-mādhā aktub?',
      'Mum knows now. What should I write?'
    ),
    path(
      3,
      'share',
      line('مَنْ مَعَكَ الْآنَ؟', 'Man maʿaka l-ān?', 'Who is with you now?'),
      line(
        'الرُّبَّانُ يُجَالِسُنِي.',
        'Ar-rubbānu yujālisunī.',
        'The captain is sitting with me.'
      ),
      line(
        'أَنَا بِأَمَانٍ مَعَ الرُّبَّانِ.',
        'Anā bi-amānin maʿa r-rubbān.',
        'I’m safe with the captain.'
      ),
      line('أُرِيدُ أَنْ تَطْمَئِنَّ.', 'Urīdu an taṭmaʾinn.', 'I want her to feel reassured.'),
      'The captain adds his name beside the boy’s. His mother can reach them together.'
    ),
    path(
      2,
      'trade',
      line('عَمَّ تَعْتَذِرُ؟', 'ʿAmma taʿtadhir?', 'What are you apologising for?'),
      line(
        'عَنْ خُرُوجِي بِغَيْرِ إِذْنٍ.',
        'ʿAn khurūjī bi-ghayri idhn.',
        'For going out without permission.'
      ),
      line(
        'آسِفٌ لِأَنِّي خَرَجْتُ بِغَيْرِ إِذْنِكِ.',
        'Āsifun li-annī kharajtu bi-ghayri idhnik.',
        'I’m sorry I went out without your permission.'
      ),
      line(
        'هَذَا مَا أَرَدْتُ قَوْلَهُ.',
        'Hādhā mā aradtu qawlah.',
        'That’s what I wanted to say.'
      ),
      'The first line is entirely Khalid’s. His mother gets an apology in her son’s own hand.'
    ),
    again(
      24,
      6,
      'A boy is waiting at school for a relative. Ask who is with him.',
      line(
        'أَنَا فِي فِنَاءِ الْمَدْرَسَةِ.',
        'Anā fī fināʾi l-madrasah.',
        'I’m in the school yard.'
      ),
      0,
      'Ask about company while he waits.'
    ),
    [
      line('أُمِّي، أَشْتَاقُ إِلَيْكِ.', 'Ummī, ashtāqu ilayk.', 'Mum, I miss you.'),
      line(
        'سَأَحْكِي لَكِ كُلَّ شَيْءٍ.',
        'Saʾaḥkī laki kulla shayʾ.',
        'I’ll tell you everything.'
      ),
    ]
  ),
  request(
    'SCR-CST-10',
    'Coast',
    31,
    'letter',
    'hala',
    0,
    'What fine means',
    'Yusuf',
    'His father asks how things are. Yusuf says fine, as always. Today he has unpacked the last of the boxes.',
    line(
      'أَنَا بِخَيْرٍ، كَمَا أَقُولُ دَائِمًا.',
      'Anā bi-khayrin, kamā aqūlu dāʾiman.',
      'I’m fine, as I always say.'
    ),
    path(
      1,
      'trade',
      line('مَا الَّذِي تَغَيَّرَ؟', 'Mā lladhī taghayyar?', 'What changed?'),
      line('فَرَغَ آخِرُ صُنْدُوقٍ.', 'Faragha ākhiru ṣundūq.', 'The last box is empty.'),
      line(
        'رَتَّبْتُ أَخِيرًا كُلَّ أَشْيَائِي.',
        'Rattabtu akhīran kulla ashyāʾī.',
        'At last I’ve put all my things in order.'
      ),
      line('حَتَّى كُتُبِي.', 'Ḥattā kutubī.', 'Even my books.'),
      'His father pictures shelves full of books. The empty box becomes a bedside table.'
    ),
    path(
      6,
      'share',
      line('مَا الَّذِي أَسْعَدَكَ؟', 'Mā lladhī asʿadak?', 'What made you happy?'),
      line('زَارَنِي جَارِي الْجَدِيدُ.', 'Zāranī jārī l-jadīd.', 'My new neighbour visited.'),
      line(
        'شَرِبْتُ الشَّايَ مَعَ جَارِي.',
        'Sharibtu sh-shāya maʿa jārī.',
        'I had tea with my neighbour.'
      ),
      line('أَخْرَجْتُ كُوبَيْنِ.', 'Akhrajtu kūbayn.', 'I took out two cups.'),
      'The opening line still says fine. The next line gives his father a second person to imagine there.'
    ),
    again(
      20,
      4,
      'After a repair the owner notices a difference. Ask about it.',
      line('الْبَابُ الْآنَ أَفْضَلُ.', 'Al-bābu l-āna afḍal.', 'The door is better now.'),
      0,
      'Ask for the change itself.'
    ),
    [
      line('أَبِي، كَيْفَ حَالُكَ؟', 'Abī, kayfa ḥāluk?', 'Dad, how are you?'),
      line('تَعَالَ وَزُرْنِي.', 'Taʿāla wa-zurnī.', 'Come and visit me.'),
    ]
  ),
  request(
    'SCR-CST-11',
    'Coast',
    22,
    'letter',
    'jawab',
    0,
    'The bottle exchange',
    'Idris',
    'A glass bottle goes from table to table at the harbour library. Someone always answers. This is his first turn.',
    line(
      'لَا أَعْرِفُ مَنْ سَيَقْرَأُ رِسَالَتِي.',
      'Lā aʿrifu man sayaqraʾu risālatī.',
      'I don’t know who will read my letter.'
    ),
    path(
      2,
      'share',
      line(
        'بِمَ نَبْدَأُ الْحَدِيثَ؟',
        'Bima nabdaʾu l-ḥadīth?',
        'How shall we start the conversation?'
      ),
      line(
        'بِسُؤَالٍ عَنِ الْبَحْرِ.',
        'Bi-suʾālin ʿani l-baḥr.',
        'With a question about the sea.'
      ),
      line(
        'مَتَى رَأَيْتَ الْبَحْرَ أَوَّلَ مَرَّةٍ؟',
        'Matā raʾayta l-baḥra awwala marrah?',
        'When did you first see the sea?'
      ),
      line('أَنَا وُلِدْتُ هُنَا.', 'Anā wulidtu hunā.', 'I was born here.'),
      'A visitor sketches the first glimpse of water between two hills. The sketch fits neatly inside.'
    ),
    path(
      5,
      'trade',
      line(
        'أَيْنَ نَتْرُكُ الْجَوَابَ؟',
        'Ayna natruku l-jawāb?',
        'Where should we leave the reply?'
      ),
      line('دَاخِلَ الزُّجَاجَةِ.', 'Dākhila z-zujājah.', 'Inside the bottle.'),
      line(
        'ضَعْ جَوَابَكَ فِي الزُّجَاجَةِ.',
        'Ḍaʿ jawābaka fi z-zujājah.',
        'Place your reply in the bottle.'
      ),
      line(
        'سَأَذْكُرُ عُنْوَانَ كِتَابِي.',
        'Saʾadhkuru ʿunwāna kitābī.',
        'I’ll mention the title of my book.'
      ),
      'A reader slips a second title inside the bottle. Two books now face each other on the reading table.'
    ),
    again(
      23,
      5,
      'The office has finished a reply but needs a place to put it.',
      line('الْجَوَابُ جَاهِزٌ.', 'Al-jawābu jāhiz.', 'The reply is ready.'),
      1,
      'The place for a reply is still missing.'
    ),
    [
      line(
        'وَأَنْتَ، مَاذَا تَقْرَأُ؟',
        'Wa-anta, mādhā taqraʾ?',
        'And you, what are you reading?'
      ),
      line('سَأَعُودُ غَدًا.', 'Saʾaʿūdu ghadan.', 'I’ll be back tomorrow.'),
    ]
  ),
  request(
    'SCR-CST-12',
    'Coast',
    29,
    'letter',
    'duyuf',
    0,
    'A date the crew forgot',
    'Nawal',
    'Every year the old crew meet on the day she first joined them. This year nobody remembered. Her table is set just the same.',
    line(
      'نَسُوا مَوْعِدَنَا، وَلَمْ أَنْسَهُ.',
      'Nasū mawʿidanā, wa-lam ansah.',
      'They forgot our date. I didn’t.'
    ),
    path(
      6,
      'share',
      line('مَاذَا أَعْدَدْتِ لَهُمْ؟', 'Mādhā aʿdadti lahum?', 'What have you prepared for them?'),
      line('قَهْوَةً وَتَمْرًا.', 'Qahwatan wa-tamran.', 'Coffee and dates.'),
      line(
        'قَهْوَتُكُمْ جَاهِزَةٌ وَالْبَابُ مَفْتُوحٌ.',
        'Qahwatukum jāhizatun wa-l-bābu maftūḥ.',
        'Your coffee is ready and the door is open.'
      ),
      line(
        'هَكَذَا أَدْعُوهُمْ دَائِمًا.',
        'Hākadhā adʿūhum dāʾiman.',
        'That’s how I always invite them.'
      ),
      'The old coffee pot goes out onto the step. The crew recognise it from the quay.'
    ),
    path(
      3,
      'trade',
      line(
        'هَلْ نُذَكِّرُهُمْ بِالْمَوْعِدِ؟',
        'Hal nudhakkiruhum bi-l-mawʿid?',
        'Shall we remind them of the date?'
      ),
      line('نَعَمْ، بِلُطْفٍ.', 'Naʿam, bi-luṭf.', 'Yes, gently.'),
      line(
        'الْيَوْمَ ذِكْرَى رِحْلَتِنَا الْأُولَى.',
        'Al-yawma dhikrā riḥlatinā l-ūlā.',
        'Today marks our first voyage.'
      ),
      line('يَا لَهَا مِنْ رِحْلَةٍ!', 'Yā lahā min riḥlah!', 'What a voyage that was!'),
      'The crew bring an old sailcloth logbook. A new date goes on its last page.'
    ),
    again(
      5,
      2,
      'A host is expecting visitors. Ask her what she has prepared.',
      line(
        'سَيَصِلُ ضُيُوفِي قَرِيبًا.',
        'Sayaṣilu ḍuyūfī qarīban.',
        'My guests will arrive soon.'
      ),
      0,
      'Ask about the preparations for the guests.'
    ),
    [
      line('مَقَاعِدُكُمْ تَنْتَظِرُكُمْ.', 'Maqāʿidukum tantaẓirukum.', 'Your seats await you.'),
      line('تَعَالَوْا قَبْلَ الْغُرُوبِ.', 'Taʿālaw qabla l-ghurūb.', 'Come before sunset.'),
    ]
  ),
];
