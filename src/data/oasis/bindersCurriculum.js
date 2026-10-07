const checked=(ar,tr,en,icon,lemma)=>({ar,tr,en,icon,source:lemma?'local Kaikki/Wiktionary Arabic extract, lemma '+lemma+'; lexical check, original gloss and nominative teaching form':'original fusha teaching term; qualified review pending',review:'pending-native-review'});
export const BINDERS_WORDS={
 safha:checked('صَفْحَةٌ','ṣafḥa','page','binder-page','صفحة'),
 ghilaf:checked('غِلَافٌ','ghilāf','cover','binder-cover','غلاف'),
 ibra:checked('إِبْرَةٌ','ibra','needle','binder-needle','إبرة'),
 maqass:checked('مِقَصٌّ','miqaṣṣ','scissors','binder-scissors','مقص'),
 samgh:checked('صَمْغٌ','ṣamgh','glue','binder-glue','صمغ'),
 hibr:checked('حِبْرٌ','ḥibr','ink','binder-ink','حبر'),
 fursha:checked('فُرْشَاةٌ','furshāh','brush','binder-brush','فرشاة'),
 jild:checked('جِلْدٌ','jild','leather','binder-leather','جلد'),
 mikbas:checked('مِكْبَسٌ','mikbas','press','binder-press'),
 mistara:checked('مِسْطَرَةٌ','misṭara','ruler','binder-ruler','مسطرة'),
 mumazzaq:checked('مُمَزَّقٌ','mumazzaq','torn','binder-torn','ممزق'),
 jaaf:checked('جَافٌّ','jāff','dry','binder-dry','جاف'),
 mubtall:checked('مُبْتَلٌّ','mubtall','wet','binder-wet','مبتل'),
 jumal:checked('جُمَلٌ','jumal','sentences','binder-sentences','جمل'),
 alam:checked('عَلَمٌ','ʿalam','flag','binder-flag','علم'),
 ilm:checked('عِلْمٌ','ʿilm','knowledge','binder-knowledge','علم'),
 saff:checked('صَفٌّ','ṣaff','row','binder-row','صف'),
 tartib:checked('تَرْتِيبٌ','tartīb','order, arrangement','binder-order','ترتيب'),
 tajlid:checked('تَجْلِيدٌ','tajlīd','bookbinding','binder-binding'),
};
export const BINDERS_STUDY={
 binderyard:{title:'The binder’s working words',words:['safha','ghilaf','tajlid','mumazzaq']},
 paperlane:{title:'Words on the paper lane',words:['jumal','alam','ilm','saff']},
 bindingworkshop:{title:'Words at the binding bench',words:['mikbas','khayt','ibra','tartib']},
 paperstore:{title:'Nasma’s material words',words:['jild','samgh','mistara','maqass']},
 dryingroom:{title:'Muna’s drying-room words',words:['jaaf','mubtall','fursha']},
 binderhome:{title:'Salwa’s writing-table words',words:['hibr','safha','ghilaf']},
};
export const BINDERS_DISTRICT={words:[...new Set(Object.values(BINDERS_STUDY).flatMap(s=>s.words))],strong:.97};
