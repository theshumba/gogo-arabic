const source='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word=(ar,tr,en,lemma,line,sense)=>({ar,tr,en,lemma,source:source+':'+line,sense,icon:'journal',review:'pending-qualified-native-review',attribution:'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss'});
export const SAMARKAND_WORDS={fardiya:word('فَرْضِيَّةٌ','farḍiyya','hypothesis','فرضية',68068,'hypothesis'),istintaj:word('اِسْتِنْتَاجٌ','istintāj','conclusion','استنتاج',66301,'conclusion')};
export const SAMARKAND_CANDIDATE_REUSES={};
export const SAMARKAND_TALK_WORDS={invitation:['mulahaza','num_3'],conditions:['alama','dalil','rasd','yasar','yamin'],sequence:['sijill','natija','tasheeh'],explain:['fardiya','istintaj','ihtimal'],outcome:['natija','dalil','rasd']};
export const SAMARKAND_LEXICON_SHA256='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549';
