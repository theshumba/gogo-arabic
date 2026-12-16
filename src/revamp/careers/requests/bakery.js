// Further counter requests. The picture in Hafsa's hands is described
// entirely in words. The bakery counter keeps its existing loaf motif.
import { request, path, line, again } from './form.js';
export const bakery = [
  request(
    'WRK-BAK-2',
    'Home',
    0,
    'loaf',
    'tariq',
    0,
    'A long road',
    'Omar',
    'He draws six squares in the flour on the counter. In the last one he draws a loaf and puts a question mark beside it.',
    line(
      'سَأَمْشِي سِتَّةَ أَيَّامٍ. لَا أُحِبُّ الْخُبْزَ الْيَابِسَ.',
      'Sa-amshī sittata ayyām. Lā uḥibbu l-khubza l-yābis.',
      'I’ll be walking for six days. I don’t like dry bread.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَمُرُّ بِقَرْيَةٍ فِي الطَّرِيقِ؟',
        'Hal tamurru bi-qaryatin fi ṭ-ṭarīq?',
        'Do you pass through a village on the way?'
      ),
      line(
        'نَعَمْ، أَبِيتُ فِيهَا لَيْلَةً فِي مُنْتَصَفِ الرِّحْلَةِ.',
        'Naʿam, abītu fīhā laylatan fī muntaṣafi r-riḥla.',
        'Yes, I spend a night there halfway through the journey.'
      ),
      line(
        'سَيَنْتَظِرُكَ خُبْزٌ طَازَجٌ هُنَاكَ.',
        'Sayantaẓiruka khubzun ṭāzajun hunāk.',
        'Fresh bread will be waiting for you there.'
      ),
      line(
        'إِذًا سَأَحْمِلُ نِصْفَ الْخُبْزِ فَقَطْ!',
        'Idhan sa-aḥmilu niṣfa l-khubzi faqaṭ!',
        'Then I only have to carry half the bread!'
      ),
      'The village shop keeps the second order. Omar crosses three loaves off his packing list.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ تَأْكُلُ الْحَسَاءَ كُلَّ يَوْمٍ؟',
        'Hal taʾkulu l-ḥasāʾa kulla yawm?',
        'Do you have soup every day?'
      ),
      line(
        'كُلَّ مَسَاءٍ، وَأُحِبُّ أَنْ أَغْمِسَ خُبْزِي فِيهِ.',
        'Kulla masāʾ, wa-uḥibbu an aghmisa khubzī fīh.',
        'Every evening. I like to dip my bread in it.'
      ),
      line(
        'هَذَا خُبْزٌ رَقِيقٌ لِلْحَسَاءِ.',
        'Hādhā khubzun raqīqun li-l-ḥasāʾ.',
        'This is thin bread for the soup.'
      ),
      line(
        'سَيَلِينُ فِي الْحَسَاءِ قَبْلَ أَنْ أَجْلِسَ.',
        'Sayalīnu fi l-ḥasāʾi qabla an ajlis.',
        'It’ll soften in the soup before I sit down.'
      ),
      'Omar sets the soup bowl beside the last square. Thin bread has its own place on the road shelf.'
    ),
    again(
      32,
      4,
      'A guide needs to find a place to rest on a long walk. Ask about the route.',
      line(
        'لَا أَرَى مَكَانًا لِلرَّاحَةِ عَلَى الْخَرِيطَةِ.',
        'Lā arā makānan li-r-rāḥati ʿala l-kharīṭa.',
        'I don’t see a resting place on the map.'
      ),
      0,
      'A question about passing through a village can find a resting place as well as a bakery.'
    )
  ),
  request(
    'WRK-BAK-3',
    'Home',
    0,
    'loaf',
    'duyuf',
    0,
    'The same doorstep',
    'Hind',
    'Two orders for one address. Her brother asked for forty little rolls. Hind wants four large loaves. Only Hind has seen the guest list.',
    line(
      'طَلَبَ أَخِي أَرْبَعِينَ رَغِيفًا صَغِيرًا. أَنَا طَلَبْتُ أَرْبَعَةَ أَرْغِفَةٍ كَبِيرَةٍ.',
      'Ṭalaba akhī arbaʿīna raghīfan ṣaghīra. Anā ṭalabtu arbaʿata arghifatin kabīra.',
      'My brother ordered forty small loaves. I ordered four large ones.'
    ),
    path(
      4,
      'trade',
      line('كَمْ ضَيْفًا دَعَوْتُمْ؟', 'Kam ḍayfan daʿawtum?', 'How many guests did you invite?'),
      line(
        'أَرْبَعِينَ ضَيْفًا. يَكْفِي كُلَّ وَاحِدٍ رَغِيفٌ صَغِيرٌ.',
        'Arbaʿīna ḍayfa. Yakfī kulla wāḥidin raghīfun ṣaghīr.',
        'Forty guests. One small loaf each will do.'
      ),
      line(
        'لِكُلِّ ضَيْفٍ رَغِيفٌ صَغِيرٌ.',
        'Li-kulli ḍayfin raghīfun ṣaghīr.',
        'A small loaf for each guest.'
      ),
      line(
        'حَسَنًا، أَلْغُوا طَلَبِي وَأَبْقُوا طَلَبَ أَخِي.',
        'Ḥasanan, alghū ṭalabī wa-abqū ṭalaba akhī.',
        'All right, cancel my order and keep my brother’s.'
      ),
      'A single slip stays on the hook. The forty guests each take a roll.'
    ),
    path(
      3,
      'share',
      line(
        'كَمْ شَخْصًا يَجْلِسُ إِلَى كُلِّ مَائِدَةٍ؟',
        'Kam shakhṣan yajlisu ilā kulli māʾida?',
        'How many people sit at each table?'
      ),
      line(
        'عَشَرَةٌ عِنْدَ كُلِّ مَائِدَةٍ. عِنْدَنَا أَرْبَعُ مَوَائِدَ.',
        'ʿAsharatun ʿinda kulli māʾida. ʿIndanā arbaʿu mawāʾid.',
        'Ten at each table. We have four tables.'
      ),
      line(
        'لِكُلِّ مَائِدَةٍ رَغِيفٌ كَبِيرٌ.',
        'Li-kulli māʾidatin raghīfun kabīr.',
        'A large loaf for each table.'
      ),
      line(
        'سَأُخْبِرُ أَخِي أَنَّ أَرْبَعَةً تَكْفِي.',
        'Sa-ukhbiru akhī anna arbaʿatan takfī.',
        'I’ll tell my brother that four will do.'
      ),
      'The caterer sets a board in the middle of each table and brings back the unused baskets.'
    ),
    again(
      5,
      2,
      'The caterer has the total number of guests but needs the seating plan.',
      line(
        'عَرَفْتُ عَدَدَ الضُّيُوفِ. كَيْفَ أُوَزِّعُ الْأَطْبَاقَ؟',
        'ʿAraftu ʿadada ḍ-ḍuyūf. Kayfa uwazziʿu l-aṭbāq?',
        'I know how many guests there are. How should I spread out the plates?'
      ),
      1,
      'The question with “each table” gives the missing number per table.'
    )
  ),
  request(
    'WRK-BAK-4',
    'Home',
    0,
    'loaf',
    'jamal',
    0,
    'Two curves in flour',
    'Hafsa',
    'A girl holds up a drawing, then turns it the other way up. She has promised to take home a very particular loaf.',
    line(
      'هَذَا جَمَلِي. أُرِيدُ رَغِيفًا عَلَى شَكْلِهِ.',
      'Hādhā jamalī. Urīdu raghīfan ʿalā shaklih.',
      'This is my camel. I’d like a loaf shaped like it.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ يَبْدَأُ الْخَطُّ الطَّوِيلُ؟',
        'Ayna yabdaʾu l-khaṭṭu ṭ-ṭawīl?',
        'Where does the long line begin?'
      ),
      line(
        'هُنَا عِنْدَ الرَّقَبَةِ. تَمْتَدُّ حَتَّى تَصِلَ إِلَى الشَّجَرَةِ.',
        'Hunā ʿinda r-raqaba. Tamtaddu ḥattā taṣila ila sh-shajara.',
        'Here at the neck. It stretches all the way to the tree.'
      ),
      line(
        'سَأَتْرُكُ هَذَا الطَّرَفَ طَوِيلًا.',
        'Sa-atruku hādhā ṭ-ṭarafa ṭawīlan.',
        'I’ll leave this end long.'
      ),
      line(
        'الْآنَ يَسْتَطِيعُ أَنْ يَأْكُلَ الْوَرَقَ!',
        'Al-āna yastaṭīʿu an yaʾkula l-waraq!',
        'Now he can eat the leaves!'
      ),
      'Hafsa takes home a long curved loaf. The illustrator adds a leaf to her paper bag.'
    ),
    path(
      2,
      'trade',
      line('مَا هَذَا فِي الْوَسَطِ؟', 'Mā hādhā fi l-wasaṭ?', 'What’s this in the middle?'),
      line(
        'سَنَامٌ كَبِيرٌ، وَلَيْسَ جَبَلًا!',
        'Sanāmun kabīr, wa-laysa jabalan!',
        'A big hump. It’s not a mountain!'
      ),
      line(
        'سَأَرْفَعُ وَسَطَ الرَّغِيفِ قَلِيلًا.',
        'Sa-arfaʿu wasaṭa r-raghīfi qalīlan.',
        'I’ll raise the middle of the loaf a little.'
      ),
      line(
        'حَتَّى أَخِي سَيَعْرِفُهُ الْآنَ.',
        'Ḥattā akhī sayaʿrifuhu l-ān.',
        'Even my brother will recognise him now.'
      ),
      'A high centre on a round loaf earns a new name at this counter. Hafsa calls it the hump.'
    ),
    again(
      27,
      1,
      'An illustrator can see both ends of a long border. Something is hidden under the fold.',
      line(
        'فَتَحْتُ الْوَرَقَةَ فَظَهَرَ شَيْءٌ بَيْنَ الطَّرَفَيْنِ.',
        'Fataḥtu l-waraqata fa-ẓahara shayʾun bayna ṭ-ṭarafayn.',
        'I opened the paper and something appeared between the two ends.'
      ),
      1,
      'The word for the middle can locate a shape on a loaf or a sheet of paper.'
    )
  ),
  request(
    'WRK-BAK-5',
    'Home',
    0,
    'loaf',
    'nafidha',
    0,
    'Through the window',
    'Nabil',
    'The miller called up to the open window and kept walking. Nabil was sweeping outside. Between you, you may have heard the whole order.',
    line(
      'سَمِعْتُ كَلِمَةَ ثَلَاثَةٍ فَقَطْ. مَاذَا قَالَ بَعْدَهَا؟',
      'Samiʿtu kalimata “thalātha” faqaṭ. Mādhā qāla baʿdahā?',
      'I only heard the word “three”. What did he say after it?'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ كَانَ يَحْمِلُ سَلَّتَهُ؟',
        'Hal kāna yaḥmilu sallatah?',
        'Was he carrying his basket?'
      ),
      line(
        'نَعَمْ، وَفِيهَا وَرَقَةٌ. هَا هِيَ تَحْتَ النَّافِذَةِ.',
        'Naʿam, wa-fīhā waraqa. Hā hiya taḥta n-nāfidha.',
        'Yes, with a note in it. Here it is under the window.'
      ),
      line(
        'فِي الْوَرَقَةِ ثَلَاثَةُ أَرْغِفَةٍ لِلْمَطْحَنَةِ.',
        'Fi l-waraqati thalāthatu arghifatin li-l-maṭḥana.',
        'The slip says three loaves for the mill.'
      ),
      line(
        'هَذَا خَطُّهُ. أَعْرِفُهُ مِنْ حَرْفِ الْمِيمِ.',
        'Hādhā khaṭṭuh. Aʿrifuhu min ḥarfi l-mīm.',
        'That’s his handwriting. I recognise the letter mīm.'
      ),
      'The signed slip travels back inside the basket. A peg by the window keeps the next one from blowing away.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ سَمِعَ آخِرَ الْجُمْلَةِ؟',
        'Man samiʿa ākhira l-jumla?',
        'Who heard the end of the sentence?'
      ),
      line(
        'الْحَمَّالُ. سَمِعَ كَلِمَتَيْنِ فَقَطْ، أَرْغِفَةً وَالْمَطْحَنَةَ.',
        'Al-ḥammāl. Samiʿa kalimatayni faqaṭ, arghifatan wa-l-maṭḥana.',
        'The porter. He heard just two words, loaves and mill.'
      ),
      line(
        'هَلْ طَلَبْتَ ثَلَاثَةَ أَرْغِفَةٍ لِلْمَطْحَنَةِ؟',
        'Hal ṭalabta thalāthata arghifatin li-l-maṭḥana?',
        'Did you order three loaves for the mill?'
      ),
      line(
        'عَادَ الْحَمَّالُ بِالْجَوَابِ. قَالَ الطَّحَّانُ نَعَمْ.',
        'ʿĀda l-ḥammālu bi-l-jawāb. Qāla ṭ-ṭaḥḥānu naʿam.',
        'The porter brought back an answer. The miller said yes.'
      ),
      'The porter waits for a reply before the order goes into the oven. Next time the miller waits too.'
    ),
    again(
      31,
      6,
      'The buyer may have left a basket on the cart. Ask whether it was with him.',
      line(
        'عَثَرْتُ عَلَى سَلَّةٍ بَعْدَ نُزُولِ الرَّجُلِ.',
        'ʿAthartu ʿalā sallatin baʿda nuzūli r-rajul.',
        'I found a basket after the man got off.'
      ),
      0,
      'The ending on “his basket” tells the porter whose basket you mean.'
    )
  ),
  request(
    'WRK-BAK-6',
    'Home',
    0,
    'loaf',
    'waqt',
    0,
    'Two blue bags',
    'Amina',
    'Two households need identical loaves an hour apart. Both use a blue bag. Amina asks you to make sure they can come separately.',
    line(
      'نُرِيدُ الرَّغِيفَ نَفْسَهُ، وَلَكِنْ لَا نُرِيدُ أَنْ نَلْتَقِيَ عِنْدَ الْبَابِ.',
      'Nurīdu r-raghīfa nafsah, wa-lākin lā nurīdu an naltaqiya ʿinda l-bāb.',
      'We want the same loaf, but we don’t want to meet at the door.'
    ),
    path(
      4,
      'trade',
      line(
        'أَيُّ الْمَوْعِدَيْنِ يُنَاسِبُكُمْ؟',
        'Ayyu l-mawʿidayni yunāsibukum?',
        'Which of the two times suits you?'
      ),
      line(
        'التَّاسِعَةُ. سَنَرْحَلُ قَبْلَ الْعَاشِرَةِ.',
        'At-tāsiʿa. Sanarḥalu qabla l-ʿāshira.',
        'Nine. We’ll leave before ten.'
      ),
      line(
        'مَوْعِدُكُمْ فِي السَّاعَةِ التَّاسِعَةِ.',
        'Mawʿidukum fi s-sāʿati t-tāsiʿa.',
        'Your appointment is at nine.'
      ),
      line(
        'شُكْرًا. لِنَكْتُبِ الْوَقْتَ عَلَى الْكِيسِ.',
        'Shukran. Li-naktubi l-waqta ʿala l-kīs.',
        'Thank you. Let’s write the time on the bag.'
      ),
      'The two blue bags hang on separate hooks marked nine and ten. Neither has a family name on it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نُرْسِلُهُ إِلَى الْبَيْتِ؟',
        'Hal nursiluhu ila l-bayt?',
        'Shall we send it to the house?'
      ),
      line(
        'نَعَمْ. سَيَكُونُ أَحَدُنَا هُنَاكَ عِنْدَ الْعَاشِرَةِ.',
        'Naʿam. Sayakūnu aḥadunā hunāka ʿinda l-ʿāshira.',
        'Yes. One of us will be there at ten.'
      ),
      line(
        'سَيَصِلُ الرَّغِيفُ فِي الْعَاشِرَةِ.',
        'Sayaṣilu r-raghīfu fi l-ʿāshira.',
        'The loaf will arrive at ten.'
      ),
      line(
        'سَأُعْطِي الْعُنْوَانَ لِلرَّسُولِ بِنَفْسِي.',
        'Sa-uʿṭi l-ʿunwāna li-r-rasūli bi-nafsī.',
        'I’ll give the address to the courier myself.'
      ),
      'One loaf leaves at nine. Amina’s goes to the courier’s shelf for delivery at ten.'
    ),
    again(
      33,
      4,
      'A courier has two possible collection times and one address.',
      line(
        'أَسْتَطِيعُ الْمَجِيءَ فِي الْخَامِسَةِ أَوِ السَّادِسَةِ.',
        'Astaṭīʿu l-majīʾa fi l-khāmisati awi s-sādisa.',
        'I can come at five or six.'
      ),
      0,
      'The dual ending in the question makes it a choice between two appointments.'
    )
  ),
  request(
    'WRK-BAK-7',
    'Home',
    0,
    'loaf',
    'zayt',
    0,
    'A familiar scent',
    'Zahra',
    'Every morning Zahra stops at the counter, closes her eyes and breathes in. Today she opens them very quickly.',
    line(
      'رَائِحَةُ الْخُبْزِ مُخْتَلِفَةٌ الْيَوْمَ. مَاذَا غَيَّرْتُمْ؟',
      'Rāʾiḥatu l-khubzi mukhtalifatun al-yawm. Mādhā ghayyartum?',
      'The bread smells different today. What did you change?'
    ),
    path(
      2,
      'trade',
      line(
        'أَيْنَ تَكُونُ الرَّائِحَةُ أَقْوَى؟',
        'Ayna takūnu r-rāʾiḥatu aqwā?',
        'Where is the smell strongest?'
      ),
      line(
        'تَحْتَ الرَّغِيفِ، حَيْثُ يُلَامِسُ الصِّينِيَّةَ.',
        'Taḥta r-raghīf, ḥaythu yulāmisu ṣ-ṣīniyya.',
        'Under the loaf, where it touches the tray.'
      ),
      line(
        'دَهَنَّا الصِّينِيَّةَ بِزَيْتِ الزَّيْتُونِ.',
        'Dahannā ṣ-ṣīniyyata bi-zayti z-zaytūn.',
        'We brushed the tray with olive oil.'
      ),
      line(
        'عَرَفْتُهَا! هَذِهِ رَائِحَةُ مَعْصَرَةِ أَبِي.',
        'ʿAraftuhā! Hādhihi rāʾiḥatu maʿṣarati abī.',
        'I know that smell! It’s my father’s oil press.'
      ),
      'The baker adds the tray oil to the ingredient card. Zahra takes a second loaf to her father.'
    ),
    path(
      3,
      'share',
      line(
        'بِمَ تُذَكِّرُكِ هَذِهِ الرَّائِحَةُ؟',
        'Bi-ma tudhakkiruki hādhihi r-rāʾiḥa?',
        'What does this smell remind you of?'
      ),
      line(
        'بِالزَّيْتُونِ الَّذِي كُنَّا نَقْطِفُهُ فِي الْخَرِيفِ.',
        'Bi-z-zaytūni lladhī kunnā naqṭifuhu fi l-kharīf.',
        'The olives we used to pick in autumn.'
      ),
      line(
        'هَذَا زَيْتٌ مِنَ الْبُسْتَانِ الْقَدِيمِ.',
        'Hādhā zaytun mina l-bustāni l-qadīm.',
        'This oil is from the old orchard.'
      ),
      line(
        'كُنْتُ أَظُنُّ أَنَّ الْأَشْجَارَ لَمْ تَعُدْ تُثْمِرُ.',
        'Kuntu aẓunnu anna l-ashjāra lam taʿud tuthmir.',
        'I thought the trees had stopped bearing fruit.'
      ),
      'The orchard keeper sends a new label with the name of the grove. Zahra circles it for her father.'
    ),
    again(
      9,
      6,
      'A visitor to the orchard is trying to remember a place from childhood.',
      line(
        'أَعْرِفُ هَذِهِ الرَّائِحَةَ مُنْذُ طُفُولَتِي.',
        'Aʿrifu hādhihi r-rāʾiḥata mundhu ṭufūlatī.',
        'I’ve known this smell since childhood.'
      ),
      1,
      'Ask what a scent brings to mind. Here you’re addressing one woman.'
    )
  ),
  request(
    'WRK-BAK-8',
    'Home',
    0,
    'loaf',
    'khubz',
    0,
    'Under the string',
    'Mazin',
    'He has tried to tie the parcel three times. The fourth time he slips a blank card under the string.',
    line(
      'كَسَرْتُ طَبَقَ جَارِي. أَلَا يَكْفِي أَنْ أُرْسِلَ إِلَيْهِ رَغِيفًا؟',
      'Kasartu ṭabaqa jārī. Alā yakfī an ursila ilayhi raghīfan?',
      'I broke my neighbour’s plate. Isn’t sending him a loaf enough?'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَكْتُبُ لَهُ كَلِمَتَيْنِ؟',
        'Hal naktubu lahu kalimatayn?',
        'Shall we write him a couple of words?'
      ),
      line(
        'نَعَمْ. أُرِيدُ أَنْ يَعْرِفَ أَنَّنِي آسِفٌ.',
        'Naʿam. Urīdu an yaʿrifa annanī āsif.',
        'Yes. I want him to know I’m sorry.'
      ),
      line(
        'أَنَا آسِفٌ لِأَنِّي كَسَرْتُ طَبَقَكَ.',
        'Anā āsifun li-annī kasartu ṭabaqak.',
        'I’m sorry I broke your plate.'
      ),
      line(
        'هَذِهِ كَلِمَاتِي. سَأَكْتُبُ اسْمِي تَحْتَهَا.',
        'Hādhihi kalimātī. Sa-aktubu smī taḥtahā.',
        'Those are my words. I’ll sign my name underneath.'
      ),
      'The scribe leaves a line for Mazin’s own hand. He takes the parcel across the lane himself.'
    ),
    path(
      4,
      'trade',
      line(
        'مَاذَا سَتَقُولُ لَهُ عِنْدَ الْبَابِ؟',
        'Mādhā sataqūlu lahu ʿinda l-bāb?',
        'What will you say to him at the door?'
      ),
      line(
        'سَأَعْتَذِرُ وَأَعْرِضُ عَلَيْهِ طَبَقًا بَدِيلًا.',
        'Sa-aʿtadhiru wa-aʿriḍu ʿalayhi ṭabaqan badīlan.',
        'I’ll apologise and offer him a replacement plate.'
      ),
      line(
        'أَعْتَذِرُ. هَلْ تَقْبَلُ طَبَقًا بَدِيلًا؟',
        'Aʿtadhir. Hal taqbalu ṭabaqan badīlan?',
        'I apologise. Would you accept a replacement plate?'
      ),
      line(
        'سَأَقُولُهَا بِنَفْسِي. لَا حَاجَةَ إِلَى الْبِطَاقَةِ.',
        'Sa-aqūluhā bi-nafsī. Lā ḥājata ila l-biṭāqa.',
        'I’ll say it myself. I don’t need the card.'
      ),
      'Mazin practises at the counter before crossing the lane. He leaves the blank card for the next person.'
    ),
    again(
      23,
      2,
      'Someone wants help with a very short thank-you note for his teacher.',
      line(
        'أُرِيدُ أَنْ أَشْكُرَ مُعَلِّمِي. مَعِي وَرَقَةٌ صَغِيرَةٌ.',
        'Urīdu an ashkura muʿallimī. Maʿī waraqatun ṣaghīra.',
        'I want to thank my teacher. I have a small piece of paper.'
      ),
      0,
      'The same offer to write a few words works for thanks as well as an apology.'
    )
  ),
];
