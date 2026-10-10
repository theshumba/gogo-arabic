import {normalizeModelReply} from '../opening/modelReply.js';
import {GRANADA_TALK_WORDS} from './granadaCurriculum.js';
import {GRANADA_LINES,granadaTurn} from './granada.js';
export const granadaProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const granadaModality=(o,id)=>o?.words?.[id]?.primary||(granadaProfile(o)==='beginner'?'listen':'read');
export const granadaWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[granadaModality(o,id)]?.taughtAt);
export const granadaNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[granadaModality(o,id)]?.taughtAt)||null;
export const granadaCanWrite=(o,s,demo=false)=>Boolean(granadaProfile(o)!=='beginner'&&granadaTurn(s)?.familiarWrite&&s.practised.includes(granadaTurn(s).answer)&&(demo===true||(GRANADA_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const granadaWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?granadaTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(GRANADA_LINES[id].ar))||null:null;
