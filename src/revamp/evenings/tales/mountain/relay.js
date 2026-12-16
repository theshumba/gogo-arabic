// One quoted line travels through three pairs of houses.
// The next house responds to the last accurate paraphrase, keeping the meaning.
import { mix } from '../../../study/text.js';
const calls = `1|مَنْ أَحْصَى رُبَى؟|Who counted Ruba?|مَنْ أَحْصَتْهُ رُبَى؟|Whom did Ruba count?|Ruba is the person being counted.
أَيُّ شَخْصٍ عَدَّ رُبَى؟|Which person counted Ruba?|أَيُّ شَخْصٍ عَدَّ مَعَ رُبَى؟|Who counted with Ruba?|No one is helping with the count.
مَنْ ضَمَّ رُبَى إِلَى الْعَدَدِ؟|Who included Ruba in the count?|مَنْ تَرَكَ رُبَى خَارِجَ الْعَدَدِ؟|Who left Ruba out?|We want the person who included her.

2|نَفَخَ الْأَطْفَالُ مَعًا.|The children breathed out together.|نَفَخَ أَصْغَرُهُمْ وَحْدَهُ.|The youngest breathed out alone.|The little one spoke alone. All of them made the steam.
نَفَخَ كُلُّ وَاحِدٍ مِنْهُمْ.|Every one of them blew.|نَفَخَ بَعْضُهُمْ.|Some of them blew.|Keep the whole group.
لَمْ يَبْقَ مِنْهُمْ أَحَدٌ إِلَّا وَنَفَخَ.|There wasn’t one of them who didn’t blow.|لَمْ يَنْفُخْ مِنْهُمْ أَحَدٌ.|None of them blew.|The exception turns this into everyone.

3|وَلِي أَنَا خُطْوَةٌ زَائِدَةٌ.|I have one extra step.|وَلَهَا خُطْوَةٌ زَائِدَةٌ.|She has one extra step.|The writer adds a step for herself.
زِدْتُ عَلَيْهَا خُطْوَةً.|I went one step more than her.|زَادَتْ عَلَيَّ خُطْوَةً.|She went one step more than me.|Look at the ending of the verb.
مَشَيْتُ خُطْوَةً أَكْثَرَ مِنْهَا.|I walked one step farther than her.|مَشَيْتُ خُطْوَةً أَقَلَّ مِنْهَا.|I walked one step less than her.|An extra step is more.

4|لَمْ نَغْسِلِ الزَّيْتُونَ.|We didn’t wash the olives.|لَمْ نَأْكُلِ الزَّيْتُونَ.|We didn’t eat the olives.|They were mixed into the bread.
تَرَكْنَاهُ بِلَا غَسْلٍ.|We left them unwashed.|غَسَلْنَاهُ بِلَا مِلْحٍ.|We washed them without salt.|There was no rinsing this time.
اسْتَعْمَلْنَاهُ مِنْ غَيْرِ غَسْلٍ.|We used them without washing.|اسْتَعْمَلْنَاهُ بَعْدَ غَسْلِهِ.|We used them after washing.|Keep the missing step out.

5|لَمْ تُمْطِرْ بَعْدُ.|It hasn’t rained yet.|لَنْ تُمْطِرَ الْيَوْمَ.|It won’t rain today.|No one knows what comes later.
لَمْ يَنْزِلِ الْمَطَرُ إِلَى هَذِهِ اللَّحْظَةِ.|No rain has fallen up to this moment.|تَوَقَّفَ الْمَطَرُ فِي هَذِهِ اللَّحْظَةِ.|The rain stopped just now.|The morning was dry throughout.
مَا رَأَيْنَا مَطَرًا إِلَى الْآنَ.|We’ve seen no rain so far.|مَا رَأَيْنَا مَطَرًا أَمْسِ.|We saw no rain yesterday.|Keep the time of the report.

6|كَانَ طَرَفُ حِذَائِي دَاخِلَهُ.|The end of my boot was inside it.|كَانَ طَرَفُ حِذَائِهَا دَاخِلَهُ.|The end of her boot was inside it.|Badr is speaking about his own boot.
دَخَلَ أَوَّلُ حِذَائِي فِي الْقُفَّازِ.|The front of my boot went into the mitten.|دَخَلَ الْقُفَّازُ فِي حِذَائِي.|The mitten went into my boot.|Which object was on the outside?
كَانَ الْقُفَّازُ يُغَطِّي مُقَدَّمَ حِذَائِي.|The mitten covered the front of my boot.|كَانَ الْقُفَّازُ يُغَطِّي حِذَائِي كُلَّهُ.|The mitten covered my entire boot.|Only one end fitted inside.

7|جَاءَ الصَّوْتُ مِنْ تَحْتِنَا فِي الْفِنَاءِ.|The voice came from the yard below us.|جَاءَ الصَّوْتُ مِنَ السَّطْحِ.|The voice came from the roof.|The two with the rope were above.
سَمِعْنَا مَنْ يُنَادِي فِي السَّاحَةِ.|We heard someone calling in the yard.|سَمِعْنَا مَنْ يُنَادِي فِي الشَّجَرَةِ.|We heard someone calling up the tree.|The tree belonged to an earlier story.
نَادَانَا شَخْصٌ فِي الْفِنَاءِ.|Someone in the yard called us.|نَادَيْنَا شَخْصًا فِي الْفِنَاءِ.|We called someone in the yard.|The voice travelled up.

8|أَعْطَيْتُهُ مِصْبَاحِي وَهُوَ مُضِيءٌ.|I gave him my lamp while it was lit.|أَعْطَانِي مِصْبَاحَهُ وَهُوَ مُضِيءٌ.|He gave me his lamp while it was lit.|Lubna handed over her own lamp.
كَانَ مِصْبَاحِي مُضِيئًا قَبْلَ أَنْ يَأْخُذَهُ.|My lamp was lit before he took it.|أَضَاءَ مِصْبَاحِي بَعْدَ أَنْ أَخَذَهُ.|He lit my lamp after taking it.|This is how he discovered his rival.
لَمْ يَحْتَجْ إِلَى إِضَاءَةِ مِصْبَاحِي.|He didn’t need to light my lamp.|كَانَ عَلَيْهِ أَنْ يُضِيءَ مِصْبَاحِي.|He had to light my lamp.|It was already burning.

9|لَيْسَ فِي الْوَرَقَةِ اسْمُ أَحَدٍ.|Nobody is named on the paper.|لَيْسَ فِي الْوَرَقَةِ إِلَّا اسْمٌ وَاحِدٌ.|There is only one name on the paper.|It’s a shopping list.
لَمْ أَكْتُبْ أَسْمَاءَ الضُّيُوفِ.|I didn’t write down the guests’ names.|نَسِيتُ أَسْمَاءَ الضُّيُوفِ.|I forgot the guests’ names.|Silence doesn’t mean forgetting.
لَا يُذْكَرُ ضَيْفٌ بِاسْمِهِ هُنَا.|No guest is named here.|لَمْ يَزُرْنَا أَحَدٌ.|No one has visited us.|Keep the claim about the page only.

10|فِي الْعُشِّ أَجْزَاءٌ مِنَ الْحَبْلِ الْقَدِيمِ.|The nest contains bits of the old rope.|فِي الْعُشِّ أَجْزَاءٌ مِنَ الْجَرَسِ.|The nest contains bits of the bell.|The fibres came from what hangs below it.
أَخَذَ الْعُصْفُورُ مِنَ الْحَبْلِ أَلْيَافًا.|The sparrow took fibres from the rope.|أَخَذَ الْعُصْفُورُ الْحَبْلَ كُلَّهُ.|The sparrow took the whole rope.|A tiny piece at a time.
بَعْضُ الْحَبْلِ الْقَدِيمِ فِي عُشِّهِ.|Some of the old rope is in its nest.|بَعْضُ الْحَبْلِ الْجَدِيدِ فِي عُشِّهِ.|Some of the new rope is in its nest.|This explained the earliest ringing.

11|أَجَبْتُهُ بِكَلِمَةِ لَا.|I answered him with “no.”|سَأَلْتُهُ عَنْ كَلِمَةِ لَا.|I asked him about “no.”|The guest asked. The child answered.
قَالَتِ الْبِنْتُ لِلضَّيْفِ لَا.|The girl said no to the guest.|قَالَ الضَّيْفُ لِلْبِنْتِ لَا.|The guest said no to the girl.|The new speaker is reporting what the girl said.
كَانَ جَوَابُهَا لَا.|Her answer was no.|كَانَ جَوَابُهَا نَعَمْ.|Her answer was yes.|Her reply let him stay.

12|وَنَحْنُ كَذَلِكَ فِي الْجَانِبِ الْآخَرِ.|We too are on the other side.|وَنَحْنُ فَقَطْ فِي الْجَانِبِ الْآخَرِ.|Only we are on the other side.|Both views count.
نَحْنُ أَيْضًا خَلْفَ الْجَبَلِ بِالنِّسْبَةِ إِلَيْهِمْ.|For them we too are behind the mountain.|نَحْنُ مَعَهُمْ فِي قَرْيَةٍ وَاحِدَةٍ.|We live with them in one village.|The man sees a different slope.
مِنْ نَافِذَتِهِمْ نَحْنُ فِي الْجِهَةِ الْأُخْرَى.|From their window we’re on the other side.|مِنْ نَافِذَتِهِمْ يَرَوْنَ بَيْتَنَا.|From their window they see our house.|The peak hides our home.

13|وَجَدَتْ نِهَايَةَ الْخَيْطِ الثَّانِيَةَ.|She found the other end of the thread.|وَجَدَتْ خَيْطًا ثَانِيًا.|She found a second thread.|Two ends belong to one ball.
عَثَرَتْ عَلَى طَرَفِ الْخَيْطِ الْآخَرِ.|She came upon the thread’s other end.|قَطَعَتْ طَرَفَ الْخَيْطِ.|She cut off the end of the thread.|The thread is evidence.
وَجَدَتْ لِلْخَيْطِ طَرَفًا عِنْدَ الثُّقْبِ.|She found one end of the thread by the hole.|رَبَطَتِ الْخَيْطَ بِالْمِفْتَاحِ.|She tied the thread to the key.|She followed the wool to the ladle.

14|كَانَتْ لَيْلَتُنَا طَيِّبَةً.|Our night was good.|كَانَ صَبَاحُنَا طَيِّبًا.|Our morning was good.|The bread burnt in the morning.
مَضَتْ عَلَيْنَا لَيْلَةٌ حَسَنَةٌ.|We had a good night.|مَضَتْ عَلَيْهَا لَيْلَةٌ حَسَنَةٌ.|She had a good night.|The neighbours answer for themselves.
قَضَيْنَا اللَّيْلَ بِخَيْرٍ.|We spent the night well.|سَنَقْضِي اللَّيْلَ بِخَيْرٍ.|We’ll spend the night well.|Report last night, not tonight.

15|لَمْ يَبْقَ فِي عُنُقِهَا سِوَى خَيْطٍ.|Only a cord was left round her neck.|لَمْ يَبْقَ فِي عُنُقِهَا خَيْطٌ.|There was no cord left round her neck.|The bell was missing. Something stayed.
كَانَ الْخَيْطُ وَحْدَهُ حَوْلَ عُنُقِهَا.|The cord alone was round her neck.|كَانَ الْجَرَسُ وَحْدَهُ حَوْلَ عُنُقِهَا.|The bell alone was round her neck.|The visitor had put the bell in his pocket.
وَجَدَ فِي عُنُقِهَا خَيْطًا بِلَا جَرَسٍ.|He found a cord without a bell on her neck.|وَجَدَ فِي عُنُقِهَا خَيْطًا وَجَرَسًا.|He found a bell and a cord on her neck.|One object remained.

16|تَحَرَّكَتِ الْخَشَبَةُ هِيَ أَيْضًا.|The post moved too.|بَقِيَتِ الْخَشَبَةُ ثَابِتَةً.|The post stayed still.|The distance from the rock increased.
لَمْ تَبْقَ الْخَشَبَةُ فِي مَكَانِهَا.|The post didn’t stay where it was.|لَمْ تَبْقَ الصَّخْرَةُ فِي مَكَانِهَا.|The rock didn’t stay where it was.|The rock was the fixed point.
انْزَلَقَ الْمَمَرُّ وَالْخَشَبَةُ مَعًا.|The path and post slid together.|انْزَلَقَ الْمَمَرُّ وَحْدَهُ.|Only the path slid.|The arrow still pointed the right way.

17|أُعَلِّقُهُ حَيْثُ تَسْكُنُ الرِّيحُ.|I hang it where the wind is still.|أُعَلِّقُهُ حَيْثُ تَشْتَدُّ الرِّيحُ.|I hang it where the wind is strongest.|The family gets the sheltered door.
إِذَا لَمْ تَهُبَّ الرِّيحُ مِنْ هُنَا فَهُنَا مَكَانُهُ.|If the wind doesn’t blow from here, it belongs here.|إِذَا هَبَّتِ الرِّيحُ مِنْ هُنَا فَهُنَا مَكَانُهُ.|If the wind blows from here, it belongs here.|Preserve the little negative.
مَكَانُ اللَّوْحِ بَعِيدٌ عَنِ الْهَوَاءِ الْبَارِدِ.|The sign goes away from the cold draught.|مَكَانُ اللَّوْحِ دَائِمًا عَلَى الْأَحْمَرِ.|The sign always goes on the red door.|The colour depends on the day.

18|أَنَا أَحْضَرْتُ الدَّقِيقَ وَهِيَ أَحْضَرَتِ الْمَاءَ.|I brought the flour and she brought the water.|أَنَا أَحْضَرْتُ الْمَاءَ وَهِيَ أَحْضَرَتِ الدَّقِيقَ.|I brought the water and she brought the flour.|The girl is speaking.
مِنَ الْغَيْمَةِ مَاءٌ وَمِنِّي دَقِيقٌ.|Water from the cloud and flour from me.|مِنَ الْغَيْمَةِ دَقِيقٌ وَمِنِّي مَاءٌ.|Flour from the cloud and water from me.|The damp came in through the window.
أَعْطَتِ الطِّفْلَةُ الدَّقِيقَ وَجَاءَ الْمَاءُ مِنَ الْغَيْمَةِ.|The child supplied flour and the water came from the cloud.|أَعْطَتِ الطِّفْلَةُ الدَّقِيقَ وَالْمَاءَ مَعًا.|The child supplied both flour and water.|Keep both helpers.

19|كَتَبَتِ اسْمَهَا مَعَ الرُّكَّابِ.|She put her name with the passengers.|كَتَبَتِ اسْمَهَا مَعَ الْأَدِلَّاءِ.|She put her name with the guides.|She had handed over the map.
سَجَّلَتْ نَفْسَهَا رَاكِبَةً.|She registered herself as a passenger.|سَجَّلَتْ تِلْمِيذَتَهَا رَاكِبَةً.|She registered her pupil as a passenger.|The pupil was leading.
اسْمُهَا فِي قَائِمَةِ الْمُسَافِرِينَ.|Her name is on the passenger list.|اسْمُهَا غَائِبٌ عَنِ الْقَائِمَةِ.|Her name is missing from the list.|She still travelled.

20|اُتْرُكْ لِي أَنْ أَقُولَهَا.|Leave it to me to say it.|قُلْهَا عَنِّي.|Say it for me.|Kamal wants to speak for himself.
يُرِيدُ كَمَالٌ أَنْ يَقُولَهَا بِنَفْسِهِ.|Kamal wants to say it himself.|يُرِيدُ كَمَالٌ أَنْ يَقُولَهَا مَاهِرٌ.|Kamal wants Mahir to say it.|The helper must stay quiet.
هُوَ الَّذِي سَيَتَكَلَّمُ.|He’s the one who’ll speak.|هُوَ الَّذِي تَكَلَّمَ مَعَهَا.|He’s the one who spoke to her.|She hasn’t heard it yet.

21|بَقِيَتِ الْجَرَّةُ عِنْدَ الشَّجَرَةِ.|The jar stayed by the tree.|بَقِيَ الْمِصْبَاحُ عِنْدَ الشَّجَرَةِ.|The lamp stayed by the tree.|The light went downhill.
تَرَكَتْ رُبَى جَرَّتَهَا هُنَاكَ.|Ruba left her jar there.|كَسَرَتْ رُبَى جَرَّتَهَا هُنَاكَ.|Ruba broke her jar there.|She fetched it later.
ذَهَبَتْ بِلَا جَرَّةٍ فِي الْمَرَّةِ الْأُولَى.|The first time she went without a jar.|ذَهَبَتْ بِلَا جَرَّةٍ فِي الْمَرَّةِ الثَّانِيَةِ.|The second time she went without a jar.|The return trip fixed the mistake.

22|مَا مِنْ شَيْءٍ يَنْتَظِرَانِهِ.|There’s nothing they’re waiting for.|مَا زَالَا يَنْتَظِرَانِ شَيْئًا.|They’re still waiting for something.|The day’s work is done.
لَا يَنْتَظِرُ أَيٌّ مِنْهُمَا شَيْئًا.|Neither is waiting for anything.|لَا يَنْتَظِرُ أَحَدُهُمَا إِلَّا صَاحِبَهُ.|One is waiting only for the other.|They are already together.
جَلَسَا مِنْ غَيْرِ انْتِظَارِ شَيْءٍ.|They sat without waiting for anything.|جَلَسَا يَنْتَظِرَانِ جَوَابًا.|They sat waiting for an answer.|The third quiet waits for an answer.

23|وَضَعُوا بَيْضَتَيْنِ غَيْرَ الْأُولَيَيْنِ.|They put in two eggs different from the first two.|أَعَادُوا الْبَيْضَتَيْنِ نَفْسَيْهِمَا.|They put back the very same eggs.|The basket travelled farther than the eggs.
فِي السَّلَّةِ بَيْضٌ جَدِيدٌ كُلَّ مَرَّةٍ.|Fresh eggs are in the basket each time.|فِي كُلِّ مَرَّةٍ سَلَّةٌ جَدِيدَةٌ.|A new basket each time.|There was only one straw basket.
يَضَعُ كُلُّ بَيْتٍ بَيْضًا آخَرَ.|Each house puts in different eggs.|يَضَعُ كُلُّ بَيْتٍ بَيْضَةً وَاحِدَةً.|Each house puts in just one egg.|Only the very last return was short.

24|إِذَا صَارَ الْجَوُّ دَافِئًا.|When the weather turns warm.|قَبْلَ أَنْ يَدْفَأَ الْجَوُّ.|Before it turns warm.|Nobody needs a shawl.
عِنْدَمَا يَأْتِي الدِّفْءُ.|When the warmth comes.|عِنْدَمَا يَأْتِي الْبَرْدُ.|When the cold comes.|Winter was over.
حِينَ تُصْبِحُ اللَّيْلَةُ دَافِئَةً.|When the night grows warm.|بَعْدَ أَنْ تَنْتَهِي اللَّيْلَةُ الدَّافِئَةُ.|After the warm night is over.|They were sitting there already.`;
export const relays = calls.split('\n\n').map((block, index) => {
  const [n, ...lines] = block.split('|');
  if (Number(n) !== index + 1) throw Error('Missing terrace call ' + n);
  const path = lines
    .join('|')
    .split('\n')
    .map((line, i) => {
      const [ar, en, wrong, other, hint] = line.split('|');
      const choices = mix(
        [
          { ar, en },
          { ar: wrong, en: other },
        ],
        'terrace' + n + ':' + i
      );
      return { ar, en, hint, choices, right: choices.findIndex((choice) => choice.ar === ar) };
    });
  // Keep each pass varied. Reopening a call must retain the same layout.
  if (path.every((step) => step.right === path[0].right)) {
    const step = path[Number(n) % 3];
    step.choices.reverse();
    step.right = 1 - step.right;
  }
  return {
    ar: path[2].ar,
    en: path[2].en,
    question: 'أَيُّ الْعِبَارَتَيْنِ تُؤَدِّي الْمَعْنَى نَفْسَهُ؟',
    meaning: 'Which line carries the same meaning?',
    path,
  };
});
