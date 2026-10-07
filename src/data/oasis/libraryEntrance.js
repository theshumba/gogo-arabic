import { normalizeModelReply } from '../opening/modelReply.js';
const line=(ar,en)=>({ar,en,source:'authored original fusha Library entrance dialogue; docs/complete-game/library-entrance.md',review:'pending-native-review'});
export const LIBRARY_LINES={
 libWantRead:line('أُرِيدُ غُرْفَةً لِلْقِرَاءَةِ.','I want a room for reading.'),
 libWantWrite:line('أُرِيدُ كِتَابَةَ رِسَالَةٍ.','I want to write a letter.'),
 libWantWater:line('أُرِيدُ مَاءً.','I want water.'),
 libToRead:line('إِلَى غُرْفَةِ الْقِرَاءَةِ.','To the reading room.'),
 libToWrite:line('إِلَى غُرْفَةِ الْكِتَابَةِ.','To the writing room.'),
 libToTea:line('إِلَى غُرْفَةِ الشَّايِ.','To the tea room.'),
};
export const LIBRARY_VISITORS=[
 {id:'leenreader',name:'Leen',request:'libWantRead',answer:'libToRead',map:'librarywelcome',place:'the welcome reading room'},
 {id:'mazinwriter',name:'Mazin',request:'libWantWrite',answer:'libToWrite',map:'librarycourier',place:'Adil’s writing room at the courier desk'},
 {id:'rubavisitor',name:'Ruba',request:'libWantWater',answer:'libToTea',map:'librarytearoom',place:'Rima’s tea room'},
];
export const LIBRARY_REPLY_IDS=['libToRead','libToWrite','libToTea'];
export const LIBRARY_REQUEST_WORDS=['ghurfa','qiraa','kitaba','risala','maa','shay'];
export const JOINED_WORDS=[
 {id:'kitab',letter:'ك',form:'initial',hint:'The first kāf joins to the tāʾ. The whole word is book.'},
 {id:'qalam',letter:'ل',form:'medial',hint:'The middle lām joins on both sides. The whole word is pen.'},
 {id:'risala',letter:'ة',form:'final',hint:'The final tāʾ marbūṭa joins to the lām before it. The whole word is letter.'},
];
export const freshLibraryEntrance=()=>({phase:'idle',heard:[],supported:[],models:{},practised:[],assigned:[],visited:[],joins:[],attempts:[]});
export const libraryVisitor=id=>LIBRARY_VISITORS.find(v=>v.id===id);
export const libraryChoices=id=>{const i=LIBRARY_VISITORS.findIndex(v=>v.id===id);return [0,1,2].map(n=>LIBRARY_REPLY_IDS[(n+i*2+1)%3]);};
export const writtenLibraryReply=text=>LIBRARY_REPLY_IDS.find(id=>normalizeModelReply(LIBRARY_LINES[id].ar)===normalizeModelReply(text))||null;
export const libraryRequestsReady=opening=>LIBRARY_REQUEST_WORDS.every(id=>opening.words[id]?.taughtAt);
export function applyLibraryEvent(s,e,demo=false){
 const v=libraryVisitor(e?.id),add=(key,id)=>{if(!s[key].includes(id))s[key].push(id);};
 if(e?.type==='start'&&s.phase==='idle')s.phase='helping';
 if(e?.type==='join'&&e.selected===e.id&&JOINED_WORDS.some(w=>w.id===e.id))add('joins',e.id);
 if(e?.type==='hear'&&v&&s.phase==='helping'&&!s.assigned.includes(v.id))add('heard',v.id);
 if(e?.type==='help'&&v&&s.phase==='helping'&&!s.assigned.includes(v.id)&&s.heard.includes(v.id))add('supported',v.id);
 if(e?.type==='model'&&v&&s.phase==='helping'&&!s.assigned.includes(v.id)&&s.heard.includes(v.id)&&LIBRARY_REPLY_IDS.includes(e.model)){
  add('supported',v.id);s.models[v.id]??=[];if(!s.models[v.id].includes(e.model))s.models[v.id].push(e.model);
  if(!demo)add('practised',e.model);
 }
 if(e?.type==='answer'&&v&&s.phase==='helping'&&!s.assigned.includes(v.id)&&s.heard.includes(v.id)){
  if(!LIBRARY_REPLY_IDS.includes(e.selected)||!['written','selected'].includes(e.mode)||e.mode==='selected'&&s.models[v.id]?.length!==3||e.mode==='written'&&!demo&&s.practised.length!==3)return;
  if(typeof e.token!=='string'||!e.token||!Number.isFinite(e.at)||e.at<=0||s.attempts.some(a=>a.token===e.token))return;
  const correct=e.selected===v.answer,supported=e.mode==='selected'||s.supported.includes(v.id);
  if(!demo)s.attempts=[...s.attempts,{id:v.id,selected:e.selected,mode:e.mode,correct,supported,token:e.token,at:e.at,task:'familiar-library-room-request'}].slice(-30);
  if(correct)add('assigned',v.id);else add('supported',v.id);
 }
 if(e?.type==='visit'&&v&&s.assigned.includes(v.id)){add('visited',v.id);if(s.visited.length===3&&s.phase!=='reported')s.phase='ready';}
 if(e?.type==='report'&&s.phase==='ready')s.phase='reported';
 if(e?.type==='skip'&&demo&&v){add('assigned',v.id);add('visited',v.id);if(s.phase!=='reported')s.phase=s.visited.length===3?'ready':'helping';}
}
export function validateLibraryEntrance(value){
 if(value===undefined)return freshLibraryEntrance();
 const fail=()=>{throw new Error('This Library entrance record is invalid. Your current game has not changed.');};
 if(!value||!['idle','helping','ready','reported'].includes(value.phase))fail();
 const out={phase:value.phase},ids=LIBRARY_VISITORS.map(v=>v.id);
 const list=(v,allowed)=>{if(!Array.isArray(v)||v.length>allowed.length||new Set(v).size!==v.length||v.some(id=>!allowed.includes(id)))fail();return [...v];};
 for(const key of ['heard','supported','assigned','visited'])out[key]=list(value[key],ids);
 out.joins=list(value.joins,JOINED_WORDS.map(w=>w.id));out.practised=list(value.practised,LIBRARY_REPLY_IDS);
 if(!value.models||typeof value.models!=='object'||Array.isArray(value.models)||Object.keys(value.models).some(id=>!ids.includes(id)))fail();
 out.models=Object.fromEntries(Object.entries(value.models).map(([id,models])=>{if(!out.supported.includes(id))fail();return [id,list(models,LIBRARY_REPLY_IDS)];}));
 if(out.visited.some(id=>!out.assigned.includes(id))||out.phase==='idle'&&(out.assigned.length||out.visited.length||out.heard.length||out.supported.length||out.practised.length||Object.keys(out.models).length)||['ready','reported'].includes(out.phase)&&out.visited.length!==3||out.phase==='helping'&&out.visited.length===3)fail();
 if(!Array.isArray(value.attempts)||value.attempts.length>30||out.phase==='idle'&&value.attempts.length)fail();const tokens=new Set();
 out.attempts=value.attempts.map(a=>{if(!a||!libraryVisitor(a.id)||!LIBRARY_REPLY_IDS.includes(a.selected)||!['written','selected'].includes(a.mode)||a.correct!==(a.selected===libraryVisitor(a.id).answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-library-room-request'};});
 return out;
}
export function libraryEntranceObjective(map,s=freshLibraryEntrance()){
 if(map==='librarycourt'&&s.phase!=='idle')return s.phase==='reported'?'Huda remembers the three visitors. Study the joined words in the welcome room and return for the entrance trial.':s.phase==='ready'?'All three visitors have reached their rooms. Report to Huda beside the welcome desk.':'Hear the visitors beside the court, choose their rooms, then meet them there.';
 if(map==='readerlane')return 'Basim’s bookstall is west, Rima’s tea room is in the middle, and Adil’s courier desk is east. The court is back along the western road.';
 if(map==='librarywelcome')return 'The joined-word board faces the reading tables. Meet Leen here after helping her at the court.';
 if(map==='librarybookstall')return 'Compare the large and small books, then the new and old copies. Basim keeps their word notes.';
 if(map==='librarytearoom')return 'Rima keeps water on the western table. Meet Ruba at the reading table after helping her at the court.';
 if(map==='librarycourier')return 'Adil keeps letters on the western desk. Meet Mazin at the writing table after helping him at the court.';
 return null;
}
