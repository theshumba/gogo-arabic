const source='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word=(ar,tr,en,lemma,line,sense)=>({ar,tr,en,lemma,source:source+':'+line,sense,icon:'journal',review:'pending-qualified-native-review',attribution:'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss'});
export const GRANADA_WORDS={majra:word('مَجْرًى','majrā','channel','مجرى',59902,'gutter, channel, canalization'),muwazana:word('مُوَازَنَةٌ','muwāzana','balancing','موازنة',72472,'balancing, equilibrium')};
export const GRANADA_CANDIDATE_REUSES={};
export const GRANADA_TALK_WORDS={invitation:['maa','hadiqa','khutta'],west:['majra','yasar','hissa'],east:['qanaa','yamin','taqsim'],mediate:['muwazana','ittifaq','num_3','num_6'],outcome:['natija','fath','khutta']};
export const GRANADA_LEXICON_SHA256='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549';
