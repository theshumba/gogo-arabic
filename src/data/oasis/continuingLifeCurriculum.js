import {WORDS} from '../opening/learning.js';
export const CONTINUING_LIFE_WORDS={};export const CONTINUING_LIFE_CANDIDATE_REUSES={};
export const CONTINUING_LIFE_TALK_WORDS={home:['bayt','kursi','tawila','tartib'],visit:['kitab','sual','tawdih'],ramadan:['bayt','maa','tawila'],eid:['bayt','sijill','sual']};
export const CONTINUING_LIFE_CANONICAL=Object.fromEntries([...new Set(Object.values(CONTINUING_LIFE_TALK_WORDS).flat())].map(id=>{if(!WORDS[id]?.ar)throw Error('Missing exact familiar form '+id);return[id,WORDS[id]];}));
