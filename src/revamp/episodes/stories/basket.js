import { district } from '../text.js';

export const basket = district(
  'STO-OAS-1',
  `
~سَلَّةٌ|salla|basket
~رَغِيفٌ|raghīf|a loaf
~خُبْزٌ|khubz|bread
~مَاءٌ|māʾ|water
~مَنْ|man|who

@Mum|صَبَاحُ الْخَيْرِ يَا بِنْتِي. هَلْ تَرَيْنَ هَذِهِ السَّلَّةَ؟ ضَعِي فِيهَا يَدَكِ. هَلْ وَجَدْتِ شَيْئًا؟ لَا؟ خُذِيهَا إِلَى فَاطِمَةَ فِي الْفُرْنِ. قُولِي لَهَا إِنَّنَا نَنْتَظِرُ الْخُبْزَ. أَيَّ شَيْءٍ سَتَطْلُبِينَ؟|Good morning, my girl. See this basket? Feel inside. Find anything? No? Take it to Fatima at the bakery. Tell her we’re waiting for bread. What will you ask for?
+خُبْزًا، مِنْ فَضْلِكِ.|Bread, please.|Mum ties the thread with a single loop.
+أُرِيهَا السَّلَّةَ.|I’ll show her the basket.|Mum turns the empty basket so it hangs open.

@Fatima|صَبَاحُ النُّورِ. رَأَيْتُكِ مِنَ النَّافِذَةِ. لَقَدْ عَرَفْتُ سَلَّةَ أُمِّكِ مِنْ لَوْنِ الْخَيْطِ. تَعَالَيْ. أَمَامَكِ شَيْئَانِ. هَذَا خُبْزٌ سَاخِنٌ وَهَذَا مَاءٌ بَارِدٌ. مَاذَا تُرِيدِينَ أَوَّلًا؟|Morning. I saw you from the window. I knew your mother’s basket by the colour of the thread. Come here. Two things in front of you. Here’s hot bread and here’s cold water. Which do you want first?
+أُرِيدُ خُبْزًا.|I want bread.|The loaf rests on your palm for a moment. Fatima takes it back to wrap it.
+أُرِيدُ مَاءً.|I want water.|She fills a cup to the brim. Your basket is still empty.

@Fatima|اِنْتَظِرِي. وَضَعْتُ الْكَأْسَ مَكَانَ الرَّغِيفِ وَالرَّغِيفَ مَكَانَ الْكَأْسِ. لَوْ كُنْتِ أَنْتِ الْخَبَّازَةَ وَجِئْتُكِ أَنَا وَقُلْتُ أُرِيدُ خُبْزًا، أَيَّ شَيْءٍ تَضَعِينَ فِي سَلَّتِي؟|Wait. I’ve switched the cup and the loaf. If you were the baker and I came to you and said I wanted bread, which would you put in my basket?
+هَذَا الرَّغِيفَ.|This loaf.|She turns it over. There’s the print of an ear of wheat.
!هَذِهِ الْكَأْسَ.|This cup.|Fatima pretends to bite the rim. She points to the other plate.

#Orders on the oven wall|إِلَى زَهْرَةَ. إِذَا جَاءَ أَهْلُ الْبَيْتِ الْقَرِيبِ مِنَ الْبِئْرِ فَاسْأَلِيهِمْ عَنِ الْمَاءِ. وَإِذَا جَاءَتْ صَاحِبَةُ السَّلَّةِ ذَاتِ الْخَيْطِ الْأَحْمَرِ فَاسْأَلِيهَا هِيَ عَنِ الْخُبْزِ. لَا تُجِيبِي عَنْهَا.|For Zahra. Ask the household by the well about the water when they come. When the girl with the red thread on the basket comes, ask her about the bread. Don’t answer for her.

@Fatima|فِي الْبَيْتِ مَنْ لَهُ يَدَانِ مَشْغُولَتَانِ بِالنَّارِ وَالْعَجِينِ. أَشْرَبُ كَأْسًا مِنَ الْمَاءِ كُلَّمَا وَقَفْتُ مِثْلَهَا عِنْدَ الْفُرْنِ. أَمَعَكِ مَكَانٌ لِكَأْسٍ صَغِيرَةٍ، أَمْ تَشْرَبِينَ هُنَا؟|Someone at home has both hands busy with fire and dough. Whenever I stand at the oven like her I drink a glass of water. Have you room for a little cup or will you drink here?
+أَحْمِلُهَا إِلَى أُمِّي.|I’ll carry it to Mum.|She closes the cup with a thin wooden lid.
+أَشْرَبُ هُنَا.|I’ll drink here.|You return the empty cup. The rim stays cool.

@Zahra|عَجَبًا لِهَذِهِ الْقَرْيَةِ! شَمَمْتُ رَائِحَةَ الْخُبْزِ وَأَنَا فِي زُقَاقِكُمْ قَبْلَ أَنْ تَفْتَحَ فَاطِمَةُ بَابَهَا. هَلْ قَالَتْ لَكِ أُمُّكِ إِنَّ الْبَيْتَ فَارِغٌ أَمْ إِنَّ السَّلَّةَ فَارِغَةٌ؟|What a village! I smelled bread in your lane before Fatima even opened. Did your mother say the house was empty or the basket?
+السَّلَّةُ فَارِغَةٌ.|The basket is empty.|Zahra laughs. She wipes a line of flour off the order on the wall.
!الْبَيْتُ فَارِغٌ.|The house is empty.|Feel what was on your arm when you left.

@Hassan|يَا لَطِيبَ هَذِهِ الرَّائِحَةِ! مَشَيْتُ طُولَ اللَّيْلِ وَلَمْ أَكُلْ شَيْئًا. وَنَسِيتُ كِيسِي مَرَّةً أُخْرَى. قُولِي لِي أَيْنَ أَجِدُ الْخُبْزَ وَأَنَا أَنْتَظِرُ صَاحِبَ الْكِيسِ الْآخَرِ هُنَا.|What a smell! I’ve walked all night without food and forgotten my bag again. Tell me where to get bread. I’m waiting here for the owner of the other bag.
+عِنْدَ فَاطِمَةَ فِي الْفُرْنِ.|At Fatima’s bakery.|He looks towards the red stripes over her door.
!عِنْدَ الْبِئْرِ.|At the well.|He has water for the whole road. What’s in your basket?

@Layla|أَسْرِعِي! مِنْ هُنَا نَرَى الْحِجَارَةَ الْقَائِمَةَ إِذَا صَعِدْنَا الدَّرَجَ. مَعِي حِكَايَةٌ عَنْهَا تُسَاوِي رَغِيفًا وَنِصْفًا. هَلْ تَأْتِينَ مَعِي أَمْ تَبْقَيْنَ مَعَ حَسَنٍ أَمْ تَرْجِعِينَ إِلَى أُمِّكِ؟|Quick! Up these steps you can see the standing stones. I’ve a story about them worth a loaf and a half. Are you coming with me, staying with Hassan or going back to Mum?
+أَرْجِعُ إِلَى أُمِّي.|I’m going back to Mum.|Ten steps. The loaf is still hot.
+أَقْسِمُ الرَّغِيفَ مَعَ حَسَنٍ.|I’ll split the loaf with Hassan.|He breaks off the smaller half and takes it to the wall to eat.
+أَذْهَبُ مَعَكِ يَا لَيْلَى.|I’m going with you, Layla.|From the top step the stones look like two people listening. She starts her story.

#A smudge by the door|مَنْ عَادَ إِلَى الْبَيْتِ فَلْيَرْفَعِ الْمِزْلَاجَ قَلِيلًا. الصَّغِيرُ نَائِمٌ فِي الدَّارِ الْمُجَاوِرَةِ وَأُمُّهُ عِنْدَنَا. وَمَنْ كَانَتْ يَدَاهُ مَشْغُولَتَيْنِ فَلْيُنَادِ مِنْ عِنْدِ النَّافِذَةِ. سَأَفْتَحُ لَهُ.|If you’re coming home, lift the latch a little. The little one next door is asleep. His mother’s here. If your hands are full, call at the window and I’ll open up.

@Mum|دَعِي السَّلَّةَ هُنَا وَاجْلِسِي بِقُرْبِي. إِنِّي أَرَى دَقِيقًا عَلَى كُمِّكِ وَأَثَرَ الْخَيْطِ عَلَى يَدِكِ. عَرَفْتُ الْآنَ أَيْنَ كُنْتِ. وَلَكِنْ مَنْ لَقِيتِ فِي الطَّرِيقِ عِنْدَ الْبَابِ؟|Leave the basket here. Sit by me. Flour on your sleeve and the mark of a thread on your hand. I know where you’ve been. But who did you meet at the gate?
+لَقِيتُ حَسَنًا وَلَيْلَى.|I met Hassan and Layla.|Mum spreads the checked cloth a little wider.
!لَقِيتُ زَهْرَةَ فِي الْفُرْنِ.|I met Zahra at the bakery.|Mum wants news from the gate, on your way home.

@Mum|رَأَيْتُكِ عِنْدَ الْبَابِ مِنْ فَوْقِ السَّطْحِ فَلَمْ أَسْمَعْ مِنْ حَدِيثِكُمْ إِلَّا كَلِمَةً وَاحِدَةً. عَجِيبٌ أَمْرُ هَذَا الْبَابِ. كُلُّ مَنْ يَقِفُ هُنَاكَ يَقُولُ رَغِيفًا. مَا الَّذِي كَانَ يَنْقُصُ حَسَنًا؟|I saw you by the gate from the roof but heard only one word. Strange gate. Everyone who stops there says “loaf”. What did Hassan need?
+كَانَ جَائِعًا.|He was hungry.|She tears a little strip from something under the cloth.
!كَانَ نَائِمًا.|He was asleep.|No, he walked all night. Think about breakfast.

@Mum|أَخْبِرِينِي بِشَيْءٍ وَاحِدٍ قَبْلَ أَنْ أَرْفَعَ الْغِطَاءَ. لَوْ كَانَ تَحْتَهُ رَغِيفٌ آخَرُ هَلْ تَرْجِعِينَ إِلَى فَاطِمَةَ غَدًا؟ مَاذَا سَتَقُولِينَ لَهَا وَيَدَاكِ فَارِغَتَانِ هَذِهِ الْمَرَّةَ؟|Before I lift this cover, tell me one thing. If there were another loaf under it, would you still go back tomorrow? What would you say to Fatima with empty hands this time?
+صَبَاحُ الْخَيْرِ يَا فَاطِمَةُ.|Good morning, Fatima.|She hangs up the basket and leaves the knot.
+هَلْ تَحْتَاجِينَ إِلَى مُسَاعَدَةٍ؟|Do you need help?|A clean apron appears on the peg next to the basket.

=A first note for the door|لَقِيتُ حَسَنًا وَلَيْلَى عِنْدَ بَابِ الْقَرْيَةِ.|I met Hassan and Layla at the village gate.
>تَحْتَ الْغِطَاءِ رَغِيفٌ. وَعَلَى الْبَابِ خَيْطٌ لَمْ تَحُلَّهُ أُمِّي.|There’s a loaf under the cover. The thread Mum left tied is on the door.
`
);
