// Each question has a reading of the evidence, a fair report and two tempting alternatives.
// Missing a detail, adding an assumption and breaking someone’s confidence are different slips.
const reports = `مَاذَا تَقُولُ عَمَّا تَرَكَتْهُ رَزَانُ؟|تُرِكَ لَنَا الْقَلَمُ. أَمَّا مَعْنَاهُ فَنَحْنُ نُخَمِّنُهُ.|The pencil was left for us. Its meaning is our guess.
تَرَكَتْ قَلَمًا قَصِيرًا وَلَمْ تَقُلْ إِنَّهُ الْجَوَابُ.|She left a short pencil and didn’t call it the answer.
قَالَتْ إِنَّ الْقَلَمَ هُوَ الْجَوَابُ الْوَحِيدُ.|She said the pencil was the only answer.
أَعْطَتِ النَّجَّارَ الْقَلَمَ لِيَكْتُبَ اللُّغْزَ.|She gave the carpenter the pencil to write the riddle.

مَاذَا تُعَلِّمُ الطِّفْلَةَ دُونَ أَنْ تُخْلِفَ وَعْدَكَ؟|لَا يَحْتَاجُ الدَّرْسُ إِلَى اسْمِ صَاحِبِهِ وَلَا إِلَى مَكَانِهِ.|The lesson can travel without its owner’s name or whereabouts.
اِنْتَظِرِي السُّكُوتَ الْقَصِيرَ ثُمَّ نَادِي.|Wait for the brief silence and then call.
اِذْهَبِي إِلَى صَاحِبِ الصَّوْتِ الْعَالِي عِنْدَ الْجِدَارِ.|Go to the man with the loud voice beside the wall.
نَادِي مَعَ الْجَمِيعِ لِيَعْلُوَ صَوْتُكِ.|Call with everyone else so your voice gets louder.

كَمْ دَفَعَ عَدْنَانُ فِي الْحَقِيقَةِ؟|أَضَفْنَا أُجْرَةَ الْعَوْدَةِ إِلَى الثَّمَنِ. أُجْرَةُ الذَّهَابِ عَلَى النَّجَّارِ.|We added the return fare to the price. The carpenter covered the outward journey.
دَفَعَ ثَلَاثَةَ دَرَاهِمَ بَيْنَ ثَمَنٍ وَأُجْرَةٍ.|He paid three dirhams in price and transport.
دَفَعَ دِرْهَمًا وَلَمْ يَدْفَعْ شَيْئًا لِلنَّقْلِ.|He paid one dirham and nothing for transport.
دَفَعَ خَمْسَةَ دَرَاهِمَ لِأَنَّهُ دَفَعَ أُجْرَةَ الرِّحْلَتَيْنِ.|He paid five dirhams because he paid for both trips.

كَمْ شَخْصًا حَمَلَ الْكِيسَ قَبْلَ عَوْدَتِهِ؟|عَدَدْنَا قَاسِمًا حِينَ أَرْسَلَهُ. لَا نَعُدُّهُ مَرَّتَيْنِ.|We counted Qasim when he sent it. We don’t count him twice.
حَمَلَهُ تِسْعَةٌ مِنْ قَاسِمٍ إِلَى نَوَالَ.|Nine people carried it, from Qasim to Nawal.
حَمَلَهُ عَشَرَةٌ لِأَنَّ قَاسِمًا أَخَذَهُ مِنْ جَدِيدٍ.|Ten carried it because Qasim took it again.
حَمَلَهُ ثَمَانِيَةٌ وَأَوَّلُهُمُ الْحَمَّالُ.|Eight carried it, beginning with the porter.

مَا الَّذِي تَغَيَّرَ فِي عَشَاءِ سَنَاءَ؟|مَا زَالَتْ تُحِبُّ الْبَصَلَ. وَجَدَتِ الْوَقْتَ لِتَجْلِسَ.|She still likes onions. She found time to sit.
جَلَسَتْ وَطَلَبَتْ مَزِيدًا مِنَ الْبَصَلِ.|She sat down and asked for more onion.
جَلَسَتْ وَتَرَكَتِ الْبَصَلَ لِلضُّيُوفِ.|She sat down and left the onion for the guests.
وَقَفَتْ تُقَدِّمُ الطَّعَامَ لِأُمِّ الْحَمَّالِ.|She remained standing to serve the porter’s mother.

كَيْفَ عَرَفْنَا أَنَّ الطِّفْلَةَ تَعَلَّمَتِ الْعَادَةَ؟|أَوْقَفَتْ يَدَ أَبِيهَا ثُمَّ أَتَمَّتِ الْحَرَكَةَ بِيَدِهَا.|She stopped her father’s hand and made the full gesture with her own.
قَلَبَتْ دِرْهَمَهَا ثَلَاثَ مَرَّاتٍ قَبْلَ الدَّفْعِ.|She turned her own dirham over three times before paying.
قَلَبَتْ دِرْهَمَ أَبِيهَا مَرَّةً وَاحِدَةً.|She turned her father’s dirham over once.
قَالَتْ لَنَا إِنَّهَا تَحْفَظُ ثَمَنَ الدَّفْتَرِ.|She told us she knew the price of the notebook.

أَيُّ تَوْقِيعٍ كَانَ لِلْأُمِّ؟|تَحْمِلُ الْوَرَقَةُ خَطَّ الصَّبِيِّ. لَا تَحْمِلُ إِذْنَ أُمِّهِ.|The paper carries the boy’s writing. It does not carry his mother’s permission.
وَقَّعَتِ الْأُمُّ بِنَفْسِهَا حِينَ وَصَلَتْ.|The mother signed in person when she arrived.
وَقَّعَتْ قَبْلَ أَنْ يَخْرُجَ الصَّبِيُّ مِنَ الْبَيْتِ.|She signed before the boy left home.
وَقَّعَتْ عَلَى اللَّافِتَةِ بِكَلِمَةِ «أُمِّي».|She signed the wooden sign with “Mum”.

مَاذَا عَرَفْتَ مِنْ مَكَانِكَ عَلَى الْعَتَبَةِ؟|عَرَفْنَا مَا يَفْعَلُهُ الرَّجُلُ. نَتْرُكُ لِأُسَامَةَ أَنْ يَعْرِفَهُ.|We know what the man does. We’ll let Usama recognise him.
سَمِعْتُ خُطُوَاتٍ تَتَوَقَّفُ عِنْدَ كُلِّ بَابٍ.|I heard footsteps stop at each door.
رَأَيْتُ الرَّجُلَ يَرْكَبُ الْعَرَبَةَ عِنْدَ الْبَابِ.|I saw the man board a cart at the gate.
قَالَ لِيَ الرَّجُلُ إِنَّهُ حَارِسُ السَّاحَةِ.|The man told me that he was the yard guard.

مَاذَا عَلَى الْحَمَّالِينَ أَنْ يَرُدُّوا؟|وَفَتْ سَلْمَى بِالْوَعْدِ. أَمَّا مَا فِي السَّلَّةِ فَهَدِيَّةٌ.|Salma kept the promise. The contents of the basket are a gift.
يَرُدُّونَ السَّلَّةَ فَارِغَةً.|They return the empty basket.
يَرُدُّونَ نِصْفَ التِّينِ مَعَ السَّلَّةِ.|They return half the figs with the basket.
عَلَى كُلِّ وَاحِدٍ مِنْهُمْ تِينَةٌ غَدًا.|Each of them owes a fig tomorrow.

عَلَى مَاذَا وَافَقَ الْبَاعَةُ أَخِيرًا؟|كَانَ سُؤَالُهُ عَنِ الرَّسَائِلِ وَحْدَهَا.|His question was only about the letters.
طَلَبُوا أَنْ يَتَوَقَّفَ عَنِ الْكِتَابَةِ إِلَيْهِمْ.|They asked him to stop writing to them.
طَلَبُوا أَنْ يَتَوَقَّفَ عَنْ زِيَارَتِهِمْ.|They asked him to stop visiting.
طَلَبُوا رِسَالَةً أَقْصَرَ فِي كُلِّ مَسَاءٍ.|They requested a shorter letter every evening.

أَيُّ طَلَبٍ صَارَ جَاهِزًا؟|الْعَيِّنَةُ وَتِسْعَةٌ وَثَلَاثُونَ مِثْلُهَا تُتِمُّ الطَّلَبَ الْأَوَّلَ.|The sample and thirty-nine like it complete the first order.
جَهَزَتِ الْأَرْبَعُونَ الْأُولَى فَقَطْ.|Only the first forty are ready.
جَهَزَتِ الثَّمَانُونَ كُلُّهَا.|All eighty are ready.
يَنْقُصُ الطَّلَبَ الْأَوَّلَ مِسْمَارٌ وَاحِدٌ.|The first order is one nail short.

مَاذَا يَسْتَطِيعُ الشَّاهِدُ أَنْ يَقُولَ عَنِ النُّكْتَةِ؟|نَعْرِفُ مَنْ أَضْحَكَ صَفْوَانَ وَلَا نَعْرِفُ مَنْ بَدَأَ الْحِكَايَةَ.|We know who made Safwan laugh. We don’t know who started the story.
ضَحِكَ صَفْوَانُ مِنْ نِهَايَةِ مَيْسُونَ.|Safwan laughed at Maysun’s ending.
ثَبَتَ أَنَّ مَيْسُونَ أَوَّلُ مَنْ حَكَى النُّكْتَةَ.|It was proved that Maysun told it first.
أَجْمَعُوا عَلَى أَنَّهَا نُكْتَةُ عُثْمَانَ.|They agreed that it was Othman’s joke.

مَا الَّذِي نَكْتُبُهُ فِي دَفْتَرِ زَيْنَبَ؟|عَادَ لِيَشْكُرَهَا. لَمْ تَكُنْ هُنَاكَ صَفْقَةٌ جَدِيدَةٌ.|He came back to thank her. There was no new transaction.
جَاءَ زَبُونٌ قَدِيمٌ وَلَمْ يَشْتَرِ شَيْئًا.|An old customer came in and bought nothing.
دَفَعَ الرَّجُلُ ثَمَنَ رُقْعَةٍ جَدِيدَةٍ.|The man paid for a new patch.
اِشْتَكَى الرَّجُلُ مِنْ خَيْطٍ أَخْضَرَ.|The man complained about green thread.

مَاذَا يَقُولُ شَاهِدٌ عَنْ هَذَا الْبَيْعِ؟|عَرَضَتْ مَيْسُونُ أَنْ تَشْتَرِيَ الْحَصِيرَ. لَمْ نَسْمَعْ جَوَابَهُ.|Maysun offered to buy the mat. We didn’t hear his reply.
لَمْ يُبَعِ السِّرُّ. وَسَمِعْنَا عَرْضًا لِشِرَاءِ الْحَصِيرِ.|The secret went unsold. We heard an offer for the mat.
بَاعَ الرَّجُلُ الْحَصِيرَ بِدِرْهَمٍ.|The man sold the mat for a dirham.
دَفَعَ أَحَدُ الزَّبَائِنِ ثَمَنَ السِّرِّ.|One customer paid for the secret.

مَا الْعَمَلُ الَّذِي دَفَعَ أُجْرَتَهُ؟|اِحْتَاجَ الصُّنْدُوقُ إِلَى رِحْلَةٍ وَاحِدَةٍ.|The box needed a single journey.
دَفَعَ لِحَمْلِ الصُّنْدُوقِ إِلَى حَانُوتِهِ.|He paid to have the box brought to his shop.
دَفَعَ لِحَمْلِ كُلِّ حِذَاءٍ عَلَى حِدَةٍ.|He paid to have each shoe carried separately.
دَفَعَ لِيُعِيدَ الْأَحْذِيَةَ إِلَى أَخِيهِ.|He paid to return the shoes to his brother.

مَاذَا تُضِيفُ إِيمَانُ إِلَى السِّجِلِّ لِتَفْصِلَ الْقَمْحَ عَنِ الْقُمَاشِ؟|نَطْرَحُ وَزْنَ الْكِيسِ الْفَارِغِ مِنَ الْوَزْنِ الْكُلِّيِّ.|We subtract the weight of the empty sack from the total.
وَزْنَ الْكِيسِ وَهُوَ فَارِغٌ.|The weight of the sack when empty.
عَدَدَ طَبَقَاتِ الْقُمَاشِ فَقَطْ.|Just the number of layers of cloth.
وَزْنَ الْكِيسِ مَعَ الْقَمْحِ مَرَّةً ثَانِيَةً.|The weight of the sack with the wheat a second time.

كَيْفَ تَعْرِضُ عَلَيْهِ الْمَكَانَ دُونَ أَنْ تُحْرِجَهُ؟|الْوِسَادَةُ لِمَنْ يَخْتَارُ هَذَا الدَّوْرَ.|The cushion is for whoever chooses this role.
هَذَا الْمَكَانُ لَكَ إِنْ أَحْبَبْتَ أَنْ تَنْتَظِرَ مَعَنَا.|You’re welcome to this seat if you’d like to wait with us.
رَزَانُ تَأْمُرُكَ أَنْ تَجْلِسَ هُنَا كُلَّ لَيْلَةٍ.|Razan orders you to sit here every evening.
سَأُخْبِرُ السُّوقَ كُلَّهَا بِمَكَانِكَ.|I’ll tell the whole market where you sit.

مَاذَا تَفْعَلُ التِّلْمِيذَةُ قَبْلَ السَّقْيِ كُلَّ صَبَاحٍ؟|لَا يَكْفِي اللَّوْنُ لِمَعْرِفَةِ الْكُوبِ.|Colour alone won’t identify the cup.
تَقْرَأُ الْبِطَاقَةَ وَتَبْحَثُ عَنِ اسْمِهَا.|She reads the tag and looks for her name.
تَخْتَارُ الْكُوبَ الْوَحِيدَ ذَا الْمِقْبَضِ الْأَبْيَضِ.|She chooses the only cup with a white handle.
تَسْأَلُ سَلْمَى عَنْ ثَمَنِ الْكُوبِ.|She asks Salma how much the cup costs.

مَاذَا تَقُولُ لِسُهَيْلٍ وَتَحْفَظُ سِرَّ مَظْهَرٍ؟|أَعْطَيْنَاهُ الْمَكَانَ الَّذِي جَرَّبْنَاهُ فَقَطْ.|We gave him only the location that we tried.
عَلِّقْهُ فَوْقَ الصُّنْدُوقِ الْأَزْرَقِ عَلَى الْخُطَّافِ الثَّانِي.|Hang it above the blue box on the second hook.
ضَعْهُ هُنَا فَإِنَّ السَّائِقَ يَخَافُ الظِّلَّ.|Put it here because the driver fears the shadow.
ضَعْهُ فِي أَوَّلِ السَّاحَةِ عِنْدَ الْبَابِ الْغَرْبِيِّ.|Put it at the entrance to the yard by the west gate.

أَيَّ نِصْفَيْنِ تَقْرَأُ خَوْلَةُ مَعًا؟|قَرَأْنَا السَّطْرَ الثَّانِيَ مِنْ كِلَا الْعَمُودَيْنِ.|We read the second line of both columns.
بَعْدَ الْعَشَاءِ حَلْقَةُ الْأَلْغَازِ.|After supper, the riddle circle.
عِنْدَ الْغُرُوبِ خُرُوجُ الْعَرَبَةِ.|At sunset, the cart departs.
قَبْلَ الْإِغْلَاقِ سُوقُ الْفَخَّارِ.|Before closing, the pottery market.

مَا الْوَصِيَّةُ الْمُهِمَّةُ لِهُدَى؟|الْفَتْحَةُ مَقْصُودَةٌ. مِنْهَا وَصَلَتْ يَدُ الطِّفْلَةِ إِلَى أَبِيهَا.|The opening is deliberate. It let the child reach her father’s hand.
دَعِي الْجَيْبَ الدَّاخِلِيَّ مَفْتُوحًا مِنْ تَحْتُ.|Leave the inside pocket open underneath.
أَغْلِقِي الْجَيْبَ الدَّاخِلِيَّ قَبْلَ أَنْ يَضِيعَ شَيْءٌ.|Close the inside pocket before anything is lost.
اُنْقُلِي الْجَيْبَ الدَّاخِلِيَّ إِلَى الْأَعْلَى.|Move the inside pocket higher up.

أَيَّ خَبَرٍ أَكَّدَتْهُ الْمُسَافِرَةُ بِنَفْسِهَا؟|عَرَفَتِ الْفَتَاةُ الْعَدَدَ مِنَ الْحِبَالِ. وَذَكَرَتْ صَفِيَّةُ الْمَكَانَ وَالسَّبَبَ.|The young woman worked out the number from the ropes. Safiya gave the location and reason.
خَلْفَ خَيْمَتِهَا خَيْمَةٌ لِلْأَمْتِعَةِ.|Behind her tent is a tent for luggage.
أَمَامَ خَيْمَتِهَا خَيْمَةٌ لِلضُّيُوفِ.|In front of her tent is a tent for guests.
طُولُ حَبْلِ خَيْمَتِهَا عِشْرُونَ ذِرَاعًا.|Her tent rope is twenty cubits long.

مَاذَا تَقُولُ ضُحَى لِحَامِلِ الدُّفْعَةِ الثَّانِيَةِ؟|الْقُدُورُ هِيَ الَّتِي نَزَلَتْ بَعْدَ الْمَقَاعِدِ. عَلَيْهَا خَتْمُ الْمَطْبَخِ.|The pots came down after the seats. They bear the kitchen seal.
أَعِدِ الْقُدُورَ إِلَى الْمَطْبَخِ.|Return the pots to the kitchen.
أَعِدِ الْمَرَايَا إِلَى الْمَدْرَسَةِ.|Return the mirrors to the school.
أَعِدِ الْمَقَاعِدَ إِلَى الْحَلَّاقِ.|Return the seats to the barber.

أَيَّ عَمَلٍ رَأَيْتَ رَزَانَ تَقُومُ بِهِ بِنَفْسِهَا؟|رَأَيْنَا الْوِسَادَةَ. أَمَّا مَنْ سَيَجْلِسُ عَلَيْهَا فَلَا نَعْرِفُهُ مُقَدَّمًا.|We saw the cushion. We can’t know in advance who will sit there.
تَرَكَتْ وِسَادَةً قُرْبَ الْبَابِ ثُمَّ مَضَتْ.|She left a cushion by the door and went away.
جَلَسَتْ تَنْتَظِرُ رَجُلًا تَعْرِفُهُ عِنْدَ الْبَابِ.|She sat to wait by the door for a man she knew.
نَادَتِ الرَّاكِبَ الْأَخِيرَ بِاسْمِهِ.|She called the last passenger by name.`;

