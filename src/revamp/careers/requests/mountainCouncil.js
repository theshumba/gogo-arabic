import { request, path, line, again } from './form.js';
export const mountainCouncil = [
  request(
    'PET-MTN-1',
    'Mountain',
    41,
    'bench',
    'habl',
    0,
    'An enclosure too large',
    'Naim',
    'The porter delivers a rolled petition with an entire old rope tied to it. The clerk has left a box just big enough for one line about the enclosure.',
    line(
      'طَلَبُوا دَلِيلًا عَلَى تَلَفِ الْحَبْلِ، فَأَرْسَلْنَاهُ كُلَّهُ.',
      'Ṭalabū dalīlan ʿalā talafi l-ḥabli, fa-arsalnāhu kullah.',
      'They asked for evidence of damage to the rope so we sent the whole thing.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نَصِفُ حَالَتَهُ فِي سَطْرٍ؟',
        'Hal naṣifu ḥālatahu fī saṭr?',
        'Shall we describe its condition in one line?'
      ),
      line(
        'نَعَمْ، تَقَطَّعَتْ خُيُوطُهُ فِي أَكْثَرَ مِنْ مَوْضِعٍ.',
        'Naʿam, taqaṭṭaʿat khuyūṭuhu fī akthara min mawḍiʿ.',
        'Yes, its strands have broken in several places.'
      ),
      line(
        'نُرْفِقُ حَبْلًا قَدِيمًا تَقَطَّعَتْ خُيُوطُهُ.',
        'Nurfiqu ḥablan qadīman taqaṭṭaʿat khuyūṭuh.',
        'We enclose an old rope with broken strands.'
      ),
      line(
        'اِتَّسَعَ السَّطْرُ لَهُ أَخِيرًا!',
        'Ittasaʿa s-saṭru lahu akhīran!',
        'It fits the line at last!'
      ),
      'The clerk’s single line is enough. The storekeeper labels the old rope as evidence and keeps it apart.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَتَسَلَّمُ الْبَدِيلَ؟',
        'Man yatasallamu l-badīl?',
        'Who will receive the replacement?'
      ),
      line(
        'أَمِينُ الْمَحَطَّةِ عِنْدَ أَوَّلِ الْمَمَرِّ.',
        'Amīnu l-maḥaṭṭati ʿinda awwali l-mamarr.',
        'The station keeper at the start of the pass.'
      ),
      line(
        'نُرْسِلُ الْحَبْلَ الْجَدِيدَ إِلَى الْمَحَطَّةِ.',
        'Nursilu l-ḥabla l-jadīda ila l-maḥaṭṭa.',
        'We send the new rope to the station.'
      ),
      line(
        'سَأَطْلُبُ إِيصَالًا عِنْدَ التَّسْلِيمِ.',
        'Sa-aṭlubu īṣālan ʿinda t-taslīm.',
        'I’ll ask for a receipt on delivery.'
      ),
      'The station keeper signs for a replacement. The porter gets a small receipt to carry back this time.'
    ),
    again(
      23,
      2,
      'A scribe must summarise a long report about a package. Ask how to fit the description on the form.',
      line(
        'لَمْ يَبْقَ إِلَّا سَطْرٌ وَاحِدٌ.',
        'Lam yabqa illā saṭrun wāḥid.',
        'There’s only one line left.'
      ),
      0,
      'The question about one line fits the remaining space.'
    )
  ),
  request(
    'PET-MTN-2',
    'Mountain',
    38,
    'road',
    'mahatta',
    0,
    'Mariam’s twelve nights',
    'Mariam',
    'At the pass Mariam lends bedding to travellers who arrive after the station shuts. For a month she has kept a row of marks for every evening somebody needed a bed.',
    line(
      'نَامَتْ عَائِلَتَانِ عِنْدَنَا لَيْلَةَ أَمْسِ. أَنَحْتَاجُ إِلَى مَحَطَّةٍ ثَانِيَةٍ؟',
      'Nāmat ʿāʾilatāni ʿindanā laylata ams. A-naḥtāju ilā maḥaṭṭatin thāniya?',
      'Two families slept at our house last night. Do we need another station?'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ يَنْتَظِرُ الْمُسَافِرُونَ عَادَةً؟',
        'Ayna yantaẓiru l-musāfirūna ʿādatan?',
        'Where do travellers usually wait?'
      ),
      line(
        'عِنْدَ بَيْتِنَا فِي مُنْتَصَفِ الْمَمَرِّ.',
        'ʿInda baytinā fī muntaṣafi l-mamarr.',
        'By our house halfway along the pass.'
      ),
      line(
        'نَقْتَرِحُ مُسْتَرَاحًا فِي مُنْتَصَفِ الْمَمَرِّ.',
        'Naqtariḥu mustarāḥan fī muntaṣafi l-mamarr.',
        'We suggest a rest stop halfway along the pass.'
      ),
      line(
        'سَيَدُلُّكُمْ جَارِي عَلَى الْمَكَانِ.',
        'Sayadullukum jārī ʿala l-makān.',
        'My neighbour will show you the site.'
      ),
      'Mariam’s neighbour draws the halfway point beside the dry terrace. The rest stop proposal goes to the planner.'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ لَيْلَةً فَتَحْتِ بَيْتَكِ؟',
        'Kam laylatan fataḥti baytak?',
        'How many nights did you open your house?'
      ),
      line(
        'اِثْنَتَيْ عَشْرَةَ لَيْلَةً هَذَا الشَّهْرَ.',
        'Ithnatay ʿashrata laylatan hādha sh-shahr.',
        'Twelve nights this month.'
      ),
      line(
        'نُرْفِقُ سِجِلَّ اللَّيَالِي بِالطَّلَبِ.',
        'Nurfiqu sijilla l-layālī bi-ṭ-ṭalab.',
        'We attach the record of nights to the request.'
      ),
      line(
        'سَأَضَعُ عَدَدَ الضُّيُوفِ بِجَانِبِ كُلِّ تَارِيخٍ.',
        'Sa-aḍaʿu ʿadada ḍ-ḍuyūfi bi-jānibi kulli tārīkh.',
        'I’ll put the guest count beside each date.'
      ),
      'Mariam’s rows gain a second column. A night with two families still counts as one night.'
    ),
    again(
      39,
      7,
      'A planner needs to mark a waiting area on the map. Ask for a location.',
      line(
        'نَبْحَثُ عَنْ مَوْضِعٍ مُنَاسِبٍ.',
        'Nabḥathu ʿan mawḍiʿin munāsib.',
        'We’re looking for a suitable location.'
      ),
      0,
      '“Where” is the way to ask for a spot on a map.'
    )
  ),
  request(
    'PET-MTN-3',
    'Mountain',
    18,
    'bench',
    'khashab',
    0,
    'Two bundles of wood',
    'Amal',
    'The upper terrace needs wood to mend a roof. The lower slope has sent a second letter about the same trees. A twig holding both letters together still has green leaves.',
    line(
      'نَحْتَاجُ إِلَى خَشَبٍ مِنَ السَّفْحِ. مَاذَا كَتَبَ أَهْلُهُ؟',
      'Naḥtāju ilā khashabin mina s-safḥ. Mādhā kataba ahluh?',
      'We need wood from the slope. What have the people there written?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ يَصْلُحُ الْخَشَبُ الْمَوْجُودُ فِي الْمَخْزَنِ؟',
        'Hal yaṣluḥu l-khashabu l-mawjūdu fi l-makhzan?',
        'Would the timber already in the store do?'
      ),
      line(
        'يَكْفِي لِنِصْفِ السَّقْفِ.',
        'Yakfī li-niṣfi s-saqf.',
        'It’s enough for half the roof.'
      ),
      line(
        'نَطْلُبُ نِصْفَ الْكَمِّيَّةِ مِنَ السَّفْحِ.',
        'Naṭlubu niṣfa l-kammiyyati mina s-safḥ.',
        'We request half the quantity from the slope.'
      ),
      line(
        'سَأُعَدِّلُ الْعَدَدَ فِي الرِّسَالَةِ.',
        'Sa-uʿaddilu l-ʿadada fi r-risāla.',
        'I’ll amend the number in the letter.'
      ),
      'Amal halves the figure and tucks the store list under the twig. The request goes back down for agreement.'
    ),
    path(
      3,
      'share',
      line(
        'مَا الَّذِي يَطْلُبُهُ أَهْلُ السَّفْحِ؟',
        'Mā lladhī yaṭlubuhu ahlu s-safḥ?',
        'What are the people on the slope requesting?'
      ),
      line(
        'أَنْ نَتْرُكَ الْأَشْجَارَ الْفَتِيَّةَ وَشَأْنَهَا.',
        'An natruka l-ashjāra l-fatiyyata wa-shaʾnahā.',
        'That we leave the young trees alone.'
      ),
      line(
        'نَبْحَثُ عَنْ أَلْوَاحٍ قَدِيمَةٍ صَالِحَةٍ.',
        'Nabḥathu ʿan alwāḥin qadīmatin ṣāliḥa.',
        'We look for old boards in good condition.'
      ),
      line(
        'فِي الْقَرْيَةِ مَخْزَنٌ لِلْأَلْوَاحِ.',
        'Fi l-qaryati makhzanun li-l-alwāḥ.',
        'The village has a store of boards.'
      ),
      'Two households offer spare boards for inspection. The young trees are left on the slope.'
    ),
    again(
      14,
      1,
      'A carpenter hopes to make use of timber already in stock. Ask whether it is suitable.',
      line('عِنْدَنَا بَعْضُ الْخَشَبِ.', 'ʿIndanā baʿḍu l-khashab.', 'We have some timber.'),
      0,
      'The verb meaning “will it do” tests suitability.'
    )
  ),
  request(
    'PET-MTN-4',
    'Mountain',
    40,
    'road',
    'iyada',
    0,
    'The length of a visit',
    'Nayla',
    'The upper terraces have asked for a clinic visit every week. A councillor has requested a single account of the journey to the nearest clinic. Nayla brings yesterday’s itinerary.',
    line(
      'غَادَرْنَا عِنْدَ الْفَجْرِ وَلَمْ نَرْجِعْ حَتَّى الْمَسَاءِ.',
      'Ghādarnā ʿinda l-fajri wa-lam narjiʿ ḥatta l-masāʾ.',
      'We left at dawn and didn’t return until the evening.'
    ),
    path(
      2,
      'trade',
      line(
        'مَتَى وَصَلْتُمْ إِلَى الْعِيَادَةِ؟',
        'Matā waṣaltum ila l-ʿiyāda?',
        'When did you reach the clinic?'
      ),
      line('قُبَيْلَ الظُّهْرِ بِقَلِيلٍ.', 'Qubayla ẓ-ẓuhri bi-qalīl.', 'Just before noon.'),
      line(
        'اِسْتَغْرَقَ النُّزُولُ مُعْظَمَ الصَّبَاحِ.',
        'Istaghraqa n-nuzūlu muʿẓama ṣ-ṣabāḥ.',
        'The descent took most of the morning.'
      ),
      line(
        'وَبَدَأَتْ رِحْلَةُ الْعَوْدَةِ بَعْدَ الظُّهْرِ.',
        'Wa-badaʾat riḥlatu l-ʿawdati baʿda ẓ-ẓuhr.',
        'And the return trip began in the afternoon.'
      ),
      'The council receives a line for the descent and a second for the return. The gap between them shows how little time remained for a visit.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ رَافَقَكُمْ فِي الطَّرِيقِ؟',
        'Man rāfaqakum fi ṭ-ṭarīq?',
        'Who went with you on the road?'
      ),
      line(
        'مُمَرِّضَةٌ تَعْرِفُ الْمُدَرَّجَاتِ الْعُلْيَا.',
        'Mumarriḍatun taʿrifu l-mudarrajāti l-ʿulyā.',
        'A nurse who knows the upper terraces.'
      ),
      line(
        'نَطْلُبُ زِيَارَةً أُسْبُوعِيَّةً لِلْمُدَرَّجَاتِ الْعُلْيَا.',
        'Naṭlubu ziyāratan usbūʿiyyatan li-l-mudarrajāti l-ʿulyā.',
        'We request a weekly visit to the upper terraces.'
      ),
      line(
        'سَتَكْتُبُ الْمُمَرِّضَةُ وَصْفَ الطَّرِيقِ.',
        'Sataktubu l-mumarriḍatu waṣfa ṭ-ṭarīq.',
        'The nurse will describe the route in writing.'
      ),
      'The nurse attaches her own itinerary. A blank square on the calendar waits for the clinic’s reply.'
    ),
    again(
      37,
      4,
      'A clinic receptionist knows the departure time but needs the time of arrival.',
      line(
        'فِي أَيِّ سَاعَةٍ دَخَلُوا؟',
        'Fī ayyi sāʿatin dakhalū?',
        'At what time did they come in?'
      ),
      0,
      'Ask about reaching the clinic.'
    )
  ),
  request(
    'PET-MTN-5',
    'Mountain',
    41,
    'cart',
    'naqis',
    0,
    'Half a request',
    'Farid',
    'Last winter the villagers received a bell for the pass. It still sits in its wrapping. A second request is on the desk. This time they have drawn two arrows.',
    line(
      'وَصَلَ الْجَرَسُ وَحْدَهُ. كُنَّا قَدْ طَلَبْنَا جَرَسًا مَعَ حَبْلٍ.',
      'Waṣala l-jarasu waḥdah. Kunnā qad ṭalabnā jarasan maʿa ḥabl.',
      'The bell came alone. We had asked for a bell with a rope.'
    ),
    path(
      1,
      'trade',
      line(
        'مَا الَّذِي يَنْقُصُكُمْ الْآنَ؟',
        'Mā lladhī yanquṣukumu l-ān?',
        'What are you missing now?'
      ),
      line(
        'الْحَبْلُ فَقَطْ. لَدَيْنَا الْجَرَسُ.',
        'Al-ḥablu faqaṭ. Ladaynā l-jaras.',
        'Only the rope. We have the bell.'
      ),
      line(
        'نُرْسِلُ الْحَبْلَ دُونَ جَرَسٍ آخَرَ.',
        'Nursilu l-ḥabla dūna jarasin ākhar.',
        'We send the rope without another bell.'
      ),
      line(
        'هَذِهِ الْمَرَّةَ سَيَكْتَمِلُ الطَّلَبُ.',
        'Hādhihi l-marrata sayaktamilu ṭ-ṭalab.',
        'This time the order will be complete.'
      ),
      'The store sends one parcel. A copy of the old delivery slip goes under the string.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ عِنْدَ الْحَمَّالِ نُسْخَةٌ مِنَ الطَّلَبِ؟',
        'Hal ʿinda l-ḥammāli nuskhatun mina ṭ-ṭalab?',
        'Does the porter have a copy of the order?'
      ),
      line(
        'نَعَمْ، لَكِنَّهُ قَرَأَ السَّطْرَ الْأَوَّلَ فَقَطْ.',
        'Naʿam, lākinnahu qaraʾa s-saṭra l-awwala faqaṭ.',
        'Yes, but he read only the first line.'
      ),
      line(
        'نَجْمَعُ الْقِطْعَتَيْنِ فِي سَطْرٍ وَاحِدٍ.',
        'Najmaʿu l-qiṭʿatayni fī saṭrin wāḥid.',
        'We put both items on one line.'
      ),
      line(
        'سَأَضَعُ عَلَامَةً أَمَامَ الْجَرَسِ.',
        'Sa-aḍaʿu ʿalāmatan amāma l-jaras.',
        'I’ll put a tick beside the bell.'
      ),
      'Farid draws a tick by the bell and leaves the rope unchecked. The porter reads the whole line aloud.'
    ),
    again(
      31,
      4,
      'A porter cannot remember a delivery. Ask whether he still has the paperwork.',
      line(
        'أَيْنَ أَرَى مَا طَلَبُوهُ؟',
        'Ayna arā mā ṭalabūh?',
        'Where can I see what they ordered?'
      ),
      1,
      'A copy of the order shows what was asked for.'
    )
  ),
  request(
    'PET-MTN-6',
    'Mountain',
    40,
    'letter',
    'masuliya',
    0,
    'Everyone agreed',
    'Rahat',
    'Every household voted to keep the path open after snow. Every box for a volunteer’s name is still empty. Rahat has brought a second sheet with spaces for days.',
    line(
      'وَافَقَ الْجَمِيعُ وَلَمْ يَتَطَوَّعْ أَحَدٌ. مَنْ سَيَبْدَأُ؟',
      'Wāfaqa l-jamīʿu wa-lam yataṭawwaʿ aḥad. Man sayabdaʾ?',
      'Everyone agreed and no one volunteered. Who will start?'
    ),
    path(
      2,
      'trade',
      line(
        'مَتَى تَسْتَطِيعُ أَنْتَ أَنْ تَبْدَأَ؟',
        'Matā tastaṭīʿu anta an tabdaʾ?',
        'When can you yourself start?'
      ),
      line(
        'غَدًا صَبَاحًا أَسْتَطِيعُ تَنْظِيمَ الْعَمَلِ.',
        'Ghadan ṣabāḥan astaṭīʿu tanẓīma l-ʿamal.',
        'Tomorrow morning I can organise the work.'
      ),
      line(
        'يَبْدَأُ الْمُنَسِّقُ بِتَنْظِيمِ الْعَمَلِ غَدًا.',
        'Yabdaʾu l-munassiqu bi-tanẓīmi l-ʿamali ghadan.',
        'The coordinator will begin organising the work tomorrow.'
      ),
      line(
        'سَأَكْتُبُ اسْمِي فِي أَوَّلِ السَّطْرِ.',
        'Sa-aktubu ismī fī awwali s-saṭr.',
        'I’ll write my name at the start of the line.'
      ),
      'The first row finally has a name, time and task. Two neighbours come forward when they see it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نُقَسِّمُ الْعَمَلَ بَيْنَ الْبُيُوتِ؟',
        'Hal nuqassimu l-ʿamala bayna l-buyūt?',
        'Shall we share the work among households?'
      ),
      line(
        'نَعَمْ، بَعْضُنَا يُبَلِّغُ وَبَعْضُنَا يُعِدُّ الطَّعَامَ.',
        'Naʿam, baʿḍunā yuballighu wa-baʿḍunā yuʿiddu ṭ-ṭaʿām.',
        'Yes, some of us can share updates and some can prepare food.'
      ),
      line(
        'تَخْتَارُ كُلُّ أُسْرَةٍ مُهِمَّةً.',
        'Takhtāru kullu usratin muhimmatan.',
        'Each family chooses a task.'
      ),
      line(
        'سَأَتَوَلَّى أَنَا إِبْلَاغَ الْأُسَرِ.',
        'Sa-atawallā anā iblāgha l-usar.',
        'I’ll take on keeping families informed.'
      ),
      'The names fill in beside food and messages. The team with responsibility for the path now has someone to report back to.'
    ),
    again(
      38,
      1,
      'A steward has six families who can prepare a meal. Suggest dividing up the work.',
      line(
        'لَا يَسْتَطِيعُ بَيْتٌ وَاحِدٌ إِعْدَادَ كُلِّ شَيْءٍ.',
        'Lā yastaṭīʿu baytun wāḥidun iʿdāda kulli shayʾ.',
        'One household can’t prepare everything.'
      ),
      1,
      'Splitting a task across households keeps it manageable.'
    )
  ),
];
export const mountainCouncilStops = {
  'PET-MTN-1': {
    station: 2,
    title: 'Match the adjective',
    prompt: 'Choose the adjective for a single rope in this sentence.',
    speech: line('وَصَلَ حَبْلٌ قَدِيمٌ.', 'Waṣala ḥablun qadīm.', 'An old rope arrived.'),
    options: [
      line('قَدِيمٌ', 'Qadīmun', 'Old, masculine singular'),
      line('قَدِيمَانِ', 'Qadīmāni', 'Old, masculine dual'),
      line('قَدِيمَةٌ', 'Qadīmatun', 'Old, feminine singular'),
    ],
    sequence: [0, 2],
    outcome:
      'One rope takes the masculine singular adjective. This nonhuman plural takes the feminine singular.',
    further: [
      {
        who: 'The receiving clerk',
        prompt: 'Now choose the adjective for several ropes in this sentence.',
        speech: line(
          'وَصَلَتْ حِبَالٌ قَدِيمَةٌ.',
          'Waṣalat ḥibālun qadīma.',
          'Old ropes arrived.'
        ),
      },
    ],
  },
  'PET-MTN-2': {
    station: 2,
    title: 'What the marks count',
    prompt: 'How many nights are represented in last night’s entry?',
    speech: line(
      'جَاءَتْ عَائِلَتَانِ فِي اللَّيْلَةِ نَفْسِهَا.',
      'Jāʾat ʿāʾilatāni fi l-laylati nafsihā.',
      'Two families came the same night.'
    ),
    options: ['num_2', 'num_1', 'num_12'],
    sequence: [1, 0],
    outcome: 'One night, two families and twelve nights for the month.',
    further: [
      {
        who: 'The planner',
        prompt: 'How many households need a place in that entry?',
        speech: line(
          'نُخَصِّصُ مَكَانًا لِكُلِّ عَائِلَةٍ.',
          'Nukhaṣṣiṣu makānan li-kulli ʿāʾila.',
          'We set aside a place for each family.'
        ),
      },
    ],
  },
  'PET-MTN-3': {
    station: 4,
    route: [4, 2],
    title: 'Keep both requests',
    prompt: 'What does the upper terrace need?',
    speech: line(
      'نَرْجُو تَوْفِيرَ مَا يَلْزَمُ لِتَرْمِيمِ السَّقْفِ.',
      'Narjū tawfīra mā yalzamu li-tarmīmi s-saqf.',
      'Please supply what is needed to repair the roof.'
    ),
    options: [
      line('حِمَايَةُ الْغِرَاسِ', 'Ḥimāyatu l-ghirās', 'Protecting the saplings'),
      line('إِصْلَاحُ السَّقْفِ', 'Iṣlāḥu s-saqf', 'Mending the roof'),
      line('إِصْلَاحُ الطَّرِيقِ', 'Iṣlāḥu ṭ-ṭarīq', 'Mending the road'),
    ],
    sequence: [1, 0],
    outcome:
      'Repair belongs to the upper terrace. Protecting the new growth belongs to the lower slope.',
    further: [
      {
        who: 'A lower slope gardener',
        prompt: 'Which is the concern in the second letter?',
        speech: line(
          'نَخْشَى عَلَى الشَّجَرِ الصَّغِيرِ الَّذِي زَرَعْنَاهُ.',
          'Nakhshā ʿala sh-shajari ṣ-ṣaghīri lladhī zaraʿnāh.',
          'We fear for the young trees we planted.'
        ),
      },
    ],
  },
  'PET-MTN-4': {
    station: 2,
    route: [2, 4, 3],
    title: 'One complete journey',
    prompt: 'Pick the time of departure.',
    speech: line(
      'بَدَأْنَا السَّيْرَ عِنْدَ الْفَجْرِ.',
      'Badaʾnā s-sayra ʿinda l-fajr.',
      'We started walking at dawn.'
    ),
    options: [line('قَبْلَ الظُّهْرِ', 'Qabla ẓ-ẓuhr', 'Before noon'), 'fajr', 'masa'],
    sequence: [1, 0, 2],
    outcome:
      'The journey takes a whole day. Dawn at home, before noon at the clinic, evening at home again.',
    further: [
      {
        who: 'The receptionist',
        prompt: 'Pick the arrival time at the clinic.',
        speech: line(
          'وَصَلُوا قَبْلَ الظُّهْرِ.',
          'Waṣalū qabla ẓ-ẓuhr.',
          'They arrived before noon.'
        ),
      },
      {
        who: 'A neighbour',
        prompt: 'When were the travellers home again?',
        speech: line(
          'رَأَيْتُهُمْ عِنْدَ بَيْتِهِمْ مَسَاءً.',
          'Raʾaytuhum ʿinda baytihim masāʾan.',
          'I saw them by their house in the evening.'
        ),
      },
    ],
  },
  'PET-MTN-5': {
    station: 2,
    title: 'Before and after',
    prompt: 'What arrived last winter?',
    speech: line(
      'لَمْ يَصِلْ إِلَّا الْجَرَسُ.',
      'Lam yaṣil illā l-jaras.',
      'Only the bell arrived.'
    ),
    options: [
      line('الْجَرَسُ', 'Al-jaras', 'The bell'),
      'habl',
      line('كِلَاهُمَا', 'Kilāhumā', 'Both of them'),
    ],
    sequence: [0, 1],
    outcome: 'The exception tells us the bell arrived. The rope was the missing half.',
    further: [
      {
        who: 'The porter',
        prompt: 'What still needs delivering?',
        speech: line(
          'سَأَحْمِلُ مَا لَمْ يَصِلْ فِي الْمَرَّةِ الْمَاضِيَةِ.',
          'Sa-aḥmilu mā lam yaṣil fi l-marrati l-māḍiya.',
          'I’ll carry what didn’t arrive last time.'
        ),
      },
    ],
  },
  'PET-MTN-6': {
    station: 4,
    title: 'Agreement or commitment',
    prompt: 'Does this statement commit the speaker to a task?',
    speech: line('أُوَافِقُ عَلَى الْخُطَّةِ.', 'Uwāfiqu ʿala l-khuṭṭa.', 'I agree with the plan.'),
    options: [
      line('سُؤَالٌ', 'Suʾāl', 'A question'),
      line('مُوَافَقَةٌ فَقَطْ', 'Muwāfaqatun faqaṭ', 'Agreement only'),
      line('اِلْتِزَامٌ بِمُهِمَّةٍ', 'Iltizāmun bi-muhimma', 'A commitment to a task'),
    ],
    sequence: [1, 2],
    outcome: 'A vote is different from a promise to do a specific job at a specific time.',
    further: [
      {
        who: 'A household volunteer',
        prompt: 'Classify this answer.',
        speech: line(
          'سَأُعِدُّ الطَّعَامَ غَدًا.',
          'Sa-uʿiddu ṭ-ṭaʿāma ghadan.',
          'I’ll make the food tomorrow.'
        ),
      },
    ],
  },
};
