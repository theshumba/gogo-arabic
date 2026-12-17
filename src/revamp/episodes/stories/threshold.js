import { district } from '../text.js';
export const threshold = district(
  'STO-MTN-2',
  `
~مُبْتَلٌّ|mubtall|wet
~يَقُولُ|yaqūlu|he says
~أَفْضَلُ|afḍal|better
~رَاحَةٌ|rāḥa|rest
~عَتَبَةٌ|ʿataba|threshold
~أَنْقُلُ|anqulu|I carry or report

@Nayla|اِنْتَظِرِي عِنْدَ آخِرِ دَرَجَةٍ. غَسَلْتُ أَرْضَ الْمَمَرِّ ثُمَّ خَرَجْتُ لِآخُذَ قِطْعَةَ قُمَاشٍ فَوَجَدْتُ بَدْرًا يَذْهَبُ مِنْ بَابِ الْعِيَادَةِ إِلَى الْمَقْعَدِ وَيَعُودُ. مَنْ يَنْتَظِرُ هُنَا؟|Wait on the last step. I washed the passage floor then went out to fetch a cloth and found Badr walking from the clinic door to the bench and back. Who’s waiting here?
+بَدْرٌ عِنْدَ بَابِ الْعِيَادَةِ.|Badr at the clinic door.|He passes you for the third time.
!نَائِلَةُ عِنْدَ بَابِ بَيْتِهَا.|Nayla at her door.|Nayla’s carrying a cloth. Who keeps walking past?

@Ruqayya|قَرِّبِي أُذُنَكِ قَلِيلًا مِنَ النَّافِذَةِ. فِي الْحَدِيقَةِ أَخِي بَدْرٌ. أَعْرِفُ خُطُوَاتِهِ وَلَوْ فِي السُّوقِ. أَخْبِرِيهِ أَنِّي أَفْضَلُ الْيَوْمَ. وَقُولِي لَهُ أَنْ يَجْلِسَ، فَإِنِّي تَعِبْتُ مِنْ سَمَاعِ خُطُوَاتِهِ.|Put your ear a little closer to the window. My brother Badr’s in the garden. I’d know his steps even in the market. Tell him I’m better today. Tell him to sit too. I’m tired of listening to him pace.
+أَقُولُ لَهُ إِنَّكِ تَقُولِينَ إِنَّكِ أَفْضَلُ.|I’ll tell him you say you’re better.|She closes her eyes long enough to listen for him.
+أَطْلُبُ مِنْهُ أَنْ يَجْلِسَ أَوَّلًا.|I’ll ask him to sit down first.|“On the one in the sun,” she whispers.

#On the inside of the window|طَلَبَتْ رُقَيَّةُ أَنْ نَتْرُكَ لَهَا هَذِهِ النَّافِذَةَ مَفْتُوحَةً لِتَسْمَعَ مَنْ فِي الْحَدِيقَةِ. مَنْ أَرَادَ أَنْ يَتَحَدَّثَ إِلَيْهَا فَلْيَقِفْ عِنْدَ الْأَزْهَارِ الْحَمْرَاءِ بِجَانِبِ الدَّرَجِ حَتَّى تَدْعُوَهُ.|Ruqayya asked us to leave this window open so she could hear the garden. Anyone wishing to speak to her should wait by the red flowers beside the steps until she calls.

@Muna|عِنْدَكِ خَبَرٌ مِنْ رُقَيَّةَ وَعِنْدِي لِبَدْرٍ خَبَرٌ آخَرُ. تَبْقَى أُخْتُهُ عِنْدَنَا ثَلَاثَةَ أَيَّامٍ أُخْرَى لِلرَّاحَةِ. إِنْ سَأَلَكِ مَنْ ذَكَرَ الْأَيَّامَ الثَّلَاثَةَ فَمَاذَا تَقُولِينَ؟|You have news from Ruqayya and I have some more for Badr. His sister will stay with us three more days for a rest. If he asks who mentioned three days, what will you say?
+ذَكَرَتْهَا مُنَى.|Muna mentioned them.|She points across the garden to a bench in the sun.
!ذَكَرَتْهَا رُقَيَّةُ.|Ruqayya mentioned them.|Ruqayya asked you to tell him how she felt. Whose voice gave the number?

@Badr|وَقَفْتِ عِنْدَ النَّافِذَةِ حَتَّى ظَنَنْتُ أَنَّكِ لَا تَسْمَعِينَ شَيْئًا. رَأَيْتُ مُنَى تَخْرُجُ إِلَيْكِ وَتَضَعُ يَدَهَا عَلَى كَتِفِكِ. هَلْ قَالَتْ أُخْتِي شَيْئًا عَنِّي؟|You stood at the window so long I thought you couldn’t hear a thing. I saw Muna come out and put a hand on your shoulder. Did my sister mention me?
+تَعْرِفُ خُطُوَاتِكَ وَتَطْلُبُ مِنْكَ أَنْ تَجْلِسَ.|She knows your steps and asks you to sit.|He manages to stand still for a moment.
!مَا ذَكَرَتْكَ قَطُّ.|She didn’t mention you at all.|Whose footsteps did she recognise?

@Badr|أَجْلِسُ بَعْدَ أَنْ أَسْمَعَ مِنْكِ. هَذَا هُوَ الْمَكَانُ الَّذِي تَجْلِسُ فِيهِ مَعِي إِذَا جِئْنَا نَزُورُ أَحَدًا مِنْ جِيرَانِنَا. كَيْفَ وَجَدْتِهَا حِينَ كَلَّمَتْكِ مِنَ النَّافِذَةِ؟|I’ll sit after I’ve heard you. This is the place where she sits with me when we come to visit a neighbour. How did you find her when she spoke to you at the window?
+تَقُولُ إِنَّهَا أَفْضَلُ الْيَوْمَ.|She says she’s better today.|He starts walking back towards the door. “Can she come home then?”
+رَأَيْتُهَا مُسْتَلْقِيَةً وَصَوْتُهَا ضَعِيفٌ.|I saw her lying down and her voice was faint.|He reaches the wet step in two strides.
+تَقُولُ إِنَّهَا أَفْضَلُ وَسَمِعْتُ صَوْتَهَا ضَعِيفًا.|She says she’s better and I heard how faint her voice was.|He takes a seat. His hands stay open on his knees.

@Nayla|رَفَعَ قَدَمَهُ عَنِ الْأَرْضِ الْمُبْتَلَّةِ قَبْلَ أَنْ أُنَادِيَهُ. هَلْ سَمِعَ الْخَبَرَ الثَّانِيَ؟ لَمْ أَسْمَعْ أَحَدًا يَذْكُرُ لَهُ مَتَى تَعُودُ أُخْتُهُ إِلَى الْبَيْتِ. أَتُذَكِّرِينَهُ بِكَلَامِ مُنَى؟|He took his foot off the wet floor before I called him. Has he heard the second bit of news? I didn’t hear anyone tell him when his sister’s going home. Remind him what Muna said?
+تَبْقَى هُنَا ثَلَاثَةَ أَيَّامٍ أُخْرَى.|She’s staying another three days.|He looks back at the window and takes the sunny seat.
!تَخْرُجُ فَوْرًا.|She’s coming out immediately.|Muna gave you a number.
^5:1|Nayla|دَخَلَ بَدْرٌ مُسْرِعًا وَتَرَكَ فِي الْمَمَرِّ أَثَرَيْ قَدَمَيْنِ وَيَدٍ وَاحِدَةٍ. الْآنَ لَهُ مَوْعِدٌ عِنْدَ مُنَى هُوَ أَيْضًا. أَيُّ كَلَامٍ مِنْ كَلَامِ أُخْتِهِ لَمْ تَنْقُلِيهِ إِلَيْهِ؟|Badr rushed in and left two footprints and one handprint in the passage. Now he’s got an appointment with Muna himself. Which of his sister’s words didn’t you pass on?
+قَالَتْ إِنَّهَا أَفْضَلُ الْيَوْمَ.|She said she’s better today.|“She’d have told me that herself,” he says, drying his hand.
!قَالَتْ إِنَّهَا لَا تَعْرِفُنِي.|She said she didn’t know me.|She recognised him before she even saw him.
^5:2|Nayla|تَوَقَّفَ صَوْتُ الْخُطُوَاتِ. فَتَحَتْ رُقَيَّةُ عَيْنَيْهَا وَسَأَلَتْنِي إِنْ كَانَ بَدْرٌ قَدْ رَحَلَ. أَرَى أَنَّ مَقْعَدَهُ تَحْتَ النَّافِذَةِ مُبَاشَرَةً. مَاذَا نَقُولُ لَهَا؟|The footsteps stopped. Ruqayya opened her eyes and asked me if Badr had gone. I see his bench is right below the window. What should we tell her?
+جَلَسَ كَمَا طَلَبْتِ مِنْهُ.|He sat down as you asked.|“At last,” she says. She asks for a second cup.
!رَحَلَ مَعَ الْقَافِلَةِ.|He left with the caravan.|You can see the sun on his knees.


#Muna’s reminder|تَبْقَى رُقَيَّةُ فِي الْعِيَادَةِ ثَلَاثَةَ أَيَّامٍ أُخْرَى لِتَسْتَرِيحَ قَلِيلًا. تَسْتَطِيعُ أَنْ تَرَاكَ مِنَ النَّافِذَةِ وَأَنْتَ عَلَى الْمَقْعَدِ إِذَا انْتَقَلْتَ إِلَى طَرَفِهِ الْقَرِيبِ مِنَ الدَّرَجِ.|Ruqayya’s staying in the clinic for three more days to get some rest. She can see you through the window on the bench if you move to the end nearest the steps.

@Badr|قَرَأْتُ مَا كَتَبَتْ مُنَى مَرَّتَيْنِ وَمَا زَالَ عِنْدِي سُؤَالٌ. أَلَيْسَتْ أُخْتِي مَنْ قَالَ إِنَّهَا أَفْضَلُ؟ كَيْفَ تَقُولُ هَذَا ثُمَّ تَبْقَى عِنْدَهُمْ ثَلَاثَةَ أَيَّامٍ أُخْرَى؟ أَيُّهُمَا أُصَدِّقُ يَا صَدِيقَتِي؟|I read Muna’s note twice and I still have a question. Wasn’t it my sister who said she was better? How can she say that and then stay with them three more days? Which one do I believe, my friend?
+صَدِّقْهُمَا مَعًا. تَقُولُ إِنَّهَا أَفْضَلُ وَتَبْقَى لِتَسْتَرِيحَ.|Believe them both. She says she’s better and she’s staying to rest.|He tries the end of the bench nearest the steps.
!أُؤَكِّدُ لَكَ أَنَّهَا سَتَخْرُجُ غَدًا.|I’m certain she’ll get out tomorrow.|Can you promise him that?

@Ruqayya|عُدْتُ إِلَى النَّافِذَةِ وَأَبْعَدْتُ السِّتَارَةَ قَلِيلًا. أَرَى طَرَفَ ثَوْبِهِ الْأَزْرَقِ وَأَسْمَعُ الْآنَ صَوْتَ أَصَابِعِهِ عَلَى خَشَبِ الْمَقْعَدِ. مَا عَادَ يَمْشِي وَلَكِنَّ أَصَابِعَهُ تَمْشِي. مَا رَأْيُكِ فِي أَنْ نَشْغَلَ يَدَيْهِ بِشَيْءٍ؟|I came back to the window and drew the curtain a little. I can see the edge of his blue robe and now I can hear his fingers on the wooden bench. He’s stopped walking but his fingers are still going. Shall we give his hands something to do?
+أُعْطِيهِ كُوبًا دَافِئًا يُمْسِكُهُ بِيَدَيْهِ.|I’ll give him a warm cup to hold in both hands.|He holds it exactly that way, even after it’s empty.
+أَطْلُبُ مِنْهُ أَنْ يَصُبَّ لَنَا الشَّرَابَ.|I’ll ask him to pour our drinks.|A cup for each of you, and he saves the warmest one for her.

@Nayla|هَا هُوَ يَشْرَبُ وَهِيَ تُنَادِيهِ مِنْ نَافِذَتِهَا. بَقِيَ فِي الْمَمَرِّ شَيْءٌ وَاحِدٌ لَا أَفْهَمُهُ. عَرَفَتْ صَوْتَ خُطُوَاتِهِ وَهُوَ لَمْ يَسْمَعْ صَوْتَهَا. لِمَاذَا فِي رَأْيِكِ؟|There he is drinking while she calls to him from her window. There’s one thing about the passage I don’t understand. She knew his steps but he couldn’t hear her. Why do you think?
+كَانَ صَوْتُهَا ضَعِيفًا وَخُطُوَاتُهُ عَالِيَةً.|Her voice was faint and his steps were loud.|“A great deal of noise for just two feet.”
!كَانَ الْبَابُ بَعِيدًا عَنِ الْحَدِيقَةِ.|The door was far from the garden.|You could hear them both from the step.

@Badr|إِذَا سَأَلَتْكِ أُمِّي هَذَا الْمَسَاءَ عَنْ رُقَيَّةَ فَاذْكُرِي لَهَا مَا قَالَتْهُ أُخْتِي بِلِسَانِهَا. أُرِيدُ أَنْ أَحْفَظَ الْعِبَارَةَ نَفْسَهَا لِأَكْتُبَهَا لِأَخِي. مَاذَا نَكْتُبُ لَهُ؟|If Mother asks you about Ruqayya this evening, tell her what my sister said herself. I’d like to remember the very same words to write to my brother. What should we write to him?
+نَبْدَأُ بِاسْمِهَا وَنَنْقُلُ مَا قَالَتْ.|We’ll start with her name and pass on what she said.|Badr puts the paper at the dry end of the bench.
!نَقُولُ إِنَّ مُنَى تَعِدُهُ بِعَوْدَتِهَا الْيَوْمَ.|We’ll say Muna promises she’ll be back today.|Who actually spoke of today?

=His brother’s note|تَقُولُ رُقَيَّةُ إِنَّهَا أَفْضَلُ الْيَوْمَ وَتَبْقَى لِلرَّاحَةِ.|Ruqayya says she’s better today and she’s staying to rest.
>بَعْدَ أُسْبُوعٍ مَرَرْتُ بِالْمَقْعَدِ فَرَأَيْتُ كُوبَيْنِ. وَكَانَتْ أَرْبَعَةُ أَقْدَامٍ تَمْشِي مَعًا.|A week later I passed the bench and saw two cups. Four feet were walking together.
`
);
