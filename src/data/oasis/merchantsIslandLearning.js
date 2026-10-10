import {normalizeModelReply} from '../opening/modelReply.js';
import {MERCHANTS_ISLAND_TALK_WORDS} from './merchantsIslandCurriculum.js';
import {MERCHANTS_ISLAND_LINES,merchantsIslandTurn} from './merchantsIsland.js';
export const merchantsIslandProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const merchantsIslandModality=(o,id)=>o?.words?.[id]?.primary||(merchantsIslandProfile(o)==='beginner'?'listen':'read');
export const merchantsIslandWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[merchantsIslandModality(o,id)]?.taughtAt);
export const merchantsIslandNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[merchantsIslandModality(o,id)]?.taughtAt)||null;
export const merchantsIslandCanWrite=(o,s,demo=false)=>Boolean(merchantsIslandProfile(o)!=='beginner'&&merchantsIslandTurn(s)?.familiarWrite&&s.practised.includes(merchantsIslandTurn(s).answer)&&(demo===true||(MERCHANTS_ISLAND_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const merchantsIslandWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?merchantsIslandTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(MERCHANTS_ISLAND_LINES[id].ar))||null:null;
