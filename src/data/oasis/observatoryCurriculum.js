const word=(ar,tr,en,icon,lemma)=>({ar,tr,en,icon:'observatory-'+icon,source:'local Kaikki/Wiktionary Arabic extract, lemma '+lemma+'; lexical check, original gloss and nominative teaching form',review:'pending-native-review'});
export const OBSERVATORY_WORDS={
 najm:word('نَجْمٌ','najm','star','star','نجم'),samaa:word('سَمَاءٌ','samāʾ','sky','sky','سماء'),
 layl:word('لَيْلٌ','layl','night','night','ليل'),nahar:word('نَهَارٌ','nahār','daytime','day','نهار'),
 sabahTime:word('صَبَاحٌ','ṣabāḥ','morning','morning','صباح'),masa:word('مَسَاءٌ','masāʾ','evening','evening','مساء'),
 daw:word('ضَوْءٌ','ḍawʾ','light','light','ضوء'),zalam:word('ظَلَامٌ','ẓalām','darkness','dark','ظلام'),
 sath:word('سَطْحٌ','saṭḥ','roof','roof','سطح'),daraj:word('دَرَجٌ','daraj','stairs','stairs','درج'),
 marsad:word('مَرْصَدٌ','marṣad','observatory','observatory','مرصد'),
 rasm:word('رَسْمٌ','rasm','drawing','drawing','رسم'),mulahaza:word('مُلَاحَظَةٌ','mulāḥaẓa','observation','observation','ملاحظة'),
 sual:word('سُؤَالٌ','suʾāl','question','question','سؤال'),jawab:word('جَوَابٌ','jawāb','answer','answer','جواب'),
};
export const OBSERVATORY_STUDY={
 observatorycourt:{title:'An observatory visit',words:['marsad','samaa','shams','qamar']},
 roofstairs:{title:'Up to the roof',words:['daraj','sath','sabahTime','masa']},
 observationroof:{title:'The recorded sky',words:['najm','sahab','rih','layl']},
 observationrecords:{title:'Careful records',words:['rasm','mulahaza','sual','jawab']},
 instrumentworkshop:{title:'Light and shade',words:['misbah','daw','zalam']},
 readerlodging:{title:'Day and night',words:['nahar','layl']},
};
export const OBSERVATORY_DISTRICT={words:[...new Set(Object.values(OBSERVATORY_STUDY).flatMap(s=>s.words))],strong:.97};
