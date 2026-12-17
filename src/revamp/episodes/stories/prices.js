import { district } from '../text.js';
export const prices = district(
  'STO-OAS-4',
  `
~بِكَمْ|bikam|how much
~قُمَاشٌ|qumāsh|cloth
~صَابُونٌ|ṣābūn|soap
~عَسَلٌ|ʿasal|honey
~ثَمَنٌ|thaman|price

@Hassan|لَا تَضَعِي ذِرَاعَكِ عَلَى الطَّاوِلَةِ. سَالَ الْعَسَلُ مِنْ هَذِهِ الْجَرَّةِ عَلَى بِطَاقَتِي وَلَصِقَتِ الْأَعْدَادُ بِكُمِّي. أَعْرِفُ ثَمَنَ عَسَلِي. أَحْتَاجُ إِلَى ثَمَنِ شَيْئَيْنِ آخَرَيْنِ. أَتَعْرِفِينَ مَاذَا تَبِيعُ مَرْيَمُ؟|Keep your arm off the table. Honey dripped from this jar onto my card. The numbers stuck to my sleeve. I know the price of my honey. I need two other prices. What does Maryam sell?
+تَبِيعُ الْقُمَاشَ.|She sells cloth.|He hands you a strip cut from the cloth over his stall.
!تَبِيعُ الْعَسَلَ.|She sells honey.|That jar and that sleeve belong to Hassan.

@Hassan|وَهَذِهِ قِطْعَةٌ مِنْ صَابُونِ رَشِيدَةَ. سَأَحْتَاجُ إِلَيْهَا لِغَسْلِ الْكُمِّ. يَأْتِينِي النَّاسُ بِأَرْبَعَةِ دَرَاهِمَ فَأُعْطِيهِمْ جَرَّةَ عَسَلٍ. هَلْ تَحْفَظِينَ لِي الْعَدَدَ قَبْلَ أَنْ أَغْسِلَهُ؟|Here’s some of Rashida’s soap. I’ll need it to wash my sleeve. People bring me four dirhams and I give them a jar of honey. Can you remember that number before I wash it off?
+أَرْبَعَةُ دَرَاهِمَ.|Four dirhams.|The figure washes out in the basin.
!ثَمَانِيَةُ دَرَاهِمَ.|Eight dirhams.|That would buy two jars.

#Under a sticky fold|فِي أَوَّلِ النَّهَارِ يَمُرُّ الْمُنَادِي فَيَسْأَلُ كُلَّ بَائِعٍ عَنْ ثَمَنِ سِلْعَتِهِ. يَكْتُبُهُ فِي السَّطْرِ الَّذِي تَحْتَ اسْمِهَا. وَمَنْ سَمِعَ ثَمَنًا مِنْ غَيْرِ صَاحِبِ السِّلْعَةِ فَلْيَسْأَلْ صَاحِبَهَا أَوَّلًا.|At daybreak the caller asks every seller the price of their goods. He writes it on the line below the name. Whoever hears a price second hand should ask the seller first.

@Maryam|مَعَكِ طَرَفُ قُمَاشِي. أَتُرِيدِينَ لِبَاسًا جَدِيدًا أَمْ مِظَلَّةً فَوْقَ بَابِكُمْ؟ هَذَا لَوْنٌ لَا يَتَغَيَّرُ فِي الشَّمْسِ. لِمَ تَنْظُرِينَ إِلَى الدَّرَاهِمِ عَلَى الطَّاوِلَةِ وَلَا تَنْظُرِينَ إِلَى اللَّوْنِ؟|You have a scrap of my cloth. A new dress or perhaps a canopy for the door? This colour won’t fade in the sun. Why are you looking at the coins on the table instead of the colour?
+بِكَمِ الْقُمَاشُ؟|How much is the cloth?|Maryam lays coins on the table in two short rows.
!مَا لَوْنُ الْقُمَاشِ؟|What colour is the cloth?|The scrap tells you that. Hassan wants a number.

@Maryam|ثَمَنُ الْقُمَاشِ ثَمَانِيَةُ دَرَاهِمَ. أَعُدُّهَا لَكِ. خَمْسَةٌ هُنَا وَثَلَاثَةٌ هُنَا. أَنَا أَوَّلُ مَنْ فَتَحَ دُكَّانَهُ الْيَوْمَ. قُولِي لِي الْعَدَدَ مَرَّةً أُخْرَى قَبْلَ أَنْ أَضَعَهَا فِي الصُّنْدُوقِ.|Cloth is eight dirhams. Let me count for you. Five here, three here. I opened first today. Tell me the total again before I put them in the box.
+ثَمَانِيَةُ دَرَاهِمَ.|Eight dirhams.|Maryam closes the lid on the second row.
!خَمْسَةُ دَرَاهِمَ.|Five dirhams.|You’ve counted one row. Add the shorter row too.

@Maryam|إِذًا هِيَ بِطَاقَةُ حَسَنٍ. عَرَفْتُهَا مِنْ أَثَرِ الْعَسَلِ. أَمْسِ أَخَذَ مِنِّي قِطْعَةَ قُمَاشٍ وَتَرَكَ لِي جَرَّةً فِي مَكَانِهَا. وَبِكَمْ يَبِيعُ هُوَ جَرَّةَ الْعَسَلِ الْيَوْمَ؟|So it’s Hassan’s card. The honey stain gave it away. Yesterday he took a length of cloth and left me a jar in its place. And how much is he charging for a jar of honey today?
+اِسْأَلِيهِ، هُوَ هُنَاكَ.|Ask him. He’s over there.|Maryam summons Hassan. They lay yesterday’s bill between them.
+بِأَرْبَعَةِ دَرَاهِمَ.|Four dirhams.|A caller leans out to catch the price. The figures will move tomorrow.
+عُذْرًا، الْأَمْرُ لَهُ.|Pardon me. It’s up to him.|Maryam tucks the bill into her sleeve.

@Rashida|خُذِي هَذِهِ الْقِطْعَةَ وَشُمِّي رَائِحَتَهَا. وَضَعْتُ فِيهَا قَلِيلًا مِنْ زَيْتِ الزَّيْتُونِ. وَهَذِهِ خَمْسَةُ دَرَاهِمَ أَخَذْتُهَا مِنْ صَاحِبِ الْفُرْنِ ثَمَنًا لِقِطْعَةٍ مِثْلِهَا. مَاذَا سَتَكْتُبِينَ؟|Take this piece and smell it. I put a little olive oil in. These five coins came from the baker for one just like it. What will you write?
+ثَمَنُ الصَّابُونِ خَمْسَةُ دَرَاهِمَ.|Soap costs five dirhams.|The price goes beside the little square on the left.
!ثَمَنُ الْقُمَاشِ خَمْسَةُ دَرَاهِمَ.|Cloth costs five dirhams.|Check which stall you’re at. Whose hands smell of olives?

@Rashida|وَحَسَنٌ؟ بِكَمْ يَبِيعُ عَسَلَهُ؟ لَا تَنْظُرِي إِلَيَّ هَكَذَا. إِنَّمَا أَسْأَلُ لِأَنَّ هَذِهِ الْقِطْعَةَ لَهُ وَلَا أَدْرِي هَلْ تَكْفِينِي جَرَّةٌ مِنْهُ ثَمَنًا لَهَا. أَأَذْهَبُ إِلَيْهِ؟|And Hassan? What’s he charging for honey? Don’t look at me like that. This piece is his. I don’t know whether a jar pays for it. Shall I go to him?
+نَعَمْ، اِذْهَبِي إِلَيْهِ.|Yes, go to him.|She takes the soap with her.
+أَدْعُوهُ إِلَيْكِ.|I’ll call him over.|Hassan arrives with one sleeve still dripping.

#The rules of the square|فِي آخِرِ النَّهَارِ نَرْفَعُ بِطَاقَاتِ الْيَوْمِ وَنَتْرُكُ الْأَمَاكِنَ فَارِغَةً لِلصَّبَاحِ. إِذَا تَغَيَّرَ ثَمَنُ شَيْءٍ فَخُذْ وَرَقَةً جَدِيدَةً وَضَعْ فِي أَعْلَاهَا اسْمَ الْيَوْمِ. لَا تَمْحُ وَرَقَةَ الْأَمْسِ.|Take down today’s cards at dusk. Keep their places free for the morning. If a price changes, take a new sheet and put the day at the top. Keep yesterday’s sheet intact.

@Hassan|بَقِيَ لِي مِنْ حِسَابِ الْيَوْمِ شَيْءٌ. صَاحِبَةُ الصَّابُونِ تُرِيدُ ثَمَنَ قِطْعَتِهَا، وَعِنْدِي جَرَّةٌ وَدِرْهَمٌ وَاحِدٌ. إِنْ أَعْطَيْتُهَا الْجَرَّةَ فَمَاذَا يَبْقَى لَهَا عِنْدِي بَعْدَ ذَلِكَ؟|One more sum today. The soap seller wants paying. I have a jar and a single dirham. If I give her the jar, how much do I still owe her?
+دِرْهَمٌ وَاحِدٌ.|One dirham.|Rashida slips the last coin into her purse.
!أَرْبَعَةُ دَرَاهِمَ.|Four dirhams.|The jar is worth four. Take that off five.

@The caller|لَمْ يَبْقَ مِنَ الْأَمْسِ عَلَى الْمِسْمَارِ إِلَّا طَرَفُ وَرَقَةٍ عَلَيْهِ عَسَلٌ. لَا تَعْتَمِدِي عَلَى الْوَرَقَةِ الْقَدِيمَةِ. أَعِيدِي إِلَيَّ مَا سَمِعْتِ قَبْلَ أَنْ أَمُرَّ عَلَى الْبَاعَةِ. أَيَّ بِطَاقَةٍ نَرْفَعُ؟|All that’s left on the nail from yesterday is a sticky corner of paper. Don’t rely on the old sheet. Give me back what you heard before I go round the sellers. Which card should go up?
+بِطَاقَةَ الْيَوْمِ.|Today’s card.|The caller puts a fresh date beside the fold.
!بِطَاقَةَ الْأَمْسِ.|Yesterday’s card.|Check the rule about the name of the day at the top.

@Hassan|هَذَا خَطُّكِ وَهَذِهِ نُقْطَةُ الْعَسَلِ مِنْ جَرَّتِي. وَبَيْنَ الْعَدَدِ وَاسْمِي مَكَانٌ صَغِيرٌ. أَتَدْرِينَ لِمَنْ أَتْرُكُ هَذَا الْمَكَانَ؟ لِمَنْ يَسْأَلُنِي بِنَفْسِهِ. فَكَيْفَ تَسْأَلِينَنِي عَنِ الْعَسَلِ؟|Your writing, a drop of honey from my jar and a small space between the number and my name. Who’s that for? Whoever asks me in person. How would you ask?
+بِكَمْ تَبِيعُ الْعَسَلَ؟|How much are you charging for honey?|At last Hassan can answer for himself.
!بِكَمْ تَبِيعِينَ الْعَسَلَ؟|How much are you charging, ma’am?|Speak directly to Hassan this time. Listen for the shorter ending.

=A note beside the till|نَسْأَلُ صَاحِبَ الْعَسَلِ عَنْ ثَمَنِ الْعَسَلِ.|We ask the honey seller for the price of honey.
>طَوَى حَسَنٌ كُمَّهُ وَنَظَرَ إِلَى الْفَرَاغِ فِي الْبِطَاقَةِ. أَدَارَهَا نَحْوَ السُّوقِ.|Hassan rolled his sleeve and looked at the gap on his card. He turned it towards the market.
`
);
