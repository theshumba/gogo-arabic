// The harbour record separates an observation from what another person said
// and from an intention. Preserve the precise source and failure hint for each slip.
const slips = `1|نَكْتُبُ مَا رَآهُ كُلُّ وَاحِدٍ وَنَتْرُكُ سَاعَةَ الْوُصُولِ فَارِغَةً.|Record what each person saw. Leave the arrival time blank.
1|2|كَانَ الشِّرَاعُ أَبْيَضَ فِي رِوَايَةِ أَمِينٍ.|The sail was white in Amin’s account.|Only Amin described its colour.
0|7|فَتَحَ فَاضِلٌ دَفْتَرَهُ أَمَامَ عَادِلٍ.|Fadil opened his book in front of Adil.|The sailor was with him and saw the page.
1|3|بِحَسَبِ هُدَى كَانَ هُنَاكَ ضَوْءٌ أَخْضَرُ.|According to Huda there was a green light.|Keep the name attached to the claim.
2|8|لِنَسْأَلْ أَهْلَ الْمَنَارَةِ غَدًا.|Let’s ask the people at the lighthouse tomorrow.|No one has asked them yet.

2|نَسَبْنَا خَبَرَ الْمَوْجَةِ إِلَى زَكِيٍّ. أَمَّا الْقَمِيصُ الْمُبَلَّلُ فَقَدْ لَبِسْنَاهُ.|We attributed the wave to Zaki. We wore the wet shirt ourselves.
0|1|كَانَ الْبَحْرُ سَاكِنًا أَمَامَنَا.|The sea in front of us was still.|Begin at the quay.
1|2|رَوَى زَكِيٌّ أَنَّ الْمَوْجَةَ بَلَغَتِ الصَّارِيَةَ.|Zaki said the wave reached the mast.|He is the source.
2|8|نَسْأَلُ بَسَّامًا غَدًا عَنِ الْمَوْجَةِ الثَّانِيَةِ.|Tomorrow we’ll ask Bassam about the second wave.|A question remains to be asked.
0|7|وَصَلَ مَاءُ الدَّلْوِ إِلَى قَمِيصِي.|The bucket water reached my shirt.|Your own wet shirt is evidence.

3|جَفَّ الْخُبْزُ فِي الْفُرْنِ وَلَانَ فِي الْحَسَاءِ. وَبَقِيَ حَدِيثُ الْقُمَاشِ لِلْبَيْتِ.|The bread dried in the oven and softened in soup. The cloth is a conversation for home.
2|8|سَأَسْأَلُ أُمِّي عَنِ النِّصْفِ الْآخَرِ حِينَ أَعُودُ.|I’ll ask Mum about the other half when I return.|You’ve chosen to wait.
0|3|قَطَعَتْ لُبَابَةُ الرَّغِيفَ أَمَامِي.|Lubaba sliced the loaf in front of me.|You were sitting by the oven.
1|7|قَالَتْ إِنَّ الْقُمَاشَ كَانَ أَكْبَرَ مِنْ ذَلِكَ.|She said the cloth used to be larger.|You didn’t see the whole cloth.
0|6|طَوَتِ الْقُمَاشَ مَرَّتَيْنِ.|She folded the cloth twice.|You recognised a familiar movement.

4|الْحَلْقَةُ مِنْ سِلْسِلَةٍ. تَرَكْنَا لِهِنْدٍ أَنْ تَنْظُرَ فِي الدَّلْوِ.|The link belongs to a chain. We left Hind to look in the bucket.
0|3|رَأَتْ لَيْلَى جُزْءًا مِنْ حَلْقَةٍ أُخْرَى.|Layla saw a bit of a second link.|She examined it herself.
2|8|لِنَتْرُكْ هِنْدًا تَبْحَثُ بِنَفْسِهَا.|Let’s leave Hind to look for herself.|A suggestion for what to do next.
1|5|يَقُولُ أَخِي إِنَّ هِنْدًا تُعَلِّقُ السِّلْسِلَةَ عَلَى مِسْمَارٍ.|My brother says Hind hangs the chain on a nail.|That habit is known from her brother’s words.
0|7|سَمِعْنَا صَوْتًا عِنْدَمَا سَكَبْنَا الْمَاءَ.|We heard a sound when we poured the water away.|A sound you hear directly counts as an observation.

5|يَشْتَرِطُ تَقْدِيرُ الرُّبَّانِ أَنْ تَبْقَى أُمُّهُ عَلَى الْبَرِّ.|The captain’s estimate depends on his mother staying on land.
1|2|يَقُولُ الرُّبَّانُ إِنَّ الرَّائِحَةَ تَبْلُغُ مِيلَيْنِ.|The captain says the smell travels two miles.|Whose estimate is it?
1|7|فِي قَوْلِ أُمِّهِ كَانَ الْبَيْتُ عَلَى السَّفِينَةِ.|In his mother’s words home was on the ship.|She called it home.
0|6|صَعِدَتْ أُمُّهُ وَفِي يَدِهَا طَبَقٌ.|His mother came up holding a plate.|The crew could see her.
2|8|عَلَيْنَا أَنْ نَسْأَلَ عَنِ الطَّبَّاخِ فِي الرِّحْلَةِ التَّالِيَةِ.|We should ask about the cook on the next trip.|An idea for next time.

6|تَقَدَّمَ الْمَاءُ أَوَّلًا وَتَبِعَهُ الْخَطُّ.|The water came first. The line followed.
2|7|فِي الْغَدِ نَتْرُكُ الْخَطَّ فِي مَكَانِهِ.|Tomorrow we’ll keep the mark where it is.|A test for the next tide.
1|3|عَلَى قَوْلِ الرَّجُلِ سَمِعَ الْبَحْرُ كَلَامَهُ.|According to the man, the sea did as he said.|This is his boast.
0|6|صَغُرَتْ قِطْعَةُ الطَّبَاشِيرِ.|The chalk grew smaller.|Nasir inspected the chalk.
0|7|مَسَحَ الرَّجُلُ الْخَطَّ أَمَامَنَا.|The man wiped out the mark in front of us.|They stayed to watch.

7|لِلسَّاعِي رَسْمُ السَّفِينَةِ وَلِلْبَحَّارِ رَسْمُ الظَّرْفِ. هَذَا مَا جَاءَ فِي الرِّسَالَتَيْنِ.|A ship for the courier and an envelope for the sailor. That’s how these letters arrived.
0|2|كَانَ عَلَى الرِّسَالَةِ رَسْمُ سَفِينَةٍ.|The letter bore a drawing of a ship.|Adil turned it over and looked.
1|3|قَالَ السَّاعِي إِنَّهُ يُحِبُّ الْبَحْرَ.|The courier said he loves the sea.|We know what he said.
2|8|سَأَرْسُمُ بَحَّارًا فِي الْمَرَّةِ الْقَادِمَةِ.|I’ll draw a sailor next time.|He hasn’t changed his drawing yet.
2|8|لِيَرْسُمِ السَّاعِي حَقِيبَتَهُ.|Let the courier draw his bag.|A recommendation for later letters.

8|سَمِعْنَا السُّؤَالَ مَرَّتَيْنِ. الْجَوَابُ جَاءَ مِنَ الْعَبَّارَةِ.|We heard the question twice. The answer came from the ferry.
1|4|قَالَتْ مَيْسٌ إِنَّهَا وَحْدَهَا.|Mays said she was alone.|Usama couldn’t see through the fog yet.
0|6|عَادَ إِلَيْنَا السُّؤَالُ نَفْسُهُ.|The same question came back to us.|They could hear the echo for themselves.
0|7|رَأَيْنَا قَاسِمًا عَلَى الْعَبَّارَةِ.|We saw Qasim aboard the ferry.|The fog had lifted.
2|8|فِي الرِّحْلَةِ التَّالِيَةِ نَأْخُذُ مَعَنَا خَرِيطَةً.|On the next crossing we’ll take a map.|Their next crossing is still ahead.

9|ثُقُوبٌ أَرْبَعَةٌ وَخَيْطٌ أَزْرَقُ. لَا نَعْرِفُ لِمَنْ كَانَ الزِّرُّ.|Four holes and blue thread. We don’t know whose button it was.
1|2|سَمَّتِ الْبِنْتُ مَا وَجَدْنَاهُ لُؤْلُؤَةً.|The girl called our find a pearl.|She offered a name on the beach.
2|7|لِنَحْفَظِ الزِّرَّ مَعَ الْمِعْطَفِ.|Let’s keep the button with the coat.|The words invite someone to act.
0|4|عَدَدْنَا أَرْبَعَةَ ثُقُوبٍ.|We counted four holes.|The lens helped.
0|6|رَأَيْتُ خَيْطًا أَزْرَقَ عَلَى الْمِعْطَفِ.|I saw blue thread on the coat.|The colour was visible even if the owner was uncertain.

10|قَلَّدَتْ مَيْسٌ ثَلَاثَةَ نَوَارِسَ. وَلِبَسْمَةَ رَأْيُهَا.|Mays imitated three gulls. Basma has an opinion of her own.
0|5|جَلَسَتْ بَسْمَةُ عَلَى الْغِطَاءِ.|Basma sat on the lid.|This was visible from the pole.
1|2|فِي حِكَايَةِ مَيْسٍ نَحْنُ بَطِيئُونَ.|In Mays’s story we’re slow.|Her performance supplied the words.
1|6|قَالَتْ مَيْسٌ إِنَّ الْغَدَاءَ تَحْتَ الْكُرْسِيِّ.|Mays said lunch was under the chair.|The third gull’s line belongs to Mays.
2|8|دَعُونَا نَسْأَلْ بَسْمَةَ عَنْ رَأْيِهَا مَرَّةً أُخْرَى.|Let’s ask Basma again what she thinks.|A fresh question still to come.

11|الطَّرْدُ وَحْدَهُ تَأَخَّرَ. هَذَا مَا تَقُولُهُ صَاحِبَةُ الْغَدَاءِ.|The parcel alone was late. That’s the word of the woman who served lunch.
1|5|فِي رِوَايَةِ هَانِي تَأَخَّرَ الطَّرْدُ يَوْمًا.|In Hani’s account the parcel was a day late.|The traveller didn’t deliver the parcel.
0|2|رَأَيْتُ قُبَّعَتَهُ فَوْقَ الدَّفْتَرِ.|I saw his hat on the book.|He put it there in front of you.
2|8|نَكْتُبُ لَهُ رَدًّا غَدًا.|We’ll write back to him tomorrow.|No answer has been sent.
1|8|كَتَبَتْ أُمُّهُ أَنَّهُ جَاءَ فِي الْمَوْعِدِ.|His mother wrote that he arrived on time.|A written account can also be someone else’s report.

12|عُلِمَ الْعُنْوَانُ مِنَ الرَّسْمِ وَبَقِيَتِ الرِّسَالَةُ مَطْوِيَّةً.|The drawing supplied the address and the letter stayed folded.
0|4|ظَهَرَتْ فِي الرَّسْمِ ثَلَاثُ جِرَارٍ.|Three jars appeared in the drawing.|The drawing was visible through the glass.
0|6|وَجَدَا هِنْدًا قُرْبَ الْجِرَارِ.|They found Hind by the jars.|They reached the house themselves.
1|7|قَالَتِ الطِّفْلَةُ إِنَّ الزُّجَاجَةَ وَقَعَتْ مِنْهَا.|The girl said she dropped the bottle.|No one else was there when it fell.
2|8|لِنُضِفْ وَصْفَ الْمِجْدَافِ إِلَى الْعُنْوَانِ.|Let’s add a description of the oar to the address.|A plan for her next letter.

13|الدَّائِرَتَانِ مَقْعَدَانِ. الثَّالِثَةُ لِمَنْ؟|The two circles meant seats. Who is the third one for?
2|8|لِنَحْمِلْ مَقْعَدًا ثَالِثًا فِي الرِّحْلَةِ الْقَادِمَةِ.|Let’s take a third seat on the next trip.|This seat hasn’t been packed.
0|3|أَعَادَ الرَّاكِبُ الطَّبَقَ الثَّانِيَ.|The passenger sent back the second bowl.|Everyone saw the extra bowl come back.
1|8|يَظُنُّ سَمِيرٌ أَنَّ الدَّائِرَةَ الثَّالِثَةَ لَهُ.|Samir thinks the third circle is for him.|He offers an interpretation, not a confirmed invitation.
0|6|جَلَسَ الرَّاكِبُ وَالطَّبَّاخُ مَعًا.|The passenger and cook sat down together.|They took the two seats.

14|وَصَلَ ثَمَانِيَةُ أَشْخَاصٍ إِلَى الْبَرِّ بِسَلَامٍ فِي رِوَايَةِ مَرْوَانَ.|In Marwan’s account eight people made it safely ashore.
1|3|كَانَ عَلَى السَّفِينَةِ خَيَّاطٌ بِحَسَبِ مَرْوَانَ.|According to Marwan, a tailor was on board.|This information comes from Marwan.
1|5|أَخْبَرَنَا مَرْوَانُ أَنَّ الشِّرَاعَ صَارَ خَيْمَةً.|Marwan told us the sail became a tent.|The teller didn’t see the sewing.
2|2|لِنَمْلَأِ الصَّفْحَةَ الثَّانِيَةَ بِالْأَسْمَاءِ.|Let’s fill the second page with names.|That page is still available.
0|7|رَأَيْتُ مَرْوَانَ يَضْرِبُ بِكَفِّهِ عَلَى الْمَائِدَةِ.|I saw Marwan pat the table.|This happened in the room with you.

15|تَغَيَّرَ الطَّرِيقُ، وَبَقِيَ الْحَلِيبُ فِي الْقَارِبِ.|The route changed. The milk stayed in the boat.
0|2|قَصَّرْنَا الْمِجْدَافَيْنِ عِنْدَ الْبُحَيْرَةِ.|We shortened the oars by the lake.|Bilal helped do the work.
1|4|قَالَ صَاحِبُهُ إِنَّهُ تَرَكَهُ فِي الْمَاءِ.|Its owner said he left it in the water.|This is the owner’s description of the previous night.
2|7|لِنَصْنَعْ لَهُ غِطَاءً جَدِيدًا.|Let’s make it a new cover.|The present cover is just a strip of cloth.
0|8|أَرَى الْقَارِبَ تَحْتَ نَافِذَتِي كُلَّ صَبَاحٍ.|I see the boat under my window each morning.|Bilal watches from home.

16|ضَوْءٌ أَبْيَضُ مِنْ خَلْفِ زُجَاجٍ أَخْضَرَ. ذَلِكَ مَا رَوَاهُ يُونُسُ.|White light behind green glass. That is what Yunus reported.
1|1|أَكَّدَ أُسَامَةُ أَنَّهُ لَمْ يُضِئِ الْفَانُوسَ.|Usama said he hadn’t lit the lantern.|His statement was the first account.
0|7|صَارَ الضَّوْءُ عَلَى دَفْتَرِي أَخْضَرَ.|The light on my book turned green.|You saw the demonstration yourself.
1|4|قَالَ يُونُسُ إِنَّ أُخْتَهُ جَاءَتْ تَقْرَأُ.|Yunus said his sister came to read.|He was on the roof, you were elsewhere.
2|8|لِيَأْتِ يُونُسُ بِالْكُوبِ إِلَى الرَّصِيفِ.|Let Yunus bring the glass to the quay.|The witness has offered to come.

17|سَمِعْنَا كَلَامًا قَدِيمًا فِي صَوْتَيْنِ نَعْرِفُهُمَا.|We heard old words from two voices we know.
0|3|لَمَسْتُ السُّنْبُلَةَ فِي الصَّخْرَةِ.|I felt the ear of wheat in the rock.|Touch can supply first-hand evidence.
2|6|سَنَرْسُمُ الْعَلَامَتَيْنِ حِينَ نَرْجِعُ.|We’ll sketch both marks when we get back.|The drawing is still to come.
1|6|قَالَ رَفِيقٌ إِنَّ مُسَافِرَتَيْنِ مَرَّتَا مِنْ هُنَا.|Rafiq said two women travelled through here.|He was there as a child.
0|4|سَمِعْتُ الْجَوَابَ مِنَ الطَّرَفِ الْآخَرِ.|I heard the reply from the other end.|You were standing in the passage.

18|لِلْقَارِبِ أَرْبَعُ عَجَلَاتٍ. بَقِيَتْ وَاحِدَةٌ مِنْهَا جَافَّةً.|The boat has four wheels. One stayed dry.
1|3|قَالَتْ عَلْيَاءُ إِنَّهُمْ وَجَدُوا ثَلَاثًا عِنْدَ الرَّصِيفِ.|Alya said they found three by the quay.|She brought news from the quay.
2|7|عَلَيْنَا أَنْ نَطْلُبَ الرَّابِعَةَ مِنْ سُهَيْلَةَ.|We should ask Suhaila for the fourth.|A request to make next.
0|5|رَأَيْتُ تَحْتَ الْقَارِبِ عُودَيْنِ.|I saw two rods beneath the boat.|The boy showed them to you.
0|6|سَارَ الْقَارِبُ أَمَامَنَا فِي دَائِرَةٍ.|The boat travelled in a circle in front of us.|You tried the wheels together.

19|مِلْعَقَةٌ لِلتَّقْسِيمِ، وَخُبْزٌ لِلْأَكْلِ. وَلِلطَّبَّاخِ نَصِيبٌ.|A spoon for serving, bread for eating, and a portion for the cook.
2|1|هَلَّا أَضَفْنَا رَغِيفًا آخَرَ إِلَى الصُّنْدُوقِ؟|Shall we add one more loaf to the box?|No extra bread has gone in yet.
1|2|ذَكَرَ جَمِيلٌ أَنَّ الطَّاقِمَ كَانَ يَمْلِكُ مِلْعَقَةً وَاحِدَةً.|Jamil said the crew had one spoon.|He remembers an earlier voyage.
0|6|وَضَعَتْ لُبَابَةُ أَحَدَ عَشَرَ طَبَقًا أَمَامَنَا.|Lubaba laid eleven plates before us.|The demonstration took place at the table.
1|8|قَالَ جَمِيلٌ إِنَّ أَصْغَرَهُمْ أَعْطَاهُ مَرَّتَيْنِ.|Jamil said the youngest served him twice.|This happened at sea. Jamil tells you about it.

20|نُصَحِّحُ مَنْ تُمَثِّلُهُ الْعُقْدَةُ، وَيَبْقَى الْمَجْمُوعُ كَمَا كَانَ.|We correct who the knot represents. The total stays the same.
0|2|عَدَدْنَا أَرْبَعَمِائَةِ عُقْدَةٍ.|We counted four hundred knots.|Ruqayya did the counting too.
1|6|أَخْبَرَنَا بِلَالٌ أَنَّهُ نَسِيَ الْقُبَّعَةَ ثَانِيَةً.|Bilal told us he forgot his hat again.|That detail came from Bilal.
0|7|حَلَلْتُ عُقْدَةَ بِلَالٍ الثَّانِيَةَ.|I undid Bilal’s second knot.|Ruqayya did this with her own hands.
2|8|فِي الْمَرَّةِ الْقَادِمَةِ نَعُدُّ مَنْ يَرْكَبُ فَقَطْ.|Next time we’ll count only those who board.|A change for next month.

21|أَوَّلُ جُمُعَةٍ فِي تَقْوِيمِ الْجُزُرِ هَذِهِ السَّنَةَ هِيَ الرَّابِعُ مِنْ أَيْلُولَ.|This year the first Friday in the island calendar falls on 4 September.
1|3|أَخْبَرَنَا رَفِيقٌ أَنَّ الْعُطْلَةَ كَانَتْ فِي الْخَامِسِ.|Rafiq told us the holiday fell on the fifth.|That date came from Rafiq’s memory.
0|5|وَضَعَتْ مَيْسٌ أَرْبَعَ حَصَيَاتٍ عِنْدَ الْعَلَمِ.|Mays put four pebbles by the flag.|Everyone could count the stones.
2|1|لِنُعَلِّقْ وَرَقَةً ثَانِيَةً عِنْدَ الْقَوَارِبِ.|Let’s hang another notice by the boats.|So far only the shelter has a notice.
0|6|رَأَيْنَا فُقْمَةً تَسْبَحُ وَحْدَهَا.|We saw a seal swimming alone.|They watched from a distance.

22|الْكِيسُ فَارِغٌ. وَمَا فِي الْمَطْبَخِ يَبْقَى بَيْنَكَ وَبَيْنَ هَانِي.|The bag is empty. What’s in the kitchen stays between you and Hani.
0|6|خَرَجَ مِنَ النَّافِذَةِ كِيسٌ فَارِغٌ.|An empty bag came out of the window.|You could see the empty bag.
0|6|قَرَأْتُ كَلِمَةَ مِلْحٍ عَلَيْهِ.|I read the word salt on it.|The writing was visible.
1|3|قَالَ هَانِي إِنَّهُ مَلَأَهُ بِالسُّكَّرِ.|Hani said he filled it with sugar.|The son tells you what used to be inside.
2|8|لِنَدَعْ لَهَا فَرْحَةَ الْمُفَاجَأَةِ.|Let’s leave her the pleasure of surprising him.|This is something you can choose to do.

23|كَانَ الْكَلَامُ قَلِيلًا فِي الْمَنَارَةِ، وَالْعَشَاءُ يَصِلُ سَاخِنًا.|Few words passed in the lighthouse. Supper still arrived hot.
2|8|سَنَسْأَلُهُمَا عَنِ الْمَنَارَةِ غَدًا.|We’ll ask them about the lighthouse tomorrow.|A visit is still to come.
1|2|قَالَ الْأَكْبَرُ إِنَّهَا سَمَكَةٌ مِنَ السَّرْدِينِ.|The elder called it a sardine.|His brother disagreed with the name.
1|7|ذَكَرَ الْأَصْغَرُ أَنَّ أَخَاهُ جَائِعٌ.|The younger said his brother was hungry.|This explanation came from the younger keeper.
0|8|قَرَأْنَا فِي الدَّفْتَرِ كَلِمَتَيْنِ: «أَكَلْنَا مَعًا.»|We read two words in the book. “We ate together.”|Here you are recording the written words you saw.

24|نَضَعُ خَطًّا بَيْنَ الصُّنْدُوقَيْنِ فِي الْقَائِمَتَيْنِ. لَا نَفْعَلُ ذَلِكَ بِالسَّلَّةِ.|Join the two crate entries with a line. Leave the basket unlinked.
0|2|رَأَيْنَا الْمَاءَ يَأْخُذُ سَلَّتَيْنِ.|We saw the water take two baskets.|The view was clear from the window.
1|3|أَخْبَرَنَا مَازِنٌ بِالثُّقْبِ قَبْلَ أَنْ نَرَاهُ.|Mazen told us about the hole before we saw it.|He supplied the first account of the hole.
2|7|لِنَبْحَثْ عَنْ صَاحِبِ السَّلَّةِ غَدًا.|Let’s look for the basket’s owner tomorrow.|Tomorrow’s search hasn’t started.
0|6|سَقَطَتْ قَطْرَةٌ مِنْ جَانِبِ الصُّنْدُوقِ.|A drop fell from the side of the crate.|The witnesses saw it after the reed came out.`;
const trays = [
  { ar: 'مَا شَاهَدْنَاهُ', en: 'We witnessed it' },
  { ar: 'مَا رَوَاهُ غَيْرُنَا', en: 'Someone reported it' },
  { ar: 'مَا نَنْوِي فِعْلَهُ', en: 'A plan or a suggestion' },
];
export const registers = slips.split('\n\n').map((block, index) => {
  const [header, ...lines] = block.split('\n');
  const [number, ar, en] = header.split('|');
  if (Number(number) !== index + 1 || lines.length !== 4)
    throw Error('Check harbour record ' + number);
  const manifest = lines.map((line) => {
    const [category, source, ar, en, hint] = line.split('|');
    return { ar, en, hint, page: Number(source) - 1, right: Number(category) };
  });
  return {
    ar,
    en,
    manifest,
    trays,
    question: 'فِي أَيِّ خَانَةٍ نَضَعُ هَذَا الْخَبَرَ؟',
    meaning: 'Where does this entry belong?',
  };
});
