const word=(ar,tr,en,icon,lemma)=>({ar,tr,en,icon:'archives-'+icon,source:'local Kaikki/Wiktionary Arabic extract, lemma '+lemma+'; original teaching form and gloss; docs/complete-game/library-archives.md',review:'pending-native-review'});
export const ARCHIVES_WORDS={
 masdar:word('مَصْدَرٌ','maṣdar','source','source','مصدر'),dalil:word('دَلِيلٌ','dalīl','evidence','evidence','دليل'),
 wathiqa:word('وَثِيقَةٌ','wathīqa','document','document','وثيقة'),sijill:word('سِجِلٌّ','sijill','register','register','سجل'),
 tarikh:word('تَارِيخٌ','tārīkh','date','date','تاريخ'),khabar:word('خَبَرٌ','khabar','report','report','خبر'),
 asl:word('أَصْلٌ','aṣl','original','original','أصل'),khatm:word('خَتْمٌ','khatm','seal','seal','ختم'),
 tawqi:word('تَوْقِيعٌ','tawqīʿ','signature','signature','توقيع'),hifz:word('حِفْظٌ','ḥifẓ','preservation','preservation','حفظ'),
 sunduq:word('صُنْدُوقٌ','ṣundūq','box','box','صندوق'),haqiqa:word('حَقِيقَةٌ','ḥaqīqa','fact','fact','حقيقة'),
 sahih:word('صَحِيحٌ','ṣaḥīḥ','correct','correct','صحيح'),khata:word('خَطَأٌ','khaṭaʾ','error','error','خطأ'),
 kamil:word('كَامِلٌ','kāmil','complete','complete','كامل'),naqis:word('نَاقِصٌ','nāqiṣ','incomplete','incomplete','ناقص'),
 ams:word('أَمْسِ','amsi','yesterday','yesterday','أمس'),yawm:word('يَوْمٌ','yawm','day','day','يوم'),
 qabl:word('قَبْلَ','qabla','before','before','قبل'),baad:word('بَعْدَ','baʿda','after','after','بعد'),
};
export const ARCHIVES_STUDY={
 archivegate:{title:'Records at the gate',words:['wathiqa','sijill','masdar','khabar']},
 archivegallery:{title:'Checking an account',words:['dalil','haqiqa','sahih','khata']},
 archivesource:{title:'Original marks',words:['asl','tarikh','khatm','tawqi']},
 archiveconservation:{title:'Keeping a complete record',words:['hifz','sunduq','kamil','naqis']},
 archivestudy:{title:'Reading the dates',words:['ams','yawm']},
 librarymarketroad:{title:'Putting the sequence in order',words:['qabl','baad']},
};
export const ARCHIVES_REGIONAL_STUDY={
 archivegallery:{title:'The visitor in the account',words:['ism','dayf']},
 archivesource:{title:'The house and water record',words:['bayt','bir']},
 librarymarketroad:{title:'The onward road',words:['tariq','suq']},
};
export const ARCHIVES_DISTRICT={words:Object.keys(ARCHIVES_WORDS),strong:.97};
