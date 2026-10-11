import {WORDS} from '../opening/learning.js';
export const FALCONRY_JOURNEY_WORDS={};
export const FALCONRY_JOURNEY_TALK_WORDS={care:['ulahiz','tartib','maa','tawdih','sual','kitab','sijill','bab']};
export const FALCONRY_JOURNEY_CANONICAL=Object.fromEntries(FALCONRY_JOURNEY_TALK_WORDS.care.map(id=>{if(!WORDS[id])throw Error('Missing registered canonical form '+id);return [id,{...WORDS[id],canonicalId:id,context:'Optional fictional falconry care sequence; campaign requirement unchanged.'}];}));
export const falconryJourneyTaught=o=>FALCONRY_JOURNEY_TALK_WORDS.care.every(id=>{const w=o?.words?.[id],m=w?.primary||(o?.profile==='beginner'?'listen':'read');return Boolean(w?.taughtAt&&w.modalities?.[m]?.taughtAt);});
export const falconryJourneyCanWrite=(o,s,id)=>o?.profile!=='beginner'&&falconryJourneyTaught(o)&&s.practised.includes(id)&&FALCONRY_JOURNEY_TALK_WORDS.care.every(id=>o.words[id].modalities?.read?.taughtAt);

export const falconryJourneySelectionMode=o=>o?.profile!=='beginner'&&FALCONRY_JOURNEY_TALK_WORDS.care.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)?'selected-read':'selected-listen';
