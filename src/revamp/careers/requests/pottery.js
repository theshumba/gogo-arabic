import { request, path, line, again } from './form.js';

export const pottery = [
  request(
    'WRK-POT-2',
    'Marketplace',
    15,
    'jar',
    'yasar',
    0,
    'A turn of the cup',
    'Samir',
    'For sixty years he has thanked people for cups that put the painted garden on the side facing away from him.',
    line(
      'أَحْمِلُ الْكُوبَ بِيَدِي الْيُسْرَى. لِمَاذَا يَرَى جَلِيسِي الرَّسْمَ وَلَا أَرَاهُ أَنَا؟',
      'Aḥmilu l-kūba bi-yadī l-yusrā. Limādhā yarā jalīsī r-rasma wa-lā arāhu anā?',
      'I hold the cup in my left hand. Why does my companion get to see the picture instead of me?'
    ),
    path(
      2,
      'trade',
      line(
        'عَلَى أَيِّ جَانِبٍ تُرِيدُ الْمِقْبَضَ؟',
        'ʿAlā ayyi jānibin turīdu l-miqbaḍ?',
        'Which side do you want the handle on?'
      ),
      line(
        'عَلَى يَسَارِي حِينَ أَنْظُرُ إِلَى الْحَدِيقَةِ.',
        'ʿAlā yasārī ḥīna anẓuru ila l-ḥadīqa.',
        'On my left when I’m looking at the garden.'
      ),
      line(
        'الْمِقْبَضُ عَلَى يَسَارِ الرَّسْمِ.',
        'Al-miqbaḍu ʿalā yasāri r-rasm.',
        'The handle is to the left of the drawing.'
      ),
      line(
        'أَرَى الشَّجَرَةَ كُلَّهَا الْآنَ.',
        'Arā sh-shajarata kullahā l-ān.',
        'I can see the whole tree now.'
      ),
      'The display cup turns half a turn. It shows which side to ask for when the next person orders.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَكْفِي صُورَةٌ وَاحِدَةٌ؟',
        'Hal takfī ṣūratun wāḥida?',
        'Is one picture enough?'
      ),
      line(
        'لَوْ رَسَمْنَا حَدِيقَتَيْنِ لَرَأَيْنَاهُمَا مَعًا!',
        'Law rasamnā ḥadīqatayni la-raʾaynāhumā maʿan!',
        'If we painted two gardens we could both see them!'
      ),
      line(
        'سَنَرْسُمُ حَدِيقَةً عَلَى كُلِّ جَانِبٍ.',
        'Sanarsumu ḥadīqatan ʿalā kulli jānib.',
        'We’ll paint a garden on each side.'
      ),
      line(
        'هَذِهِ لِي وَتِلْكَ لِجَلِيسِي.',
        'Hādhihi lī wa-tilka li-jalīsī.',
        'This one is for me and that one is for my companion.'
      ),
      'The illustrator gives one garden an open gate. Samir asks his friend what is different about the other one.'
    ),
    again(
      27,
      7,
      'The map artist can afford space for just one picture on the cover. Ask if that will do.',
      line(
        'لَيْسَ عَلَى الْغِلَافِ مَكَانٌ لِصُورَتَيْنِ.',
        'Laysa ʿala l-ghilāfi makānun li-ṣūratayn.',
        'There’s no room for two pictures on the cover.'
      ),
      1,
      'A question about one picture carries over from a cup to a book cover.'
    )
  ),
  request(
    'WRK-POT-3',
    'Marketplace',
    15,
    'jar',
    'mutashabih',
    0,
    'A family of twelve',
    'Dana',
    'Dana stands the first two cups together and sights along the rims. She has ordered a dozen to match.',
    line(
      'أُرِيدُ اثْنَيْ عَشَرَ كُوبًا مُتَشَابِهًا. مَا مِقْدَارُ الْفَرْقِ بَيْنَ هَذَيْنِ؟',
      'Urīdu thnay ʿashara kūban mutashābiha. Mā miqdāru l-farqi bayna hādhayn?',
      'I’d like twelve similar cups. How much difference is there between these two?'
    ),
    path(
      4,
      'trade',
      line(
        'أَيَهُمُّكِ ارْتِفَاعُ الْكُوبِ؟',
        'A-yahummuki rtifāʿu l-kūb?',
        'Does the height of the cup matter to you?'
      ),
      line(
        'نَعَمْ. يَجِبُ أَنْ تَدْخُلَ الْأَكْوَابُ كُلُّهَا تَحْتَ الرَّفِّ.',
        'Naʿam. Yajibu an tadkhula l-akwābu kulluhā taḥta r-raff.',
        'Yes. They all need to fit under the shelf.'
      ),
      line(
        'لَنْ يَتَجَاوَزَ أَيُّ كُوبٍ هَذَا الْخَطَّ.',
        'Lan yatajāwaza ayyu kūbin hādhā l-khaṭṭ.',
        'No cup will go above this line.'
      ),
      line(
        'إِذًا لَا بَأْسَ أَنْ يَكُونَ بَعْضُهَا أَقْصَرَ قَلِيلًا.',
        'Idhan lā baʾsa an yakūna baʿḍuhā aqṣara qalīlan.',
        'Then it’s fine if some are a little shorter.'
      ),
      'A pencil mark on the shelf becomes the limit for Dana’s order. Eleven pass. You exchange the twelfth.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَقِيسُ مَا فِي الدَّاخِلِ؟',
        'Hal naqīsu mā fi d-dākhil?',
        'Shall we measure what’s inside?'
      ),
      line(
        'نَعَمْ، فَالضُّيُوفُ يَجِبُ أَنْ يَأْخُذُوا نَصِيبًا مُتَسَاوِيًا.',
        'Naʿam, fa-ḍ-ḍuyūfu yajibu an yaʾkhudhū naṣīban mutasāwiyan.',
        'Yes, the guests should get equal portions.'
      ),
      line(
        'سَنَمْلَأُ كُلَّ كُوبٍ بِالْمِقْدَارِ نَفْسِهِ.',
        'Sanamlaʾu kulla kūbin bi-l-miqdāri nafsih.',
        'We’ll fill every cup with the same amount.'
      ),
      line(
        'لَا يُزْعِجُنِي اخْتِلَافُ الشَّكْلِ بَعْدَ الْآنِ.',
        'Lā yuzʿijunī khtilāfu sh-shakli baʿda l-ān.',
        'The difference in shape doesn’t bother me any more.'
      ),
      'The tea host brings an old measuring cup. Two of the new cups have to go back on the shelf.'
    ),
    again(
      3,
      1,
      'At the tea counter the jars look equally tall. Ask about their contents.',
      line(
        'إِحْدَى الْجَرَّتَيْنِ أَثْقَلُ مِنَ الْأُخْرَى.',
        'Iḥdā l-jarratayni athqalu mina l-ukhrā.',
        'One jar is heavier than the other.'
      ),
      1,
      'Height alone tells you little about what is inside.'
    )
  ),
  request(
    'WRK-POT-4',
    'Marketplace',
    15,
    'jar',
    'color_blue',
    0,
    'The third piece',
    'Kawthar',
    'Three pieces of broken pottery lie on velvet. Only one edge is blue. Kawthar remembers a blue bowl.',
    line(
      'كَانَ لِأُمِّي وَعَاءٌ أَزْرَقُ. هَذَا كُلُّ مَا بَقِيَ مِنْهُ.',
      'Kāna li-ummī wiʿāʾun azraq. Hādhā kullu mā baqiya minh.',
      'My mother had a blue bowl. This is all that’s left.'
    ),
    path(
      4,
      'trade',
      line(
        'أَيْنَ كَانَ اللَّوْنُ الْأَزْرَقُ؟',
        'Ayna kāna l-lawnu l-azraq?',
        'Where was the blue colour?'
      ),
      line(
        'حَوْلَ الْحَافَةِ فَقَطْ. أَتَذَكَّرُ الْآنَ.',
        'Ḥawla l-ḥāfati faqaṭ. Atadhakkaru l-ān.',
        'Just round the rim. I remember now.'
      ),
      line(
        'حَافَةٌ زَرْقَاءُ وَوَسَطٌ أَبْيَضُ.',
        'Ḥāfatun zarqāʾu wa-wasaṭun abyaḍ.',
        'A blue rim and a white centre.'
      ),
      line(
        'تِلْكَ الدَّائِرَةُ الزَّرْقَاءُ كَانَتْ تَكْفِينِي.',
        'Tilka d-dāʾiratu z-zarqāʾu kānat takfīnī.',
        'That blue circle was enough for me.'
      ),
      'Kawthar holds the blue piece against the new rim. The other two go back in the velvet.'
    ),
    path(
      3,
      'share',
      line('مَاذَا كَانَتْ تَضَعُ فِيهِ؟', 'Mādhā kānat taḍaʿu fīh?', 'What did she put in it?'),
      line(
        'أَرْبَعَ تُفَّاحَاتٍ. لِكُلِّ وَاحِدَةٍ مِنَّا تُفَّاحَةٌ.',
        'Arbaʿa tuffāḥāt. Li-kulli wāḥidatin minnā tuffāḥa.',
        'Four apples. One for each of us.'
      ),
      line(
        'نَحْتَاجُ إِلَى مَكَانٍ لِأَرْبَعِ تُفَّاحَاتٍ.',
        'Naḥtāju ilā makānin li-arbaʿi tuffāḥāt.',
        'We need room for four apples.'
      ),
      line(
        'الْيَوْمَ تَجْتَمِعُ أَخَوَاتِي عِنْدِي.',
        'Al-yawma tajtamiʿu akhawātī ʿindī.',
        'My sisters are getting together at my house today.'
      ),
      'The grocer brings four apples. Kawthar carries them home in the new bowl.'
    ),
    again(
      4,
      1,
      'A customer wants the same box her aunt used. Ask what she carried in it.',
      line(
        'كَانَتْ خَالَتِي تَحْمِلُ صُنْدُوقًا صَغِيرًا إِلَى السُّوقِ.',
        'Kānat khālatī taḥmilu ṣundūqan ṣaghīran ila s-sūq.',
        'My aunt used to carry a small box to market.'
      ),
      1,
      'The ending on “in it” fits both the masculine word for the bowl and the word for this box.'
    )
  ),
  request(
    'WRK-POT-5',
    'Marketplace',
    15,
    'jar',
    'ghilaf',
    0,
    'A circle on paper',
    'Iman',
    'She needs a lid but will not bring the jar. A corner of her folded paper has a round mark on it.',
    line(
      'أُرِيدُ غِطَاءً لِجَرَّةٍ. هَلْ يَجِبُ أَنْ تَرَوْا مَا فِيهَا؟',
      'Urīdu ghiṭāʾan li-jarra. Hal yajibu an taraw mā fīhā?',
      'I need a lid for a jar. Do you have to see what’s in it?'
    ),
    path(
      2,
      'trade',
      line(
        'لَا. هَلْ هَذَا رَسْمُ فَمِ الْجَرَّةِ؟',
        'Lā. Hal hādhā rasmu fami l-jarra?',
        'No. Is this a drawing of the mouth of the jar?'
      ),
      line(
        'نَعَمْ. رَسَمْتُ الْحَافَةَ مِنَ الْخَارِجِ.',
        'Naʿam. Rasamtu l-ḥāfata mina l-khārij.',
        'Yes. I traced round the outside of the rim.'
      ),
      line(
        'سَنَصْنَعُ غِطَاءً فَوْقَ الْحَافَةِ.',
        'Sanaṣnaʿu ghiṭāʾan fawqa l-ḥāfa.',
        'We’ll make a lid that goes over the rim.'
      ),
      line(
        'سَأَحْتَفِظُ بِالرَّسْمِ لِلْمَرَّةِ الْقَادِمَةِ.',
        'Sa-aḥtafiẓu bi-r-rasmi li-l-marrati l-qādima.',
        'I’ll keep the drawing for next time.'
      ),
      'The order book records the width of a circle. Iman takes the drawing home.'
    ),
    path(
      3,
      'share',
      line(
        'لَا. هَلْ عِنْدَكِ خَيْطٌ؟',
        'Lā. Hal ʿindaki khayṭ?',
        'No. Have you got a piece of thread?'
      ),
      line(
        'هَذَا خَيْطٌ لَفَفْتُهُ حَوْلَ عُنُقِهَا.',
        'Hādhā khayṭun lafaftuhu ḥawla ʿunuqihā.',
        'Here’s a thread I wound round its neck.'
      ),
      line(
        'نَحْتَاجُ إِلَى قِيَاسِ الْفَمِ أَيْضًا.',
        'Naḥtāju ilā qiyāsi l-fami ayḍan.',
        'We need the measurement of the mouth too.'
      ),
      line(
        'سَأَعُودُ بِخَيْطٍ ثَانٍ مُخْتَلِفِ اللَّوْنِ.',
        'Sa-aʿūdu bi-khayṭin thānin mukhtalifi l-lawn.',
        'I’ll come back with a second thread in a different colour.'
      ),
      'Two loops of thread hang from the pattern board. The tailor labels one neck and the other rim.'
    ),
    again(
      17,
      7,
      'The tailor has a needle. Answer her question and ask for the other thing she needs.',
      line(
        'هَلْ نَحْتَاجُ إِلَى إِبْرَةٍ أُخْرَى؟',
        'Hal naḥtāju ilā ibratin ukhrā?',
        'Do we need another needle?'
      ),
      1,
      'The same thread can mark a length or mend a sleeve.'
    )
  ),
  request(
    'WRK-POT-6',
    'Marketplace',
    15,
    'jar',
    'ism',
    0,
    'Two little cards',
    'Huda',
    'Huda and her brother have each sent a card for the same box. One reads “For my teacher”. The other reads “For my aunt”.',
    line(
      'أَرَدْنَا أَنْ نُقَدِّمَ هَدِيَّةً وَاحِدَةً مَعًا. لِمَاذَا كَتَبَ أَخِي اسْمًا آخَرَ؟',
      'Aradnā an nuqaddima hadiyyatan wāḥidatan maʿan. Limādhā kataba akhī sman ākhar?',
      'We wanted to give a single present together. Why did my brother write a different name?'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ عَلَّمَ أَخَاكِ الْقِرَاءَةَ؟',
        'Man ʿallama akhāki l-qirāʾa?',
        'Who taught your brother to read?'
      ),
      line(
        'مُعَلِّمِي. أَمَّا خَالَتِي فَعَلَّمَتْنِي أَنَا.',
        'Muʿallimī. Ammā khālatī fa-ʿallamatnī anā.',
        'My teacher. My aunt was the one who taught me.'
      ),
      line(
        'لِنَشْكُرْ مَنْ عَلَّمَنَا الْقِرَاءَةَ.',
        'Li-nashkur man ʿallamanā l-qirāʾa.',
        'Let’s thank those who taught us to read.'
      ),
      line(
        'سَنَهَبُ الْإِبْرِيقَ لِلْمَدْرَسَةِ بِاسْمَيْهِمَا.',
        'Sanahabu l-ibrīqa li-l-madrasati bi-smayhimā.',
        'We’ll give the jug to the school in both their names.'
      ),
      'The teacher makes a place for the jug by the reading corner. The two cards go side by side.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيُمْكِنُ أَنْ نَقْسِمَ الْهَدِيَّةَ؟',
        'A-yumkinu an naqsima l-hadiyya?',
        'Could we split the gift?'
      ),
      line(
        'رُبَّمَا. هَلْ يَكْفِي الثَّمَنُ لِكُوبَيْنِ؟',
        'Rubbamā. Hal yakfī th-thamanu li-kūbayn?',
        'Maybe. Is the money enough for two cups?'
      ),
      line(
        'كُوبَانِ صَغِيرَانِ بِثَمَنِ إِبْرِيقٍ وَاحِدٍ.',
        'Kūbāni ṣaghīrāni bi-thamani ibrīqin wāḥid.',
        'Two small cups for the price of one jug.'
      ),
      line(
        'وَعِنْدَنَا بِطَاقَتَانِ بِالضَّبْطِ!',
        'Wa-ʿindanā biṭāqatāni bi-ḍ-ḍabṭ!',
        'And we have exactly two cards!'
      ),
      'Huda and her brother take a cup apiece. Both cards have room for two signatures.'
    ),
    again(
      24,
      3,
      'The teacher is meeting a pupil and his sister. Ask her about his first lessons.',
      line(
        'أَخِي يَقْرَأُ مُنْذُ سَنَوَاتٍ.',
        'Akhī yaqraʾu mundhu sanawāt.',
        'My brother has been reading for years.'
      ),
      0,
      'Here the question is addressed to the sister. The brother is the person you are asking about.'
    )
  ),
  request(
    'WRK-POT-7',
    'Marketplace',
    15,
    'jar',
    'ism',
    0,
    'Before the kiln',
    'Adil',
    'The clay is still soft. Adil has pressed three letters into the shoulder of the jar. You can make out a name, but a dot has slipped.',
    line(
      'كَتَبْتُ اسْمَ ابْنَتِي بِيَدِي. هَلْ نُدْخِلُ الْجَرَّةَ الْفُرْنَ؟',
      'Katabtu sma bnatī bi-yadī. Hal nudkhilu l-jarrata l-furn?',
      'I wrote my daughter’s name myself. Shall we put the jar in the kiln?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ تَقْرَأُ الْحُرُوفَ مَعِي؟',
        'Hal taqraʾu l-ḥurūfa maʿī?',
        'Will you read the letters with me?'
      ),
      line(
        'نُونٌ، وَاوٌ، رَاءٌ. اسْمُهَا نُورٌ.',
        'Nūn, wāw, rāʾ. Ismuhā Nūr.',
        'Nūn, wāw, rāʾ. Her name is Nur.'
      ),
      line(
        'فَوْقَ النُّونِ نُقْطَةٌ وَاحِدَةٌ.',
        'Fawqa n-nūni nuqṭatun wāḥida.',
        'One dot above the nūn.'
      ),
      line('وَجَدْتُهَا عَلَى إِصْبَعِي!', 'Wajadtuhā ʿalā iṣbaʿī!', 'I found it on my finger!'),
      'Adil puts the dot back himself. A practice tile stays by the kiln door.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ مَعَكَ مِثَالٌ مِنْ خَطِّهَا؟',
        'Hal maʿaka mithālun min khaṭṭihā?',
        'Have you got a sample of her writing?'
      ),
      line(
        'هَذَا دَفْتَرُهَا. كَتَبَتْ نُورٌ اسْمَهَا عَلَيْهِ.',
        'Hādhā daftaruhā. Katabat Nūrun smahā ʿalayh.',
        'This is her notebook. Nur wrote her name on it.'
      ),
      line(
        'لِنُقَارِنِ الْجَرَّةَ بِالدَّفْتَرِ.',
        'Li-nuqārini l-jarrata bi-d-daftar.',
        'Let’s compare the jar with the notebook.'
      ),
      line(
        'تَرَكْتُ النُّقْطَةَ. سَأُضِيفُهَا مِثْلَمَا فَعَلَتْ.',
        'Taraktu n-nuqṭa. Sa-uḍīfuhā mithlamā faʿalat.',
        'I missed the dot. I’ll put it in just as she did.'
      ),
      'The scribe holds up the notebook. A slightly crooked dot now matches the one on the cover.'
    ),
    again(
      23,
      1,
      'A scribe knows the letters but wants to copy the writer’s own hand. Ask the man what he brought.',
      line(
        'أُرِيدُ أَنْ أَكْتُبَ الْعُنْوَانَ كَمَا كَتَبَتْهُ هِيَ.',
        'Urīdu an aktuba l-ʿunwāna kamā katabathu hiya.',
        'I want to write the heading the way she wrote it.'
      ),
      1,
      'A sample lets the scribe study the handwriting as well as the letters.'
    )
  ),
  request(
    'WRK-POT-8',
    'Marketplace',
    15,
    'jar',
    'tin',
    0,
    'The everyday bowl',
    'Sana',
    'The finest bowls keep going back on the shelf. Sana wants one her father will actually use.',
    line(
      'يَخَافُ أَبِي أَنْ يَكْسِرَ شَيْئًا جَمِيلًا. أَلَيْسَ عِنْدَكُمْ شَيْءٌ قَبِيحٌ قَلِيلًا؟',
      'Yakhāfu abī an yaksira shayʾan jamīla. A-laysa ʿindakum shayʾun qabīḥun qalīlan?',
      'My father is afraid of breaking anything beautiful. Haven’t you got something a little ugly?'
    ),
    path(
      1,
      'trade',
      line(
        'مَا رَأْيُكِ فِي هَذَا الْوَعَاءِ الْبَسِيطِ؟',
        'Mā raʾyuki fī hādhā l-wiʿāʾi l-basīṭ?',
        'What do you think of this plain bowl?'
      ),
      line(
        'لَا نَقْشَ عَلَيْهِ، وَلَهُ قَاعٌ عَرِيضٌ. هَذَا جَيِّدٌ.',
        'Lā naqsha ʿalayh, wa-lahu qāʿun ʿarīḍ. Hādhā jayyid.',
        'No decoration and a wide base. That’s good.'
      ),
      line(
        'وِعَاءٌ بَسِيطٌ لِكُلِّ يَوْمٍ.',
        'Wiʿāʾun basīṭun li-kulli yawm.',
        'A plain bowl for every day.'
      ),
      line(
        'لَعَلَّهُ يَضَعُ فِيهِ تَمْرَهُ اللَّيْلَةَ.',
        'Laʿallahu yaḍaʿu fīhi tamrahu l-layla.',
        'Perhaps he’ll put his dates in it tonight.'
      ),
      'The plain wide bowls move off the bottom shelf. A handwritten sign says “Every day”.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ يُرِيحُهُ وُجُودُ بَدِيلٍ؟',
        'Hal yurīḥuhu wujūdu badīl?',
        'Would it put him at ease to have a replacement?'
      ),
      line(
        'نَعَمْ، خَاصَّةً إِذَا عَرَفَ أَيْنَ يَجِدُهُ.',
        'Naʿam, khāṣṣatan idhā ʿarafa ayna yajiduh.',
        'Yes, especially if he knew where to find it.'
      ),
      line(
        'فِي الْمَخْزَنِ وِعَاءٌ آخَرُ مِثْلُهُ.',
        'Fi l-makhzani wiʿāʾun ākharu mithluh.',
        'There’s another bowl like it in the storehouse.'
      ),
      line(
        'سَأُرِيهِ مَكَانَهُ فِي طَرِيقِ الْعَوْدَةِ.',
        'Sa-urīhi makānahu fī ṭarīqi l-ʿawda.',
        'I’ll show him where it is on the way home.'
      ),
      'The storekeeper adds a shelf number to the receipt. Sana’s father can find the same bowl again.'
    ),
    again(
      41,
      1,
      'A customer has a favourite teapot. He worries the shop will run out.',
      line(
        'يَسْأَلُ كُلَّ أُسْبُوعٍ عَنِ الْإِبْرِيقِ الْأَخِيرِ.',
        'Yasʾalu kulla usbūʿin ʿani l-ibrīqi l-akhīr.',
        'Every week he asks about the last teapot.'
      ),
      1,
      'The replacement can be for a teapot or a bowl. The question is about reassurance.'
    )
  ),
];
