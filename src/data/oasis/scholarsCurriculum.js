import { RECORD_LINES } from './townRecords.js';
const review = 'pending-native-review';
const path = (i) => `docs/learning-journey/letter-path.json:steps[${i}]`;
const word = (ar,tr,en,icon,source) => ({ar,tr,en,icon,source,review});
export const SCHOLARS_WORDS = {
  dhahab:word('ذَهَبٌ','dhahab','gold','scholars-gold',path(25)),
  tariq:word('طَرِيقٌ','ṭarīq','road','scholars-road',path(26)),
  zill:word('ظِلٌّ','ẓill','shade','scholars-shade',path(27)),
  ard:word('أَرْضٌ','arḍ','earth, land','scholars-globe',path(28)),
  qalam:word('قَلَمٌ','qalam','pen','scholars-pen','src/data/vocabulary.json#new_1.exampleSentence'),
  masjid:word('مَسْجِدٌ','masjid','mosque','scholars-mosque','src/data/vocabulary.json#old_1.exampleSentence'),
  madrasa:word('مَدْرَسَةٌ','madrasa','school','scholars-house-small','src/data/vocabulary.json#near_1.exampleSentence; authored nominative teaching form'),
  maktaba:word('مَكْتَبَةٌ','maktaba','library','scholars-house-2story-a','src/data/vocabulary.json#work_1.exampleSentence; authored nominative teaching form'),
  ism:word('اِسْمٌ','ism','name','scholars-name','src/data/vocabulary.json#what_is_your_name_1; authored nominative teaching form'),
  waraqa:word('وَرَقَةٌ','waraqa','sheet of paper','scholars-paper','authored nominative noun; qualified review pending'),
  ghazal:word('غَزَالٌ','ghazāl','gazelle','scholars-gazelle',path(29)),
};
export const SCHOLARS_LETTERS = [
  ['ث','thāʾ','l_tha','num_3','ت','Three dots above. ت has two.'],
  ['ذ','dhāl','l_dhal','dhahab','د','One dot above the angled letter. د has none.'],
  ['ط','ṭāʾ','l_ttaa','tariq','ظ','The tall stroke and broad bowl have no dot.'],
  ['ظ','ẓāʾ','l_zaa','zill','ط','Find the dot above the tall stroke and bowl.'],
  ['ض','ḍād','l_dad','ard','ص','Find the dot above the broad bowl at the end of earth.'],
  ['غ','ghayn','l_ghayn','ghazal','ع','One dot above the curved head. ع has no dot.'],
].map(([letter,name,sound,id,twin,tip],i) => ({letter,name,sound,word:id,twin,tip,source:path(24+i),review}));
export const SCHOLARS_STUDY = {
  scholarscourtyard:{title:'The courtyard words',words:['tariq','zill','maa','masjid','suq']},
  kuttab:{title:'Samira’s school words',words:['num_3','kitab','qalam','madrasa','ism']},
  ibrahimlibrary:{title:'Ibrahim’s library words',words:['dhahab','ard','maktaba','bir','khubz']},
  schoolgarden:{title:'The school garden words',words:['nakhla','ard','ghazal']},
  scholarhome:{title:'A familiar home word',words:['bayt']},
  writingroom:{title:'Words at the record desks',words:['waraqa','taht','qalam','ism']},
};
export const SCHOLARS_DISTRICT = {words:[...new Set(Object.values(SCHOLARS_STUDY).flatMap((s) => s.words))],strong:0.97};
export const SCHOLARS_AUDIO = {...SCHOLARS_WORDS,...RECORD_LINES,...Object.fromEntries([['l_tha','ثَاء'],['l_dhal','ذَال'],['l_ttaa','طَاء'],['l_zaa','ظَاء'],['l_dad','ضَاد'],['l_ghayn','غَيْن']].map(([id,ar]) => [id,{ar,review,source:'authored letter name from the approved Scholars path'}]))};
