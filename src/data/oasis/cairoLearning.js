import {normalizeModelReply} from '../opening/modelReply.js';
import {CAIRO_TALK_WORDS} from './cairoCurriculum.js';
import {CAIRO_LINES,cairoTurn} from './cairo.js';
export const cairoProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const cairoModality=(o,id)=>o?.words?.[id]?.primary||(cairoProfile(o)==='beginner'?'listen':'read');
export const cairoWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[cairoModality(o,id)]?.taughtAt);
export const cairoNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[cairoModality(o,id)]?.taughtAt)||null;
export const cairoCanWrite=(o,s,demo=false)=>Boolean(cairoProfile(o)!=='beginner'&&cairoTurn(s)?.familiarWrite&&s.practised.includes(cairoTurn(s).answer)&&(demo===true||(CAIRO_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const cairoWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?cairoTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(CAIRO_LINES[id].ar))||null:null;
