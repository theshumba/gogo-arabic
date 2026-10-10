import {normalizeModelReply} from '../opening/modelReply.js';
import {FORTRESS_OF_MEMORY_TALK_WORDS} from './fortressOfMemoryCurriculum.js';
import {FORTRESS_OF_MEMORY_LINES,fortressOfMemoryTurn} from './fortressOfMemory.js';
export const fortressOfMemoryProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const fortressOfMemoryModality=(o,id)=>o?.words?.[id]?.primary||(fortressOfMemoryProfile(o)==='beginner'?'listen':'read');
export const fortressOfMemoryWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[fortressOfMemoryModality(o,id)]?.taughtAt);
export const fortressOfMemoryNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[fortressOfMemoryModality(o,id)]?.taughtAt)||null;
export const fortressOfMemoryCanWrite=(o,s,demo=false)=>Boolean(fortressOfMemoryProfile(o)!=='beginner'&&fortressOfMemoryTurn(s)?.familiarWrite&&s.practised.includes(fortressOfMemoryTurn(s).answer)&&(demo===true||(FORTRESS_OF_MEMORY_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const fortressOfMemoryWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?fortressOfMemoryTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(FORTRESS_OF_MEMORY_LINES[id].ar))||null:null;
