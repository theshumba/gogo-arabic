const word=(ar,tr,en,id,lemma)=>({ar,tr,en,icon:'farm-village-'+id,source:'inspected local Kaikki noun sense or active first-person non-past indicative form, lemma '+lemma+'; docs/complete-game/farm-village-next-addition.md',review:'pending-native-review'});
export const FARM_VILLAGE_WORDS={
 amalWork:word('عَمَلٌ','ʿamal','work','amalWork','عمل'),aamal:word('أَعْمَلُ','aʿmalu','I work','aamal','عمل'),abda:word('أَبْدَأُ','abdaʾu','I begin','abda','بدأ'),
 aghsil:word('أَغْسِلُ','aghsilu','I wash','aghsil','غسل'),azra:word('أَزْرَعُ','azraʿu','I sow','azra','زرع'),ajma:word('أَجْمَعُ','ajmaʿu','I collect','ajma','جمع'),
 ahmil:word('أَحْمِلُ','aḥmilu','I carry','ahmil','حمل'),artah:word('أَرْتَاحُ','artāḥu','I rest','artah','ارتاح'),adaa:word('أَدَاةٌ','adāh','tool','adaa','أداة'),
 haql:word('حَقْلٌ','ḥaql','field','haql','حقل'),badhra:word('بَذْرَةٌ','badhra','seed','badhra','بذرة'),turab:word('تُرَابٌ','turāb','soil','turab','تراب'),
 khutwa:word('خَطْوَةٌ','khaṭwa','step','khutwa','خطوة'),
};
export const FARM_VILLAGE_DISTRICT={words:[...Object.keys(FARM_VILLAGE_WORDS),'tartib','sabahTime','masa','maa','num_2','salla','jazar'],strong:.97};
export const FARM_VILLAGE_STUDY={
 farmsquare:{title:'The daily work plan',words:['amalWork','aamal','abda','tartib']},
 fieldlane:{title:'Two different crop beds',words:['haql','turab','badhra','azra','ajma','jazar']},
 toolshed:{title:'Starting with clean baskets',words:['adaa','aghsil','maa','salla','num_2']},
 farmkitchen:{title:'Carrying the kitchen’s portions',words:['ahmil','ajma','jazar','salla','num_2']},
 farmhouse:{title:'A morning and an evening',words:['sabahTime','masa','aamal','artah']},
 farmneighbour:{title:'One task, then the next',words:['khutwa','tartib','abda','artah']},
};
