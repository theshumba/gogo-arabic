import { WORDS as FIRST_WORDS } from '../../../experiments/five/shared/data.js';
import { SCHOLARS_WORDS } from './scholarsCurriculum.js';
import { normalizeModelReply } from '../opening/modelReply.js';

export const CATALOGUE_LABELS=[{id:'book',word:'kitab',object:'the reading book'},{id:'pen',word:'qalam',object:'the pen and ink'},{id:'gold',word:'dhahab',object:'the gold in the manuscript border'}];
export const CATALOGUE_WORDS=CATALOGUE_LABELS.map((l) => l.word);
export const freshScholars=() => ({introduced:false,stage:'idle',labels:[],supported:[],attempts:[],quranPages:[]});
export const scholarsReady=(opening) => Boolean(opening.facts.soukPassed)&&CATALOGUE_WORDS.every((id) => opening.words[id]?.taughtAt);
export function writtenCatalogue(text) {
  const normalized=normalizeModelReply(text);
  return CATALOGUE_WORDS.find((id) => normalizeModelReply((SCHOLARS_WORDS[id]||FIRST_WORDS[id]).ar)===normalized)||null;
}
export function validateScholars(value) {
  if(value===undefined)return freshScholars();
  const fail=() => {throw new Error('This Scholars’ Quarter record is invalid. Your current game has not changed.');};
  if(!value||typeof value.introduced!=='boolean'||!['idle','checking','ready','reported'].includes(value.stage))fail();
  if(value.stage!=='idle'&&!value.introduced)fail();
  const known=CATALOGUE_LABELS.map((l) => l.id);
  for(const key of ['labels','supported','quranPages']) {
    const allowed=key==='quranPages'?['maa','nakhla','bayt']:known;
    if(!Array.isArray(value[key])||new Set(value[key]).size!==value[key].length||value[key].some((v) => !allowed.includes(v)))fail();
  }
  if(value.stage==='idle'&&value.labels.length||['ready','reported'].includes(value.stage)&&value.labels.length!==3||value.stage==='checking'&&value.labels.length===3)fail();
  if(!Array.isArray(value.attempts)||value.attempts.length>24)fail();
  const tokens=new Set(),attempts=value.attempts.map((a) => {
    const spec=CATALOGUE_LABELS.find((l) => l.id===a?.label);
    if(!spec||!CATALOGUE_WORDS.includes(a.selected)||!['selected','written'].includes(a.mode)||typeof a.supported!=='boolean'||a.correct!==(a.selected===spec.word)||typeof a.token!=='string'||!a.token||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
    tokens.add(a.token);return {label:a.label,selected:a.selected,mode:a.mode,supported:a.supported,correct:a.correct,token:a.token,at:a.at,task:'familiar-word-on-an-object-cued-catalogue'};
  });
  return {introduced:value.introduced,stage:value.stage,labels:[...value.labels],supported:[...value.supported],quranPages:[...value.quranPages],attempts};
}
export function scholarsObjective(map,value) {
  const s=value||freshScholars();
  if(map==='scholarscourtyard')return 'The school door is left of the dome. Ibrahim’s library door is on the right. The eastern path leads to the school garden.';
  if(map==='schoolgarden')return 'Learn the earth word at the globe table. The small house is Ibrahim’s home. Return west to the courtyard.';
  if(map==='kuttab')return 'Samira’s notes teach three, book and pen. The wall board remembers your letter discoveries; the writing desk is beside the door.';
  if(map==='ibrahimlibrary')return s.stage==='reported'?'Ibrahim remembers the repaired catalogue. His verse notebook connects familiar world words to Quran pages.':s.stage==='ready'?'The three catalogue labels are ready. Tell Ibrahim beside the verse table.':'Speak to Ibrahim, then repair the three missing catalogue labels on the southern desks.';
  if(map==='scholarhome')return 'Ibrahim’s home notes remember the library. The water jar and doorway are familiar words.';
  return null;
}
