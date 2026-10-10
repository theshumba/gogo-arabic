const source='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word=(ar,tr,en,lemma,line,sense)=>({ar,tr,en,lemma,source:`${source}:${line}`,sense,icon:'journal',review:'pending-native-review',attribution:'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss'});
// Optional destination budget. Never merged into a campaign trial or unique-word requirement.
export const TIMBUKTU_WORDS={
 riwaya:word('رِوَايَةٌ','riwāya','narration','رواية',898,'narration'),
 munaqasha:word('مُنَاقَشَةٌ','munāqaša','discussion','مناقشة',2900,'argument, controversy, dispute, debate, discussion'),
 muqarana:word('مُقَارَنَةٌ','muqārana','comparison','مقارنة',64752,'comparison'),
 waqfa:word('وَقْفَةٌ','waqfa','a stop','وقفة',77673,'stand, stop'),
};
export const TIMBUKTU_LEXICON_SHA256='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549';
export const TIMBUKTU_TALK_WORDS={invitation:['munaqasha','num_3','majlis'],folio:['sahib','nuskha','waqfa'],compare:['muqarana','rawi','qawl'],clarification:['tawdih','tasheeh','riwaya'],circle:['majlis','rawi','waqfa']};
