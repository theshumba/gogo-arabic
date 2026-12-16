import { request, path, line, again } from './form.js';
export const farmPost = [
  request(
    'SCR-FRM-01',
    'Farmland',
    8,
    'letter',
    'hajiz',
    0,
    'Letter number ten',
    'Salim',
    'Nine letters about the neighbour’s goats sit in a drawer. The tenth sheet is for a solution they can both try.',
    line(
      'تِسْعُ رَسَائِلَ، وَالْمَاعِزُ مَا زَالَ يَدْخُلُ حَدِيقَتِي.',
      'Tisʿu rasāʾila, wa-l-māʿizu mā zāla yadkhulu ḥadīqatī.',
      'Nine letters and the goats still get into my garden.'
    ),
    path(
      4,
      'trade',
      line(
        'مِنْ أَيْنَ يَدْخُلُ الْمَاعِزُ؟',
        'Min ayna yadkhulu l-māʿiz?',
        'Where do the goats get in?'
      ),
      line(
        'مِنْ فَتْحَةٍ تَحْتَ الْبَابِ.',
        'Min fatḥatin taḥta l-bāb.',
        'Through a gap under the gate.'
      ),
      line(
        'هَلْ نُصْلِحُ الْبَابَ مَعًا غَدًا؟',
        'Hal nuṣliḥu l-bāba maʿan ghadan?',
        'Shall we mend the gate together tomorrow?'
      ),
      line('سَأُرِيهِ الْفَتْحَةَ.', 'Sa-urīhi l-fatḥa.', 'I’ll show him the gap.'),
      'The letter names the gate and a day. Salim puts a twig by the gap so he can point it out.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى يَمُرُّ جَارُكَ مِنْ هُنَا؟',
        'Matā yamurru jāruka min hunā?',
        'When does your neighbour come this way?'
      ),
      line(
        'كُلَّ صَبَاحٍ قَبْلَ السَّقْيِ.',
        'Kulla ṣabāḥin qabla s-saqy.',
        'Every morning before watering.'
      ),
      line(
        'لِنَمْشِ مَعًا عَلَى طُولِ السِّيَاجِ.',
        'Li-namshi maʿan ʿalā ṭūli s-siyāj.',
        'Let’s walk along the fence together.'
      ),
      line(
        'سَأَنْتَظِرُهُ صَبَاحًا.',
        'Sa-antaẓiruhu ṣabāḥan.',
        'I’ll wait for him in the morning.'
      ),
      'The herder gets an invitation to a walk. Nine old complaints stay in the drawer.'
    ),
    again(
      11,
      1,
      'A herder has lost track of which opening leads to the garden. Ask about the goats’ entry point.',
      line('لِلْحَدِيقَةِ بَابَانِ.', 'Li-l-ḥadīqati bābān.', 'The garden has two gates.'),
      0,
      'The question beginning “from where” identifies the opening.'
    ),
    [
      line('لَكَ مِنِّي كُلُّ وَدٍّ.', 'Laka minnī kullu wadd.', 'My warm wishes to you.'),
      line('سَأُعِدُّ الشَّايَ.', 'Sa-uʿiddu sh-shāy.', 'I’ll make tea.'),
    ]
  ),
  request(
    'SCR-FRM-02',
    'Farmland',
    9,
    'leaf',
    'hasad',
    0,
    'After the hail',
    'Dawud',
    'Hail struck the orchard. The landowner needs to know about the lost pears, the stored apples and Dawud’s plan for the rest.',
    line(
      'سَقَطَ الْكُمَّثْرَى وَسَلِمَ التُّفَّاحُ فِي الْمَخْزَنِ.',
      'Saqaṭa l-kummathrā wa-salima t-tuffāḥu fi l-makhzan.',
      'The pears fell. The apples in storage were spared.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي يُمْكِنُ بَيْعُهُ الْآنَ؟',
        'Mā lladhī yumkinu bayʿuhu l-ān?',
        'What can we sell now?'
      ),
      line(
        'التُّفَّاحُ فَقَطْ بَعْدَ فَقْدِ الْكُمَّثْرَى.',
        'At-tuffāḥu faqaṭ baʿda faqdi l-kummathrā.',
        'Only the apples, now we’ve lost the pears.'
      ),
      line(
        'فَقَدْنَا الْكُمَّثْرَى وَنَقْتَرِحُ بَيْعَ التُّفَّاحِ السَّلِيمِ.',
        'Faqadnā l-kummathrā wa-naqtariḥu bayʿa t-tuffāḥi s-salīm.',
        'We lost the pears and propose selling the undamaged apples.'
      ),
      line(
        'سَأُرْفِقُ عَدَدَ السِّلَالِ.',
        'Sa-urfiqu ʿadada s-silāl.',
        'I’ll attach the number of baskets.'
      ),
      'Dawud adds a count of apples for sale beside the loss.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَطْلُبُ تَأْجِيلَ الْبَيْعِ؟',
        'Hal naṭlubu taʾjīla l-bayʿ?',
        'Shall we ask to postpone the sale?'
      ),
      line(
        'يَوْمًا وَاحِدًا حَتَّى نَفْحَصَ الثِّمَارَ.',
        'Yawman wāḥidan ḥattā nafḥaṣa th-thimār.',
        'One day to inspect the fruit.'
      ),
      line(
        'هَلَكَ الْكُمَّثْرَى وَسَلِمَ التُّفَّاحُ فَلْنَنْتَظِرْ يَوْمًا.',
        'Halaka l-kummathrā wa-salima t-tuffāḥu fa-l-nantaẓir yawman.',
        'The pears are lost and the apples survived. Let’s wait a day.'
      ),
      line(
        'سَيَأْتِي التَّاجِرُ غَدًا.',
        'Sayaʾtī t-tājiru ghadan.',
        'The trader will come tomorrow.'
      ),
      'The trader moves his cart booking by one day. There’s time to check the stored fruit.'
    ),
    again(
      36,
      2,
      'A trader hasn’t finished checking the crates. Offer to move the sale.',
      line(
        'لَمْ نَنْتَهِ مِنَ الْفَحْصِ.',
        'Lam nantahi mina l-faḥṣ.',
        'We haven’t finished the inspection.'
      ),
      1,
      'Postponement makes time to check the crates.'
    ),
    [
      line(
        'سَأُرْسِلُ الْأَعْدَادَ غَدًا.',
        'Sa-ursilu l-aʿdāda ghadan.',
        'I’ll send the figures tomorrow.'
      ),
      line('أَنْتَظِرُ مُوَافَقَتَكَ.', 'Antaẓiru muwāfaqatak.', 'I await your agreement.'),
    ]
  ),
  request(
    'SCR-FRM-03',
    'Farmland',
    7,
    'letter',
    'raha',
    0,
    'Borrowing the ox again',
    'Mahmud',
    'The last time he borrowed his neighbour’s ox the animal came home tired. Mahmud asks for a shorter day in the field this time.',
    line(
      'أَعَدْتُ الثَّوْرَ مُتْعَبًا. كَيْفَ أَطْلُبُهُ مَرَّةً أُخْرَى؟',
      'Aʿadtu th-thawra mutʿaban. Kayfa aṭlubuhu marratan ukhrā?',
      'I returned the ox tired. How can I ask for him again?'
    ),
    path(
      2,
      'trade',
      line(
        'مَتَى سَتُعِيدُهُ هَذِهِ الْمَرَّةَ؟',
        'Matā satuʿīduhu hādhihi l-marra?',
        'When will you return him this time?'
      ),
      line('قَبْلَ الظُّهْرِ.', 'Qabla ẓ-ẓuhr.', 'Before noon.'),
      line(
        'هَلْ تُعِيرُنِي الثَّوْرَ إِلَى مَا قَبْلَ الظُّهْرِ؟',
        'Hal tuʿīrunī th-thawra ilā mā qabla ẓ-ẓuhr?',
        'May I borrow the ox until before noon?'
      ),
      line(
        'سَأَذْكُرُ سَبَبَ الْمَوْعِدِ.',
        'Sa-adhkuru sababa l-mawʿid.',
        'I’ll explain why I chose that time.'
      ),
      'The note covers one short morning. Mahmud leaves the afternoon off the work plan.'
    ),
    path(
      3,
      'share',
      line('مَا الَّذِي سَتُغَيِّرُهُ؟', 'Mā lladhī satughayyiruh?', 'What will you change?'),
      line(
        'سَأَتْرُكُ لَهُ وَقْتًا لِلرَّاحَةِ.',
        'Sa-atruku lahu waqtan li-r-rāḥa.',
        'I’ll leave him time to rest.'
      ),
      line(
        'إِنْ أَعَرْتَنِي الثَّوْرَ فَسَأُرِيحُهُ.',
        'In aʿartanī th-thawra fa-sa-urīḥuh.',
        'If you lend me the ox I’ll let him rest.'
      ),
      line(
        'وَلِجَارِي أَنْ يَرْفُضَ.',
        'Wa-li-jārī an yarfuḍ.',
        'And my neighbour is free to refuse.'
      ),
      'The herder suggests a shared schedule for the field. Mahmud sends it as a proposal.'
    ),
    again(
      11,
      4,
      'A herder has lent a bucket to a neighbour. Ask the neighbour for its return time.',
      line(
        'أَحْتَاجُ إِلَى الدَّلْوِ غَدًا.',
        'Aḥtāju ila d-dalwi ghadan.',
        'I’ll need the bucket tomorrow.'
      ),
      0,
      'The same ending can refer to the bucket here.'
    ),
    [
      line('أَعْتَذِرُ عَمَّا مَضَى.', 'Aʿtadhiru ʿammā maḍā.', 'I apologise for last time.'),
      line('الْقَرَارُ لَكَ.', 'Al-qarāru lak.', 'It’s your decision.'),
    ]
  ),
  request(
    'SCR-FRM-04',
    'Farmland',
    23,
    'letter',
    'shart',
    0,
    'A field for his nephew',
    'Salih',
    'Salih wants his nephew to have the lower field. At every mention of water rights he folds the corner of the page over the conditions.',
    line(
      'أُرِيدُ أَنْ أَهَبَهُ الْحَقْلَ. أَسْتَحْيِي مِنْ ذِكْرِ الشُّرُوطِ.',
      'Urīdu an ahabahu l-ḥaql. Astaḥyī min dhikri sh-shurūṭ.',
      'I want to give him the field. I’m embarrassed to mention the conditions.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيُّ شَرْطٍ يَخُصُّ الْجِيرَانَ؟',
        'Ayyu sharṭin yakhuṣṣu l-jīrān?',
        'Which condition concerns the neighbours?'
      ),
      line(
        'لَهُمْ نَصِيبٌ فِي مَاءِ الْقَنَاةِ.',
        'Lahum naṣībun fī māʾi l-qanāh.',
        'They have a share of the channel water.'
      ),
      line(
        'أَهَبُكَ الْحَقْلَ بِشَرْطِ حِفْظِ نَصِيبِ الْجِيرَانِ مِنَ الْمَاءِ.',
        'Ahabuka l-ḥaqla bi-sharṭi ḥifẓi naṣībi l-jīrāni mina l-māʾ.',
        'I offer you the field on condition you protect the neighbours’ water share.'
      ),
      line(
        'سَأَكْتُبُ النَّصِيبَ بِالْأَرْقَامِ.',
        'Sa-aktubu n-naṣība bi-l-arqām.',
        'I’ll write the share in figures.'
      ),
      'The folded corner opens flat. Salih adds the water share beside the offer.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يُوَضِّحُ شُرُوطَ السَّقْيِ؟',
        'Man yuwaḍḍiḥu shurūṭa s-saqy?',
        'Who can explain the conditions for watering?'
      ),
      line(
        'أَمِينُ الْقَنَاةِ مَعَهُ الْجَدْوَلُ.',
        'Amīnu l-qanāti maʿahu l-jadwal.',
        'The channel keeper has the schedule.'
      ),
      line(
        'هِبَةُ الْحَقْلِ مَشْرُوطَةٌ بِاحْتِرَامِ جَدْوَلِ السَّقْيِ.',
        'Hibatu l-ḥaqli mashrūṭatun bi-ḥtirāmi jadwali s-saqy.',
        'The gift of the field depends on observing the watering schedule.'
      ),
      line(
        'سَنُرْفِقُ الْجَدْوَلَ كُلَّهُ.',
        'Sanurfiqu l-jadwala kullah.',
        'We’ll include the whole timetable.'
      ),
      'A copy of the rota goes inside the envelope so the nephew can read it before deciding.'
    ),
    again(
      10,
      4,
      'A new farmer needs someone to explain a watering agreement. Ask who can do it.',
      line(
        'لَمْ أَفْهَمْ كُلَّ الشُّرُوطِ.',
        'Lam afham kulla sh-shurūṭ.',
        'I didn’t understand all the conditions.'
      ),
      1,
      'The question with “who” points to a person who can help.'
    ),
    [
      line('اِقْرَأْهَا قَبْلَ الْقَبُولِ.', 'Iqraʾhā qabla l-qabūl.', 'Read it before accepting.'),
      line(
        'أَنَا هُنَا لِأُجِيبَ عَنْ أَسْئِلَتِكَ.',
        'Anā hunā li-ujība ʿan asʾilatik.',
        'I’m here to answer your questions.'
      ),
    ]
  ),
  request(
    'SCR-FRM-05',
    'Farmland',
    33,
    'letter',
    'ful',
    0,
    'Samah’s charcoal letter',
    'Samah',
    'Samah wrote her bean order on a sack in charcoal. The words are transferable. You can see half a line on her sleeve.',
    line(
      'كَتَبْتُ الْكَمِّيَّةَ هُنَا، وَلَكِنَّ الْكَافَ اخْتَفَتْ.',
      'Katabtu l-kammiyyata hunā, wa-lākinna l-kāfa ikhtafat.',
      'I wrote the quantity here, but the letter kāf disappeared.'
    ),
    path(
      4,
      'trade',
      line('كَمْ كِيسًا طَلَبْتِ؟', 'Kam kīsan ṭalabti?', 'How many sacks did you order?'),
      line(
        'كِيسَيْنِ مِنَ الْفُولِ الْيَابِسِ.',
        'Kīsayni mina l-fūli l-yābis.',
        'Two sacks of dried beans.'
      ),
      line(
        'أَطْلُبُ كِيسَيْنِ مِنَ الْفُولِ الْيَابِسِ.',
        'Aṭlubu kīsayni mina l-fūli l-yābis.',
        'I’m ordering two sacks of dried beans.'
      ),
      line(
        'لَنْ أَسْتَعْمِلَ الْفَحْمَ ثَانِيَةً.',
        'Lan astaʿmila l-faḥma thāniya.',
        'I won’t use charcoal again.'
      ),
      'The count goes onto a small white card. Samah holds it by the edges.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أَقْرَأُ عَلَيْكِ مَا نَسَخْتُ؟',
        'Hal aqraʾu ʿalayki mā nasakht?',
        'May I read back my copy to you?'
      ),
      line(
        'نَعَمْ، تَأَكَّدْ مِنْ كَلِمَةِ «يَابِسٍ».',
        'Naʿam, taʾakkad min kalimati “yābis”.',
        'Yes, check the word “dried”.'
      ),
      line(
        'أَرْسِلُوا كِيسَيْ فُولٍ يَابِسٍ.',
        'Arsilū kīsay fūlin yābis.',
        'Send two sacks of dried beans.'
      ),
      line('نَعَمْ، هَذَا طَلَبِي.', 'Naʿam, hādhā ṭalabī.', 'Yes, that’s my order.'),
      'The scribe reads both the quantity and the description twice. The sack stays with Samah.'
    ),
    again(
      23,
      2,
      'A woman has brought a faded page for copying. Offer to read your version back to her.',
      line(
        'أَخْشَى أَنْ تَضِيعَ كَلِمَةٌ.',
        'Akhshā an taḍīʿa kalima.',
        'I’m afraid a word may be lost.'
      ),
      1,
      'Reading the copy aloud lets its owner check the words.'
    ),
    [
      line(
        'أَرْجُو تَأْكِيدَ الْكَمِّيَّةِ.',
        'Arjū taʾkīda l-kammiyya.',
        'Please confirm the quantity.'
      ),
      line(
        'التَّسْلِيمُ عِنْدَ الْمَطْحَنَةِ.',
        'At-taslīmu ʿinda l-maṭḥana.',
        'Delivery is by the mill.'
      ),
    ]
  ),
  request(
    'SCR-FRM-06',
    'Farmland',
    1,
    'letter',
    'mathana',
    0,
    'Her place in the mill',
    'Lina',
    'Lina wants to become a miller. She knows her parents will worry about the early journey and whether anyone will teach her. She wants to address that first.',
    line(
      'أَعْرِفُ مَا يُقْلِقُ أَبِي وَأُمِّي. أَبْدَأُ بِأَيِّهِمَا؟',
      'Aʿrifu mā yuqliqu abī wa-ummī. Abdaʾu bi-ayyihimā?',
      'I know what worries my parents. Which of their concerns should I start with?'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ سَيَمْشِي مَعَكِ إِلَى الْمَطْحَنَةِ؟',
        'Man sayamshī maʿaki ila l-maṭḥana?',
        'Who will walk to the mill with you?'
      ),
      line('أُخْتِي تَعْمَلُ هُنَاكَ.', 'Ukhtī taʿmalu hunāk.', 'My sister works there.'),
      line(
        'أَعْرِفُ قَلَقَكُمَا وَسَأَذْهَبُ مَعَ أُخْتِي.',
        'Aʿrifu qalaqakumā wa-sa-adhhabu maʿa ukhtī.',
        'I know you’re both worried and I’ll go with my sister.'
      ),
      line('سَتُرِيهِمَا الطَّرِيقَ.', 'Saturīhimā ṭ-ṭarīq.', 'She’ll show them the route.'),
      'The sisters add a sketch of the morning walk and mark the door where they will meet.'
    ),
    path(
      2,
      'trade',
      line('مَنْ سَيُعَلِّمُكِ هُنَاكَ؟', 'Man sayuʿallimuki hunāk?', 'Who will teach you there?'),
      line(
        'الطَّحَّانَةُ الَّتِي عَلَّمَتْ أُخْتِي.',
        'Aṭ-ṭaḥḥānatu llatī ʿallamat ukhtī.',
        'The miller who taught my sister.'
      ),
      line(
        'لَا تَقْلَقَا، سَأَتَعَلَّمُ مِنْ مُعَلِّمَةِ أُخْتِي.',
        'Lā taqlaqā, sa-ataʿallamu min muʿallimati ukhtī.',
        'Don’t worry, I’ll learn from my sister’s teacher.'
      ),
      line(
        'سَأَذْكُرُ خِبْرَتَهَا أَيْضًا.',
        'Sa-adhkuru khibratahā ayḍan.',
        'I’ll mention her experience too.'
      ),
      'Lina attaches a list of lessons from the miller. The first one concerns different kinds of grain.'
    ),
    again(
      24,
      4,
      'A young woman is beginning an apprenticeship in another town. Ask about her teacher.',
      line(
        'سَأَتَعَلَّمُ مِهْنَةً جَدِيدَةً.',
        'Sa-ataʿallamu mihnatan jadīda.',
        'I’ll learn a new trade.'
      ),
      1,
      'The question about teaching fits any apprenticeship.'
    ),
    [
      line(
        'أُرِيدُ أَنْ أُصْبِحَ طَحَّانَةً.',
        'Urīdu an uṣbiḥa ṭaḥḥāna.',
        'I want to become a miller.'
      ),
      line('تَعَالَيَا لِزِيَارَتِي.', 'Taʿālayā li-ziyāratī.', 'Come and visit me, both of you.'),
    ]
  ),
  request(
    'SCR-FRM-07',
    'Farmland',
    12,
    'letter',
    'hisan',
    0,
    'One last word about the horse',
    'Jalal',
    'The sale is over. For a third time Jalal has come back to the desk with something the buyer ought to know. This time he says “please” before he starts.',
    line(
      'الْحِصَانُ يَخَافُ مِنْ صَوْتِ الْعَرَبَةِ وَيُحِبُّ التُّفَّاحَ.',
      'Al-ḥiṣānu yakhāfu min ṣawti l-ʿarabati wa-yuḥibbu t-tuffāḥ.',
      'The horse fears the sound of the cart and likes apples.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا تُرِيدُ أَنْ تَطْلُبَ مِنْهُ؟',
        'Mādhā turīdu an taṭluba minh?',
        'What would you like to ask of him?'
      ),
      line(
        'أَنْ يَرْفُقَ بِهِ حِينَ يَخَافُ.',
        'An yarfuqa bihi ḥīna yakhāf.',
        'To be gentle with him when he’s afraid.'
      ),
      line(
        'أَرْجُوكَ أَنْ تَرْفُقَ بِهِ عِنْدَ مُرُورِ الْعَرَبَةِ.',
        'Arjūka an tarfuqa bihi ʿinda murūri l-ʿaraba.',
        'Please be gentle with him when the cart goes by.'
      ),
      line(
        'وَأَذْكُرُ لَهُ التُّفَّاحَ أَيْضًا.',
        'Wa-adhkuru lahu t-tuffāḥa ayḍan.',
        'I’ll mention the apples too.'
      ),
      'Jalal draws a little apple near his signature. The buyer gets the one request he found hardest to say.'
    ),
    path(
      3,
      'share',
      line(
        'بِأَيِّ خَبَرٍ نُطَمْئِنُ الْمُشْتَرِيَ؟',
        'Bi-ayyi khabarin nuṭamʾinu l-mushtarī?',
        'What can we tell the buyer to reassure him?'
      ),
      line(
        'يَعْرِفُ الْحِصَانُ صَوْتَ مَنْ يُلَاطِفُهُ.',
        'Yaʿrifu l-ḥiṣānu ṣawta man yulāṭifuh.',
        'The horse knows the voice of someone kind to him.'
      ),
      line(
        'يَخَافُ صَوْتَ الْعَرَبَةِ وَيُحِبُّ التُّفَّاحَ.',
        'Yakhāfu ṣawta l-ʿarabati wa-yuḥibbu t-tuffāḥ.',
        'He fears the sound of the cart and loves apples.'
      ),
      line(
        'أَضِفْ مِنْ فَضْلِكَ أَنَّهُ حِصَانٌ لَطِيفٌ.',
        'Aḍif min faḍlika annahu ḥiṣānun laṭīf.',
        'Please add that he’s a gentle horse.'
      ),
      'The courier takes a note with the two details side by side. Jalal leaves the counter at last.'
    ),
    again(
      33,
      4,
      'A courier has agreed to speak to a shopkeeper for a visitor. Ask what the visitor wants.',
      line(
        'سَيَسْمَعُنِي صَاحِبُ الدُّكَّانِ.',
        'Sayasmaʿunī ṣāḥibu d-dukkān.',
        'The shopkeeper will hear me out.'
      ),
      0,
      'The request can refer to any person already mentioned.'
    ),
    [
      line(
        'مِنْ فَضْلِكَ، اُكْتُبْ إِلَيَّ عَنْهُ.',
        'Min faḍlika, uktub ilayya ʿanh.',
        'Please write to me about him.'
      ),
      line('طَمْئِنِّي عَلَيْهِ.', 'Ṭamʾinnī ʿalayh.', 'Let me know how he’s getting along.'),
    ]
  ),
  request(
    'SCR-FRM-08',
    'Farmland',
    23,
    'letter',
    'khabar',
    0,
    'A little news',
    'Imran',
    'A child has been born. Imran tries three times to dictate a letter to his family, then gives you one sentence and an enormous smile.',
    line(
      'كُلُّ شَيْءٍ بِخَيْرٍ. اُكْتُبْ هَذَا فَقَطْ.',
      'Kullu shayʾin bi-khayr. Uktub hādhā faqaṭ.',
      'Everything’s fine. Just write that.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَذْكُرُ الْأُمَّ وَالطِّفْلَ مَعًا؟',
        'Hal nadhkuru l-umma wa-ṭ-ṭifla maʿan?',
        'Shall we mention the mother and child together?'
      ),
      line('نَعَمْ، كِلَاهُمَا بِخَيْرٍ.', 'Naʿam, kilāhumā bi-khayr.', 'Yes, they’re both well.'),
      line(
        'الْأُمُّ وَالطِّفْلُ بِخَيْرٍ.',
        'Al-ummu wa-ṭ-ṭiflu bi-khayr.',
        'Mother and child are well.'
      ),
      line(
        'لَا أَحْتَاجُ إِلَى أَكْثَرَ مِنْ ذَلِكَ.',
        'Lā aḥtāju ilā akthara min dhālik.',
        'I don’t need any more than that.'
      ),
      'Imran folds the tiny note into a square and slides it under the address.'
    ),
    path(
      3,
      'share',
      line('مَتَى وَصَلَ الْخَبَرُ؟', 'Matā waṣala l-khabar?', 'When did the news arrive?'),
      line(
        'هَذَا الصَّبَاحَ عِنْدَ الْفَجْرِ.',
        'Hādhā ṣ-ṣabāḥa ʿinda l-fajr.',
        'This morning at dawn.'
      ),
      line(
        'جَاءَنَا الْخَبَرُ عِنْدَ الْفَجْرِ وَالْجَمِيعُ بِخَيْرٍ.',
        'Jāʾanā l-khabaru ʿinda l-fajri wa-l-jamīʿu bi-khayr.',
        'The news came at dawn and everyone is well.'
      ),
      line('وَصَلَتْ كَلِمَاتِي أَخِيرًا.', 'Waṣalat kalimātī akhīran.', 'My words came at last.'),
      'The courier writes the date by the word “dawn”. Imran repeats the sentence all the way to the door.'
    ),
    again(
      33,
      4,
      'A courier is comparing messages from the same morning. Ask about arrival time.',
      line(
        'تَلَقَّيْنَا خَبَرًا مُهِمًّا.',
        'Talaqqaynā khabaran muhimman.',
        'We received important news.'
      ),
      1,
      'The question beginning with “when” gives the courier a time.'
    ),
    [
      line('فَرْحَتُنَا كَبِيرَةٌ.', 'Farḥatunā kabīra.', 'We’re overjoyed.'),
      line(
        'سَنَكْتُبُ إِلَيْكُمْ غَدًا.',
        'Sanaktubu ilaykum ghadan.',
        'We’ll write again tomorrow.'
      ),
    ]
  ),
  request(
    'SCR-FRM-09',
    'Farmland',
    31,
    'road',
    'tariq',
    0,
    'A better question about the road',
    'Walid',
    'Three people have called the road fine. The last time Walid heard that, he spent half a day carrying sacks where his cart could not pass.',
    line(
      'لَا تَسْأَلْهُ هَلِ الطَّرِيقُ جَيِّدٌ. أَعْرِفُ جَوَابَهُ.',
      'Lā tasʾalhu hali ṭ-ṭarīqu jayyid. Aʿrifu jawābah.',
      'Don’t ask him if the road is good. I know his answer.'
    ),
    path(
      7,
      'trade',
      line(
        'إِلَى أَيِّ قِيَاسٍ تَحْتَاجُ؟',
        'Ilā ayyi qiyāsin taḥtāj?',
        'Which measurement do you need?'
      ),
      line('عَرْضُ أَضْيَقِ مَكَانٍ.', 'ʿArḍu aḍyaqi makān.', 'The width of the narrowest place.'),
      line(
        'كَمْ يَبْلُغُ عَرْضُ الطَّرِيقِ عِنْدَ أَضْيَقِ نُقْطَةٍ؟',
        'Kam yablughu ʿarḍu ṭ-ṭarīqi ʿinda aḍyaqi nuqṭa?',
        'How wide is the road at its narrowest point?'
      ),
      line(
        'الْآنَ سَيُعْطِينِي رَقَمًا.',
        'Al-āna sayuʿṭīnī raqaman.',
        'Now he’ll give me a number.'
      ),
      'The space for the answer has a unit beside it. Walid can compare it with the width of his cart.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ اضْطُرِرْتَ إِلَى الْمَشْيِ؟',
        'Ayna iḍṭurirta ila l-mashy?',
        'Where did you have to walk?'
      ),
      line('عِنْدَ الْجِسْرِ الْقَدِيمِ.', 'ʿInda l-jisri l-qadīm.', 'By the old bridge.'),
      line(
        'أَيْنَ تَتَوَقَّفُ الْعَرَبَاتُ قُرْبَ الْجِسْرِ؟',
        'Ayna tatawaqqafu l-ʿarabātu qurba l-jisr?',
        'Where do carts stop near the bridge?'
      ),
      line(
        'سَأَطْلُبُ مَوْضِعًا عَلَى الْخَرِيطَةِ.',
        'Sa-aṭlubu mawḍiʿan ʿala l-kharīṭa.',
        'I’ll ask for a point on the map.'
      ),
      'The guide leaves room for a sketch of the bridge and the cart stop.'
    ),
    again(
      32,
      2,
      'A guide is asking where a traveller had to leave his cart. Ask for the place.',
      line(
        'أَكْمَلْتُ الرِّحْلَةَ مَاشِيًا.',
        'Akmaltu r-riḥlata māshiyan.',
        'I finished the journey on foot.'
      ),
      1,
      'A place word gives the guide the missing point.'
    ),
    [
      line('أَرْجُو وَصْفًا دَقِيقًا.', 'Arjū waṣfan daqīqan.', 'Please be precise.'),
      line(
        'سَأَسْلُكُ الطَّرِيقَ غَدًا.',
        'Sa-asluku ṭ-ṭarīqa ghadan.',
        'I’ll take the road tomorrow.'
      ),
    ]
  ),
  request(
    'SCR-FRM-10',
    'Farmland',
    23,
    'letter',
    'taqsim',
    0,
    'Two voices at the desk',
    'Hiba and Rana',
    'Hiba dictates a letter about their father’s tools. Her sister stands behind her, shaking her head at the word “mine”. The letter is for their brother.',
    line(
      'قُلْ لَهُ إِنَّ الْأَدَوَاتِ لِي. لَحْظَةً، أُخْتِي تُرِيدُ أَنْ تَتَكَلَّمَ.',
      'Qul lahu inna l-adawāta lī. Laḥẓatan, ukhtī turīdu an tatakallam.',
      'Tell him the tools are mine. Wait, my sister wants to speak.'
    ),
    path(
      3,
      'share',
      line(
        'مَا الَّذِي اتَّفَقْتُمَا عَلَيْهِ؟',
        'Mā lladhī ittafaqtumā ʿalayh?',
        'What did you two agree on?'
      ),
      line(
        'أَنْ نُبْقِيَ الْأَدَوَاتِ فِي بَيْتِ أَبِينَا.',
        'An nubqiya l-adawāta fī bayti abīnā.',
        'To keep the tools at our father’s house.'
      ),
      line(
        'اِتَّفَقْنَا عَلَى إِبْقَاءِ الْأَدَوَاتِ فِي الْبَيْتِ.',
        'Ittafaqnā ʿalā ibqāʾi l-adawāti fi l-bayt.',
        'We’ve agreed to keep the tools at the house.'
      ),
      line(
        'نَعَمْ، هَذَا رَأْيُنَا مَعًا.',
        'Naʿam, hādhā raʾyunā maʿan.',
        'Yes, we both think that.'
      ),
      'Both sisters sign the sentence. It settles where the tools will stay for now.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَكْتُبُ قَائِمَةً قَبْلَ التَّقْسِيمِ؟',
        'Hal naktubu qāʾimatan qabla t-taqsīm?',
        'Shall we make a list before dividing anything?'
      ),
      line('نَعَمْ، مَعَ أَخِينَا.', 'Naʿam, maʿa akhīnā.', 'Yes, with our brother.'),
      line(
        'نَنْتَظِرُكَ لِنَكْتُبَ قَائِمَةَ الْأَدَوَاتِ.',
        'Nantaẓiruka li-naktuba qāʾimata l-adawāt.',
        'We’ll wait for you to list the tools with us.'
      ),
      line(
        'لِنَضَعِ الْقَلَمَ فِي الصُّنْدُوقِ.',
        'Li-naḍaʿi l-qalama fi ṣ-ṣundūq.',
        'Let’s put the pen in the box.'
      ),
      'The sisters leave a blank list and pen in the tool chest for the day their brother arrives.'
    ),
    again(
      14,
      4,
      'Two carpenters have to divide a store of boards. Suggest making an inventory.',
      line('لَا نَعْرِفُ الْعَدَدَ.', 'Lā naʿrifu l-ʿadad.', 'We don’t know the number.'),
      1,
      'A list lets them count before dividing the boards.'
    ),
    [
      line('مِنْ أُخْتَيْكَ.', 'Min ukhtayk.', 'From your two sisters.'),
      line('سَنَسْمَعُ رَأْيَكَ أَيْضًا.', 'Sanasmaʿu raʾyaka ayḍan.', 'We’ll hear your view too.'),
    ]
  ),
  request(
    'SCR-FRM-11',
    'Farmland',
    7,
    'leaf',
    'hasad',
    0,
    'Forty hands at harvest',
    'Lubna',
    'The invitation mentions lunch twice and work only in the drawing of a field. Lubna needs forty helping hands and has laid twenty places.',
    line(
      'لَوْ جَاءَ الْجَمِيعُ لِلْغَدَاءِ فَقَطْ فَمَنْ يَجْمَعُ الْمَحْصُولَ؟',
      'Law jāʾa l-jamīʿu li-l-ghadāʾi faqaṭ fa-man yajmaʿu l-maḥṣūl?',
      'If everyone comes just for lunch, who’ll gather the crop?'
    ),
    path(
      2,
      'trade',
      line('مَتَى يَبْدَأُ الْحَصَادُ؟', 'Matā yabdaʾu l-ḥaṣād?', 'When does harvesting start?'),
      line(
        'صَبَاحًا، وَالْغَدَاءُ عِنْدَ الظُّهْرِ.',
        'Ṣabāḥan, wa-l-ghadāʾu ʿinda ẓ-ẓuhr.',
        'In the morning, with lunch at noon.'
      ),
      line(
        'نَدْعُوكُمْ لِلْحَصَادِ صَبَاحًا وَلِلْغَدَاءِ ظُهْرًا.',
        'Nadʿūkum li-l-ḥaṣādi ṣabāḥan wa-li-l-ghadāʾi ẓuhran.',
        'Join us for the morning harvest and lunch at noon.'
      ),
      line(
        'هَكَذَا يَعْرِفُونَ مَتَى يَأْتُونَ.',
        'Hākadhā yaʿrifūna matā yaʾtūn.',
        'Now they know when to come.'
      ),
      'The two times sit above a drawing of a basket and a bowl.'
    ),
    path(
      3,
      'share',
      line(
        'كَمْ شَخْصًا تَحْتَاجِينَ إِلَيْهِ؟',
        'Kam shakhṣan taḥtājīna ilayh?',
        'How many people do you need?'
      ),
      line(
        'عِشْرِينَ شَخْصًا يَسْتَطِيعُونَ الْمُسَاعَدَةَ.',
        'ʿIshrīna shakhṣan yastaṭīʿūna l-musāʿada.',
        'Twenty people who can help.'
      ),
      line(
        'نَطْلُبُ مُسَاعَدَةَ عِشْرِينَ شَخْصًا فِي الْحَصَادِ.',
        'Naṭlubu musāʿadata ʿishrīna shakhṣan fi l-ḥaṣād.',
        'We ask for twenty people to help with the harvest.'
      ),
      line(
        'سَأَذْكُرُ الْغَدَاءَ بَعْدَ ذَلِكَ.',
        'Sa-adhkuru l-ghadāʾa baʿda dhālik.',
        'I’ll mention lunch after that.'
      ),
      'The cook adds twenty cups to his list. Lubna leaves twenty spaces for names.'
    ),
    again(
      5,
      4,
      'A woman arranging food for a large gathering is building a kitchen team. Ask how many helpers she needs.',
      line('مَنْ سَيُسَاعِدُنِي؟', 'Man sayusāʿidunī?', 'Who will help me?'),
      1,
      'The count tells the cook how many helpers to find.'
    ),
    [
      line('الْغَدَاءُ عَلَيْنَا.', 'Al-ghadāʾu ʿalaynā.', 'Lunch is on us.'),
      line(
        'أَخْبِرُونَا إِنِ اسْتَطَعْتُمْ.',
        'Akhbirūnā ini staṭaʿtum.',
        'Let us know if you can come.'
      ),
    ]
  ),
  request(
    'SCR-FRM-12',
    'Farmland',
    1,
    'letter',
    'shukran',
    0,
    'The third cup',
    'Fawzi',
    'Fawzi has finished his last week with the family at the mill. Every day they set out a cup for him beside their own. He has never told them what it meant.',
    line(
      'غَدًا أَرْحَلُ. لَمْ أَقُلْ لَهُمْ شُكْرًا بَعْدُ.',
      'Ghadan arḥal. Lam aqul lahum shukran baʿd.',
      'I leave tomorrow. I haven’t thanked them yet.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا سَتَفْتَقِدُ صَبَاحًا؟',
        'Mādhā sataftaqidu ṣabāḥan?',
        'What will you miss in the morning?'
      ),
      line(
        'كُوبِي الثَّالِثَ عَلَى الصِّينِيَّةِ.',
        'Kūbī th-thālitha ʿala ṣ-ṣīniyya.',
        'My cup, the third one on the tray.'
      ),
      line(
        'شُكْرًا لِأَنَّكُمْ تَذَكَّرْتُمْ كُوبِي كُلَّ صَبَاحٍ.',
        'Shukran li-annakum tadhakkartum kūbī kulla ṣabāḥ.',
        'Thank you for remembering my cup every morning.'
      ),
      line(
        'سَأَضَعُهَا عَلَى الصِّينِيَّةِ.',
        'Sa-aḍaʿuhā ʿala ṣ-ṣīniyya.',
        'I’ll put the letter on the tray.'
      ),
      'The letter fills the empty place beside the two morning cups.'
    ),
    path(
      6,
      'share',
      line(
        'مَتَى شَعَرْتَ أَنَّكَ وَاحِدٌ مِنْهُمْ؟',
        'Matā shaʿarta annaka wāḥidun minhum?',
        'When did you feel like one of them?'
      ),
      line(
        'حِينَ قَسَمُوا رَغِيفَهُمْ مَعِي.',
        'Ḥīna qasamū raghīfahum maʿī.',
        'When they shared their loaf with me.'
      ),
      line(
        'جَعَلْتُمُونِي أَشْعُرُ أَنِّي مِنْ أَهْلِ الْبَيْتِ.',
        'Jaʿaltumūnī ashʿuru annī min ahli l-bayt.',
        'You made me feel part of the family.'
      ),
      line('سَأَحْمِلُ لَهُمْ رَغِيفًا.', 'Sa-aḥmilu lahum raghīfan.', 'I’ll take them a loaf.'),
      'The baker ties the thank-you to a warm loaf. Fawzi decides to deliver it himself.'
    ),
    again(
      0,
      4,
      'A baker is retiring. Ask about the morning routine he’ll miss.',
      line(
        'غَدًا لَنْ أَفْتَحَ الْمَخْبَزَ.',
        'Ghadan lan aftaḥa l-makhbaz.',
        'Tomorrow I won’t open the bakery.'
      ),
      0,
      'The question focuses on the morning after leaving.'
    ),
    [
      line(
        'لَكُمْ مِنِّي كُلُّ الشُّكْرِ.',
        'Lakum minnī kullu sh-shukr.',
        'My heartfelt thanks to you.'
      ),
      line('لَنْ أَنْسَى لُطْفَكُمْ.', 'Lan ansā luṭfakum.', 'I won’t forget your kindness.'),
    ]
  ),
];
