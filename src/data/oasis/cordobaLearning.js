import {normalizeModelReply} from '../opening/modelReply.js';
import {CORDOBA_TALK_WORDS} from './cordobaCurriculum.js';
import {CORDOBA_LINES,cordobaTurn} from './cordoba.js';
export const cordobaProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const cordobaModality=(o,id)=>o?.words?.[id]?.primary||(cordobaProfile(o)==='beginner'?'listen':'read');
export const cordobaWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[cordobaModality(o,id)]?.taughtAt);
export const cordobaNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[cordobaModality(o,id)]?.taughtAt)||null;
export const cordobaCanWrite=(o,s,demo=false)=>Boolean(cordobaProfile(o)!=='beginner'&&cordobaTurn(s)?.familiarWrite&&s.practised.includes(cordobaTurn(s).answer)&&(demo===true||(CORDOBA_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const cordobaWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?cordobaTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(CORDOBA_LINES[id].ar))||null:null;
