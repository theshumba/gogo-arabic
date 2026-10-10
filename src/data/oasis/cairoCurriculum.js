import {COASTAL_TRAVEL_WORDS} from './coastalTravelWords.js';
const source='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word=(ar,tr,en,lemma,line,sense)=>({ar,tr,en,lemma,source:`${source}:${line}`,sense,icon:'journal',review:'pending-native-review',attribution:'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss'});
export const CAIRO_WORDS={iltibas:word('اِلْتِبَاسٌ','iltibās','ambiguity','التباس',68867,'ambiguity'),diqqa:word('دِقَّةٌ','diqqa','precision','دقة',58744,'accuracy, precision')};
export const CAIRO_CANDIDATE_REUSES={istifsar:COASTAL_TRAVEL_WORDS.istifsar};
export const CAIRO_TALK_WORDS={request:['iltibas','talab','sijill'],catalogue:['istifsar','wasf','fihris'],person:['ism','tawdih','sual'],date:['tarikh','diqqa','yawm'],copy:['nuskha','tasheeh','jawab']};
export const CAIRO_LEXICON_SHA256='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549';