// Feedback names the particular mistake without putting the answer in the player's mouth.
const repairs =
  `Razan left everyone guessing, even at the end.|Who was holding the pencil after the carpenter put the lamp down?
He specifically asked you to keep his place by the wall a secret.|When several voices overlapped the first sound disappeared.
The carter collected a fee on the way back.|Check which of the two men paid for the outward journey.
Is there a tenth person or a second visit to the first one?|Include the sender. He carried it to the porter.
Sanaa asked for half of something more.|The visitor took the ladle out of Sanaa’s hand.
Which coin was still in the father’s hand?|Hala watched what the girl did. She never said she’d memorised a price.
The child later explained who had written the word.|The wooden sign was a gift. Its inscription came from the boy.
The cart was a guess you made on hearing a creak.|You never spoke to the walker.
What did Layla take hold of at the end?|If they each owe a fig, has anything changed?
He asked about a particular part of his work.|They wanted the evening reversals to stop.
The message on the back was a fresh request.|Include the sample on the cloth.
Laughing at a joke doesn’t tell you who wrote it.|All four claimed it. Who conceded?
There wasn’t a hole left to mend.|He wore that thread for ten years and thanked her.
The price was for the secret. The mat has no agreed price yet.|The sign gave the opening date away.
She moved all the remaining shoes together.|Which of the two brothers ended up sitting on the box?
Cloth can vary in weight. Knowing the number of layers won’t give you that weight.|Which measurement is already on the page?
The old man left an invitation. It’s the caller’s choice.|The caller wants to keep his quiet place private.
What’s special about the handles when the cups stand side by side?|Salma was invited to teach a different lesson.
The driver asked you to describe the place only.|The gate is where they entered. Light the spot where they tried their lamp.
The cart was on the last line of the second column.|Match the first event to the first time.
Something very important used to pass through that opening.|Could a small child reach the pocket if it moved higher?
Safiya told you what the extra tent held.|The long rope was sold to the keeper of the well.
Check which object carried the school’s mark.|Read the name beneath each mirror and look for the kitchen seal.
Razan had already gone by the time the passenger sat down.|Razan quietly left a place. There was no call.`
    .split('\n')
    .map((line) => line.split('|'));
export const testimony = reports.split('\n\n').map((block, i) => {
  const [head, ...lines] = block.split('\n');
  const [question, ar, en] = head.split('|');
  return {
    question,
    ar,
    en,
    repairs: repairs[i],
    claims: lines.map((line) => {
      const [ar, en] = line.split('|');
      return { ar, en };
    }),
  };
});
