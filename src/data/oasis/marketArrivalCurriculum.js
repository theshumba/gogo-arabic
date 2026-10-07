const word=(ar,tr,en,icon,lemma)=>({ar,tr,en,icon:'market-'+icon,source:'local Kaikki/Wiktionary Arabic extract, lemma '+lemma+'; original teaching form and gloss; docs/complete-game/caravan-market.md',review:'pending-native-review'});
export const MARKET_ARRIVAL_WORDS={
 talab:word('طَلَبٌ','ṭalab','request','request','طلب'),tard:word('طَرْدٌ','ṭard','parcel','parcel','طرد'),
 mizan:word('مِيزَانٌ','mīzān','scales','scales','ميزان'),wazn:word('وَزْنٌ','wazn','weight','weight','وزن'),
 tajir:word('تَاجِرٌ','tājir','trader','trader','تاجر'),zabun:word('زَبُونٌ','zabūn','customer','customer','زبون'),
 mustalim:word('مُسْتَلِمٌ','mustalim','recipient','recipient','مستلم'),mustawda:word('مُسْتَوْدَعٌ','mustawdaʿ','warehouse','warehouse','مستودع'),
 taslim:word('تَسْلِيمٌ','taslīm','delivery','delivery','تسليم'),kam:word('كَمْ','kam','how many?','how-many','كم'),
};
export const MARKET_ARRIVAL_STUDY={
 marketarrival:{title:'Requests at the arrival yard',words:['talab','tard','taslim','num_1']},
 marketcartroad:{title:'Who receives the parcels?',words:['mustalim','num_2','num_3']},
 marketweighhouse:{title:'Checking a consignment',words:['mizan','wazn','kam','num_4']},
 marketorderdesk:{title:'People at the order desk',words:['tajir','zabun','num_5','num_6']},
 marketcaravanserai:{title:'A host’s delivery',words:['num_7','num_8']},
 markettraderhome:{title:'The trader’s store',words:['mustawda','num_9','num_10']},
};
export const MARKET_ARRIVAL_DISTRICT={words:[...Object.keys(MARKET_ARRIVAL_WORDS),...Array.from({length:10},(_,i)=>'num_'+(i+1))],strong:.97};
