const line=(ar,en)=>({ar,en,source:'Original fictional fully-vowelled fusha game model; not real animal handling advice, quotation or historical reconstruction.',review:'pending-qualified-native-review'});
export const FALCONRY_JOURNEY_LINES={
 fjNotice:line('مَاذَا تُلَاحِظِينَ؟','What do you observe?'),
 fjPerch:line('الطَّائِرُ فِي مَكَانِهِ.','The bird is in its place.'),
 fjHand:line('الطَّائِرُ عَلَى الْيَدِ.','The bird is on the hand.'),
 fjFirst:line('مَاذَا تَفْعَلِينَ أَوَّلًا؟','What do you do first?'),
 fjEquipment:line('أَفْحَصُ الْأَدَوَاتِ أَوَّلًا.','I check the equipment first.'),
 fjTrain:line('أَبْدَأُ التَّدْرِيبَ الْآنَ.','I begin the training now.'),
 fjClarify:line('هَلْ أَبْدَأُ بَعْدَ الْفَحْصِ؟','Do I begin after the check?'),
 fjAfter:line('نَعَمْ، بَعْدَ الْفَحْصِ.','Yes, after the check.'),
 fjBefore:line('لَا، قَبْلَ الْفَحْصِ.','No, before the check.'),
 fjNeed:line('مَاذَا تَحْتَاجِينَ؟','What do you need?'),
 fjCloth:line('أَحْتَاجُ إِلَى الْقِطْعَةِ لِلتَّنْظِيفِ.','I need the piece of cloth for cleaning.'),
 fjBook:line('أَحْتَاجُ إِلَى الْكِتَابِ لِلْقِرَاءَةِ.','I need the book for reading.'),
 fjTogether:line('هَلْ نَعْمَلُ مَعًا؟','Do we work together?'),
 fjSupport:line('نَعْمَلُ مَعًا بَعْدَ الْفَحْصِ.','We work together after the check.'),
 fjAlone:line('أَعْمَلُ وَحْدِي قَبْلَ الْفَحْصِ.','I work alone before the check.'),
 fjWhich:line('أَيَّ الْمَكَانَيْنِ نَخْتَارُ؟','Which of the two places do we choose?'),
 fjNear:line('نَخْتَارُ الْمَكَانَ الْقَرِيبَ.','We choose the near place.'),
 fjFar:line('نَخْتَارُ الْمَكَانَ الْبَعِيدَ.','We choose the far place.'),
 fjNext:line('مَاذَا بَعْدَ ذَلِكَ؟','What comes after that?'),
 fjReturn:line('أُعِيدُ الطَّائِرَ إِلَى مَكَانِهِ.','I return the bird to its place.'),
 fjContinue:line('أَبْدَأُ تَدْرِيبًا آخَرَ.','I begin another training.'),
 fjAccount:line('مَاذَا حَدَثَ؟','What happened?'),
 fjComplete:line('فَحَصْتُ الْأَدَوَاتِ، ثُمَّ عَمِلْنَا مَعًا.','I checked the equipment, then we worked together.'),
 fjWrong:line('بَدَأْتُ قَبْلَ فَحْصِ الْأَدَوَاتِ.','I began before checking the equipment.'),
 fjRest:line('أُفَضِّلُ الرُّجُوعَ الْآنَ.','I prefer returning now.'),
 fjKeep:line('أَحْفَظُ الْمُلَاحَظَةَ، ثُمَّ أَرْجِعُ.','I retain the observation, then return.'),
};
export const FALCONRY_JOURNEY_TURNS=[
 {prompt:'fjNotice',choices:['fjPerch','fjHand'],answer:'fjPerch'},
 {prompt:'fjFirst',choices:['fjTrain','fjEquipment'],answer:'fjEquipment'},
 {prompt:'fjClarify',choices:['fjAfter','fjBefore'],answer:'fjAfter',clarify:true},
 {prompt:'fjNeed',choices:['fjCloth','fjBook'],answer:'fjCloth'},
 {prompt:'fjTogether',choices:['fjAlone','fjSupport'],answer:'fjSupport'},
 {prompt:'fjWhich',choices:['fjNear','fjFar'],answer:'fjNear'},
 {prompt:'fjNext',choices:['fjContinue','fjReturn'],answer:'fjReturn'},
 {prompt:'fjAccount',choices:['fjComplete','fjWrong'],answer:'fjComplete'},
];
export const falconryJourneyTurn=s=>['planning','handling-plan','return-plan','acknowledging'].includes(s.phase)?FALCONRY_JOURNEY_TURNS[s.turn]:null;
export const FALCONRY_JOURNEY_READINGS=[{line:'fjEquipment',wrong:'fjTrain',target:'falconryJourney-equipment'},{line:'fjSupport',wrong:'fjAlone',target:'falconryJourney-perch'},{line:'fjReturn',wrong:'fjContinue',target:'falconryJourney-log'},{line:'fjComplete',wrong:'fjWrong',target:'falconryJourney-log'}];
export const FALCONRY_JOURNEY_RETURNS=['equipment-care','near-route','changed-account','quiet-rest'];
