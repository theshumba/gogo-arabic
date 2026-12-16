import { request, path, line, again } from './form.js';
export const weaving = [
  request(
    'WRK-WEA-1',
    'Camp',
    16,
    'cloth',
    'tariq',
    0,
    'A road on the loom',
    'Rashid',
    'Rashid asks for the road home in three bands of wool. You have never taken it. His finger moves over the warp, first up and then down.',
    line(
      'أُرِيدُ أَنْ أَعْرِفَ طَرِيقَ بَيْتِي حِينَ أَنْظُرُ إِلَى السَّجَّادَةِ.',
      'Urīdu an aʿrifa ṭarīqa baytī ḥīna anẓuru ila s-sajjāda.',
      'I want to recognise the way home when I look at the rug.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا تَرَى فِي أَوَّلِ الطَّرِيقِ؟',
        'Mādhā tarā fī awwali ṭ-ṭarīq?',
        'What do you see at the start of the road?'
      ),
      line(
        'تَلًّا لَهُ قِمَّتَانِ. أَعْرِفُهُ مِنْ بَعِيدٍ.',
        'Tallan lahu qimmatān. Aʿrifuhu min baʿīd.',
        'A hill with two peaks. I know it from a distance.'
      ),
      line(
        'سَنَبْدَأُ بِمُثَلَّثَيْنِ صَغِيرَيْنِ.',
        'Sanabdaʾu bi-muthallathayni ṣaghīrayn.',
        'We’ll start with two small triangles.'
      ),
      line(
        'وَلْيَكُنْ أَحَدُهُمَا أَعْلَى مِنَ الْآخَرِ.',
        'Wa-l-yakun aḥaduhumā aʿlā mina l-ākhar.',
        'Make one higher than the other.'
      ),
      'The guide recognises the uneven hill and turns the rug to face the pass.'
    ),
    path(
      2,
      'trade',
      line(
        'كَيْفَ تَعْرِفُ أَنَّكَ وَصَلْتَ؟',
        'Kayfa taʿrifu annaka waṣalt?',
        'How do you know you’ve arrived?'
      ),
      line(
        'أَرَى بَابًا أَزْرَقَ بَيْنَ بَابَيْنِ أَبْيَضَيْنِ.',
        'Arā bāban azraqa bayna bābayni abyaḍayn.',
        'I see a blue door between two white ones.'
      ),
      line(
        'سَنَخْتِمُ بِثَلَاثَةِ أَبْوَابٍ.',
        'Sanakhtimu bi-thalāthati abwāb.',
        'We’ll finish with three doors.'
      ),
      line('الْبَابُ الْأَوْسَطُ بَابِي.', 'Al-bābu l-awsaṭu bābī.', 'The middle door is mine.'),
      'The last blue thread runs through the centre of Rashid’s doorway. He hangs that end nearest his tent.'
    ),
    again(
      32,
      1,
      'A guide is looking at the far end of a long trail. Ask how he recognises the destination.',
      line(
        'قَدْ أَمُرُّ بِالْمَكَانِ دُونَ أَنْ أَنْتَبِهَ.',
        'Qad amurru bi-l-makāni dūna an antabih.',
        'I might pass the place without noticing.'
      ),
      1,
      'Ask how he knows he has arrived. A feature at the start won’t identify the end.'
    )
  ),
  request(
    'WRK-WEA-2',
    'Camp',
    16,
    'cloth',
    'khayma',
    0,
    'A place to pass',
    'Muna',
    'A large family shares a small tent. By day the floor is one room. At night it has to become several.',
    line(
      'حِينَ يَنَامُ الصِّغَارُ لَا يَبْقَى طَرِيقٌ إِلَى الْبَابِ.',
      'Ḥīna yanāmu ṣ-ṣighāru lā yabqā ṭarīqun ila l-bāb.',
      'When the little ones go to sleep there’s no path left to the door.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيْنَ يَنَامُ الصِّغَارُ؟',
        'Ayna yanāmu ṣ-ṣighār?',
        'Where do the little ones sleep?'
      ),
      line(
        'عَلَى جَانِبَيْنِ، ثَلَاثَةٌ هُنَا وَاثْنَانِ هُنَاكَ.',
        'ʿAlā jānibayn, thalāthatun hunā wa-thnāni hunāk.',
        'On two sides. Three here and two there.'
      ),
      line(
        'لِنَتْرُكْ مَمَرًّا فِي الْوَسَطِ.',
        'Li-natruk mamarran fi l-wasaṭ.',
        'Let’s leave a path through the middle.'
      ),
      line(
        'خَطٌّ فَاتِحٌ سَيَدُلُّنَا عَلَيْهِ.',
        'Khaṭṭun fātiḥun sayadullunā ʿalayh.',
        'A pale line will show us where it is.'
      ),
      'A strip of undyed wool marks the path from the door. The children count their places on either side.'
    ),
    path(
      3,
      'share',
      line('مَنْ يَسْتَيْقِظُ أَوَّلًا؟', 'Man yastayqiẓu awwalan?', 'Who wakes up first?'),
      line(
        'جَدَّتُهُمْ. تَخْرُجُ قَبْلَ طُلُوعِ الشَّمْسِ.',
        'Jaddatuhum. Takhruju qabla ṭulūʿi sh-shams.',
        'Their grandmother. She goes out before sunrise.'
      ),
      line(
        'مَكَانُ الْجَدَّةِ قُرْبَ الْمَدْخَلِ.',
        'Makānu l-jaddati qurba l-madkhal.',
        'Grandmother’s place is near the entrance.'
      ),
      line(
        'لَنْ تَضْطَرَّ إِلَى عُبُورِ الْخَيْمَةِ.',
        'Lan taḍṭarra ilā ʿubūri l-khayma.',
        'She won’t have to cross the tent.'
      ),
      'The upholsterer shortens one floor cushion to leave a corner free by the entrance.'
    ),
    again(
      19,
      6,
      'A family is getting new sleeping mats. Ask where the children’s mats will go.',
      line(
        'أُرِيدُ أَنْ أَقِيسَ الْمَكَانَ قَبْلَ أَنْ أَقُصَّ الْقُمَاشَ.',
        'Urīdu an aqīsa l-makāna qabla an aquṣṣa l-qumāsh.',
        'I want to measure the space before I cut the cloth.'
      ),
      0,
      'The question about where people sleep gives a location to measure.'
    )
  ),
  request(
    'WRK-WEA-3',
    'Camp',
    16,
    'cloth',
    'ghurub',
    0,
    'Almost red',
    'Faris',
    'He was seven at the time. He can remember the exact colour of the sky that evening, but the red skein is wrong.',
    line(
      'لَمْ تَكُنِ السَّمَاءُ حَمْرَاءَ. كَانَ فِيهَا شَيْءٌ مِنَ الْحُمْرَةِ فَقَطْ.',
      'Lam takuni s-samāʾu ḥamrāʾ. Kāna fīhā shayʾun mina l-ḥumrati faqaṭ.',
      'The sky wasn’t red. There was just a hint of red in it.'
    ),
    path(
      1,
      'trade',
      line(
        'أَكَانَ اللَّوْنُ أَقْرَبَ إِلَى الذَّهَبِ؟',
        'A-kāna l-lawnu aqraba ila dh-dhahab?',
        'Was the colour closer to gold?'
      ),
      line(
        'نَعَمْ، مِثْلَ الْعَسَلِ حِينَ نَرْفَعُهُ إِلَى الضَّوْءِ.',
        'Naʿam, mithla l-ʿasali ḥīna narfaʿuhu ila ḍ-ḍawʾ.',
        'Yes, like honey held up to the light.'
      ),
      line(
        'خَيْطٌ أَحْمَرُ بَيْنَ خُيُوطٍ ذَهَبِيَّةٍ.',
        'Khayṭun aḥmaru bayna khuyūṭin dhahabiyya.',
        'A red thread among golden threads.'
      ),
      line(
        'لَا أَرَاهُ إِلَّا إِذَا اقْتَرَبْتُ. هَذَا هُوَ!',
        'Lā arāhu illā idhā qtarabt. Hādhā huwa!',
        'I can only see it if I come close. That’s it!'
      ),
      'One thread in every band is red. Faris pulls the sample close and lets it fall back.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا كَانَ تَحْتَ السَّمَاءِ؟',
        'Mādhā kāna taḥta s-samāʾ?',
        'What was beneath the sky?'
      ),
      line(
        'سَطْحُ بَيْتِنَا. كَانَ أَحْمَرَ وَالسَّمَاءُ وَرْدِيَّةً.',
        'Saṭḥu baytinā. Kāna aḥmara wa-s-samāʾu wardiyya.',
        'The roof of our house. It was red and the sky was pink.'
      ),
      line(
        'سَنَضَعُ الْأَحْمَرَ تَحْتَ الْوَرْدِيِّ.',
        'Sanaḍaʿu l-aḥmara taḥta l-wardiyy.',
        'We’ll put the red below the pink.'
      ),
      line(
        'الْآنَ تَذَكَّرْتُ أَيْنَ كُنْتُ أَجْلِسُ.',
        'Al-āna tadhakkartu ayna kuntu ajlis.',
        'Now I remember where I was sitting.'
      ),
      'The illustrator pins up two swatches, roof below and sky above. Faris points to the old courtyard.'
    ),
    again(
      27,
      4,
      'Someone is describing a landscape. The sky is finished but the lower part of the page is blank.',
      line(
        'رَسَمْتُ السَّحَابَ وَلَمْ أَرْسُمْ شَيْئًا تَحْتَهُ.',
        'Rasamtu s-saḥāba wa-lam arsum shayʾan taḥtah.',
        'I’ve drawn the clouds. I haven’t drawn anything below them.'
      ),
      1,
      'Ask about position. You already have the colours.'
    )
  ),
  request(
    'WRK-WEA-4',
    'Camp',
    16,
    'cloth',
    'haqiba',
    0,
    'What rustles',
    'Bashir',
    'The first bag has no fringe, no bells and no loose straps. His camel still shies away when he lifts it.',
    line(
      'لَا يَخَافُ جَمَلِي مِنَ الْحَقِيبَةِ وَهِيَ فَارِغَةٌ.',
      'Lā yakhāfu jamalī mina l-ḥaqībati wa-hiya fārigha.',
      'My camel isn’t afraid of the bag when it’s empty.'
    ),
    path(
      3,
      'share',
      line('مَاذَا تَضَعُ فِيهَا؟', 'Mādhā taḍaʿu fīhā?', 'What do you put in it?'),
      line(
        'كُوبَيْنِ مِنَ الْمَعْدِنِ. يَصْطَدِمُ أَحَدُهُمَا بِالْآخَرِ.',
        'Kūbayni mina l-maʿdin. Yaṣṭadimu aḥaduhumā bi-l-ākhar.',
        'Two metal cups. They knock against each other.'
      ),
      line(
        'لِكُلِّ كُوبٍ جَيْبٌ مُنْفَصِلٌ.',
        'Li-kulli kūbin jaybun munfaṣil.',
        'A separate pocket for each cup.'
      ),
      line(
        'هَزَزْتُهَا فَلَمْ أَسْمَعْ شَيْئًا.',
        'Hazaztuhā fa-lam asmaʿ shayʾan.',
        'I shook it and heard nothing.'
      ),
      'The stable hand returns the quiet bag with one cup in each pocket.'
    ),
    path(
      4,
      'trade',
      line(
        'مَتَى تَسْمَعُ الْخَشْخَشَةَ؟',
        'Matā tasmaʿu l-khashkhasha?',
        'When do you hear the rustling?'
      ),
      line(
        'عِنْدَمَا أَرْفَعُ الْوَرَقَ عَنِ الْخُبْزِ.',
        'ʿIndamā arfaʿu l-waraqa ʿani l-khubz.',
        'When I lift the paper off the bread.'
      ),
      line(
        'سَنَلُفُّ الْخُبْزَ بِقِطْعَةِ قُمَاشٍ.',
        'Sanaluffu l-khubza bi-qiṭʿati qumāsh.',
        'We’ll wrap the bread in a piece of cloth.'
      ),
      line('هَذَا أَهْدَأُ بِكَثِيرٍ.', 'Hādhā ahdaʾu bi-kathīr.', 'That’s much quieter.'),
      'A cloth wrapper fits in the old bag. Bashir leaves the paper at the counter.'
    ),
    again(
      12,
      1,
      'A stable hand is weighing a full bag. Ask about the contents.',
      line(
        'الْحَقِيبَةُ أَثْقَلُ مِمَّا تَوَقَّعْتُ.',
        'Al-ḥaqībatu athqalu mimmā tawaqqaʿt.',
        'The bag is heavier than I expected.'
      ),
      0,
      'The same question about contents can explain a sound or a weight.'
    )
  ),
  request(
    'WRK-WEA-5',
    'Camp',
    16,
    'cloth',
    'khayt',
    0,
    'The middle stripe',
    'Rana',
    'The family begins with their grandmother’s last winter, jumps to her childhood and then remembers the shop. They want three stripes for her life.',
    line(
      'فِي شِتَائِهَا الْأَخِيرِ عَلَّمَتْنِي جَدَّتِي النَّسْجَ. تَعَلَّمَتْ هِيَ وَهِيَ طِفْلَةٌ.',
      'Fī shitāʾihā l-akhīri ʿallamatnī jaddatī n-nasj. Taʿallamat hiya wa-hiya ṭifla.',
      'In her last winter my grandmother taught me to weave. She learnt as a child.'
    ),
    path(
      2,
      'trade',
      line('مَتَى فَتَحَتْ دُكَّانَهَا؟', 'Matā fataḥat dukkānahā?', 'When did she open her shop?'),
      line(
        'حِينَ كَبِرَتْ. بَاعَتْ فِيهِ أَوَّلَ سَجَّادَةٍ لَهَا.',
        'Ḥīna kabirat. Bāʿat fīhi awwala sajjādatin lahā.',
        'When she grew up. She sold her first rug there.'
      ),
      line(
        'لِنَضَعِ الدُّكَّانَ فِي الْوَسَطِ.',
        'Li-naḍaʿi d-dukkāna fi l-wasaṭ.',
        'Let’s put the shop in the middle.'
      ),
      line(
        'وَفِي آخِرِ السَّجَّادَةِ خَيْطِي الْأَوَّلُ.',
        'Wa-fī ākhiri s-sajjādati khayṭī l-awwal.',
        'And at the end of the rug, my first thread.'
      ),
      'Rana weaves the last thread herself. A row of small shop doors marks the years in between.'
    ),
    path(
      3,
      'share',
      line('مَنْ عَمِلَ مَعَهَا؟', 'Man ʿamila maʿahā?', 'Who worked with her?'),
      line(
        'أُخْتُهَا. فَتَحَتَا الدُّكَّانَ مَعًا قَبْلَ مِيلَادِي.',
        'Ukhtuhā. Fataḥatā d-dukkāna maʿan qabla mīlādī.',
        'Her sister. They opened the shop together before I was born.'
      ),
      line(
        'خَيْطَانِ لِلْأُخْتَيْنِ فِي الْوَسَطِ.',
        'Khayṭāni li-l-ukhtayni fi l-wasaṭ.',
        'Two threads in the middle for the sisters.'
      ),
      line(
        'لَمْ يَعُدْ أَحَدٌ يَذْكُرُ دَوْرَ أُخْتِهَا.',
        'Lam yaʿud aḥadun yadhkuru dawra ukhtihā.',
        'Nobody remembers her sister’s part any more.'
      ),
      'The archivist adds both names to the sample card. Two threads cross in every repeat of the middle stripe.'
    ),
    again(
      26,
      7,
      'There is a second hand in the old account book. Ask about a colleague.',
      line(
        'لَمْ تَكْتُبْ هَذِهِ الصَّفَحَاتِ وَحْدَهَا.',
        'Lam taktub hādhihi ṣ-ṣafaḥāti waḥdahā.',
        'She didn’t write these pages alone.'
      ),
      1,
      'Ask who worked with her. A date would leave the second hand unexplained.'
    )
  ),
  request(
    'WRK-WEA-7',
    'Camp',
    16,
    'cloth',
    'qiyas',
    0,
    'A quiet measurement',
    'Saad',
    'His brother is due back from market in an hour. The new belt is meant to be a surprise.',
    line(
      'أُرِيدُ حِزَامًا لِأَخِي. كَيْفَ نَعْرِفُ طُولَهُ مِنْ غَيْرِ أَنْ نَسْأَلَهُ؟',
      'Urīdu ḥizāman li-akhī. Kayfa naʿrifu ṭūlahu min ghayri an nasʾalah?',
      'I want a belt for my brother. How do we know the length without asking him?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ لَدَيْكَ حِزَامُهُ الْقَدِيمُ؟',
        'Hal ladayka ḥizāmuhu l-qadīm?',
        'Have you got his old belt?'
      ),
      line(
        'نَعَمْ، أَعْطَانِيهِ لِأُصْلِحَهُ.',
        'Naʿam, aʿṭānīhi li-uṣliḥah.',
        'Yes. He gave it to me to mend.'
      ),
      line(
        'سَنَقِيسُ الْحِزَامَ الْقَدِيمَ أَوَّلًا.',
        'Sanaqīsu l-ḥizāma l-qadīma awwalan.',
        'We’ll measure the old belt first.'
      ),
      line(
        'سَيَعُودُ إِلَيْهِ حِزَامَانِ!',
        'Sayaʿūdu ilayhi ḥizāmān!',
        'He’ll get two belts back!'
      ),
      'The old belt goes back mended. Saad wraps the new one inside it.'
    ),
    path(
      3,
      'share',
      line('هَلْ يُنَاسِبُهُ حِزَامُكَ؟', 'Hal yunāsibuhu ḥizāmuk?', 'Does your belt fit him?'),
      line(
        'نَعَمْ، اسْتَعَارَهُ مِنِّي أَمْسِ.',
        'Naʿam, istaʿārahu minnī ams.',
        'Yes, he borrowed it from me yesterday.'
      ),
      line(
        'سَنَنْسُجُ حِزَامًا بِطُولِ حِزَامِكَ.',
        'Sanansuju ḥizāman bi-ṭūli ḥizāmik.',
        'We’ll weave a belt as long as yours.'
      ),
      line(
        'وَبِلَوْنٍ آخَرَ لِكَيْ نُمَيِّزَهُمَا.',
        'Wa-bi-lawnin ākhara li-kay numayyizahumā.',
        'And in a different colour so we can tell them apart.'
      ),
      'The tailor marks the length on a tape. Saad chooses a green thread to tell the belts apart.'
    ),
    again(
      17,
      1,
      'A tailor needs the actual worn belt to see which hole to mend.',
      line(
        'لَا أَسْتَطِيعُ إِصْلَاحَهُ مِنْ صُورَةٍ.',
        'Lā astaṭīʿu iṣlāḥahu min ṣūra.',
        'I can’t repair it from a picture.'
      ),
      0,
      'Ask for the belt itself. A matching length won’t show the damage.'
    )
  ),
  request(
    'WRK-WEA-8',
    'Camp',
    16,
    'cloth',
    'battaniya',
    0,
    'Four corners',
    'Layla',
    'The baby is due in a month. All four grandparents have sent a different suggestion for the blanket.',
    line(
      'عِنْدِي أَرْبَعُ رَسَائِلَ وَبَطَّانِيَّةٌ وَاحِدَةٌ. أَيْنَ نَضَعُ كُلَّ هَذِهِ الْأَلْوَانِ؟',
      'ʿIndī arbaʿu rasāʾila wa-baṭṭāniyyatun wāḥida. Ayna naḍaʿu kulla hādhihi l-alwān?',
      'I have four letters and one blanket. Where do we put all these colours?'
    ),
    path(
      2,
      'trade',
      line(
        'كَمْ زَاوِيَةً لِلْبَطَّانِيَّةِ؟',
        'Kam zāwiyatan li-l-baṭṭāniyya?',
        'How many corners does the blanket have?'
      ),
      line(
        'أَرْبَعُ زَوَايَا. فَهِمْتُ مَا تَقْصِدُ!',
        'Arbaʿu zawāyā. Fahimtu mā taqṣid!',
        'Four corners. I see what you mean!'
      ),
      line(
        'لِكُلِّ زَاوِيَةٍ لَوْنٌ خَاصٌّ.',
        'Li-kulli zāwiyatin lawnun khāṣṣ.',
        'A colour of its own for each corner.'
      ),
      line(
        'سَأَضَعُ كُلَّ رِسَالَةٍ عِنْدَ لَوْنِهَا.',
        'Sa-aḍaʿu kulla risālatin ʿinda lawnihā.',
        'I’ll lay each letter beside its colour.'
      ),
      'Layla takes a tracing of each corner for the person who chose its colour.'
    ),
    path(
      3,
      'share',
      line(
        'هَلِ اتَّفَقُوا عَلَى شَيْءٍ؟',
        'Hali ttafaqū ʿalā shayʾ?',
        'Did they agree on anything?'
      ),
      line(
        'كُلُّهُمْ ذَكَرُوا لَوْنَ الْقُطْنِ فِي النِّهَايَةِ.',
        'Kulluhum dhakarū lawna l-quṭni fi n-nihāya.',
        'They all mentioned the colour of cotton at the end.'
      ),
      line(
        'سَنَتْرُكُ الْوَسَطَ بِلَوْنِ الْقُطْنِ.',
        'Sanatruku l-wasaṭa bi-lawni l-quṭn.',
        'We’ll leave the middle the colour of cotton.'
      ),
      line(
        'وَتَلْتَقِي الْأَلْوَانُ عَلَى الْحَافَةِ.',
        'Wa-taltaqi l-alwānu ʿala l-ḥāfa.',
        'And the colours can come together at the edge.'
      ),
      'The farmer sends a sample of undyed cotton. Four coloured bands meet around it.'
    ),
    again(
      7,
      4,
      'The farmers have sent different plans for next season. Look for common ground.',
      line(
        'قَرَأْتُ كُلَّ خُطَّةٍ. لِكُلِّ مُزَارِعٍ رَأْيٌ.',
        'Qaraʾtu kulla khuṭṭa. Li-kulli muzāriʿin raʾy.',
        'I’ve read every plan. Each farmer has an opinion.'
      ),
      1,
      'A question about agreement helps when several people have written to you.'
    )
  ),
];
export const weavingStops = {
  'WRK-WEA-1': {
    station: 1,
    title: 'Three bands',
    prompt: 'Choose a motif for each landmark in order.',
    speech: line(
      'نَعْبُرُ التَّلَّ ثُمَّ النَّهْرَ ثُمَّ نَقِفُ عِنْدَ الْبَابِ.',
      'Naʿburu t-talla thumma n-nahra thumma naqifu ʿinda l-bāb.',
      'We cross the hill, then the river, then stop at the door.'
    ),
    options: [
      line('مَوْجَةٌ', 'Mawja', 'A wave'),
      line('بَابٌ', 'Bāb', 'A door'),
      line('قِمَّتَانِ', 'Qimmatān', 'Two peaks'),
    ],
    sequence: [2, 0, 1],
    outcome: 'Peaks for the hill, a wave for the river and a door for home.',
  },
  'WRK-WEA-5': {
    station: 1,
    title: 'A life in three bands',
    prompt: 'Arrange the memories from earliest to latest.',
    speech: line(
      'عَلَّمَتْنِي بَعْدَ أَنْ أَغْلَقَتِ الدُّكَّانَ.',
      'ʿAllamatnī baʿda an aghlaqati d-dukkān.',
      'She taught me after she closed the shop.'
    ),
    options: [
      line('الدَّرْسُ الْأَخِيرُ', 'Ad-darsu l-akhīr', 'The last lesson'),
      line('الطُّفُولَةُ', 'Aṭ-ṭufūla', 'Childhood'),
      line('سَنَوَاتُ الْعَمَلِ', 'Sanawātu l-ʿamal', 'The working years'),
    ],
    sequence: [1, 2, 0],
    outcome: 'Childhood, the years at the shop and one last lesson with Rana.',
  },
};
