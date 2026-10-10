import {normalizeModelReply} from '../opening/modelReply.js';
import {STAR_OASIS_TALK_WORDS} from './starOasisCurriculum.js';
import {STAR_OASIS_LINES,starOasisTurn} from './starOasis.js';
export const starOasisProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const starOasisModality=(o,id)=>o?.words?.[id]?.primary||(starOasisProfile(o)==='beginner'?'listen':'read');
export const starOasisWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[starOasisModality(o,id)]?.taughtAt);
export const starOasisNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[starOasisModality(o,id)]?.taughtAt)||null;
export const starOasisCanWrite=(o,s,demo=false)=>Boolean(starOasisProfile(o)!=='beginner'&&starOasisTurn(s)?.familiarWrite&&s.practised.includes(starOasisTurn(s).answer)&&(demo===true||(STAR_OASIS_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const starOasisWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?starOasisTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(STAR_OASIS_LINES[id].ar))||null:null;
