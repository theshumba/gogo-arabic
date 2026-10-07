const word=(ar,tr,en,id)=>({ar,tr,en,icon:'provision-'+id,source:'inspected local Kaikki Arabic canonical form and matching sense; docs/complete-game/provision-lanes.md',review:'pending-native-review'});
export const PROVISIONS_WORDS={
 basal:word('بَصَلٌ','baṣal','onions','basal'),jazar:word('جَزَرٌ','jazar','carrots','jazar'),tamatim:word('طَمَاطِمُ','ṭamāṭim','tomatoes','tamatim'),
 ruzz:word('رُزٌّ','ruzz','rice','ruzz'),adas:word('عَدَسٌ','ʿadas','lentils','adas'),ful:word('فُولٌ','fūl','fava beans','ful'),batatis:word('بَطَاطِسُ','baṭāṭis','potatoes','batatis'),
 milh:word('مِلْحٌ','milḥ','salt','milh'),sukkar:word('سُكَّرٌ','sukkar','sugar','sukkar'),zayt:word('زَيْتٌ','zayt','oil','zayt'),
 kis:word('كِيسٌ','kīs','bag','kis'),salla:word('سَلَّةٌ','salla','basket','salla'),matbakh:word('مَطْبَخٌ','maṭbakh','kitchen','matbakh'),
 badil:word('بَدِيلٌ','badīl','alternative','badil'),mawjud:word('مَوْجُودٌ','mawjūd','available','mawjud'),baqqal:word('بَقَّالٌ','baqqāl','grocer','baqqal'),
};
export const PROVISIONS_STUDY={
 provisionsquare:{title:'The produce counters',words:['basal','jazar','tamatim','batatis']},
 provisiongrain:{title:'Grain and the bag count',words:['ruzz','adas','ful','kis','num_2','num_4']},
 provisiongrocer:{title:'The grocer’s small supplies',words:['milh','sukkar','zayt','baqqal']},
 provisionbread:{title:'Bread and flour',words:['khubz','daqiq']},
 provisionkitchen:{title:'The kitchen’s containers',words:['salla','matbakh']},
 provisionhome:{title:'A change to the pantry list',words:['badil','mawjud']},
};
export const PROVISIONS_DISTRICT={words:[...Object.keys(PROVISIONS_WORDS),'khubz','daqiq','num_2','num_4'],strong:.97};
