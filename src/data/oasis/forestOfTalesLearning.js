import {normalizeModelReply} from '../opening/modelReply.js';
import {FOREST_OF_TALES_TALK_WORDS} from './forestOfTalesCurriculum.js';
import {FOREST_OF_TALES_LINES,forestOfTalesTurn} from './forestOfTales.js';
export const forestOfTalesProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const forestOfTalesModality=(o,id)=>o?.words?.[id]?.primary||(forestOfTalesProfile(o)==='beginner'?'listen':'read');
export const forestOfTalesWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[forestOfTalesModality(o,id)]?.taughtAt);
export const forestOfTalesNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[forestOfTalesModality(o,id)]?.taughtAt)||null;
export const forestOfTalesCanWrite=(o,s,demo=false)=>Boolean(forestOfTalesProfile(o)!=='beginner'&&forestOfTalesTurn(s)?.familiarWrite&&s.practised.includes(forestOfTalesTurn(s).answer)&&(demo===true||(FOREST_OF_TALES_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const forestOfTalesWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?forestOfTalesTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(FOREST_OF_TALES_LINES[id].ar))||null:null;
