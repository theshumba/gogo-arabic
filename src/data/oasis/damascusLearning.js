import {normalizeModelReply} from '../opening/modelReply.js';
import {DAMASCUS_TALK_WORDS} from './damascusCurriculum.js';
import {DAMASCUS_LINES,damascusTurn} from './damascus.js';
export const damascusProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const damascusModality=(o,id)=>o?.words?.[id]?.primary||(damascusProfile(o)==='beginner'?'listen':'read');
export const damascusWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[damascusModality(o,id)]?.taughtAt);
export const damascusNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[damascusModality(o,id)]?.taughtAt)||null;
export const damascusCanWrite=(o,s,demo=false)=>Boolean(damascusProfile(o)!=='beginner'&&damascusTurn(s)?.familiarWrite&&s.practised.includes(damascusTurn(s).answer)&&(demo===true||(DAMASCUS_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const damascusWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?damascusTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(DAMASCUS_LINES[id].ar))||null:null;
