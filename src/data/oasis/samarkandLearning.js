import {normalizeModelReply} from '../opening/modelReply.js';
import {SAMARKAND_TALK_WORDS} from './samarkandCurriculum.js';
import {SAMARKAND_LINES,samarkandTurn} from './samarkand.js';
export const samarkandProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const samarkandModality=(o,id)=>o?.words?.[id]?.primary||(samarkandProfile(o)==='beginner'?'listen':'read');
export const samarkandWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[samarkandModality(o,id)]?.taughtAt);
export const samarkandNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[samarkandModality(o,id)]?.taughtAt)||null;
export const samarkandCanWrite=(o,s,demo=false)=>Boolean(samarkandProfile(o)!=='beginner'&&samarkandTurn(s)?.familiarWrite&&s.practised.includes(samarkandTurn(s).answer)&&(demo===true||(SAMARKAND_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const samarkandWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?samarkandTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(SAMARKAND_LINES[id].ar))||null:null;
