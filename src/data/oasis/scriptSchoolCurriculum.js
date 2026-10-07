const word=(ar,tr,en,icon,lemma)=>({ar,tr,en,icon:'script-'+icon,source:'local Kaikki/Wiktionary Arabic extract, lemma '+lemma+'; lexical check, original gloss and nominative teaching form',review:'pending-native-review'});
export const SCRIPT_WORDS={
 tawil:word('طَوِيلٌ','ṭawīl','long','long','طويل'),
 qasir:word('قَصِيرٌ','qaṣīr','short','short','قصير'),
 jamil:word('جَمِيلٌ','jamīl','beautiful','beautiful','جميل'),
 nazif:word('نَظِيفٌ','naẓīf','clean','clean','نظيف'),
 wasikh:word('وَسِخٌ','wasikh','dirty','dirty','وسخ'),
 wadih:word('وَاضِحٌ','wāḍiḥ','clear','clear','واضح'),
 sahl:word('سَهْلٌ','sahl','easy','easy','سهل'),
 saab:word('صَعْبٌ','ṣaʿb','difficult','difficult','صعب'),
 daftar:word('دَفْتَرٌ','daftar','notebook','notebook','دفتر'),
 lawha:word('لَوْحَةٌ','lawḥa','board','board','لوحة'),
 mimha:word('مِمْحَاةٌ','mimḥāh','eraser','eraser','ممحاة'),
 tabashir:word('طَبَاشِيرُ','ṭabāshīr','chalk sticks','chalk','طباشير'),
 satr:word('سَطْرٌ','saṭr','line of writing','line','سطر'),
 nuqta:word('نُقْطَةٌ','nuqṭa','dot','dot','نقطة'),
 shakl:word('شَكْلٌ','shakl','shape','shape','شكل'),
 dars:word('دَرْسٌ','dars','lesson','lesson','درس'),
};
export const SCRIPT_STUDY={
 scriptcourt:{title:'Tasnim’s school words',words:['dars','lawha','tabashir','mimha']},
 practicegarden:{title:'Describe the practice objects',words:['kabir','saghir','nazif','wasikh']},
 scriptclass:{title:'Salim’s desk words',words:['daftar','jadid','qadim','tawil','qasir']},
 vowelroom:{title:'Read the marks carefully',words:['satr','nuqta','shakl']},
 letterworkshop:{title:'Najwa’s careful writing',words:['wadih','jamil']},
 scripthome:{title:'Choose a practice lesson',words:['sahl','saab','dars']},
};
export const SCRIPT_DISTRICT={words:[...new Set(Object.values(SCRIPT_STUDY).flatMap(s=>s.words))],strong:.97};
