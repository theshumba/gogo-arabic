import {normalizeModelReply} from '../opening/modelReply.js';
import {DESERT_OF_SILENCE_TALK_WORDS} from './desertOfSilenceCurriculum.js';
import {DESERT_OF_SILENCE_LINES,desertOfSilenceTurn} from './desertOfSilence.js';
export const desertOfSilenceProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const desertOfSilenceModality=(o,id)=>o?.words?.[id]?.primary||(desertOfSilenceProfile(o)==='beginner'?'listen':'read');
export const desertOfSilenceWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[desertOfSilenceModality(o,id)]?.taughtAt);
export const desertOfSilenceNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[desertOfSilenceModality(o,id)]?.taughtAt)||null;
export const desertOfSilenceCanWrite=(o,s,demo=false)=>Boolean(desertOfSilenceProfile(o)!=='beginner'&&desertOfSilenceTurn(s)?.familiarWrite&&s.practised.includes(desertOfSilenceTurn(s).answer)&&(demo===true||(DESERT_OF_SILENCE_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const desertOfSilenceWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?desertOfSilenceTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(DESERT_OF_SILENCE_LINES[id].ar))||null:null;
