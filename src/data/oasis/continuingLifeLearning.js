import {CONTINUING_LIFE_TALK_WORDS} from './continuingLifeCurriculum.js';import {CONTINUING_LIFE_LINES,continuingLifeTurn} from './continuingLifeLines.js';import {normalizeModelReply} from '../opening/modelReply.js';
export const continuingLifeProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const continuingLifeTaught=(o,path)=>CONTINUING_LIFE_TALK_WORDS[path].every(id=>{const w=o.words?.[id],m=w?.primary||(continuingLifeProfile(o)==='beginner'?'listen':'read');return w?.taughtAt&&w.modalities?.[m]?.taughtAt;});
export const continuingLifeCanWrite=(o,s,path)=>Boolean(continuingLifeProfile(o)!=='beginner'&&continuingLifeTaught(o,path)&&continuingLifeTurn(s,path)?.familiarWrite&&Object.values(s.paths).some(p=>p.practised.includes(continuingLifeTurn(s,path).answer))&&CONTINUING_LIFE_TALK_WORDS[path].every(id=>o.words?.[id]?.modalities?.read?.taughtAt));
export const continuingLifeWritten=(s,path,text)=>typeof text==='string'&&text.length<=300?continuingLifeTurn(s,path)?.choices.find(id=>normalizeModelReply(CONTINUING_LIFE_LINES[id].ar)===normalizeModelReply(text))||null:null;

export const continuingLifeModality=(o,id)=>o.words?.[id]?.primary||(continuingLifeProfile(o)==='beginner'?'listen':'read');
