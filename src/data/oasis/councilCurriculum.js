const word=(ar,tr,en,id,lemma)=>({ar,tr,en,icon:'council-'+id,source:'inspected local Kaikki canonical noun/adverb and selected sense, lemma '+lemma+'; docs/complete-game/trade-council.md',review:'pending-native-review'});
export const COUNCIL_WORDS={
 ittifaq:word('اِتِّفَاقٌ','ittifāq','agreement','ittifaq','اتفاق'),
 shart:word('شَرْطٌ','sharṭ','condition','shart','شرط'),
 ardOffer:word('عَرْضٌ','ʿarḍ','offer','ardOffer','عرض'),
 qubul:word('قَبُولٌ','qabūl','acceptance','qubul','قبول'),
 rafd:word('رَفْضٌ','rafḍ','refusal','rafd','رفض'),
 naql:word('نَقْلٌ','naql','transport','naql','نقل'),
 humula:word('حُمُولَةٌ','ḥumūla','cargo','humula','حمولة'),
 araba:word('عَرَبَةٌ','ʿaraba','cart','araba','عربة'),
 waqt:word('وَقْتٌ','waqt','time','waqt','وقت'),
 ghadan:word('غَدًا','ghadan','tomorrow','ghadan','غدا'),
 masafa:word('مَسَافَةٌ','masāfa','distance','masafa','مسافة'),
 miqdar:word('مِقْدَارٌ','miqdār','amount','miqdar','مقدار'),
 muwafaqa:word('مُوَافَقَةٌ','muwāfaqa','approval','muwafaqa','موافقة'),
 sharik:word('شَرِيكٌ','sharīk','business partner','sharik','شريك'),
};
export const COUNCIL_DISTRICT={words:[...Object.keys(COUNCIL_WORDS),'tawqi','tarikh','wathiqa','yawm','num_2','num_4'],strong:.97};
export const COUNCIL_STUDY={
 councilcourt:{title:'Two parties, one agreement',words:['ittifaq','sharik','qubul','rafd']},
 traderoad:{title:'The carrier’s conditions',words:['naql','araba','humula','masafa']},
 councilroom:{title:'Proposals and consent',words:['ardOffer','shart','muwafaqa','miqdar']},
 contractroom:{title:'A complete written record',words:['wathiqa','tawqi','tarikh','yawm']},
 warehouse:{title:'The load and its amount',words:['humula','miqdar','num_2','num_4']},
 farmlandroad:{title:'Remembering the agreed time',words:['waqt','ghadan','yawm','tarikh']},
};
// Reused definitions outside the six district banks, taught here before the regional challenge.
export const COUNCIL_REGIONAL_STUDY={
 councilcourt:{title:'Who agrees?',words:['ism','qalam']},
 contractroom:{title:'The dated delivery record',words:['daftar','sabahTime','masa']},
 farmlandroad:{title:'The onward road',words:['tariq']},
};
