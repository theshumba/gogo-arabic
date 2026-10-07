const word=(ar,tr,en,icon,lemma)=>({ar,tr,en,icon:'catalogue-'+icon,source:'local Kaikki/Wiktionary Arabic extract, lemma '+lemma+'; lexical check, original gloss and nominative teaching form',review:'pending-native-review'});
export const CATALOGUE_WORDS={
 dhalika:word('ذٰلِكَ','dhālika','that (masculine)','far','ذلك'),
 tilka:word('تِلْكَ','tilka','that (feminine)','far-card','تلك'),
 fihris:word('فِهْرِسٌ','fihris','catalogue, index','index','فهرس'),
 unwan:word('عُنْوَانٌ','ʿunwān','title','title','عنوان'),
 muallif:word('مُؤَلِّفٌ','muʾallif','author','author','مؤلف'),
 qari:word('قَارِئٌ','qāriʾ','reader','reader','قارئ'),
 nuskha:word('نُسْخَةٌ','nuskha','copy','copy','نسخة'),
 mujallad:word('مُجَلَّدٌ','mujallad','volume','volume','مجلد'),
 majalla:word('مَجَلَّةٌ','majalla','magazine','magazine','مجلة'),
 qissa:word('قِصَّةٌ','qiṣṣa','story','story','قصة'),
 mujam:word('مُعْجَمٌ','muʿjam','dictionary','dictionary','معجم'),
 mawdu:word('مَوْضُوعٌ','mawḍūʿ','topic','topic','موضوع'),
 wasf:word('وَصْفٌ','waṣf','description','description','وصف'),
 raqam:word('رَقْمٌ','raqm','number','number','رقم'),
 ishara:word('إِشَارَةٌ','ishāra','sign, signal','sign','إشارة'),
 qaima:word('قَائِمَةٌ','qāʾima','list','list','قائمة'),
 bitaqa:word('بِطَاقَةٌ','biṭāqa','card','card','بطاقة'),
 juz:word('جُزْءٌ','juzʾ','part','part','جزء'),
};
export const CATALOGUE_STUDY={
 cataloguehall:{title:'Dima’s catalogue words',words:['fihris','qaima','qari','wasf']},
 shelfcrossing:{title:'Words between the shelves',words:['hadha','hadhihi','dhalika','tilka']},
 indexroom:{title:'Words on the index cards',words:['unwan','muallif','mawdu','raqam']},
 copydesk:{title:'Words at the copy desk',words:['nuskha','mujallad','bitaqa','juz']},
 quietstudy:{title:'The readers’ words',words:['mujam','qissa','majalla']},
 cataloguerhome:{title:'Dima’s reading-list words',words:['ishara','qaima','qissa']},
};
export const CATALOGUE_DISTRICT={words:[...new Set(Object.values(CATALOGUE_STUDY).flatMap(s=>s.words))],strong:.97};
