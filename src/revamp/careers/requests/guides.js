import { request, path, line, again } from './form.js';
export const guides = [
  request(
    'WRK-GUI-2',
    'Mountain',
    32,
    'road',
    'tariq',
    1,
    'A familiar turn',
    'Nasir',
    'Nasir has walked here once before. He strides towards an old sign marked “mill”. Today you are going to the guest house.',
    line(
      'أَعْرِفُ هَذَا الْمُنْعَطَفَ. سَلَكْنَا هَذَا الطَّرِيقَ فِي زِيَارَتِي السَّابِقَةِ.',
      'Aʿrifu hādhā l-munʿaṭaf. Salaknā hādhā ṭ-ṭarīqa fī ziyāratī s-sābiqa.',
      'I know this bend. We took this road on my last visit.'
    ),
    path(
      4,
      'trade',
      line(
        'إِلَى أَيْنَ ذَهَبْتُمْ يَوْمَئِذٍ؟',
        'Ilā ayna dhahabtum yawmaʾidhin?',
        'Where did you go that day?'
      ),
      line(
        'إِلَى الْمَطْحَنَةِ. صَحِيحٌ، لَمْ نَزُرِ النُّزُلَ.',
        'Ila l-maṭḥana. Ṣaḥīḥ, lam nazuri n-nuzul.',
        'To the mill. That’s right, we didn’t visit the inn.'
      ),
      line(
        'النُّزُلُ عَلَى الطَّرِيقِ الْآخَرِ.',
        'An-nuzulu ʿala ṭ-ṭarīqi l-ākhar.',
        'The inn is on the other road.'
      ),
      line(
        'إِذًا ذَاكِرَتِي جَيِّدَةٌ وَوِجْهَتِي مُخْتَلِفَةٌ.',
        'Idhan dhākiratī jayyidatun wa-wijhatī mukhtalifa.',
        'So my memory is good and my destination is different.'
      ),
      'Nasir draws the mill beside the old turn. His memory makes a good landmark on the new map.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَقْرَأُ اللَّافِتَةَ مَعًا؟',
        'Hal naqraʾu l-lāfitata maʿan?',
        'Shall we read the sign together?'
      ),
      line(
        'الْمَطْحَنَةُ يَمِينًا وَالنُّزُلُ يَسَارًا.',
        'Al-maṭḥanatu yamīnan wa-n-nuzulu yasāran.',
        'Mill to the right and inn to the left.'
      ),
      line(
        'نَنْعَطِفُ يَسَارًا نَحْوَ النُّزُلِ.',
        'Nanʿaṭifu yasāran naḥwa n-nuzul.',
        'We turn left towards the inn.'
      ),
      line(
        'هَذِهِ أَوَّلُ مَرَّةٍ أَسْلُكُ فِيهَا هَذَا الْفَرْعَ.',
        'Hādhihi awwalu marratin asluku fīhā hādhā l-farʿ.',
        'This is my first time taking this branch.'
      ),
      'The translator writes the destinations on two separate lines. Nasir reads out the line for the inn.'
    ),
    again(
      25,
      4,
      'A visitor is puzzled by a sign at the station. Offer to read it with him.',
      line(
        'أَعْرِفُ الْحُرُوفَ وَلَكِنِّي لَا أَفْهَمُ هَذِهِ الْكَلِمَةَ.',
        'Aʿrifu l-ḥurūfa wa-lākinnī lā afhamu hādhihi l-kalima.',
        'I know the letters, but I don’t understand this word.'
      ),
      1,
      'The invitation to read together gives the visitor a part in working it out.'
    )
  ),
  request(
    'WRK-GUI-3',
    'Mountain',
    32,
    'road',
    'ghurub',
    5,
    'The noon message',
    'Dima',
    'There is a promise in the margin of the walking plan. Home before dark. At noon you know the group cannot keep it.',
    line(
      'تَتَوَقَّعُ أُسْرَتِي أَنْ أَعُودَ قَبْلَ الْغُرُوبِ. هَلْ نَصِلُ فِي الْوَقْتِ؟',
      'Tatawaqqaʿu usratī an aʿūda qabla l-ghurūb. Hal naṣilu fi l-waqt?',
      'My family expects me home before sunset. Will we arrive on time?'
    ),
    path(
      3,
      'share',
      line(
        'لَنْ نَصِلَ قَبْلَ الْغُرُوبِ. مَنْ نُخْبِرُ؟',
        'Lan naṣila qabla l-ghurūb. Man nukhbir?',
        'We won’t arrive before sunset. Whom shall we tell?'
      ),
      line(
        'أَبِي يَنْتَظِرُنِي عِنْدَ الْبَابِ. أَرْسِلُوا إِلَيْهِ الْخَبَرَ.',
        'Abī yantaẓirunī ʿinda l-bāb. Arsilū ilayhi l-khabar.',
        'My father will be waiting at the door. Send him word.'
      ),
      line(
        'سَنَتَأَخَّرُ عَنْ مَوْعِدِ الْعَوْدَةِ.',
        'Sanataʾakhkharu ʿan mawʿidi l-ʿawda.',
        'We’ll be late getting back.'
      ),
      line(
        'شُكْرًا لِأَنَّكَ أَخْبَرْتَنِي مِنَ الْآنَ.',
        'Shukran li-annaka akhbartanī mina l-ān.',
        'Thank you for telling me now.'
      ),
      'The courier carries the change of plan down at noon. Dima’s father goes indoors instead of waiting at the gate.'
    ),
    path(
      4,
      'trade',
      line(
        'لَا، سَنَتَأَخَّرُ. هَلْ نَقْصُرُ الزِّيَارَةَ؟',
        'Lā, sanataʾakhkhar. Hal naqṣuru z-ziyāra?',
        'No, we’ll be late. Shall we shorten the visit?'
      ),
      line(
        'نَعَمْ، لِنَتْرُكِ الْمَتْحَفَ لِلْغَدِ.',
        'Naʿam, li-natruki l-matḥafa li-l-ghad.',
        'Yes. Let’s leave the museum until tomorrow.'
      ),
      line(
        'الْعَوْدَةُ بَعْدَ الْغُرُوبِ وَالْمَتْحَفُ غَدًا.',
        'Al-ʿawdatu baʿda l-ghurūbi wa-l-matḥafu ghadan.',
        'Return after sunset and museum tomorrow.'
      ),
      line(
        'سَأُرْسِلُ لِأَبِي هَذَا الْجَدْوَلَ.',
        'Sa-ursilu li-abī hādhā l-jadwal.',
        'I’ll send this timetable to my father.'
      ),
      'Dima sends her father a corrected itinerary. Tomorrow’s page now opens with the museum.'
    ),
    again(
      33,
      1,
      'The courier knows the group will be late. Find out who needs the message.',
      line(
        'الْخَبَرُ جَاهِزٌ. لَيْسَ عَلَى الرِّسَالَةِ اسْمٌ.',
        'Al-khabaru jāhiz. Laysa ʿala r-risālati ism.',
        'The news is ready. There’s no name on the letter.'
      ),
      0,
      'The missing word is a person’s name. Ask whom to tell.'
    )
  ),
  request(
    'WRK-GUI-4',
    'Mountain',
    32,
    'road',
    'qimma',
    6,
    'A pause at the top',
    'Ruba',
    'Inside the summit station Ruba finally tells you why she has stopped talking. She wants company for the return by the enclosed stairs.',
    line(
      'أَخَافُ مِنَ الِارْتِفَاعِ. لَمْ أَسْتَطِعْ أَنْ أَقُولَ ذَلِكَ فِي الْبِدَايَةِ.',
      'Akhāfu mina l-irtifāʿ. Lam astaṭiʿ an aqūla dhālika fi l-bidāya.',
      'I’m afraid of heights. I couldn’t say so at the start.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ أَنْتَظِرُ مَعَكِ هُنَا؟',
        'Hal antaẓiru maʿaki hunā?',
        'Shall I wait here with you?'
      ),
      line(
        'نَعَمْ. وَعِنْدَ النُّزُولِ أُرِيدُ جُمْلَةً وَاحِدَةً فِي كُلِّ مَرَّةٍ.',
        'Naʿam. Wa-ʿinda n-nuzūli urīdu jumlatan wāḥidatan fī kulli marra.',
        'Yes. On the way down I want just one sentence at a time.'
      ),
      line('أَنَا هُنَا مَعَكِ.', 'Anā hunā maʿaki.', 'I’m here with you.'),
      line(
        'سَأُخْبِرُكَ حِينَ أَكُونُ مُسْتَعِدَّةً.',
        'Sa-ukhbiruka ḥīna akūnu mustaʿidda.',
        'I’ll tell you when I’m ready.'
      ),
      'Ruba chooses when to leave. The guide’s return card has space between each sentence.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ تُحِبِّينَ أَنْ يَمْشِيَ مَعَكِ؟',
        'Man tuḥibbīna an yamshiya maʿaki?',
        'Who would you like to walk with you?'
      ),
      line(
        'أُخْتِي. تَعْرِفُ أَنَّنِي أَحْتَاجُ إِلَى وَقْتٍ.',
        'Ukhtī. Taʿrifu annanī aḥtāju ilā waqt.',
        'My sister. She knows I need time.'
      ),
      line(
        'سَنَنْتَظِرُ أُخْتَكِ هُنَا.',
        'Sanantaẓiru ukhtaki hunā.',
        'We’ll wait here for your sister.'
      ),
      line(
        'سَنَنْزِلُ مَعًا حِينَ أَكُونُ جَاهِزَةً.',
        'Sananzilu maʿan ḥīna akūnu jāhiza.',
        'We’ll go down together when I’m ready.'
      ),
      'The coordinator makes a place beside Ruba for her sister. They return together at Ruba’s pace.'
    ),
    again(
      40,
      1,
      'A visitor is waiting for a delayed bus. Offer to keep her company at the stop.',
      line(
        'الْحَافِلَةُ مُتَأَخِّرَةٌ وَلَا أُحِبُّ الِانْتِظَارَ وَحْدِي.',
        'Al-ḥāfilatu mutaʾakhkhiratun wa-lā uḥibbu l-intiẓāra waḥdī.',
        'The bus is late and I don’t like waiting alone.'
      ),
      0,
      'Offer to wait. Nobody has asked to walk.'
    )
  ),
  request(
    'WRK-GUI-5',
    'Mountain',
    32,
    'road',
    'musafir',
    2,
    'What to describe',
    'Ismail',
    'A traveller who cannot see has booked a guide. You have prepared a description of the view. His first question is about the houses.',
    line(
      'أَسْمَعُ أَبْوَابًا تُفْتَحُ. مَنْ يَسْكُنُ هُنَا؟',
      'Asmaʿu abwāban tuftaḥ. Man yaskunu hunā?',
      'I hear doors opening. Who lives here?'
    ),
    path(
      3,
      'share',
      line(
        'عَمَّ تُحِبُّ أَنْ أُحَدِّثَكَ؟',
        'ʿAmma tuḥibbu an uḥaddithak?',
        'What would you like me to tell you about?'
      ),
      line(
        'عَنِ الْحِرَفِ. أُرِيدُ أَنْ أَعْرِفَ مَاذَا يَصْنَعُونَ.',
        'ʿAni l-ḥiraf. Urīdu an aʿrifa mādhā yaṣnaʿūn.',
        'The trades. I want to know what people make.'
      ),
      line(
        'هُنَا يَنْسِجُونَ بَطَّانِيَّاتِ الشِّتَاءِ.',
        'Hunā yansijūna baṭṭāniyyāti sh-shitāʾ.',
        'Here they weave winter blankets.'
      ),
      line(
        'لِنَسْأَلْهُمْ عَنِ الصُّوفِ.',
        'Li-nasʾalhum ʿani ṣ-ṣūf.',
        'Let’s ask them about the wool.'
      ),
      'The weaver invites Ismail to compare two samples of wool. The viewpoint description stays in your pocket.'
    ),
    path(
      4,
      'trade',
      line(
        'أَيُّ صَوْتٍ أَثَارَ فُضُولَكَ؟',
        'Ayyu ṣawtin athāra fuḍūlak?',
        'Which sound caught your interest?'
      ),
      line(
        'صَوْتُ بَابٍ ثَقِيلٍ يُفْتَحُ وَيُغْلَقُ مِرَارًا.',
        'Ṣawtu bābin thaqīlin yuftaḥu wa-yughlaqu mirāran.',
        'A heavy door opening and closing over and over.'
      ),
      line(
        'هَذَا بَابُ الْفُرْنِ الْمُشْتَرَكِ.',
        'Hādhā bābu l-furni l-mushtarak.',
        'That’s the door of the shared oven.'
      ),
      line(
        'إِذًا تَخْبِزُ الْأُسَرُ هُنَا بِالدَّوْرِ؟',
        'Idhan takhbizu l-usaru hunā bi-d-dawr?',
        'So the households take turns baking here?'
      ),
      'Ismail’s question leads to the village baking rota. It becomes an optional stop on the tour.'
    ),
    again(
      16,
      1,
      'The loom has several moving parts. A visitor stops at a particular sound. Ask which one.',
      line(
        'سَمِعْتُ صَوْتًا غَرِيبًا بَيْنَ هَذِهِ الْأَصْوَاتِ.',
        'Samiʿtu ṣawtan gharīban bayna hādhihi l-aṣwāt.',
        'I heard a curious sound among all these others.'
      ),
      1,
      'Ask which sound he noticed so he can single it out.'
    )
  ),
  request(
    'WRK-GUI-6',
    'Mountain',
    32,
    'road',
    'rih',
    3,
    'Wind in the pass',
    'Harun',
    'A child has filled a page with questions on the way up. The last two make both guides stop and think.',
    line(
      'لِمَاذَا تَتَحَرَّكُ هَذِهِ الشَّجَرَةُ وَتَبْقَى تِلْكَ سَاكِنَةً؟',
      'Limādhā tataḥarraku hādhihi sh-shajaratu wa-tabqā tilka sākina?',
      'Why is this tree moving while that one stays still?'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَسْأَلُ مُرَاقِبَ الطَّقْسِ؟',
        'Hal nasʾalu murāqiba ṭ-ṭaqs?',
        'Shall we ask the weather observer?'
      ),
      line(
        'نَعَمْ. هَلْ يَقِيسُ الرِّيحَ فِي الْمَكَانَيْنِ؟',
        'Naʿam. Hal yaqīsu r-rīḥa fi l-makānayn?',
        'Yes. Does he measure the wind in both places?'
      ),
      line(
        'نُرِيدُ مُقَارَنَةَ الرِّيحِ هُنَا وَهُنَاكَ.',
        'Nurīdu muqāranata r-rīḥi hunā wa-hunāk.',
        'We’d like to compare the wind here and there.'
      ),
      line(
        'لَدَيَّ سُؤَالٌ آخَرُ عَنِ الْغُيُومِ.',
        'Ladayya suʾālun ākharu ʿani l-ghuyūm.',
        'I have another question about the clouds.'
      ),
      'The weather scout gives Harun a page with two columns. The first entry is a question.'
    ),
    path(
      1,
      'trade',
      line(
        'مَاذَا تُلَاحِظُ عِنْدَ الشَّجَرَةِ الثَّانِيَةِ؟',
        'Mādhā tulāḥiẓu ʿinda sh-shajarati th-thāniya?',
        'What do you notice by the second tree?'
      ),
      line(
        'جِدَارًا طَوِيلًا. هَلْ يَحْجُبُ الرِّيحَ؟',
        'Jidāran ṭawīlan. Hal yaḥjubu r-rīḥ?',
        'A long wall. Does it block the wind?'
      ),
      line(
        'لِنَكْتُبْ سُؤَالًا عَنِ الْجِدَارِ.',
        'Li-naktub suʾālan ʿani l-jidār.',
        'Let’s write a question about the wall.'
      ),
      line(
        'سَأَرْسُمُ الشَّجَرَتَيْنِ عَلَى الْهَامِشِ.',
        'Sa-arsumu sh-shajaratayni ʿala l-hāmish.',
        'I’ll draw both trees in the margin.'
      ),
      'A sketch of two trees and a wall goes beside Harun’s question. The guides leave space for an answer.'
    ),
    again(
      13,
      2,
      'A scout already has observations from the first tree. Ask what’s near the other one.',
      line(
        'دَوَّنْتُ مَا رَأَيْتُهُ عِنْدَ الشَّجَرَةِ الْأُولَى.',
        'Dawwantu mā raʾaytuhu ʿinda sh-shajarati l-ūlā.',
        'I’ve noted what I saw by the first tree.'
      ),
      1,
      'The second tree gives a comparison. The scout is already here.'
    )
  ),
  request(
    'WRK-GUI-7',
    'Mountain',
    32,
    'road',
    'sukun',
    7,
    'The quiet walk',
    'Salman',
    'He has crossed out the long introduction on the walk card. He wants to hear only what he needs to know.',
    line(
      'أُفَضِّلُ الْمَشْيَ فِي هُدُوءٍ الْيَوْمَ. هَلْ يُمْكِنُ ذَلِكَ؟',
      'Ufaḍḍilu l-mashya fī hudūʾin al-yawm. Hal yumkinu dhālik?',
      'I’d prefer to walk quietly today. Is that possible?'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ تَكْفِي أَسْمَاءُ الْمَحَطَّاتِ؟',
        'Hal takfī asmāʾu l-maḥaṭṭāt?',
        'Will the names of the stops be enough?'
      ),
      line(
        'نَعَمْ، وَمَوْعِدُ الْعَوْدَةِ فَقَطْ.',
        'Naʿam, wa-mawʿidu l-ʿawdati faqaṭ.',
        'Yes, and just the return time.'
      ),
      line(
        'الْمَحَطَّاتُ وَمَوْعِدُ الْعَوْدَةِ فَقَطْ.',
        'Al-maḥaṭṭātu wa-mawʿidu l-ʿawdati faqaṭ.',
        'Just the stops and the return time.'
      ),
      line('شُكْرًا. لِنَمْشِ.', 'Shukran. Li-namshi.', 'Thank you. Let’s walk.'),
      'A small card with two lines replaces the long talk. Salman keeps his reasons to himself.'
    ),
    path(
      3,
      'share',
      line(
        'أَتُفَضِّلُ الْكِتَابَةَ عَلَى الْكَلَامِ؟',
        'A-tufaḍḍilu l-kitābata ʿala l-kalām?',
        'Would you prefer writing to speaking?'
      ),
      line(
        'نَعَمْ. أَسْتَمِعُ إِلَى أَصْوَاتِ الْقَرْيَةِ.',
        'Naʿam. Astamiʿu ilā aṣwāti l-qarya.',
        'Yes. I’m listening to the sounds of the village.'
      ),
      line(
        'سَأَكْتُبُ لَكَ مَا تَحْتَاجُ إِلَيْهِ.',
        'Sa-aktubu laka mā taḥtāju ilayh.',
        'I’ll write down what you need.'
      ),
      line('سَأَحْتَفِظُ بِالْوَرَقَةِ.', 'Sa-aḥtafiẓu bi-l-waraqa.', 'I’ll keep the paper.'),
      'The scribe leaves the reverse side blank. Salman uses it to record the sounds he remembers.'
    ),
    again(
      23,
      1,
      'A visitor at a busy desk is struggling to hear. Offer a different way to communicate.',
      line(
        'الْأَصْوَاتُ كَثِيرَةٌ هُنَا وَلَا أَسْمَعُ جَيِّدًا.',
        'Al-aṣwātu kathīratun hunā wa-lā asmaʿu jayyidan.',
        'There are lots of voices here and I can’t hear clearly.'
      ),
      1,
      'The same choice of written or spoken words helps for a different reason.'
    )
  ),
  request(
    'WRK-GUI-8',
    'Mountain',
    32,
    'road',
    'iyab',
    4,
    'Nobody was listening',
    'Salma',
    'Everyone talked on the way up. By the time the group asks for the return route you have already folded the map.',
    line(
      'لَمْ نَسْمَعِ الشَّرْحَ فِي الصُّعُودِ. هَلْ تَشْرَحُ لَنَا طَرِيقَ الْعَوْدَةِ؟',
      'Lam nasmaʿi sh-sharḥa fi ṣ-ṣuʿūd. Hal tashraḥu lanā ṭarīqa l-ʿawda?',
      'We missed the explanation on the way up. Will you explain the way back to us?'
    ),
    path(
      2,
      'trade',
      line(
        'مَا آخِرُ مَكَانٍ تَذْكُرُونَهُ؟',
        'Mā ākhiru makānin tadhkurūnah?',
        'What’s the last place you remember?'
      ),
      line(
        'الْعَيْنُ. مَلَأْنَا عِنْدَهَا زُجَاجَاتِنَا.',
        'Al-ʿayn. Malaʾnā ʿindahā zujājātinā.',
        'The spring. We filled our bottles there.'
      ),
      line(
        'نَبْدَأُ الْعَوْدَةَ مِنَ الْعَيْنِ.',
        'Nabdaʾu l-ʿawdata mina l-ʿayn.',
        'We’ll start back from the spring.'
      ),
      line(
        'الْآنَ أَذْكُرُ الْبَابَ بَعْدَهَا.',
        'Al-āna adhkuru l-bāba baʿdahā.',
        'Now I remember the gate after it.'
      ),
      'A water mark on the folded map becomes a useful landmark. Salma reads out the next two stops.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَقْرَأُ الْخَرِيطَةَ هَذِهِ الْمَرَّةَ؟',
        'Man yaqraʾu l-kharīṭata hādhihi l-marra?',
        'Who’ll read the map this time?'
      ),
      line(
        'أَنَا أَقْرَؤُهَا وَأُخْتِي تُرَاجِعُ الْأَسْمَاءَ.',
        'Anā aqraʾuhā wa-ukhtī turājiʿu l-asmāʾ.',
        'I’ll read it and my sister will check the names.'
      ),
      line(
        'نَقْرَأُ الْأَسْمَاءَ بِالتَّرْتِيبِ الْعَكْسِيِّ.',
        'Naqraʾu l-asmāʾa bi-t-tartībi l-ʿaksiyy.',
        'We’ll read the names in reverse order.'
      ),
      line(
        'وَسَنُصْغِي جَمِيعًا هَذِهِ الْمَرَّةَ.',
        'Wa-sanuṣghī jamīʿan hādhihi l-marra.',
        'And we’ll all listen this time.'
      ),
      'The surveyor makes a small copy for the two sisters. The group lets them finish the whole route.'
    ),
    again(
      34,
      1,
      'A traveller can only remember part of yesterday’s walk. Find the limit of the group’s memory.',
      line(
        'نَذْكُرُ بَعْضَ الْأَمَاكِنِ وَلَا نَذْكُرُهَا كُلَّهَا.',
        'Nadhkuru baʿḍa l-amākini wa-lā nadhkuruhā kullahā.',
        'We remember some of the places but not all of them.'
      ),
      0,
      'Ask for the final place they remember before bringing out a map.'
    )
  ),
];
export const guidesStops = {
  'WRK-GUI-2': {
    station: 2,
    title: 'The old and the new',
    prompt: 'Mark the old route to the mill first. Then mark today’s route.',
    speech: line(
      'كَانَ طَرِيقُ الْمَطْحَنَةِ إِلَى الْيَمِينِ. النُّزُلُ إِلَى الْيَسَارِ.',
      'Kāna ṭarīqu l-maṭḥanati ila l-yamīn. An-nuzulu ila l-yasār.',
      'The mill road was on the right. The inn is on the left.'
    ),
    options: ['yasar', 'yamin'],
    sequence: [1, 0],
    outcome: 'Right used to be correct for the mill. Left takes the party to the inn.',
  },
  'WRK-GUI-4': {
    station: 1,
    title: 'One sentence at a time',
    prompt: 'Let Ruba speak first. Choose the words that match each of her three moments.',
    speech: line(
      'أُرِيدُ أَنْ أَنْتَظِرَ، ثُمَّ أُعْلِنَ اسْتِعْدَادِي، ثُمَّ أَشْكُرَ أُخْتِي.',
      'Urīdu an antaẓira, thumma uʿlina stiʿdādī, thumma ashkura ukhtī.',
      'I want to wait, then say I’m ready, then thank my sister.'
    ),
    options: [
      line('أَنَا جَاهِزَةٌ.', 'Anā jāhiza.', 'I’m ready.'),
      line('شُكْرًا يَا أُخْتِي.', 'Shukran yā ukhtī.', 'Thank you, sister.'),
      line('لِنَنْتَظِرْ قَلِيلًا.', 'Li-nantaẓir qalīlan.', 'Let’s wait a little.'),
    ],
    sequence: [2, 0, 1],
    outcome: 'A pause, her own signal and a word of thanks. Ruba leads the conversation.',
  },
  'WRK-GUI-8': {
    station: 1,
    title: 'Read it backwards',
    prompt: 'The group is at the spring. Trace the way home, starting there.',
    speech: line(
      'خَرَجْنَا مِنَ الْقَرْيَةِ وَمَرَرْنَا بِالْبَابِ ثُمَّ وَصَلْنَا إِلَى الْعَيْنِ.',
      'Kharajnā mina l-qaryati wa-mararnā bi-l-bābi thumma waṣalnā ila l-ʿayn.',
      'We left the village, went through the gate and then reached the spring.'
    ),
    options: [
      line('الْعَيْنُ', 'Al-ʿayn', 'The spring'),
      line('الْقَرْيَةُ', 'Al-qarya', 'The village'),
      'bab',
    ],
    sequence: [0, 2, 1],
    outcome:
      'The spring comes first on the return journey, then the gate, then home to the village.',
  },
};
