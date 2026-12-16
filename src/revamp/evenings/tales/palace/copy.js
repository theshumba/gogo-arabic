// Each line gives the source page, three phrases in the clerk’s version, the index
// to repair, three replacements and enough context to correct and compare the result.
import { mix } from '../../../study/text.js';
const copy = `1|وَصَلَ الطَّلَبُ أَوَّلًا وَجَاءَ الْإِذْنُ بَعْدَهُ.|The request arrived first. Permission came later.
2|طَلَبُوا|سَاعَةً|بَعْدَ الظُّهْرِ|2|قَبْلَ الظُّهْرِ|عِنْدَ الْفَجْرِ|فِي الْمَسَاءِ|after noon|before noon|at dawn|in the evening|They asked for an hour after noon.|They asked for an hour before noon.|Check which side of midday they needed.
3|أَرَادَ نُورِيٌّ|رَفْضَ|الْعَرِيضَةِ|1|إِثْبَاتَ وُصُولِ|تَأْجِيلَ|نَسْخَ|to refuse|to confirm receipt of|to postpone|to copy|Nuri meant to refuse the petition.|Nuri meant to acknowledge receipt of the petition.|He had a message for them about its arrival.
7|فِي الدَّاخِلِ|مَكَانُ|الشَّجَرِ|0|فِي الْخَارِجِ|فِي الْمَطْبَخِ|فَوْقَ السَّطْحِ|inside|outside|in the kitchen|on the roof|The trees belong inside.|The trees belong outside.|The carriers should be able to sit in the shade when the gate is shut.

2|أَجَابَ الرَّجُلُ نَفْسَهُ مِنْ مَكْتَبٍ آخَرَ.|One man answered himself from a different desk.
2|لِطَلَالٍ|مَكْتَبٌ وَاحِدٌ|هَذَا الصَّيْفَ|1|مَكْتَبَانِ|ثَلَاثَةُ مَكَاتِبَ|مَكْتَبَةٌ|one desk|two desks|three desks|a library|Talal has one desk this summer.|Talal has two desks this summer.|Count the one he covered while its owner was away.
4|وَجَدَ الرِّسَالَةَ|فِي آخِرِ الْمَمَرِّ|عِنْدَ الْفَجْرِ|2|عِنْدَ الظُّهْرِ|بَعْدَ الْعَشَاءِ|بَعْدَ يَوْمَيْنِ|at dawn|at noon|after supper|two days later|He found the letter at the far end at dawn.|He found the letter at the far end at noon.|The deputy worked the second half of the day.
8|كَانَتِ|الرَّاحَةُ|لِطَلَالٍ|2|لِمَرْوَةَ|لِصَاحِبِ الْقَلَمِ|لِوَفِيقٍ|Talal|Marwa|the pen’s owner|Wafiq|Talal was the one who got a rest.|Marwa was the one who got a rest.|Who went away after giving Talal the pen?

3|تَرَكَ زُهَيْرٌ نِصْفَ الْمَقْعَدِ لِلْمَارَّةِ.|Zuhair left half the bench for passers-by.
1|نَقَلُوا|الْمَقْعَدَ|إِلَى السُّوقِ|2|إِلَى شَجَرَةِ اللَّيْمُونِ|إِلَى الْقَاعَةِ|إِلَى الْمَطْبَخِ|to the market|to the lemon tree|to the hall|to the kitchen|They moved the bench to the market.|They moved the bench to the lemon tree.|Where would he sit under leaves?
5|سَلَّةً|وَضَعَتِ الْمَرْأَةُ|عَلَى الْمَقْعَدِ|0|كُتُبًا|زُهُورًا|خُبْزًا|a basket|books|flowers|bread|The woman put down a basket on the seat.|The woman put books down on the seat.|The basket belonged to somebody else.
8|يَجْلِسُ زُهَيْرٌ|عَلَى طَرَفِ|السُّورِ|2|الْمَائِدَةِ|الْحَوْضِ|السَّرِيرِ|the wall|the table|the basin|the bed|Zuhair sits at the end of the wall.|Zuhair sits at the end of the table.|He gave the bench another name.

4|بَقِيَتِ الثِّيَابُ عَلَى الْحَائِطِ وَتَحَرَّكَ الظِّلُّ.|The clothes stayed on the wall and the shadow moved.
2|صَنَعَتْهَا|نَسَّاجَةٌ|لَا تَعْرِفُهُمْ|2|تَعْرِفُهُمْ|لَا تَعْرِفُ إِلَّا أَحَدَهُمْ|لَمْ تَرَهُمْ|didn’t know them|knew them|knew only one of them|had never seen them|A weaver who didn’t know them made them.|A weaver who knew them made them.|How well did the artist know the copyists?
5|رَسَمَتْ رَوَانُ|خَطًّا|بِالْحِبْرِ|2|بِالطَّبْشُورِ|بِالزَّيْتِ|بِالْمَاءِ|in ink|in chalk|in oil|in water|Rawan drew a line in ink.|Rawan drew a line in chalk.|Look for a white line on the floor.
8|لِلنَّاسِخِ الْأَوَّلِ|نَقْشٌ|مِثْلُ الظِّلِّ|0|لِلنَّاسِخِ الرَّابِعِ|لِلنَّاسِخِ الثَّانِي|لِلنَّاسِخِ الثَّالِثِ|the first copyist|the fourth copyist|the second copyist|the third copyist|The first copyist has a pattern like the shadow.|The fourth copyist has a pattern like the shadow.|Whose hem did they compare at the end?

5|كَتَبَ الزَّائِرُ تَحِيَّتَهُ قَبْلَ أَنْ يَصِلَ.|The visitor wrote his greeting before he arrived.
3|تَدَحْرَجَتْ|تُفَّاحَةٌ|قَبْلَ الرَّجُلِ|1|بَطِّيخَةٌ|كُرَةٌ|بُرْتُقَالَةٌ|an apple|a melon|a ball|an orange|An apple rolled along ahead of him.|A melon rolled along ahead of him.|A large fruit meant for the Palace kitchen.
5|فَتَحَ فَارِسٌ|الْبَابَ|بِيَدِهِ|2|بِظَهْرِهِ|بِقَدَمِهِ|بِمِفْتَاحِهِ|with his hand|with his back|with his foot|with his key|Faris pushed the gate open by hand.|Faris pushed the gate open with his back.|Both hands were full of fruit.
7|بَعْدَ الدُّخُولِ|كَتَبَ الرَّجُلُ|التَّحِيَّةَ|0|قَبْلَ النُّزُولِ|فِي الْمَطْبَخِ|بَعْدَ الرُّجُوعِ|after going in|before getting down|in the kitchen|after returning|He wrote his greeting after entering.|He wrote his greeting before getting down.|It was ready while he was still on the cart.

6|جَاءَ الْأَبُ لِيَسْمَعَ ابْنَتَهُ حَتَّى النِّهَايَةِ.|The father came to hear his daughter through to the end.
1|جَلَسَ الزَّائِرُ|فِي وَسَطِ الْقَاعَةِ|وَانْتَظَرَ|1|قُرْبَ الْبَابِ|قُرْبَ الشُّبَّاكِ|قُرْبَ النَّافُورَةِ|in the middle|by the door|by the window|by the fountain|The visitor waited in the middle of the room.|The visitor waited by the door.|He wanted to listen from the entrance.
5|طَلَبَتِ الْفَتَاةُ|غُرْفَةً|لِلْحِسَابِ|2|لِلْقِرَاءَةِ|لِلنَّوْمِ|لِلْخِيَاطَةِ|for arithmetic|for reading|for sleeping|for sewing|The young woman asked for an arithmetic room.|The young woman asked for a reading room.|The neighbourhood needed somewhere for readers.
7|يَوْمًا وَاحِدًا|تَدَرَّبَتِ الْفَتَاةُ|مَعَ أَبِيهَا|0|أُسْبُوعًا كَامِلًا|شَهْرًا|سَنَةً|one day|a full week|a month|a year|She practised with her father for one day.|She practised with her father for a week.|He describes how long they worked on one sentence.

7|تَنْتَظِرُ يَاسَمِينُ وَصْفَةً أَوْ رَغِيفًا.|Yasmin is waiting for a recipe or a loaf.
2|وَضَعَتْ هِبَةُ|الْحَبَّاتِ الثَّلَاثَ|فِي السَّلَّةِ|2|فِي الْإِبْرِيقِ|فِي الْحَوْضِ|فِي الصُّنْدُوقِ|in the basket|in the jug|in the basin|in the box|Hiba put the three in the basket.|Hiba put the three in the jug.|She needed room for water.
5|نُضِيفُ|قَلِيلًا مِنَ الْعَصِيرِ|إِلَى الْعَجِينِ|1|قَلِيلًا مِنَ الْقِشْرِ|كَثِيرًا مِنَ الْقِشْرِ|قَلِيلًا مِنَ الْبُذُورِ|a little juice|a little peel|plenty of peel|a few seeds|Add a little juice to the dough.|Add a little peel to the dough.|Use just a little of the outside.
6|إِنْ أَحَبُّوهُ|تُرْسِلُ سَنَاءُ|الرَّغِيفَ|2|الْوَصْفَةَ|السَّلَّةَ|الْقِشْرَ|the loaf|the recipe|the basket|the peel|If they like it Sanaa sends the loaf.|If they like it Sanaa sends the recipe.|Yasmin wants to repeat a success.

8|لَمْ تَسْأَلِ الْمَدْرَسَةُ عَنْ يَوْمٍ آخَرَ.|The school didn’t ask about another day.
2|بَلَغَ|طُولُ الرِّسَالَةِ|عَشْرَ خُطُوَاتٍ|2|إِحْدَى عَشْرَةَ خُطْوَةً|ثَلَاثَ خُطُوَاتٍ|خَمْسَ خُطُوَاتٍ|ten paces|eleven paces|three paces|five paces|The letter measures ten paces.|The letter measures eleven paces.|One pace to keep and ten to cut.
4|لِلْمَائِدَةِ|سَبْعُ|أَرْجُلٍ|1|سِتُّ|أَرْبَعُ|ثَلَاثُ|seven|six|four|three|The table has seven legs.|The table has six legs.|The writer spent two paces describing them.
6|يَجْتَمِعُ|الْمَجْلِسُ|يَوْمَ السَّبْتِ|2|يَوْمَ الْخَمِيسِ|يَوْمَ الْأَحَدِ|يَوْمَ الْجُمُعَةِ|on Saturday|on Thursday|on Sunday|on Friday|The council meets on Saturday.|The council meets on Thursday.|The reason for refusing is in the margin.

9|فِي يَوْمٍ خَالٍ مِنَ الزُّوَّارِ زَارَ أَهْلُ الْقَصْرِ بَعْضُهُمْ بَعْضًا.|One day without visitors the people at the Palace visited each other.
2|عَادَ مُنْذِرٌ|مِنَ الْخَارِجِ|بَعْدَ اسْتِعْمَالِ الْمِفْتَاحِ|2|بِغَيْرِ مِفْتَاحٍ|بَعْدَ سَاعَةٍ|مَعَ الزُّوَّارِ|after using his key|without a key|after an hour|with visitors|Mundhir came back in after using his key.|Mundhir came back in without a key.|His doubt was settled at once.
3|رُوَيْدَةُ|رَأَتِ الْبَحْرَ|مِنْ مَكَانِ الْحَارِسِ|1|رَأَتِ الْجِبَالَ|رَأَتِ السُّوقَ|رَأَتِ الْفُرْنَ|saw the sea|saw the mountains|saw the market|saw the oven|Ruwayda saw the sea from the keeper’s seat.|Ruwayda saw the mountains from the keeper’s seat.|She was surprised by how far she could see.
6|اشْتَرَتْ|لِينَا|كِتَابًا|0|اسْتَعَارَتْ|بَاعَتْ|نَسَخَتْ|bought|borrowed|sold|copied|Lina bought a book.|Lina borrowed a book.|She’ll have a reason to take it back.

10|لِلْبَابِ اسْمَانِ، وَالثَّانِي بِظِلِّ الْعَمُودِ.|The gate has two names. The second needs the post’s shadow.
3|حَرْفُ|الْمِيمِ|نَاقِصٌ|1|الْأَلِفِ|اللَّامِ|السِّينِ|mīm|alif|lām|sīn|The letter mīm is missing.|The letter alif is missing.|Which letter gives you a long vowel?
4|نَقَشَ|أَبُو حَامِدٍ|الِاسْمَ|1|جَدُّ حَامِدٍ|أَخُو حَامِدٍ|عَمُّ حَامِدٍ|Hamid’s father|Hamid’s grandfather|Hamid’s brother|Hamid’s uncle|Hamid’s father carved the name.|Hamid’s grandfather carved the name.|Go back two generations.
6|مَلَأَ الْفَرَاغَ|بَيْنَ الْحَرْفَيْنِ|خَيْطٌ|2|ظِلٌّ|حَجَرٌ|عُودٌ|thread|a shadow|a stone|a stick|A thread filled the gap between the letters.|A shadow filled the gap between the letters.|It moves without being touched.

11|لِلِاسْمِ الْقَصِيرِ عُنْوَانٌ طَوِيلٌ.|The short name has a long address.
1|فِي الصُّنْدُوقِ|سِتَّةُ|أَقْلَامٍ|1|سَبْعَةُ|خَمْسَةُ|ثَمَانِيَةُ|six|seven|five|eight|There are six pens in the box.|There are seven pens in the box.|One for every day in a week.
3|الْقَلَمُ الدَّقِيقُ|لِجُمَانَةَ|هَذِهِ الْمَرَّةَ|1|لِلَمَى|لِزَكِيَّةَ|لِرَوَانَ|for Jumana|for Lama|for Zakiyya|for Rawan|The fine pen is for Jumana today.|The fine pen is for Lama today.|Choose the person with several addresses.
7|أَمَامَ الْمَجْلِسِ|غُرْفَةٌ|صَغِيرَةٌ|0|خَلْفَ الْمَجْلِسِ|فَوْقَ الْمَجْلِسِ|خَلْفَ الْبَابِ|in front of the council|behind the council|above the council|behind the door|A little room is in front of the council.|A little room is behind the council.|Look for where the children go in the rain.

12|قَرَارٌ وَاحِدٌ وَنَافِذَتَانِ.|One decision and two windows.
3|اقْتَرَحَتْ لَمَى|فَتْحَ|نَافِذَةٍ وَاحِدَةٍ|2|النَّافِذَتَيْنِ|الْبَابِ|الْخِزَانَةِ|one window|both windows|the door|the cupboard|Lama suggested opening one window.|Lama suggested opening both windows.|She wanted more air than Nizar.
5|قَامَ نِزَارٌ|إِلَى النَّافِذَةِ|الْقَرِيبَةِ|2|الْبَعِيدَةِ|الْمَكْسُورَةِ|الْعَالِيَةِ|near|far|broken|high|Nizar went to the near window.|Nizar went to the far window.|Abeer chose the near one.
6|مِنَ الْبَابِ|عَادَتْ|وَرَقَةُ الْقَرَارِ|0|مِنَ الثَّانِيَةِ|مِنَ الْأُولَى|مِنَ السَّقْفِ|through the door|through the second|through the first|through the ceiling|The decision returned through the door.|The decision returned through the second window.|Which opening had it not used on the way out?

13|الْجَوَابُ مِنَ الْجَارِ. وَالْعُنْوَانُ دَرَجَةٌ.|The reply comes from the neighbour. The address is a step.
1|رَسَمَ|الطِّفْلُ|مُرَبَّعًا|2|دَائِرَةً|مُثَلَّثًا|خَطًّا|a square|a circle|a triangle|a line|The child drew a square.|The child drew a circle.|He drew the shape of his destination.
4|الْكُرَةُ|زَرْقَاءُ|وَالْجِدَارُ عَالٍ|1|حَمْرَاءُ|صَفْرَاءُ|بَيْضَاءُ|blue|red|yellow|white|The ball is blue and the wall is high.|The ball is red and the wall is high.|It wasn’t the colour of the envelope.
8|عَلَى الدَّرَجَةِ الْأُولَى|يَتَلَقَّى الطِّفْلُ|بَرِيدَهُ|0|عَلَى الدَّرَجَةِ الثَّالِثَةِ|عَلَى السَّطْحِ|عِنْدَ الْجَارِ|on the first step|on the third step|on the roof|at the neighbour’s|The child gets his mail on the first step.|The child gets his mail on the third step.|Count up from the bottom.

14|غَدًا تَبْدَأُ الْقِرَاءَةُ فِي وَسَطِ الْقَاعَةِ.|Tomorrow the reading starts in the middle of the hall.
2|اخْتَارَ رَافِدٌ|مَقْعَدًا|فِي الْأَمَامِ|2|فِي الْخَلْفِ|وَسَطَ الْقَاعَةِ|فِي الْحَدِيقَةِ|at the front|at the back|in the middle of the hall|in the garden|Rafid chose a seat at the front.|Rafid chose a seat at the back.|He walked past the reserved seat.
5|صَوْتُ الْعَرَبَةِ|غَطَّى|أَوَّلَ السَّطْرِ|2|وَسَطَ السَّطْرِ|آخِرَ السَّطْرِ|السَّطْرَ كُلَّهُ|the start|the middle|the end|the whole line|The cart drowned out the start of the line.|The cart drowned out the middle of the line.|You heard both ends.
6|سَبْعَ|دَوَائِرَ|عَدَدْنَا|0|خَمْسَ|سِتَّ|أَرْبَعَ|seven|five|six|four|We counted seven circles.|We counted five circles.|Count as many circles as yesterday’s blanks.

15|تَرْتِيبُ الدَّرَجِ تَرْتِيبُ أَجْزَاءِ الْكِتَابِ.|The steps follow the order of the book’s parts.
3|طَلَبَتِ|الْجَدَّةُ|بِنَاءَ الدَّرَجِ|1|الْأُمُّ|الْخَالَةُ|الْبِنْتُ|the grandmother|the mother|the aunt|the daughter|The grandmother asked for the stairs.|The mother asked for the stairs.|Which relative did Ghassan name?
5|الْجُزْءُ الْأَخِيرُ|مَكَانُهُ|أَسْفَلُ الدَّرَجِ|2|أَعْلَى الدَّرَجِ|خَلْفَ الْبَابِ|وَسَطُ الدَّرَجِ|the bottom step|the top step|behind the door|halfway up|The last part goes on the bottom step.|The last part goes on the top step.|Keep climbing as the numbers increase.
7|فِي الْجُزْءِ الثَّالِثِ|عَرِيضَةٌ|مَطْوِيَّةٌ|1|خَرِيطَةٌ|رِسَالَةٌ|قَائِمَةٌ|a petition|a map|a letter|a list|The third part holds a folded petition.|The third part holds a folded map.|He laid it out flat on the broad step.

16|ظَهَرَ الِاسْمُ وَاخْتَفَى الْخَبَرُ.|The name showed and the news was hidden.
2|عِنْدَ وَفِيقٍ|يَظْهَرُ|السَّطْرُ الْأَخِيرُ|1|يَخْتَفِي|يَسْقُطُ|يَتَكَرَّرُ|shows|is hidden|falls|is repeated|With Wafiq’s fold the last line shows.|With Wafiq’s fold the last line is hidden.|His priority was privacy.
5|قَرَأَ|وَفِيقٌ|كَلِمَةَ أَمْسِ|2|كَلِمَةَ غَدًا|كَلِمَةَ الْيَوْمِ|كَلِمَةَ الْآنَ|yesterday|tomorrow|today|now|Wafiq read “yesterday”.|Wafiq read “tomorrow”.|The word pointed to a future day.
7|عَرْضَ إِصْبَعَيْنِ|زَادَتْ مَرْوَةُ|فِي طَيَّتِهَا|0|عَرْضَ إِصْبَعٍ|شِبْرًا|ذِرَاعًا|two fingers|one finger|a handspan|a cubit|Marwa made the fold two fingers wider.|Marwa made the fold one finger wider.|One very small change was enough.

17|إِذَا اجْتَمَعَتِ الْأَطْرَافُ انْقَطَعَ الْحَفِيفُ.|When the tips were held together the rustling stopped.
1|حَازِمٌ|فَتَحَ|مَجْرَى الْمَاءِ|1|أَغْلَقَ|نَسِيَ|نَقَلَ|opened|closed|forgot|moved|Hazim opened the channel.|Hazim closed the channel.|The basin had to be dry.
4|رَاقَبَتْ نَعِيمَةُ|الْقَمَرَ|فَوْقَ الْبَابِ|1|الْعَلَمَ|الْكِتَابَةَ|الْمِصْبَاحَ|the moon|the flag|the inscription|the lamp|Naima watched the moon above the gate.|Naima watched the flag above the gate.|It showed her when the wind blew.
6|سَمِعْنَا الْحَفِيفَ|حِينَ أَمْسَكَتْ نَعِيمَةُ|بِالْقَصَبِ|0|انْقَطَعَ الْحَفِيفُ|اشْتَدَّ الْحَفِيفُ|جَرَى الْمَاءُ|we heard rustling|the rustling ceased|the rustling grew louder|water flowed|We heard rustling when Naima held the reeds.|The rustling stopped when Naima held the reeds.|What did her experiment establish?

18|يَنْبَغِي أَنْ تَتَّصِلَ الْبِدَايَةُ بِالْخَاتِمَةِ.|The beginning must connect to the ending.
1|عِنْدَ رَشَا|خَمْسُ عُلَبٍ|صَغِيرَةٍ|1|عَشَرُ عُلَبٍ|ثَلَاثُ عُلَبٍ|أَرْبَعُ عُلَبٍ|five boxes|ten boxes|three boxes|four boxes|Rasha has five little boxes.|Rasha has ten little boxes.|There are four hundred cards and forty per box.
2|جَمَعَتْ رَشَا|الْوَسَائِدَ|فِي أَوَّلِ الْمَجْلِسِ|2|فِي آخِرِ الْمَجْلِسِ|عِنْدَ الْفَجْرِ|فِي السُّوقِ|at the start|at the end|at dawn|in the market|She gathered the cushions at the start.|She gathered the cushions at the end.|That’s why she has no beginnings.
8|ظَهْرُ الْبِطَاقَةِ|فَارِغٌ|مُنْذُ سَنَةٍ|2|مُنْذُ عِشْرِينَ سَنَةً|مُنْذُ أَمْسِ|مُنْذُ أُسْبُوعٍ|for a year|for twenty years|since yesterday|for a week|The back has been blank a year.|The back has been blank for twenty years.|Her favourite ending has waited a long time.

19|نَشْرَحُ الطَّرِيقَةَ وَنَحْفَظُ السِّرَّ.|We can explain the method and keep the confidence.
2|فِي الْقِرَاءَةِ|نَضَعُ الشَّرِيطَ|تَحْتَ السَّطْرِ الْحَالِيِّ|2|فَوْقَ السَّطْرِ الْحَالِيِّ|فِي آخِرِ الصَّفْحَةِ|فِي الْهَامِشِ|below the current line|above the current line|at the foot of the page|in the margin|As we read the strip goes below the current line.|As we read the strip goes above the current line.|It hides the line you’ve already read.
7|طَلَبَتْ عَفَافٌ|شَرْحَ الطَّرِيقَةِ|لِزَكِيَّةَ|2|لِصَادِقَةَ|لِرَشَا|لِهِنْدٍ|to Zakiyya|to Sadiqa|to Rasha|to Hind|Afaf asked us to explain the method to Zakiyya.|Afaf asked us to explain it to Sadiqa.|Who was to receive the strip?
8|نَطْلُبُ|أَسْمَاءَ|الْقُرَّاءِ|0|لَا نَطْلُبُ|نَكْتُبُ|نَنْشُرُ|we ask for|we don’t ask for|we write|we publish|We ask for the readers’ names.|We don’t ask for readers’ names.|Everyone can have one without giving personal details.

20|لَا تَدُلُّ الْبُقْعَةُ عَلَى اسْمِ صَاحِبِ الْكُوبِ.|The stain doesn’t identify who used the cup.
2|لِلصَّفْحَتَيْنِ|تَارِيخَانِ|مُخْتَلِفَانِ|2|مُتَطَابِقَانِ|مَمْسُوحَانِ|نَاقِصَانِ|different|matching|erased|incomplete|The two dates differ.|The two dates match.|The pupil copied everything.
4|دَائِرَةُ|الصَّفْحَةِ الثَّانِيَةِ|أَكْبَرُ|2|أَصْغَرُ|أَغْمَقُ|أَثْخَنُ|larger|smaller|darker|thicker|The second page has a larger circle.|The second page has a smaller circle.|The base of Ghassan’s cup was too large.
7|نَسَخَ|التِّلْمِيذُ|بُقْعَةَ الْقَهْوَةِ|2|بُقْعَةَ الشَّايِ|بُقْعَةَ الزَّيْتِ|بُقْعَةَ الْحِبْرِ|the coffee stain|the tea stain|the oil stain|the ink stain|The pupil copied the coffee stain.|The pupil copied the tea stain.|Ghassan names the drink when describing the pupil’s care.

21|يَمُرُّ حَمَلَةُ الْخُبْزِ قَبْلَ الشُّرُوقِ.|The bread carriers pass before sunrise.
2|فِي السَّطْرِ الْأَخِيرِ|وَجَدَ نُورِيٌّ|الطَّلَبَ كُلَّهُ|0|فِي السَّطْرِ الْأَوَّلِ|فِي الْهَامِشِ|عَلَى الْغِطَاءِ|on the last line|on the first line|in the margin|on the lid|Nuri found the whole request on the last line.|Nuri found the whole request on the first line.|The writing ended very early on the sheet.
5|ظَهَرَتْ|آثَارُ|خَمْسِ أَيْدٍ|2|سِتِّ أَيْدٍ|يَدَيْنِ|ثَلَاثِ أَيْدٍ|five hands|six hands|two hands|three hands|There were prints of five hands.|There were prints of six hands.|One hand for each fold in the paper.
7|فِي السَّلَّةِ|قَلَمٌ|وَسِتَّةُ كُتُبٍ|2|وَسِتُّ وَرَقَاتٍ|وَسِتَّةُ أَرْغِفَةٍ|وَسِتُّ تَمَرَاتٍ|and six books|and six sheets|and six loaves|and six dates|A pen and six books lay in the basket.|A pen and six sheets lay in the basket.|The carriers had left supplies to write on.

22|يَنْتَهِي الْإِمْلَاءُ عِنْدَ الْمَكْتَبَةِ.|The dictation ends at the library.
1|كَانَتْ بَدِيعَةُ|تَقْرَأُ|فِي الْغُرْفَةِ|1|تَكْتُبُ|تُمْلِي|تَخِيطُ|reading|writing|dictating|sewing|Badia was reading in the room.|Badia was writing in the room.|Jumana dictated the words.
4|الصُّنْدُوقُ الْأَوَّلُ|يَبْقَى|فِي الْمَكْتَبَةِ|2|عِنْدَ الْبَابِ|فِي الْمَطْبَخِ|فِي الْحَدِيقَةِ|at the library|at the gate|in the kitchen|in the garden|The first box stays in the library.|The first box stays at the gate.|Only the second goes any further.
8|عَلَى اللَّوْحِ|جُمْلَةٌ|فِيهَا سُؤَالٌ|0|عَلَى الْكُمِّ|عَلَى الصُّنْدُوقِ|عَلَى الْوَرَقَةِ|on the board|on the sleeve|on the box|on the page|The board held a question.|The sleeve held a question.|Badia had to hold still for you to read it.

23|حَمَلَتِ الْقِشْرَةُ سُؤَالًا فِي الْكِتَابَةِ.|The shell carried a question about spelling.
2|كَانَتِ الْأُخْتَانِ|تَعْمَلَانِ|فِي سَاحَةٍ وَاحِدَةٍ|2|فِي سَاحَتَيْنِ|فِي غُرْفَةٍ وَاحِدَةٍ|فِي مَطْبَخٍ|in one court|in two courts|in one room|in a kitchen|The sisters worked in one court.|The sisters worked in two courts.|The wall kept their workplaces apart.
4|عَادَتْ|تَمْرَةٌ|بِنَوَاتِهَا|2|بِلَا نَوَاةٍ|بِنَوَاتَيْنِ|بِلَا قِشْرَةٍ|with its stone|without a stone|with two stones|without its skin|A date came back with its stone.|A date came back without its stone.|The aunt had prepared the date for eating.
6|فِي الصَّبَاحِ|يَصِلُ|الْجَوَابُ|0|فِي الْمَسَاءِ|بَعْدَ أُسْبُوعٍ|فِي الظَّهِيرَةِ|in the morning|in the evening|a week later|at noon|The answer comes in the morning.|The answer comes in the evening.|The exchange begins at noon.

24|وَصَفْنَا الْبَذْرَةَ وَلَمْ نُسَمِّهَا.|We described the seed without naming it.
3|عَلَى الْغِطَاءِ|شَرْطَةٌ|وَنُقْطَةٌ|2|وَنُقْطَتَانِ|وَثَلَاثُ نُقَطٍ|وَدَائِرَةٌ|and a dot|and two dots|and three dots|and a circle|The lid bears a stroke and one dot.|The lid bears a stroke and two dots.|You couldn’t tell whether to put the dots together.
4|هِيَ|أَطْوَلُ|مِنْ حَبَّةِ الْقَمْحِ|1|أَقْصَرُ|أَضْيَقُ|أَنْعَمُ|longer|shorter|narrower|smoother|It is longer than a grain of wheat.|It is shorter than a grain of wheat.|The width was greater and the length was less.
5|لِلْبَذْرَةِ|خَطٌّ|أَسْوَدُ|2|أَبْيَضُ|أَحْمَرُ|أَخْضَرُ|black|white|red|green|The seed has a black line.|The seed has a white line.|The line is paler than the seed.`;

