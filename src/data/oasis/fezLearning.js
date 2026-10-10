import {normalizeModelReply} from '../opening/modelReply.js';
import {FEZ_TALK_WORDS} from './fezCurriculum.js';
import {FEZ_LINES,fezTurn} from './fez.js';
export const fezProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const fezModality=(o,id)=>o?.words?.[id]?.primary||(fezProfile(o)==='beginner'?'listen':'read');
export const fezWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[fezModality(o,id)]?.taughtAt);
export const fezNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[fezModality(o,id)]?.taughtAt)||null;
export const fezCanWrite=(o,s,demo=false)=>Boolean(fezProfile(o)!=='beginner'&&fezTurn(s)?.familiarWrite&&s.practised.includes(fezTurn(s).answer)&&(demo===true||(FEZ_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const fezWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?fezTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(FEZ_LINES[id].ar))||null:null;
