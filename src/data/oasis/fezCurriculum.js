const source='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word=(ar,tr,en,lemma,line,sense)=>({ar,tr,en,lemma,source:source+':'+line,sense,icon:'journal',review:'pending-qualified-native-review',attribution:'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss'});
export const FEZ_WORDS={dafira:word('ضَفِيرَةٌ','ḍafīra','braid','ضفيرة',7316,'braid'),istiraha:word('اِسْتِرَاحَةٌ','istirāḥa','pause','استراحة',10479,'pause')};
export const FEZ_CANDIDATE_REUSES={};
export const FEZ_TALK_WORDS={invitation:['dafira','qumash','num_2'],conditions:['istiraha','shart','ittifaq','color_blue','color_yellow'],sequence:['tartib','awwalan','thumma'],explain:['qabl','baad','khutwa'],outcome:['antahi','amalWork','ittifaq']};
export const FEZ_LEXICON_SHA256='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549';