function proofread(row, key) {
  const cols = row.split('|');
  const [page, a, b, c, at, fix, wrong, other, lift, put, first, second, oldEN, en, hint] = cols;
  const original = [a, b, c],
    part = Number(at);
  const replacement = [
    { ar: fix, en: put },
    { ar: wrong, en: first },
    { ar: other, en: second },
  ];
  const choices = mix(replacement, key),
    right = choices.indexOf(replacement[0]);
  if (cols.length !== 15 || !original[part] || right < 0 || !hint)
    throw Error('Incomplete Palace copy ' + key);
  const revised = [...original];
  revised[part] = fix;
  return {
    page: Number(page) - 1,
    ar: revised.join(' ') + '.',
    en,
    hint,
    draft: { ar: original.join(' ') + '.', en: oldEN },
    original,
    part,
    lift,
    choices,
    right,
  };
}
export const amendments = copy.split('\n\n').map((section, index) => {
  const [header, ...rows] = section.split('\n'),
    [n, ar, en] = header.split('|');
  if (rows.length !== 3 || Number(n) !== index + 1) throw Error('Check Palace manuscript ' + n);
  return {
    ar,
    en,
    question: 'أَيُّ جُزْءٍ نُصَحِّحُ؟',
    meaning: 'Which part should we correct?',
    repair: 'مَاذَا نَكْتُبُ فَوْقَ السَّطْرِ؟',
    replace: 'What should we write above the line?',
    edits: rows.map((row, i) => proofread(row, 'palace:' + n + ':' + i)),
  };
});
