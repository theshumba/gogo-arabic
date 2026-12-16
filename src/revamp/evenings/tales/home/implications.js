// Each inference refers to an actual passage. The alternating choices are fixed on restore.
import { mix } from '../../../study/text.js';
const thoughts = `1
3|ثَمَنُ الْوَاحِدَةِ كَمَا كَانَ.|The price per onion is unchanged.|غَلَتِ الْبَصَلَةُ.|An onion costs more.|Compare what she paid for one and for two.
4|لِلرَّغِيفِ ثَمَنُهُ الْقَدِيمُ.|A single loaf still costs the same.|تَضَاعَفَ ثَمَنُ الرَّغِيفِ.|One loaf costs twice as much.|Mum pulled two things apart.
6|تَدْفَعُ أَكْثَرَ لِمَسَافَةٍ أَقْصَرَ.|She pays more for a shorter distance.|زَادَتِ الْأُجْرَةُ لِطُولِ الطَّرِيقِ.|The fee rose because the route got longer.|His old price covered the steps too.

2
2|خِفْتُ مِنْ جَوَابِهَا.|I was afraid of her answer.|عَرَفْتُ جَوَابَهَا مِنْ قَبْلُ.|I knew her answer already.|Her silence left room for a worry.
4|أَرَادَتْ أَنْ أَنْجَحَ بِنَفْسِي.|She wanted me to manage it myself.|لَمْ تَصِلْ يَدُهَا إِلَى الشَّقِّ.|She couldn’t reach the crack.|Notice what she could easily do.
8|فَهِمَتْ دَرْسَ الْخَيْطِ.|She understood the lesson of the thread.|طَلَبَتْ مِنِّي النُّزُولَ.|She wanted me to come down.|Neither of you had to ask for help.

3
3|الْمَقَادِيرُ تَتْبَعُ عَدَدَ الضُّيُوفِ.|Quantities depend on the guests.|الْمِقْدَارُ ثَابِتٌ.|The quantity never changes.|What happens if Khadija comes?
5|نَسْتَعْمِلُ مَا عِنْدَنَا.|We use what we have.|لَا بُدَّ مِنَ الزَّيْتِ.|Oil is essential.|She used milk because there was some left.
8|الرَّسْمُ يَدُلُّ عَلَى رِقَّةِ الْعَجِينِ.|The drawing shows how thin the dough should be.|الرَّسْمُ يَقِيسُ كَمِّيَّةَ الْمَاءِ.|The drawing measures the water.|Think of what you could see through the dough.

4
1|ظَنَّتْ نُورٌ أَنَّ عَلَيْهَا دَيْنًا.|Noor thought she owed money.|وَجَدَتْ نُورٌ نُقُودِي.|Noor found my money.|The note promises the rest.
5|لَمْ أَشْتَرِهِ فِي السَّفَرِ.|I didn’t buy it on my journey.|حَمَلْتُهُ مِنْ بَلَدٍ بَعِيدٍ.|I carried it from far away.|Compare Noor’s story with my own.
7|لِلْإِبْرِيقِ تَارِيخٌ مَعَ الْغِرَاءِ.|The jug has been glued before.|نُورٌ أَوَّلُ مَنْ كَسَرَهُ.|Noor broke it first.|Khadija’s note is much older.

5
3|قَلَبُوا الصِّينِيَّةَ سَقْفًا.|They made a roof out of the tray.|أَعَدُّوا عَلَيْهَا وَجْبَةً.|They prepared a meal on it.|The jars were holding it up.
6|مَوْعِدُ السَّفَرِ لِلْفِرَاخِ.|The chicks determine the departure date.|تَنْتَظِرُ وُصُولَ الْغِطَاءِ.|She’s waiting for the new cover.|They already have a replacement.
8|لَعَلَّهَا تُحِبُّ الْبَقَاءَ.|Perhaps she likes being here.|تُرِيدُ الْخُرُوجَ حَالًا.|She wants to leave immediately.|Notice how slowly the button goes on.

6
2|تُجَرِّبُ الْفِكْرَةَ عَلَى الْوَرَقِ.|She’s trying the idea out on paper.|تَنْتَظِرُ انْتِهَاءَ الْبِنَاءِ.|She’s waiting until construction is over.|She wants to spend a day in a drawing.
4|لَا يَكْفِي أَنْ يَمُرَّ شَخْصٌ.|Room for a person isn’t enough.|الْمَمَرُّ أَوْسَعُ مِنَ اللَّازِمِ.|The passage is too wide.|The washing needs to come along.
8|شَارَكَ عُمَرُ فِي التَّجْرِبَةِ.|Omar joined the experiment.|أَكَلَ عُمَرُ التَّمْرَ.|Omar ate the dates.|Count the dates again.

7
2|يُغَيِّرُ عَادِلٌ مَوْضُوعَ الْحَدِيثِ.|Adil changes the subject.|يُخْبِرُنِي بِوَقْتِ الْوُصُولِ.|He tells me the arrival time.|What are the two of you waiting for?
3|أَعْرِفُ حَالَ الْجَوِّ فَقَطْ.|All I know is the weather.|سَمِعْتُ خَبَرًا سَارًّا مِنْ أَهْلِي.|I’ve had good family news.|What did the captain actually report?
6|رُبَّمَا كَانَتْ هُنَاكَ رِسَالَةٌ.|There might be a letter.|عَرَفْنَا مَنْ كَتَبَ الرِّسَالَةَ.|We know who wrote the letter.|A clip suggests a delivery. It tells us little else.

8
2|سَمِعَ سَامِي أَوَّلَ الْجَوَابِ.|Sami heard the start of the answer.|مَنَعَهُ أَبُوهُ مِنْ كُلِّ سَفَرٍ.|His father forbade all travel.|Wait until you hear the rest of the conversation.
5|الْحَاجَةُ تَتَكَرَّرُ.|It’s a recurring need.|يَكْفِي أُسْبُوعٌ وَاحِدٌ.|One week is enough.|Count the Thursdays that Father asks about.
7|يَسْتَعِدُّ أَبُوهُ لِسَفَرِهِ.|His father is getting ready for Sami’s trip.|يُخْفِي أَبُوهُ الدَّفْتَرَ عَنْهُ.|His father is hiding the notebook from him.|Why leave room for a notebook?

9
2|الْعَيِّنَةُ دَعْوَةٌ إِلَى الشِّرَاءِ.|The sample invites a purchase.|يُوَزِّعُ الْجِرَارَ مَجَّانًا.|He’s giving away jars.|One drop now, a jar later.
4|تُمَازِحُهُ أُمِّي.|Mum is teasing him.|تَعِدُهُ أُمِّي بِشِرَاءِ جَرَّةٍ.|Mum promises to buy a jar.|How likely is a tiny child to have that much money?
6|تَعْرِضُ عَلَيْهِ فُرْصَةً لِلتَّذَوُّقِ.|She offers him a tasting opportunity.|تَعْرِضُ عَلَيْهِ دُكَّانًا.|She offers him a shop.|Read the invitation itself.

10
2|الْوَقْتُ قَصِيرٌ.|Time is short.|الْمَهْدُ مَوْجُودٌ.|The cradle is here.|Yasmin wants to finish before it arrives.
5|لِلْإِذْنِ حُدُودٌ.|The permission has limits.|تَمْلِكُ أُمِّي مَا فِي الصُّنْدُوقِ.|Mum owns the contents.|Who gave her permission to use it?
7|تُسَاعِدُهَا مِنْ غَيْرِ إِعَارَةٍ.|She can help without lending.|تُعْطِيهَا الصُّنْدُوقَ لَيْلَةً.|She gives her the box overnight.|Both women will sit together.

11
2|أَرَادَتَا إِخْلَاءَ الطَّرِيقِ.|They wanted the way clear.|طَلَبَتَا مِنْهُ الْحَمْلَ مَعَهُمَا.|They asked him to help carry it.|Which way did they tell him to move?
5|كُلُّ وَاحِدَةٍ تَرَى طَرَفَ الْأُخْرَى.|Each can see the other’s end.|الطَّرَفَانِ تَحْتَ الْمِصْبَاحِ.|Both ends are under the lamp.|Trace the view from inside and outside.
7|تَحَرَّكَ الطَّرَفَانِ مَعًا.|Both ends moved together.|بَقِيَ الصُّنْدُوقُ عَالِقًا.|The chest stayed stuck.|Listen to their last call.

12
3|لِكُلِّ وَاحِدَةٍ رَغْبَةٌ مُخْتَلِفَةٌ.|They each want a different thing.|يُرِدْنَ قِشْرَةً أَكْبَرَ.|They all want more crust.|Three sisters, three requests.
6|وَجَدَتْ رَائِحَةً جَدِيدَةً.|She found a fresh smell.|حَفِظَ أَبُوهَا الرَّائِحَةَ فِي جَرَّةٍ.|Her father kept the smell in a jar.|He went to the source in the morning.
8|رَدَّتْ فَاطِمَةُ إِلَيْنَا حِصَّتَنَا.|Fatima made up for our lost share.|أَرْسَلَتْ إِلَيْنَا الْخُبْزَ الْمُحْتَرِقَ.|She sent us the burnt bread.|Only the smell came the night before.

13
2|تَعْرِفُ أُمِّي سِرَّ الْقُبَّعَةِ.|Mum knows the hat’s secret.|تَرَى الْقُبَّعَةَ لِأَوَّلِ مَرَّةٍ.|She’s seeing it for the first time.|She knows just where to look.
5|تَحْفَظُ الرُّقْعَةُ ذِكْرَى مَكَانٍ.|The patch preserves the memory of a place.|الرُّقْعَةُ مِنْ ثَوْبِ سَكِينَةَ.|The patch is from Sakina’s dress.|One friend sewed, the other labelled it.
7|تَجْمَعُ أُمِّي الْمَهَارَتَيْنِ الْآنَ.|Mum has both skills now.|تَنْتَظِرُ سَكِينَةَ لِتَكْتُبَ.|She’s waiting for Sakina to write.|The needle was followed by the pen.

14
3|مَا عِنْدَ الْوَاحِدَةِ يُكْمِلُ مَا عِنْدَ الْأُخْرَى.|What each has completes the other’s meal.|يَنْقُصُهُمَا الْخُبْزُ مَعًا.|They’re both out of bread.|Bring the two kitchens together.
5|صَارَ الطَّبَقُ أَغْنَى.|The dish became richer.|اِحْتَاجَتَا إِلَى شِرَاءِ الْبَصَلِ.|They had to buy onions.|Remember that the shops had shut.
7|الْمِلْعَقَةُ جُزْءٌ مِنَ الْمِزَاحِ.|The spoon is part of the joke.|أَكَلَ الضَّيْفُ قَلِيلًا.|A visitor ate a little.|Nobody actually used it.

15
2|تَدْعُوهُ إِلَى مَكَانٍ آخَرَ.|She invites him to another seat.|تَطْلُبُ مِنْهُ الرَّحِيلَ.|She asks him to leave.|She leads him inside.
5|لَا يَدَ لِي أَضَعُ بِهَا النَّعْلَ.|I have no hand free for my shoe.|يَدَايَ فَارِغَتَانِ.|My hands are empty.|Think of the book and the basket.
8|كُلٌّ مِنْهُمَا يَحْتَاجُ إِلَى مَكَانٍ.|Each needs a place.|يَطْلُبُ عَادِلٌ كُرْسِيَّيْنِ لِنَفْسِهِ.|Adil wants two chairs for himself.|Who else could be in his “we”?

16
3|أَخَذَ الصَّمْتُ وَقْتًا.|The silence lasted a while.|لَمْ يَكْفِ الْوَقْتُ لِلَفَّةٍ.|There wasn’t time for one turn.|Count the turns of thread.
5|لَمْ أَسْمَعِ الْجَوَابَ الثَّالِثَ.|I didn’t hear the third answer.|لَمْ تَكْتُبْ أُمِّي سِوَى سُؤَالَيْنِ.|Mum only wrote two questions.|Look at the number she resumes with.
7|تَخْتَارُ مَا تَقْرَأُهُ لِي.|She chooses what to read to me.|عَجَزَتْ عَنْ قِرَاءَةِ الرِّسَالَةِ.|She couldn’t read the letter.|A private reading is still a reading.

17
3|أَرَادَتْ أُمِّي أَنْ يَخْرُجَ الْفَأْرُ.|Mum wanted the mouse to go out.|أَغْلَقَتْ أُمِّي كُلَّ مَخْرَجٍ.|Mum shut every exit.|Notice what she did first.
6|تَسَاقَطَ الْقَشُّ فِي الطَّرِيقِ.|Straw fell out along the way.|بَقِيَ الْقَشُّ عِنْدَ الْجَرَّةِ وَحْدَهَا.|The straw stayed just by the jar.|Follow all three heaps.
7|غَادَرَ الْفَأْرُ قَبْلَ رَفْعِ الْكِيسِ.|The mouse left before they lifted the sack.|اِنْتَظَرَ الْفَأْرُ عَوْدَةَ الْمِكْنَسَةِ.|It waited for the broom to come back.|Omar took the broom before lifting anything.

18
3|تُلَاحِظُ أُمِّي عُيُوبَ خَطِّهَا.|Mum notices the faults in her writing.|تَرَى أَنَّ خَطَّهَا كَامِلٌ.|She thinks her writing is perfect.|Listen to her list of problems.
6|الْمَسَافَةُ أَضْيَقُ مِنَ الشَّرِيطِ.|The space is narrower than the strip.|الشَّرِيطُ أَضْيَقُ مِنَ الْفَرَاغِ.|The strip is narrower than the gap.|Part of each word disappeared.
7|يَتَّسِعُ الْفَرَاغُ لِلشَّرِيطِ.|There is room for the strip now.|صَارَ الشَّرِيطُ أَرْفَعَ.|The strip got thinner.|She moves the same strip across.

19
1|لِلْخَطَإِ غَرَضٌ.|The error has a purpose.|نَسِيَتْ خَدِيجَةُ الْحِكَايَةَ.|Khadija forgot the story.|She gave me advance warning.
6|فَهِمَتْ أُمِّي الْحِيلَةَ.|Mum saw through the trick.|تُصَدِّقُ أُمِّي أَنَّهَا حَمَلَتِ الْحَجَرَ.|Mum believes she lifted the stone.|Notice her curiosity about that impossible feat.
8|سَمِعَتْ كُلٌّ مِنْهُمَا حِكَايَةَ الْأُخْرَى بِوَاسِطَتِي.|I helped them hear each other’s versions.|رَفَضَتْ أُمِّي أَنْ تَرْوِيَ شَيْئًا.|Mum refused to tell anything.|Mum lets you take her part back outside.

20
1|الِانْتِظَارُ جُزْءٌ مِنَ الْمُسَاعَدَةِ.|Waiting is part of helping.|عَلَيَّ أَنْ أَفْتَحَ فَوْرًا.|I should open the door immediately.|Give the visitor a moment to leave.
5|أَسْتَطِيعُ أَنْ أُسَاعِدَ دُونَ اسْمٍ.|I can help without a name.|أَحْتَاجُ إِلَى قِرَاءَةِ التَّطْرِيزِ.|I need to read the embroidery.|The request gave you everything you needed.
7|أَتْرُكُ لِلْجَارِ فُرْصَةً لِلرُّجُوعِ.|I give the neighbour space to return.|أُرَاقِبُ السَّلَّةَ مِنَ النَّافِذَةِ.|I watch the basket from the window.|You chose a seat away from the street.

21
3|نَحْتَاجُ إِلَى رُؤْيَةِ السَّطْرِ كُلِّهِ.|We need to see the whole line.|نَعْرِفُ مِنَ الْخَتْمِ لِمَنْ نَرُدُّ الْكِيسَ.|The stamp tells us who should get the sack.|Half of the instruction is hidden.
7|لِلْكِيسِ رِحْلَتَانِ.|The sack has two journeys.|يَبْقَى الْكِيسُ عِنْدَ خَدِيجَةَ.|The sack stays with Khadija.|Read both sides before you act.
8|تَكْفِي رِسَالَةٌ إِلَى خَدِيجَةَ.|A message to Khadija is enough.|نُعِيدُ الْكِيسَ إِلَى الطَّاحُونَةِ.|We must send it back to the mill.|Suha already has it.

22
2|فَهِمْتُ الْكَسْرَ عَلَى حَقِيقَتِهِ.|I took “break” literally.|عَرَفْتُ مَعْنَى الْهَاجِرَةِ.|I already knew the word hājira.|I checked the contents of the basket.
6|الْحَجَرُ عَلَامَةٌ لِمُرُورِ الْوَقْتِ.|The stone shows time passing.|الْحَجَرُ يُبَرِّدُ الْهَوَاءَ.|The stone cools the air.|Watch what moves over it.
8|أَطَلْتُ وَقْتَ الْجُلُوسِ.|I made our rest last longer.|اِسْتَعْجَلْتُ الْعَوْدَةَ إِلَى الْعَمَلِ.|I hurried us back to work.|Think about the extra story.

23
3|هَلْ هِيَ بَاءٌ أَمْ يَاءٌ؟|Is it a bāʾ or a yāʾ?|هَلْ هِيَ تَاءٌ أَمْ ثَاءٌ؟|Is it a tāʾ or a thāʾ?|The marks in question are below the line.
5|مَا زَالَ الِاحْتِمَالَانِ قَائِمَيْنِ.|Either reading is still possible.|لَا حَاجَةَ إِلَى التِّبْنِ.|There’s no need for straw.|The guest isn’t arriving alone.
8|أَحْتَاجُ إِلَى الدُّكَّانَيْنِ.|I need both shops.|آخُذُ التِّينَ فَقَطْ.|I’ll just get the figs.|The extra line adds a second errand.

24
3|تُرِيدُ أُمِّي وَقْتًا لَنَا.|Mum wants time together.|تَنْتَظِرُ أُمِّي زَائِرًا.|Mum expects a visitor.|She leaves the spare cup on the shelf.
6|تَخْشَى أَنْ تَفُوتَهَا لَحْظَةُ رُجُوعِي.|She fears missing the moment I return.|لَمْ تَعُدْ تَعْرِفُ طَرِيقَ الْبِئْرِ.|She no longer knows the way to the well.|What might sound different after a long absence?
8|كُنْتُ أَنَا أَيْضًا مِنَ السَّامِعِينَ الْمَقْصُودِينَ.|She meant me to hear her too.|لَمْ تَعْرِفْ أَنِّي وَصَلْتُ.|She didn’t know I had arrived.|Think about who needed to hear from outside.`;
export const implications = thoughts.split('\n\n').map((set, index) => {
  const [number, ...rows] = set.split('\n');
  if (Number(number) !== index + 1 || rows.length !== 3)
    throw Error('Missing home notes ' + number);
  const path = rows.map((row, i) => {
    const [ref, ar, en, other, translation, hint] = row.split('|');
    if (!hint) throw Error('Incomplete home note ' + number + '/' + i);
    const choices = mix(
      [
        { ar, en },
        { ar: other, en: translation },
      ],
      'hearth' + number + ':' + i
    );
    return {
      page: Number(ref) - 1,
      ar,
      en,
      choices,
      hint,
      right: choices.findIndex((option) => option.ar === ar),
    };
  });
  if (path.every((v) => v.right === path[0].right)) {
    const part = path[index % 3];
    part.choices.reverse();
    part.right = 1 - part.right;
  }
  return {
    home: true,
    question: 'أَيُّ الْمَعْنَيَيْنِ أَقْرَبُ إِلَى مَا حَدَثَ؟',
    meaning: 'Which reading is closer to what happened?',
    ar: path[2].ar,
    en: path[2].en,
    path,
  };
});
