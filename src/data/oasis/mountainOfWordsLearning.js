import {normalizeModelReply} from '../opening/modelReply.js';
import {MOUNTAIN_OF_WORDS_TALK_WORDS} from './mountainOfWordsCurriculum.js';
import {MOUNTAIN_OF_WORDS_LINES,mountainOfWordsTurn} from './mountainOfWords.js';
export const mountainOfWordsProfile=o=>['beginner','letters','reader'].includes(o?.profile)?o.profile:'beginner';
export const mountainOfWordsModality=(o,id)=>o?.words?.[id]?.primary||(mountainOfWordsProfile(o)==='beginner'?'listen':'read');
export const mountainOfWordsWordsTaught=(o,ids,demo=false)=>demo===true||ids.every(id=>o?.words?.[id]?.taughtAt&&o.words[id].modalities?.[mountainOfWordsModality(o,id)]?.taughtAt);
export const mountainOfWordsNeededWord=(o,ids)=>ids.find(id=>!o?.words?.[id]?.taughtAt||!o.words[id].modalities?.[mountainOfWordsModality(o,id)]?.taughtAt)||null;
export const mountainOfWordsCanWrite=(o,s,demo=false)=>Boolean(mountainOfWordsProfile(o)!=='beginner'&&mountainOfWordsTurn(s)?.familiarWrite&&s.practised.includes(mountainOfWordsTurn(s).answer)&&(demo===true||(MOUNTAIN_OF_WORDS_TALK_WORDS[s.phase]||[]).every(id=>o?.words?.[id]?.modalities?.read?.taughtAt)));
export const mountainOfWordsWrittenReply=(s,text)=>typeof text==='string'&&text.length<=300?mountainOfWordsTurn(s)?.choices.find(id=>normalizeModelReply(text)===normalizeModelReply(MOUNTAIN_OF_WORDS_LINES[id].ar))||null:null;
