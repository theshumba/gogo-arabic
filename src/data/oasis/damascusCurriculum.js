import {COASTAL_BOATYARD_WORDS} from './coastalBoatyardWords.js';
const source='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word=(ar,tr,en,lemma,line,sense)=>({ar,tr,en,lemma,source:`${source}:${line}`,sense,icon:'journal',review:'pending-native-review',attribution:'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss'});
// Only these two new optional nouns. Reused candidate nouns keep their original ID/form/source.
export const DAMASCUS_WORDS={namudhaj:word('نَمُوذَجٌ','namūḏaj','model','نموذج',58031,'model, outline'),irtifaa:word('اِرْتِفَاعٌ','irtifāʕ','height','ارتفاع',3532,'height (of a terrestrial object)')};
export const DAMASCUS_CANDIDATE_REUSES=Object.fromEntries(['itar','qiyas','tul'].map(id=>[id,COASTAL_BOATYARD_WORDS[id]]));
export const DAMASCUS_TALK_WORDS={commission:['namudhaj','sitar','tasmeem'],textile:['qumash','num_2','itar'],frame:['hadid','num_4','qiyas'],correction:['irtifaa','tul','tawdih','tasheeh'],outcome:['namudhaj','tasmeem','num_2']};
export const DAMASCUS_LEXICON_SHA256='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549';
