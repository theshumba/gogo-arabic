import { WORDS as FIRST_WORDS } from '../../../experiments/five/shared/data.js';
import { SCHOLARS_WORDS } from './scholarsCurriculum.js';
import { normalizeModelReply } from '../opening/modelReply.js';
import { freshTownRecords,validateTownRecords } from './townRecords.js';
import { TOWN_RECORDS } from './townRecords.js';

export const CATALOGUE_LABELS=[{id:'book',word:'kitab',object:'the reading book'},{id:'pen',word:'qalam',object:'the pen and ink'},{id:'gold',word:'dhahab',object:'the gold in the manuscript border'}];
export const CATALOGUE_WORDS=CATALOGUE_LABELS.map((l) => l.word);
export const freshScholars=() => ({introduced:false,stage:'idle',labels:[],supported:[],attempts:[],quranPages:[],townRecords:freshTownRecords()});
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
  return {introduced:value.introduced,stage:value.stage,labels:[...value.labels],supported:[...value.supported],quranPages:[...value.quranPages],attempts,townRecords:validateTownRecords(value.townRecords)};
}
export function scholarsObjective(map,value) {
  const s=value||freshScholars();
  const r=s.townRecords||freshTownRecords(),site=TOWN_RECORDS.find((p) => p.map===map);
  if(r.phase==='ready'&&['writingroom','ibrahimlibrary','scholarscourtyard','kuttab'].includes(map))return 'The three place records are written. Tell Ibrahim downstairs in his library.';
  if(r.phase==='searching'&&site&&!r.observed.includes(site.id))return `Read the small town-record note beside ${site.place}, then return to the writing-room desk.`;
  if(r.phase==='searching'&&['scholarscourtyard','ibrahimlibrary'].includes(map))return r.observed.length===3?'All three places have been observed. Use the southeastern library stairs and write their place words.':'The town records need the Palm Village well, the Souk bread display and the school desks. The southern lane returns to the Souk; its western lane returns to the Groves and village.';
  if(map==='scholarscourtyard')return 'The school door is left of the dome. Ibrahim’s library door is on the right. The middle eastern path leads to the school garden. The far eastern lane reaches Caravan Road after Ibrahim’s trial.';
  if(map==='schoolgarden')return 'The gazelle stands beside the low plants south of the garden path. Learn earth at the globe table. The small house is Ibrahim’s home.';
  if(map==='kuttab')return s.townRecords?.phase==='talking'?'Continue the paper request with Samira.':'Samira teaches beside the board. Ask her for paper for the town records, or revisit the school words.';
  if(map==='writingroom')return s.townRecords?.phase==='ready'?'Three place records are written. Return downstairs and tell Ibrahim.':s.townRecords?.phase==='reported'?'The town records are kept on their desks. The separate name pad is still yours to practise on.':s.townRecords?.phase==='searching'?'Visit the well in Palm Village, the Souk bread display and Samira’s school desks. Return to these desks to write their place words.':'Ask Samira in the school for paper before preparing the town records.';
  if(map==='ibrahimlibrary')return s.stage==='reported'?'Ibrahim remembers the repaired catalogue. His verse notebook connects familiar world words to Quran pages.':s.stage==='ready'?'The three catalogue labels are ready. Tell Ibrahim beside the verse table.':'Speak to Ibrahim, then repair the three missing catalogue labels on the southern desks.';
  if(map==='scholarhome')return 'Ibrahim’s home notes remember the library. The water jar and doorway are familiar words.';
  return null;
}
