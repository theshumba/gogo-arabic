import { request, path, line, again } from './form.js';
export const grower = [
  request(
    'WRK-GRO-1',
    'Farmland',
    8,
    'leaf',
    'zill',
    0,
    'In time for summer',
    'Anas',
    'He is standing in a patch of hot sunlight. He wants a tree in this spot and six people sitting under it next summer.',
    line(
      'هَلْ أَجِدُ ظِلًّا هُنَا فِي الصَّيْفِ الْقَادِمِ؟',
      'Hal ajidu ẓillan hunā fi ṣ-ṣayfi l-qādim?',
      'Will there be shade here next summer?'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَقْبَلُ ظِلًّا مِنْ قُمَاشٍ؟',
        'Hal taqbalu ẓillan min qumāsh?',
        'Would you accept shade from cloth?'
      ),
      line(
        'نَعَمْ، حَتَّى تَكْبُرَ الشَّجَرَةُ.',
        'Naʿam, ḥattā takbura sh-shajara.',
        'Yes, until the tree grows.'
      ),
      line(
        'الْقُمَاشُ لِلصَّيْفِ وَالشَّجَرَةُ لِلْمُسْتَقْبَلِ.',
        'Al-qumāshu li-ṣ-ṣayfi wa-sh-shajaratu li-l-mustaqbal.',
        'Cloth for this summer and a tree for the future.'
      ),
      line(
        'هَكَذَا نَجْلِسُ مَعًا مِنَ الْعَامِ الْأَوَّلِ.',
        'Hākadhā najlisu maʿan mina l-ʿāmi l-awwal.',
        'Then we can sit together from the first year.'
      ),
      'A roll of canvas waits at the weaver’s. The young tree gets its own date in the garden book.'
    ),
    path(
      4,
      'trade',
      line(
        'مَتَى يَصِلُ ظِلُّ الْجِدَارِ إِلَى هُنَا؟',
        'Matā yaṣilu ẓillu l-jidāri ilā hunā?',
        'When does the shadow of the wall reach here?'
      ),
      line(
        'بَعْدَ الْعَصْرِ. يُمْكِنُنَا أَنْ نُؤَخِّرَ جَلْسَتَنَا.',
        'Baʿda l-ʿaṣr. Yumkinunā an nuʾakhkhira jalsatanā.',
        'Late in the afternoon. We could sit down later.'
      ),
      line(
        'نَجْلِسُ فِي ظِلِّ الْجِدَارِ.',
        'Najlisu fī ẓilli l-jidār.',
        'We’ll sit in the shade of the wall.'
      ),
      line(
        'وَنَغْرِسُ الشَّجَرَةَ الْيَوْمَ لِتَأْخُذَ وَقْتَهَا.',
        'Wa-naghrisu sh-shajarata l-yawma li-taʾkhudha waqtahā.',
        'And we’ll plant the tree today so it can take its time.'
      ),
      'Six little chalk marks follow the edge of the wall’s afternoon shadow. The tree stands where it can grow.'
    ),
    again(
      16,
      2,
      'The weaver is choosing an awning for an open market stall.',
      line(
        'لَا جِدَارَ لِهَذَا الدُّكَّانِ وَلَا سَقْفَ.',
        'Lā jidāra li-hādhā d-dukkāni wa-lā saqf.',
        'This stall has no wall or roof.'
      ),
      0,
      'Offer shade from cloth. There is no wall to cast a shadow.'
    )
  ),
  request(
    'WRK-GRO-2',
    'Farmland',
    8,
    'leaf',
    'maa',
    0,
    'Where the keys go',
    'Nura',
    'She has tried keeping a garden diary. There are five careful entries, then every page is blank.',
    line(
      'أَنْسَى أَنْ أَسْقِيَ النَّبَاتَ. ثُمَّ أَنْسَى أَيْنَ وَضَعْتُ الدَّفْتَرَ.',
      'Ansā an asqiya n-nabāt. Thumma ansā ayna waḍaʿtu d-daftar.',
      'I forget to water the plants. Then I forget where I put the notebook.'
    ),
    path(
      1,
      'trade',
      line(
        'مَاذَا تَفْعَلِينَ كُلَّ صَبَاحٍ؟',
        'Mādhā tafʿalīna kulla ṣabāḥ?',
        'What do you do every morning?'
      ),
      line(
        'آخُذُ مَفَاتِيحِي مِنَ الرَّفِّ عِنْدَ الْبَابِ.',
        'Ākhudhu mafātīḥī mina r-raffi ʿinda l-bāb.',
        'I take my keys from the shelf by the door.'
      ),
      line(
        'نَضَعُ الْإِبْرِيقَ بِجَانِبِ الْمَفَاتِيحِ.',
        'Naḍaʿu l-ibrīqa bi-jānibi l-mafātīḥ.',
        'We’ll put the jug beside the keys.'
      ),
      line(
        'كُلَّمَا خَرَجْتُ سَأَتَذَكَّرُ الْحَدِيقَةَ.',
        'Kullamā kharajtu sa-atadhakkaru l-ḥadīqa.',
        'Whenever I go out I’ll remember the garden.'
      ),
      'A jug now stands by the keys. The diary stays in the drawer until Nura wants it.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَمُرُّ بِالْحَدِيقَةِ مَعَكِ؟',
        'Man yamurru bi-l-ḥadīqati maʿaki?',
        'Who passes the garden with you?'
      ),
      line(
        'جَارَتِي تَمُرُّ بِي كُلَّ يَوْمٍ فِي طَرِيقِهَا إِلَى السُّوقِ.',
        'Jāratī tamurru bī kulla yawmin fī ṭarīqihā ila s-sūq.',
        'My neighbour stops by every day on her way to market.'
      ),
      line(
        'لِنَسْأَلْ جَارَتَكِ عَنِ السَّقْيِ.',
        'Li-nasʾal jārataki ʿani s-saqy.',
        'Let’s ask your neighbour about watering.'
      ),
      line(
        'هِيَ أَيْضًا تَنْسَى! سَتُذَكِّرُ إِحْدَانَا الْأُخْرَى.',
        'Hiya ayḍan tansā! Satudhakkiru iḥdānā l-ukhrā.',
        'She forgets too! We’ll remind each other.'
      ),
      'The irrigator marks both gardens on one card. The two neighbours check them together on the way to market.'
    ),
    again(
      10,
      7,
      'A new assistant is planning her first hour by the channels. Ask about her routine.',
      line(
        'أُرِيدُ تَرْتِيبَ عَمَلِي قَبْلَ وُصُولِ الْمَاءِ.',
        'Urīdu tartība ʿamalī qabla wuṣūli l-māʾ.',
        'I want to organise my work before the water arrives.'
      ),
      0,
      'The morning question invites a description of what she does each day.'
    )
  ),
  request(
    'WRK-GRO-4',
    'Farmland',
    8,
    'leaf',
    'palaceGardensHedge',
    0,
    'Her brother’s goats',
    'Lubna',
    'One side of the hedge has been eaten down to the stems. Her brother points to the empty feeding trough.',
    line(
      'أُرِيدُ سِيَاجًا يَحْمِي حَدِيقَتِي وَلَا يَغْضَبُ مِنْهُ أَخِي.',
      'Urīdu siyājan yaḥmī ḥadīqatī wa-lā yaghḍabu minhu akhī.',
      'I want a fence that protects my garden without upsetting my brother.'
    ),
    path(
      3,
      'share',
      line(
        'مِنْ أَيْنَ تَدْخُلُ الْمَاعِزُ؟',
        'Min ayna tadkhulu l-māʿiz?',
        'Where do the goats come in?'
      ),
      line(
        'مِنْ فَتْحَةٍ تَرَكْنَاهَا لِعَرَبَةِ الْعَلَفِ.',
        'Min fatḥatin taraknāhā li-ʿarabati l-ʿalaf.',
        'Through a gap we left for the feed cart.'
      ),
      line(
        'لِنَصْنَعْ بَوَّابَةً بِعَرْضِ الْعَرَبَةِ.',
        'Li-naṣnaʿ bawwābatan bi-ʿarḍi l-ʿaraba.',
        'Let’s make a gate as wide as the cart.'
      ),
      line(
        'يَسْتَطِيعُ أَخِي إِغْلَاقَهَا بَعْدَ مَرُورِهِ.',
        'Yastaṭīʿu akhī ighlāqahā baʿda murūrih.',
        'My brother can close it after he passes through.'
      ),
      'The herd keeper adds a gate to the drawing. A cartwheel fits through on either side.'
    ),
    path(
      1,
      'trade',
      line(
        'أَيْنَ يَنْتَظِرُ أَخُوكِ الْعَرَبَةَ؟',
        'Ayna yantaẓiru akhūki l-ʿaraba?',
        'Where does your brother wait for the cart?'
      ),
      line(
        'عِنْدَ السِّيَاجِ. تَتْبَعُهُ الْمَاعِزُ إِلَى هُنَاكَ.',
        'ʿInda s-siyāj. Tatbaʿuhu l-māʿizu ilā hunāk.',
        'By the fence. The goats follow him there.'
      ),
      line(
        'مَوْعِدُ الْعَرَبَةِ عِنْدَ الْحَظِيرَةِ.',
        'Mawʿidu l-ʿarabati ʿinda l-ḥaẓīra.',
        'The cart will meet him at the pen.'
      ),
      line(
        'أَعْجَبَتْهُ الْفِكْرَةُ. الطَّرِيقُ أَقْصَرُ.',
        'Aʿjabat-hu l-fikra. Aṭ-ṭarīqu aqṣar.',
        'He likes the idea. It’s a shorter walk.'
      ),
      'A new drop-off sign moves the morning crowd away from the hedge. Both siblings initial it.'
    ),
    again(
      11,
      3,
      'A delivery driver wants to meet a woman’s brother with a load of straw. Find the meeting place.',
      line(
        'لَا أَرَى أَخَاهَا عِنْدَ الْبَوَّابَةِ.',
        'Lā arā akhāhā ʿinda l-bawwāba.',
        'I don’t see her brother by the gate.'
      ),
      1,
      'Ask the sister directly where he is waiting for the cart.'
    )
  ),
  request(
    'WRK-GRO-5',
    'Farmland',
    8,
    'leaf',
    'zahra',
    0,
    'A date for the flowers',
    'Karim',
    'His mother wants to visit when the flowers open. He wants the flowers to open when his mother visits. Neither has sent a date.',
    line(
      'سَأَلْتُ أُمِّي مَتَى تَأْتِي. قَالَتْ عِنْدَمَا تَتَفَتَّحُ الْأَزْهَارُ.',
      'Saʾaltu ummī matā taʾtī. Qālat ʿindamā tatafattaḥu l-azhār.',
      'I asked my mother when she’s coming. She said when the flowers open.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نُرْسِلُ لَهَا خَبَرًا عِنْدَ ظُهُورِ الْبَرَاعِمِ؟',
        'Hal nursilu lahā khabaran ʿinda ẓuhūri l-barāʿim?',
        'Shall we send her word when the buds appear?'
      ),
      line(
        'نَعَمْ، فَهِيَ تَحْتَاجُ إِلَى يَوْمَيْنِ لِلسَّفَرِ.',
        'Naʿam, fa-hiya taḥtāju ilā yawmayni li-s-safar.',
        'Yes. She needs two days for the journey.'
      ),
      line(
        'نَكْتُبُ عِنْدَ ظُهُورِ أَوَّلِ بُرْعُمٍ.',
        'Naktubu ʿinda ẓuhūri awwali burʿum.',
        'We’ll write when the first bud appears.'
      ),
      line(
        'سَأُعِدُّ الرِّسَالَةَ مِنَ الْآنَ.',
        'Sa-uʿiddu r-risālata mina l-ān.',
        'I’ll get the letter ready now.'
      ),
      'The invitation lies beside the window with the date left blank.'
    ),
    path(
      3,
      'share',
      line(
        'مَا الزَّهْرَةُ الَّتِي تُحِبُّهَا؟',
        'Mā z-zahratu llatī tuḥibbuhā?',
        'Which flower does she like?'
      ),
      line(
        'تُحِبُّ زَهْرَ اللَّيْمُونِ أَكْثَرَ مِنْ كُلِّ شَيْءٍ.',
        'Tuḥibbu zahra l-laymūni akthara min kulli shayʾ.',
        'She likes lemon blossom best of all.'
      ),
      line(
        'لِنَسْأَلْ صَاحِبَ بُسْتَانِ اللَّيْمُونِ.',
        'Li-nasʾal ṣāḥiba bustāni l-laymūn.',
        'Let’s ask the owner of the lemon orchard.'
      ),
      line(
        'لَعَلَّهُ يَذْكُرُ مَتَى أَزْهَرَتْ أَشْجَارُهُ الْعَامَ الْمَاضِيَ.',
        'Laʿallahu yadhkuru matā azharat ashjāruhu l-ʿāma l-māḍī.',
        'Perhaps he remembers when his trees flowered last year.'
      ),
      'The orchard keeper pencils in last year’s week as an estimate. Karim keeps the whole week free.'
    ),
    again(
      9,
      1,
      'An orchard keeper wants to choose a flower for a visitor’s room.',
      line(
        'سَتَجِدُ بَاقَةً صَغِيرَةً عَلَى مَائِدَتِهَا.',
        'Satajidu bāqatan ṣaghīratan ʿalā māʾidatihā.',
        'She’ll find a small bouquet on her table.'
      ),
      1,
      'Find her favourite flower. The visit is already arranged.'
    )
  ),
  request(
    'WRK-GRO-6',
    'Farmland',
    8,
    'leaf',
    'hamidTaste',
    0,
    'Twelve of the sour ones',
    'Badr',
    'He brings a dozen empty spaces in a wooden tray. When you point to the lemons, he shakes his head.',
    line(
      'أُرِيدُ اثْنَتَيْ عَشْرَةَ ثَمَرَةً حَامِضَةً، وَلَكِنْ لَيْسَ إِلَى هَذَا الْحَدِّ.',
      'Urīdu thnatay ʿashrata thamaratan ḥāmiḍa, wa-lākin laysa ilā hādhā l-ḥadd.',
      'I want twelve sour fruits, but not quite that sour.'
    ),
    path(
      2,
      'trade',
      line(
        'أَهِيَ أَحْمَضُ مِنَ التُّفَّاحِ؟',
        'A-hiya aḥmaḍu mina t-tuffāḥ?',
        'More sour than apples?'
      ),
      line(
        'مِثْلَ التُّفَّاحِ الْأَخْضَرِ تَمَامًا.',
        'Mithla t-tuffāḥi l-akhḍari tamāman.',
        'Exactly like green apples.'
      ),
      line(
        'هَذِهِ تُفَّاحَاتٌ خَضْرَاءُ حَامِضَةٌ.',
        'Hādhihi tuffāḥātun khaḍrāʾu ḥāmiḍa.',
        'These are tart green apples.'
      ),
      line(
        'اِمْلَأِ الصِّينِيَّةَ مِنْ هَذِهِ الشَّجَرَةِ.',
        'Imlaʾi ṣ-ṣīniyyata min hādhihi sh-shajara.',
        'Fill the tray from this tree.'
      ),
      'Badr ties a green ribbon to the tray. Next time he can point to the right tree.'
    ),
    path(
      3,
      'share',
      line(
        'لِأَيِّ طَبَقٍ تُرِيدُهَا؟',
        'Li-ayyi ṭabaqin turīduhā?',
        'Which dish do you want them for?'
      ),
      line(
        'لِلسَّلَطَةِ. أُحِبُّ حُمُوضَةَ الرُّمَّانِ فِيهَا.',
        'Li-s-salaṭa. Uḥibbu ḥumūḍata r-rummāni fīhā.',
        'For salad. I like the tartness of pomegranate in it.'
      ),
      line(
        'نَخْتَارُ رُمَّانًا حَامِضًا لِلسَّلَطَةِ.',
        'Nakhtāru rummānan ḥāmiḍan li-s-salaṭa.',
        'We’ll choose tart pomegranates for the salad.'
      ),
      line(
        'سَيُسَرُّ الطَّبَّاخُ بِهَذَا الِاخْتِيَارِ.',
        'Sa-yusarru ṭ-ṭabbākhu bi-hādhā l-ikhtiyār.',
        'The cook will be pleased with that choice.'
      ),
      'The cook takes the full tray. He writes “like a pomegranate” on the order card in place of “sour”.'
    ),
    again(
      2,
      4,
      'A cook is sorting lemons between soup and salad. Ask about their destination.',
      line(
        'هَذِهِ اللَّيْمُونَاتُ لِي وَتِلْكَ لَكَ.',
        'Hādhihi l-laymūnātu lī wa-tilka lak.',
        'These lemons are for me and those ones are for you.'
      ),
      1,
      'Ask which dish the fruit is for. The flavour is already known.'
    )
  ),
  request(
    'WRK-GRO-7',
    'Farmland',
    8,
    'leaf',
    'shajara',
    0,
    'A tree between brothers',
    'Sami',
    'The brothers have each paid half. They have arrived at different times and brought different plans.',
    line(
      'أُرِيدُهَا عِنْدَ بِئْرِي. يَقُولُ أَخِي إِنَّ مَكَانَهَا عِنْدَ بَابِهِ.',
      'Urīduhā ʿinda biʾrī. Yaqūlu akhī inna makānahā ʿinda bābih.',
      'I want it by my well. My brother says it belongs by his door.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ يَلْتَقِي الطَّرِيقَانِ؟',
        'Ayna yaltaqi ṭ-ṭarīqān?',
        'Where do the two paths meet?'
      ),
      line(
        'فِي السَّاحَةِ الَّتِي نَلْعَبُ فِيهَا مُنْذُ الصِّغَرِ.',
        'Fi s-sāḥati llatī nalʿabu fīhā mundhu ṣ-ṣighar.',
        'In the courtyard where we’ve played since childhood.'
      ),
      line(
        'نَقْتَرِحُ غَرْسَهَا فِي السَّاحَةِ.',
        'Naqtariḥu gharsahā fi s-sāḥa.',
        'We suggest planting it in the courtyard.'
      ),
      line(
        'سَأَعْرِضُ هَذَا عَلَى أَخِي الْيَوْمَ.',
        'Sa-aʿriḍu hādhā ʿalā akhī l-yawm.',
        'I’ll put that to my brother today.'
      ),
      'The surveyor marks a third place on both plans. No one digs until both brothers agree.'
    ),
    path(
      1,
      'trade',
      line('مَنْ سَيَسْقِيهَا؟', 'Man sayasqīhā?', 'Who will water it?'),
      line(
        'أَنَا صَبَاحًا وَأَخِي مَسَاءً.',
        'Anā ṣabāḥan wa-akhī masāʾan.',
        'I will in the morning and my brother in the evening.'
      ),
      line(
        'لِنَخْتَرْ مَكَانًا قَرِيبًا مِنْكُمَا.',
        'Li-nakhtar makānan qarīban minkumā.',
        'Let’s choose a place near both of you.'
      ),
      line(
        'سَنَمْشِي إِلَيْهِ مِنَ الْجَانِبَيْنِ وَنَعُدُّ الْخُطُوَاتِ.',
        'Sanamshī ilayhi mina l-jānibayni wa-naʿuddu l-khuṭuwāt.',
        'We’ll walk to it from both sides and count the steps.'
      ),
      'Two tally marks wait on the tree tag. Each brother will write the length of his walk.'
    ),
    again(
      34,
      7,
      'A surveyor has traced two roads but left their junction off the map.',
      line(
        'هَذَا الطَّرِيقُ مِنَ الْبِئْرِ وَذَاكَ مِنَ الْبَيْتِ.',
        'Hādhā ṭ-ṭarīqu mina l-biʾri wa-dhāka mina l-bayt.',
        'This road is from the well and that one from the house.'
      ),
      0,
      'The dual form of roads tells the surveyor which intersection you mean.'
    )
  ),
  request(
    'WRK-GRO-8',
    'Farmland',
    8,
    'leaf',
    'badhra',
    0,
    'Before the seeds travel',
    'Hanan',
    'A packet of seeds lies on a folded map. All either of you knows about the shore is what one traveller wrote down.',
    line(
      'قَرَأْتُ أَنَّ الْأَرْضَ هُنَاكَ خَصْبَةٌ. أَنُرْسِلُ الْبُذُورَ الْيَوْمَ؟',
      'Qaraʾtu anna l-arḍa hunāka khaṣba. A-nursilu l-budhūra l-yawm?',
      'I read that the soil there is fertile. Shall we send the seeds today?'
    ),
    path(
      3,
      'share',
      line('مَنْ يَزْرَعُ هُنَاكَ الْآنَ؟', 'Man yazraʿu hunāka l-ān?', 'Who farms there now?'),
      line(
        'خَالِي. أَرْسَلَ إِلَيَّ عُنْوَانَهُ أَمْسِ.',
        'Khālī. Arsala ilayya ʿunwānahu ams.',
        'My uncle. He sent me his address yesterday.'
      ),
      line(
        'مَتَى يَبْدَأُ مَوْسِمُ الزَّرْعِ عِنْدَكُمْ؟',
        'Matā yabdaʾu mawsimu z-zarʿi ʿindakum?',
        'When does your planting season begin?'
      ),
      line(
        'سَأَكْتُبُ هَذَا لِخَالِي أَوَّلًا.',
        'Sa-aktubu hādhā li-khālī awwalan.',
        'I’ll write that to my uncle first.'
      ),
      'The courier takes a single card. The seeds wait until a date comes back from the shore.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي لَمْ يَذْكُرْهُ الْكَاتِبُ؟',
        'Mā lladhī lam yadhkurhu l-kātib?',
        'What did the writer leave out?'
      ),
      line(
        'لَمْ يَقُلْ شَيْئًا عَنْ مِلْحِ الْبَحْرِ.',
        'Lam yaqul shayʾan ʿan milḥi l-baḥr.',
        'He said nothing about sea salt.'
      ),
      line(
        'هَلْ مَاءُ السَّقْيِ عَذْبٌ؟',
        'Hal māʾu s-saqyi ʿadhb?',
        'Is the water for irrigation fresh?'
      ),
      line(
        'سَأَسْأَلُ أَهْلَ الْقَرْيَةِ قَبْلَ إِرْسَالِ الْبُذُورِ.',
        'Sa-asʾalu ahla l-qaryati qabla irsāli l-budhūr.',
        'I’ll ask the villagers before sending the seeds.'
      ),
      'A question about water goes into the outgoing post. A blank space on the seed label awaits the answer.'
    ),
    again(
      33,
      5,
      'A courier has received a page without a return address. Ask what is missing.',
      line(
        'أَرَى اسْمًا وَتَارِيخًا فَقَطْ.',
        'Arā sman wa-tārīkhan faqaṭ.',
        'I see only a name and a date.'
      ),
      1,
      'The missing detail can be a fact about the land or a line in the address.'
    )
  ),
];
export const growerStops = {
  'WRK-GRO-2': {
    station: 4,
    title: 'Morning round',
    prompt: 'Pick the things in her morning order.',
    speech: line(
      'أَتَفَقَّدُ التُّرَابَ، ثُمَّ أَسْقِي النَّبَاتَ إِنْ كَانَ التُّرَابُ جَافًّا، ثُمَّ أَخْرُجُ.',
      'Atafaqqadu t-turāb, thumma asqi n-nabāta in kāna t-turābu jāffan, thumma akhruj.',
      'I check the soil, water the plants if the soil is dry, then leave.'
    ),
    options: ['maa', 'turab', 'bab'],
    sequence: [1, 0, 2],
    outcome: 'First check the soil, then the water. The door comes last.',
  },
  'WRK-GRO-7': {
    station: 4,
    title: 'Two starting points',
    prompt: 'Choose Sami’s starting point, then his brother’s.',
    speech: line(
      'سَأَبْدَأُ عِنْدَ الْمَاءِ وَسَيَبْدَأُ أَخِي عِنْدَ مَدْخَلِ بَيْتِهِ.',
      'Sa-abdaʾu ʿinda l-māʾi wa-sayabdaʾu akhī ʿinda madkhali baytih.',
      'I’ll start by the water. My brother will start at the entrance to his house.'
    ),
    options: ['bab', 'shajara', 'bir'],
    sequence: [2, 0],
    outcome: 'Sami starts at the well. His brother starts at his door.',
  },
};
