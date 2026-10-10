import {NATIVE_WORDS} from './roadCurriculum.js';
import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {FOCUS_JOURNEYS_PATHS,FOCUS_JOURNEYS_LINES} from './focusJourneysContent.js';
export const FOCUS_JOURNEYS_WORDS=Object.fromEntries([...new Set(Object.values(FOCUS_JOURNEYS_PATHS).flatMap(p=>p.words))].map(id=>{if(!NATIVE_WORDS[id])throw Error('Unknown canonical reuse '+id);return[id,NATIVE_WORDS[id]];}));
export function focusJourneysTaught(o,path){return FOCUS_JOURNEYS_PATHS[path].words.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);}
export function focusJourneysCanWrite(o,leaf,c,demo=false){return Boolean(c?.turns[leaf.turn]?.familiarWrite&&(demo||['reader','letters'].includes(o.profile)&&FOCUS_JOURNEYS_PATHS[c.path].words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)&&c.turns[leaf.turn].choices.every(id=>leaf.practised.includes(id))));}
export function focusJourneysWritten(c,turn,text){return typeof text==='string'&&text.length<=500?c?.turns[turn]?.choices.find(id=>normalizeModelReply(FOCUS_JOURNEYS_LINES[id].ar)===normalizeModelReply(text))||null:null;}
// Work attempts never set campaign strength, FSRS, trial/page facts or speaking competence.
