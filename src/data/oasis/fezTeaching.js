import {FEZ_WORDS} from './fezCurriculum.js';
export const FEZ_CONTEXTS={dafira:{map:'fezworkshop',context:'Three prepared cloth pieces become one supported practice braid in the original fictional lesson.',icon:'fez-word-dafira'},istiraha:{map:'fezgarden',context:'The negotiated pause actually occurs between the two work rounds, before the other braid is made.',icon:'fez-word-istiraha'}};
export const FEZ_WORD_ART=Object.fromEntries(Object.keys(FEZ_WORDS).map(id=>['fez-word-'+id,{w:32,h:24,original:'scripts/fez-native-study.py',review:'pending-owner-native-review'}]));
export function fezTeachingDefinition(id,word=FEZ_WORDS[id]){const canonical=FEZ_WORDS[id];if(!canonical||!word||!Object.keys(canonical).every(k=>canonical[k]===word[k]))return null;return {...word,icon:FEZ_CONTEXTS[id].icon,teachingContext:FEZ_CONTEXTS[id].context};}
export const fezCandidateContext=()=>null;
