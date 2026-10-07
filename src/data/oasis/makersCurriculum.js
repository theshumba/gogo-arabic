const word=(ar,tr,en,id)=>({ar,tr,en,icon:'makers-'+id,source:'inspected local Kaikki Arabic canonical form and matching sense; docs/complete-game/craft-streets.md',review:'pending-native-review'});
export const MAKERS_WORDS={
 sani:word('صَانِعٌ','ṣāniʿ','maker','sani'),warsha:word('وَرْشَةٌ','warsha','workshop','warsha'),adah:word('أَدَاةٌ','adāh','tool','adah'),mitraqa:word('مِطْرَقَةٌ','miṭraqa','hammer','mitraqa'),
 tin:word('طِينٌ','ṭīn','clay','tin'),hadid:word('حَدِيدٌ','ḥadīd','iron','hadid'),khashab:word('خَشَبٌ','khashab','wood','khashab'),miqbad:word('مِقْبَضٌ','miqbaḍ','handle','miqbad'),
 mismar:word('مِسْمَارٌ','mismār','nail','mismar'),shaqq:word('شَقٌّ','shaqq','crack','shaqq'),thuqb:word('ثُقْبٌ','thuqb','hole','thuqb'),ruqaa:word('رُقْعَةٌ','ruqʿa','patch','ruqaa'),
 islah:word('إِصْلَاحٌ','iṣlāḥ','repair','islah'),qita:word('قِطْعَةٌ','qiṭʿa','piece','qita'),maksur:word('مَكْسُورٌ','maksūr','broken','maksur'),madda:word('مَادَّةٌ','mādda','material','madda'),
};
export const MAKERS_STUDY={
 makerscourt:{title:'The repair queue',words:['sani','islah','qita','maksur']},
 craftlane:{title:'Tools and materials',words:['warsha','adah','madda','khashab']},
 makerspottery:{title:'A handle for the practice jar',words:['tin','miqbad','shaqq','jarra']},
 makersmetal:{title:'A fitting for the practice box',words:['hadid','mismar','mitraqa']},
 makerstextiles:{title:'A patch for the cloth',words:['qumash','thuqb','ruqaa','ibra','khayt']},
 makershome:{title:'Your material sample',words:['tin','qumash','qita','madda']},
};
export const MAKERS_DISTRICT={words:[...Object.keys(MAKERS_WORDS),'ibra','khayt','qumash','jarra'],strong:.97};
