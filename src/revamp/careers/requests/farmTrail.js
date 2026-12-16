import { request, path, line, again } from './form.js';
export const farmTrail = [
  request(
    'JOU-FRM-1',
    'Farmland',
    10,
    'leaf',
    'maa',
    0,
    'The opposite bank',
    'Lubna',
    'She has always watched the canal from one bank. Today you walk to the last field and come back on the other side.',
    line(
      'إِلَى أَيْنَ يَذْهَبُ الْمَاءُ بَعْدَ حَقْلِنَا؟',
      'Ilā ayna yadhhabu l-māʾu baʿda ḥaqlinā?',
      'Where does the water go after our field?'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا تَرَيْنَ فِي آخِرِ الْقَنَاةِ؟',
        'Mādhā tarayna fī ākhiri l-qanāh?',
        'What do you see at the end of the canal?'
      ),
      line(
        'بُسْتَانًا صَغِيرًا وَشَجَرَةَ تِينٍ.',
        'Bustānan ṣaghīran wa-shajarata tīn.',
        'A small orchard and a fig tree.'
      ),
      line(
        'تَنْتَهِي الْقَنَاةُ عِنْدَ التِّينِ.',
        'Tantahi l-qanātu ʿinda t-tīn.',
        'The canal ends by the fig trees.'
      ),
      line(
        'سَأَرْسُمُ آخِرَ شَجَرَةٍ هُنَا.',
        'Sa-arsumu ākhira shajaratin hunā.',
        'I’ll draw the last tree here.'
      ),
      'A fig leaf marks the end on Lubna’s sketch.'
    ),
    path(
      3,
      'share',
      line(
        'مَا الَّذِي ظَهَرَ مِنَ الضِّفَّةِ الْأُخْرَى؟',
        'Mā lladhī ẓahara mina ḍ-ḍiffati l-ukhrā?',
        'What came into view from the other bank?'
      ),
      line(
        'فَرْعٌ صَغِيرٌ يَصِلُ إِلَى الْمَشْتَلِ.',
        'Farʿun ṣaghīrun yaṣilu ila l-mashtal.',
        'A little branch reaching the nursery.'
      ),
      line(
        'لِلْمَشْتَلِ نَصِيبٌ مِنَ الْمَاءِ.',
        'Li-l-mashtali naṣībun mina l-māʾ.',
        'The nursery gets a share of the water.'
      ),
      line(
        'لَمْ أَرَ هَذَا الْفَرْعَ مِنْ قَبْلُ.',
        'Lam ara hādhā l-farʿa min qabl.',
        'I never saw this branch before.'
      ),
      'The gardener gives Lubna the missing nursery name for her drawing.'
    ),
    again(
      8,
      6,
      'A gardener is checking a drawing of the last bed along a water channel. Ask her what she sees.',
      line(
        'أَنَا عِنْدَ نِهَايَةِ الْقَنَاةِ الْآنَ.',
        'Anā ʿinda nihāyati l-qanāti l-ān.',
        'I’m at the end of the channel now.'
      ),
      0,
      'Ask about the endpoint. You need the view from where she stands.'
    )
  ),
  request(
    'JOU-FRM-2',
    'Farmland',
    11,
    'road',
    'bayt',
    0,
    'The empty rope',
    'Dawud',
    'Dawud takes the calf to its new home. He says he will miss nothing. On the return he is still holding the empty rope.',
    line(
      'كُنْتُ أَظُنُّ أَنَّنِي لَنْ أَحْزَنَ. الْآنَ أَفْتَقِدُ الْعِجْلَ.',
      'Kuntu aẓunnu annanī lan aḥzan. Al-āna aftaqidu l-ʿijl.',
      'I thought I wouldn’t be sad. Now I miss the calf.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ نَجْلِسُ هُنَا قَلِيلًا؟',
        'Hal najlisu hunā qalīlan?',
        'Shall we sit here a while?'
      ),
      line(
        'نَعَمْ. كُنَّا نَسْتَرِيحُ تَحْتَ هَذِهِ الشَّجَرَةِ.',
        'Naʿam. Kunnā nastarīḥu taḥta hādhihi sh-shajara.',
        'Yes. We used to rest under this tree.'
      ),
      line(
        'نَتَوَقَّفُ عِنْدَ الشَّجَرَةِ الْقَدِيمَةِ.',
        'Natawaqqafu ʿinda sh-shajarati l-qadīma.',
        'We’ll stop at the old tree.'
      ),
      line(
        'أُرِيدُ أَنْ أَحْكِيَ لَكَ شَيْئًا عَنْهُ.',
        'Urīdu an aḥkiya laka shayʾan ʿanh.',
        'I want to tell you something about him.'
      ),
      'Dawud coils the rope on the seat and tells you about the calf’s first walk.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَطْلُبُ خَبَرًا عَنْهُ؟',
        'Hal naṭlubu khabaran ʿanh?',
        'Shall we ask for news of him?'
      ),
      line(
        'أُحِبُّ أَنْ أَعْرِفَ كَيْفَ قَضَى لَيْلَتَهُ الْأُولَى.',
        'Uḥibbu an aʿrifa kayfa qaḍā laylatahu l-ūlā.',
        'I’d like to know how he spent his first night.'
      ),
      line(
        'كَيْفَ حَالُ الْعِجْلِ الْيَوْمَ؟',
        'Kayfa ḥālu l-ʿijli l-yawm?',
        'How’s the calf today?'
      ),
      line(
        'سَأَنْتَظِرُ رِسَالَةَ الصَّبَاحِ.',
        'Sa-antaẓiru risālata ṣ-ṣabāḥ.',
        'I’ll wait for the morning letter.'
      ),
      'The courier promises to carry a note back on the morning round.'
    ),
    again(
      33,
      2,
      'The neighbours have not heard from a traveller for a while. Offer to send a question.',
      line(
        'سَافَرَ أَخُونَا وَلَمْ تَصِلْ رِسَالَتُهُ بَعْدُ.',
        'Sāfara akhūnā wa-lam taṣil risālatuhu baʿd.',
        'Our brother went away and his letter hasn’t arrived yet.'
      ),
      1,
      'The same pronoun now refers to the traveller.'
    )
  ),
  request(
    'JOU-FRM-3',
    'Farmland',
    1,
    'cart',
    'tahin',
    0,
    'The old millstone',
    'Marwan',
    'The miller introduces a millstone as if it were his oldest relative. On the way home he asks what you thought.',
    line(
      'هَذَا حَجَرُ الرَّحَى الَّذِي عَمِلَ مَعَ أَبِي. مَا رَأْيُكَ فِيهِ؟',
      'Hādhā ḥajaru r-raḥā lladhī ʿamila maʿa abī. Mā raʾyuka fīh?',
      'This is the millstone that worked with my father. What do you think of it?'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ سَنَةً عَمِلَ مَعَهُ؟',
        'Kam sanatan ʿamila maʿah?',
        'How many years did it work with him?'
      ),
      line(
        'ثَلَاثِينَ سَنَةً قَبْلَ أَنْ أَتَوَلَّى الْمَطْحَنَةَ.',
        'Thalāthīna sanatan qabla an atawallā l-maṭḥana.',
        'Thirty years before I took over the mill.'
      ),
      line(
        'أَعْجَبَنِي طُولُ عُمُرِ الْحَجَرِ.',
        'Aʿjabanī ṭūlu ʿumuri l-ḥajar.',
        'I was impressed by how long the stone has lasted.'
      ),
      line(
        'أَبِي كَانَ يَقُولُ ذَلِكَ أَيْضًا.',
        'Abī kāna yaqūlu dhālika ayḍan.',
        'My father used to say that too.'
      ),
      'Thirty years go on the old mill card, with another line left for Marwan’s time.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ ذُقْتُ خُبْزًا مِنْ دَقِيقِهِ؟',
        'Hal dhuqtu khubzan min daqīqih?',
        'Have I tasted bread from its flour?'
      ),
      line(
        'كُلُّ خُبْزِ الْقَرْيَةِ كَانَ مِنْهُ.',
        'Kullu khubzi l-qaryati kāna minh.',
        'All the village bread came from it.'
      ),
      line(
        'عَرَفْتُ أَثَرَهُ قَبْلَ رُؤْيَتِهِ.',
        'ʿAraftu atharahu qabla ruʾyatih.',
        'I knew its work before I saw it.'
      ),
      line(
        'هَذَا أَجْمَلُ جَوَابٍ سَمِعْتُهُ.',
        'Hādhā ajmalu jawābin samiʿtuh.',
        'That’s the loveliest answer I’ve heard.'
      ),
      'The baker hangs your reply beside a sketch of the mill.'
    ),
    again(
      0,
      2,
      'A baker says his grandfather worked with the miller. Ask how long they worked together.',
      line(
        'عَرَفَ جَدِّي الطَّحَّانَ قَبْلَ وِلَادَتِي.',
        'ʿArafa jaddī ṭ-ṭaḥḥāna qabla wilādatī.',
        'My grandfather knew the miller before I was born.'
      ),
      0,
      'The question about years can describe the millstone or a colleague.'
    )
  ),
  request(
    'JOU-FRM-4',
    'Farmland',
    11,
    'road',
    'ahsub',
    0,
    'The extra hoofprints',
    'Sumayya',
    'Two hundred sheep take the long road between fields. On returning by the same road Sumayya counts two hundred and one.',
    line(
      'خَرَجْنَا بِمِئَتَيْ رَأْسٍ مِنَ الْغَنَمِ. الْآنَ عِنْدِي مِئَتَانِ وَوَاحِدٌ.',
      'Kharajnā bi-miʾatay raʾsin mina l-ghanam. Al-āna ʿindī miʾatāni wa-wāḥid.',
      'We started with two hundred sheep. Now I’ve got two hundred and one.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ فَقَدَ جَارُنَا شَيْئًا؟',
        'Hal faqada jārunā shayʾan?',
        'Has our neighbour lost anything?'
      ),
      line(
        'يَبْحَثُ عَنْ خَرُوفٍ عَلَيْهِ عَلَامَةٌ زَرْقَاءُ.',
        'Yabḥathu ʿan kharūfin ʿalayhi ʿalāmatun zarqāʾ.',
        'He’s looking for a sheep with a blue mark.'
      ),
      line(
        'لِنَسْأَلْهُ عَنِ الْعَلَامَةِ الزَّرْقَاءِ.',
        'Li-nasʾalhu ʿani l-ʿalāmati z-zarqāʾ.',
        'Let’s ask him about the blue mark.'
      ),
      line(
        'تَعَرَّفَ عَلَى خَرُوفِهِ فِي الْحَالِ.',
        'Taʿarrafa ʿalā kharūfihi fi l-ḥāl.',
        'He recognised his sheep straight away.'
      ),
      'The farmer and Sumayya compare their counts. Both flocks are complete again.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نَعُدُّهَا مِنْ جَدِيدٍ؟',
        'Hal naʿudduhā min jadīd?',
        'Shall we count them again?'
      ),
      line(
        'نَعَمْ. رُبَّمَا عَدَدْتُ الْأَخِيرَ مَرَّتَيْنِ.',
        'Naʿam. Rubbamā ʿadadtu l-akhīra marratayn.',
        'Yes. I may have counted the last one twice.'
      ),
      line(
        'نَعُدُّ الْغَنَمَ عِنْدَ الْبَوَّابَةِ.',
        'Naʿuddu l-ghanama ʿinda l-bawwāba.',
        'We’ll count the sheep at the gate.'
      ),
      line(
        'مِئَتَانِ بِالضَّبْطِ! كُنْتُ قَدْ عَدَدْتُهُ مَرَّتَيْنِ.',
        'Miʾatāni bi-ḍ-ḍabṭ! Kuntu qad ʿadadtuhu marratayn.',
        'Exactly two hundred! I had counted it twice.'
      ),
      'The double mark disappears from the last row of the slate. Sumayya moves her counting spot to the gate.'
    ),
    again(
      7,
      2,
      'A farmer finds a stray basket by a neighbour’s field. Ask about anything missing.',
      line(
        'هَذِهِ السَّلَّةُ لَيْسَتْ لَنَا.',
        'Hādhihi s-sallatu laysat lanā.',
        'This basket isn’t ours.'
      ),
      0,
      'Ask whether the neighbour lost something before assuming the basket belongs to him.'
    )
  ),
  request(
    'JOU-FRM-5',
    'Farmland',
    31,
    'road',
    'qarib',
    3,
    'Half a sentence',
    'Munawar',
    'Munawar spoke once on the boat, then stopped halfway through a sentence. The folded paper on the seat holds its first words.',
    line(
      'كُنْتُ سَأَقُولُ لَكَ شَيْئًا عَنِ الضِّفَّةِ الْأُخْرَى.',
      'Kuntu sa-aqūlu laka shayʾan ʿani ḍ-ḍiffati l-ukhrā.',
      'I was going to tell you something about the other bank.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ تُرِيدُ أَنْ تُكْمِلَ الْجُمْلَةَ؟',
        'Hal turīdu an tukmila l-jumla?',
        'Would you like to finish the sentence?'
      ),
      line(
        'نَعَمْ. هُنَاكَ بَيْتٌ بَنَاهُ أَخِي.',
        'Naʿam. Hunāka baytun banāhu akhī.',
        'Yes. There’s a house my brother built over there.'
      ),
      line(
        'عَلَى الضِّفَّةِ الْأُخْرَى بَيْتٌ.',
        'ʿAla ḍ-ḍiffati l-ukhrā bayt.',
        'On the other bank there’s a house.'
      ),
      line(
        'اِنْتَظَرْتُ حَتَّى تَرَاهُ بِنَفْسِكَ.',
        'Intaẓartu ḥattā tarāhu bi-nafsik.',
        'I waited until you could see it for yourself.'
      ),
      'A little square on the river sketch stands for the brother’s house. The rest of the crossing is quiet.'
    ),
    path(
      1,
      'share',
      line(
        'أَنَنْتَظِرُ حَتَّى نَرْجِعَ؟',
        'A-nantaẓiru ḥattā narjiʿ?',
        'Shall we wait until we go back?'
      ),
      line(
        'نَعَمْ. مِنْ هُنَا لَا تَرَى مَا أَقْصِدُهُ.',
        'Naʿam. Min hunā lā tarā mā aqṣiduh.',
        'Yes. From here you can’t see what I mean.'
      ),
      line(
        'نُكْمِلُ الْحَدِيثَ فِي الْعَوْدَةِ.',
        'Nukmilu l-ḥadītha fi l-ʿawda.',
        'We’ll finish talking on the way back.'
      ),
      line(
        'هَذِهِ هِيَ الشَّجَرَةُ الَّتِي كُنْتُ أَقْصِدُهَا.',
        'Hādhihi hiya sh-shajaratu llatī kuntu aqṣiduhā.',
        'This is the tree I meant.'
      ),
      'The guide waits until the boat turns. A tree appears from behind the wall and Munawar finishes his sentence.'
    ),
    again(
      32,
      4,
      'A guide says the other side of the hill will be visible on the return. Offer to wait.',
      line(
        'لَا نَرَى الْقَرْيَةَ فِي الذَّهَابِ.',
        'Lā nara l-qaryata fi dh-dhahāb.',
        'We can’t see the village on the way out.'
      ),
      1,
      'The same offer gives the speaker time until you come back.'
    )
  ),
  request(
    'JOU-FRM-6',
    'Farmland',
    9,
    'leaf',
    'shajara',
    7,
    'The tree from a story',
    'Nuh',
    'A childhood story mentions a tree beside a well. Nuh believes this is the very tree. The old drawing has a fork in the trunk.',
    line(
      'هَذِهِ شَجَرَةُ الْحِكَايَةِ. أَتَرَى الْفَرْعَيْنِ؟',
      'Hādhihi shajaratu l-ḥikāya. A-tara l-farʿayn?',
      'This is the tree from the story. Do you see the two branches?'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نُقَارِنُهَا بِالرَّسْمِ الْقَدِيمِ؟',
        'Hal nuqārinuhā bi-r-rasmi l-qadīm?',
        'Shall we compare it with the old drawing?'
      ),
      line(
        'اُنْظُرْ إِلَى الْبِئْرِ وَالْحَجَرِ بَيْنَ الْفَرْعَيْنِ.',
        'Unẓur ila l-biʾri wa-l-ḥajari bayna l-farʿayn.',
        'Look at the well and the stone between the branches.'
      ),
      line(
        'أَظُنُّهَا شَجَرَةَ الْحِكَايَةِ.',
        'Aẓunnuhā shajarata l-ḥikāya.',
        'I think it’s the tree from the story.'
      ),
      line(
        'وَأَنَا أَظُنُّ ذَلِكَ أَيْضًا.',
        'Wa-anā aẓunnu dhālika ayḍan.',
        'That’s what I think too.'
      ),
      'The illustrator places both drawings side by side under “likely”. Nuh copies the little stone.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ تَوْجَدُ شَجَرَةٌ أُخْرَى مِثْلُهَا؟',
        'Hal tūjadu shajaratun ukhrā mithluhā?',
        'Is there another tree like it?'
      ),
      line(
        'نَعَمْ، وَرَاءَ الْبِئْرِ شَجَرَةٌ لَهَا فَرْعَانِ أَيْضًا.',
        'Naʿam, warāʾa l-biʾri shajaratun lahā farʿāni ayḍan.',
        'Yes, behind the well another tree has two branches too.'
      ),
      line(
        'لَا أَسْتَطِيعُ تَحْدِيدَ الشَّجَرَةِ بَعْدُ.',
        'Lā astaṭīʿu taḥdīda sh-shajarati baʿd.',
        'I can’t identify the tree yet.'
      ),
      line(
        'إِذًا نَعُودُ مَعَ صَاحِبِ الْحِكَايَةِ.',
        'Idhan naʿūdu maʿa ṣāḥibi l-ḥikāya.',
        'Then we’ll come back with the storyteller.'
      ),
      'Nuh keeps two possibilities in the notebook. His next walk has room for one more guest.'
    ),
    again(
      27,
      2,
      'An illustrator finds a newer map of the well. Ask to compare it with the old drawing.',
      line(
        'عِنْدِي خَرِيطَةٌ حَدِيثَةٌ لِلْمَكَانِ.',
        'ʿIndī kharīṭatun ḥadīthatun li-l-makān.',
        'I have a recent map of the place.'
      ),
      0,
      'Both “map” and “tree” can take the same feminine object ending.'
    )
  ),
];
export const farmTrailStops = {
  'JOU-FRM-1': {
    station: 1,
    route: [1, 6],
    title: 'From either bank',
    prompt: 'Choose the outward bank, then the one Lubna walked on going back.',
    speech: line(
      'ذَهَبْتُ عَلَى الضِّفَّةِ الْيُمْنَى وَعُدْتُ عَلَى الْيُسْرَى.',
      'Dhahabtu ʿala ḍ-ḍiffati l-yumnā wa-ʿudtu ʿala l-yusrā.',
      'I went along the right bank and returned along the left.'
    ),
    options: ['yasar', 'yamin'],
    sequence: [1, 0],
    outcome: 'Right going out and left coming home.',
  },
  'JOU-FRM-2': {
    station: 4,
    route: [4, 6],
    title: 'A change of heart',
    prompt: 'Choose the feeling before and after leaving the calf.',
    speech: line(
      'خَرَجْتُ مُطْمَئِنًّا وَعُدْتُ حَزِينًا.',
      'Kharajtu muṭmaʾinnan wa-ʿudtu ḥazīnan.',
      'I set out at ease and came back sad.'
    ),
    options: [line('مُطْمَئِنٌّ', 'Muṭmaʾinn', 'At ease'), line('حَزِينٌ', 'Ḥazīn', 'Sad')],
    sequence: [0, 1],
    outcome: 'Both feelings belong to Dawud, at different times.',
  },
  'JOU-FRM-3': {
    station: 1,
    title: 'What leaves the mill',
    prompt: 'Choose what Marwan takes to the baker.',
    speech: line(
      'نَطْحَنُ الْقَمْحَ قَبْلَ التَّسْلِيمِ.',
      'Naṭḥanu l-qamḥa qabla t-taslīm.',
      'We grind the wheat before delivery.'
    ),
    options: ['khubz', 'tahin', 'ajin'],
    sequence: [1],
    outcome: 'Flour goes to the baker. Dough and bread come later.',
  },
  'JOU-FRM-4': {
    station: 1,
    route: [1, 2],
    title: 'Two counts',
    prompt: 'Choose the starting count and the first count on return.',
    speech: line(
      'زَادَ الْعَدَدُ وَاحِدًا عَلَى الْمِئَتَيْنِ.',
      'Zāda l-ʿadadu wāḥidan ʿala l-miʾatayn.',
      'The count went one above two hundred.'
    ),
    options: [
      line('مِئَتَانِ وَوَاحِدٌ', 'Miʾatāni wa-wāḥid', 'Two hundred and one'),
      line('مِئَةٌ وَوَاحِدٌ', 'Miʾatun wa-wāḥid', 'One hundred and one'),
      line('مِئَتَانِ', 'Miʾatān', 'Two hundred'),
    ],
    sequence: [2, 0],
    outcome: 'The second count is higher by one. It takes another question to know why.',
  },
  'JOU-FRM-5': {
    station: 4,
    route: [4, 6],
    title: 'Put the sentence together',
    prompt: 'Rebuild Munawar’s opening words.',
    speech: line('عَلَى الضِّفَّةِ الْأُخْرَى.', 'ʿAla ḍ-ḍiffati l-ukhrā.', 'On the other bank.'),
    options: [
      line('الْأُخْرَى', 'Al-ukhrā', 'the other'),
      line('عَلَى الضِّفَّةِ', 'ʿAla ḍ-ḍiffa', 'on the bank'),
    ],
    sequence: [1, 0],
    outcome: 'The word for “other” comes after the bank.',
  },
  'JOU-FRM-6': {
    station: 1,
    title: 'What the story says',
    prompt: 'Choose the one fact Nuh actually read.',
    speech: line(
      'فِي الْحِكَايَةِ شَجَرَةٌ بِجَانِبِ بِئْرٍ.',
      'Fi l-ḥikāyati shajaratun bi-jānibi biʾr.',
      'There’s a tree by a well in the story.'
    ),
    options: [
      line('بَيْتٌ عِنْدَ الْبِئْرِ', 'Baytun ʿinda l-biʾr', 'A house by the well'),
      line('شَجَرَةٌ عِنْدَ الْبِئْرِ', 'Shajaratun ʿinda l-biʾr', 'A tree by the well'),
      line('شَجَرَةٌ عِنْدَ الْبَحْرِ', 'Shajaratun ʿinda l-baḥr', 'A tree by the sea'),
    ],
    sequence: [1],
    outcome:
      'The story identifies a tree and a well. You can still disagree about which tree it is.',
  },
};
