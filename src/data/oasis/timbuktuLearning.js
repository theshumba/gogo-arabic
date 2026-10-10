import {normalizeModelReply} from '../opening/modelReply.js';
import {TIMBUKTU_TALK_WORDS} from './timbuktuCurriculum.js';
import {TIMBUKTU_LINES,timbuktuTurn} from './timbuktu.js';
export const timbuktuProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const timbuktuModality=(o,id)=>o?.words?.[id]?.primary||(timbuktuProfile(o)==='beginner'?'listen':'read');
export const timbuktuWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[timbuktuModality(o,id)]?.taughtAt);
export const timbuktuNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[timbuktuModality(o,id)]?.taughtAt)||null;
export const timbuktuCanWrite=(o,s,demo=false)=>Boolean(timbuktuProfile(o)!=='beginner'&&timbuktuTurn(s)?.familiarWrite&&s.practised.includes(timbuktuTurn(s).answer)&&(demo===true||(TIMBUKTU_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const timbuktuWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?timbuktuTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(TIMBUKTU_LINES[id].ar))||null:null;
