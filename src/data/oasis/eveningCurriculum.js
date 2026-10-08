const word=(ar,tr,en,id)=>({ar,tr,en,icon:'evening-'+id,source:'inspected local Kaikki canonical noun/adjective and selected sense; docs/complete-game/evening-market.md',review:'pending-native-review'});
export const EVENING_WORDS={
 mawid:word('مَوْعِدٌ','mawʿid','appointment','mawid'),liqa:word('لِقَاءٌ','liqāʾ','meeting','liqa'),duyuf:word('ضُيُوفٌ','ḍuyūf','guests','duyuf'),maqad:word('مَقْعَدٌ','maqʿad','seat','maqad'),
 qahwa:word('قَهْوَةٌ','qahwa','coffee','qahwa'),fanus:word('فَانُوسٌ','fānūs','lantern','fanus'),hadi:word('هَادِئٌ','hādiʾ','quiet','hadi'),sakhib:word('صَاخِبٌ','ṣākhib','noisy','sakhib'),
 wasi:word('وَاسِعٌ','wāsiʿ','spacious','wasi'),dayyiq:word('ضَيِّقٌ','ḍayyiq','narrow','dayyiq'),farigh:word('فَارِغٌ','fārigh','empty','farigh'),mashghul:word('مَشْغُولٌ','mashghūl','occupied','mashghul'),
 munasib:word('مُنَاسِبٌ','munāsib','suitable','munasib'),saha:word('سَاحَةٌ','sāḥa','courtyard','saha'),qaa:word('قَاعَةٌ','qāʿa','hall','qaa'),hudu:word('هُدُوءٌ','hudūʾ','calm','hudu'),
};
export const EVENING_DISTRICT={words:[...Object.keys(EVENING_WORDS),'misbah','dayf','shay','badil'],strong:.97};
export const EVENING_STUDY={
 eveningsquare:{title:'Meeting plans',words:['mawid','liqa','duyuf','dayf']},
 lanternlane:{title:'Lantern Lane',words:['fanus','misbah','badil','munasib']},
 coffeeroom:{title:'The occupied coffee room',words:['qahwa','shay','maqad','mashghul']},
 storyroom:{title:'The quiet hall',words:['qaa','hadi','farigh','hudu']},
 inncourt:{title:'Space for the later group',words:['saha','wasi','dayyiq','sakhib']},
 guestroom:{title:'Your meeting note',words:['mawid','liqa','hadi','hudu']},
};
