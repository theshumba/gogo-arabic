import { normalizeModelReply } from '../opening/modelReply.js';

const line=(ar,en) => ({ar,en,source:'authored original fusha record-room dialogue; docs/complete-game/town-records-addition.md',review:'pending-native-review'});
export const RECORD_LINES={
  recordsNeed:line('مَاذَا تُرِيدُ؟','What do you want?'),
  recordsPaper:line('أُرِيدُ وَرَقَةً، مِنْ فَضْلِكِ.','I want a sheet of paper, please.'),
  recordsPen:line('أُرِيدُ قَلَمًا، مِنْ فَضْلِكِ.','I want a pen, please.'),
  recordsWhere:line('أَيْنَ تَكْتُبُ؟','Where do you write?'),
  recordsLibrary:line('فِي الْمَكْتَبَةِ.','In the library.'),
  recordsSchool:line('فِي الْمَدْرَسَةِ.','In the school.'),
  recordsInstruction:line('اُكْتُبْ أَسْمَاءَ الْأَمَاكِنِ.','Write the names of the places.'),
  recordsRepeat:line('أَعِيدِي، مِنْ فَضْلِكِ.','Please repeat.'),
  recordsHere:line('هَذِهِ وَرَقَةٌ.','Here is a sheet of paper.'),
};
export const RECORD_TALK=[
  {prompt:'recordsNeed',choices:['recordsPen','recordsPaper'],answer:'recordsPaper',cue:'Ask Samira for paper for the town records.'},
  {prompt:'recordsWhere',choices:['recordsLibrary','recordsSchool'],answer:'recordsLibrary',cue:'Tell Samira you will write in Ibrahim’s library.'},
  {prompt:'recordsInstruction',choices:['shukran','recordsRepeat'],answer:'recordsRepeat',repeat:true,cue:'Ask Samira to repeat the instruction. Her actual instruction plays again.'},
  {prompt:'recordsHere',choices:['recordsPen','shukran'],answer:'shukran',cue:'Thank Samira for the paper.'},
];
export const RECORD_TALK_WORDS=['waraqa','qalam','maktaba','shukran'];
export const TOWN_RECORDS=[
  {id:'well',map:'village',place:'the Palm Village well',object:'water',word:'bir',words:['maa','bir']},
  {id:'market',map:'souksquare',place:'the Souk bread display',object:'bread',word:'suq',words:['khubz','suq']},
  {id:'school',map:'kuttab',place:'Samira’s school desks',object:'pens',word:'madrasa',words:['qalam','madrasa']},
];
export const RECORD_PLACES=TOWN_RECORDS.map((r) => r.word);
export const freshTownRecords=() => ({phase:'idle',turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,observed:[],confirmed:[],helped:[],attempts:[]});
export const recordSpec=(kind,id) => kind==='talk'?RECORD_TALK[Number(id)]:kind==='record'?TOWN_RECORDS.find((r) => r.id===id):null;
export const recordAnswer=(kind,id) => kind==='talk'?recordSpec(kind,id)?.answer:recordSpec(kind,id)?.word;
export const recordChoices=(kind,id) => kind==='talk'?recordSpec(kind,id)?.choices:kind==='record'?RECORD_PLACES:[];
export function writtenRecordReply(kind,id,text,words) {
  const normalized=normalizeModelReply(text);
  return recordChoices(kind,id).find((choice) => normalizeModelReply((RECORD_LINES[choice]||words[choice])?.ar)===normalized)||null;
}
export const taughtRecordWords=(opening,words) => words.every((id) => opening.words[id]?.taughtAt);
export function validateTownRecords(value) {
  if(value===undefined)return freshTownRecords();
  const fail=() => {throw new Error('This town-record visit is invalid. Your current game has not changed.');};
  if(!value||!['idle','talking','searching','ready','reported'].includes(value.phase)||!Number.isInteger(value.turn)||value.turn<0||value.turn>4||['heard','supported','replayed'].some((key) => typeof value[key]!=='boolean')||!Number.isInteger(value.repetitions)||value.repetitions<0||value.repetitions>20)fail();
  const current=RECORD_TALK[value.turn],known=TOWN_RECORDS.map((r) => r.id);
  if(!Array.isArray(value.models)||new Set(value.models).size!==value.models.length||value.models.some((id) => !current?.choices.includes(id))||value.models.length&&!value.supported)fail();
  for(const key of ['observed','confirmed','helped'])if(!Array.isArray(value[key])||new Set(value[key]).size!==value[key].length||value[key].some((id) => !known.includes(id)))fail();
  if(value.confirmed.some((id) => !value.observed.includes(id))||value.phase==='idle'&&(value.turn||value.heard||value.supported||value.models.length||value.observed.length||value.confirmed.length||value.helped.length||value.repetitions)||value.phase==='talking'&&(value.turn===4||value.observed.length||value.confirmed.length||value.helped.length)||['searching','ready','reported'].includes(value.phase)&&(value.turn!==4||value.heard||value.models.length||value.supported||value.replayed)||['ready','reported'].includes(value.phase)&&value.confirmed.length!==3||value.phase==='searching'&&value.confirmed.length===3||value.replayed&&(value.turn!==2||!value.repetitions)||value.turn<2&&value.repetitions)fail();
  if(!Array.isArray(value.attempts)||value.attempts.length>36||value.phase==='idle'&&value.attempts.length)fail();
  const tokens=new Set(),attempts=value.attempts.map((a) => {
    if(!a||!recordSpec(a.kind,a.id)||a.kind==='talk'&&!['0','1','2','3'].includes(a.id)||!recordChoices(a.kind,a.id).includes(a.selected)||a.correct!==(a.selected===recordAnswer(a.kind,a.id))||!['written','selected'].includes(a.mode)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
    tokens.add(a.token);return {kind:a.kind,id:a.id,selected:a.selected,correct:a.correct,mode:a.mode,supported:a.supported,token:a.token,at:a.at,task:'modelled-town-record-context'};
  });
  return {phase:value.phase,turn:value.turn,heard:value.heard,models:[...value.models],supported:value.supported,replayed:value.replayed,repetitions:value.repetitions,observed:[...value.observed],confirmed:[...value.confirmed],helped:[...value.helped],attempts};
}
// Mutates only this additive story leaf, including when called on an Immer draft.
export function applyRecordEvent(r,event,demo=false) {
  const {type,id}=event||{};
  if(type==='start'&&r.phase==='idle')r.phase='talking';
  if(type==='hear'&&!demo&&r.phase==='talking'&&id===r.turn)r.heard=true;
  if(type==='model'&&r.phase==='talking'&&RECORD_TALK[r.turn]?.choices.includes(id)){r.supported=true;if(!r.models.includes(id))r.models.push(id);}
  if(type==='help'&&r.phase==='talking')r.supported=true;
  if(type==='replay'&&!demo&&r.phase==='talking'&&r.turn===2&&r.heard){r.replayed=true;r.repetitions=Math.min(20,r.repetitions+1);}
  if(type==='observe'&&r.phase==='searching'&&TOWN_RECORDS.some((p) => p.id===id)&&!r.observed.includes(id))r.observed.push(id);
  if(type==='record-help'&&r.phase==='searching'&&TOWN_RECORDS.some((p) => p.id===id)&&!r.helped.includes(id))r.helped.push(id);
  if(type==='answer'&&!demo) {
    const {kind,selected,mode,token,at}=event,spec=recordSpec(kind,id);
    if(!spec||!recordChoices(kind,id).includes(selected)||!['written','selected'].includes(mode)||typeof token!=='string'||!token||!Number.isFinite(at)||at<=0||r.attempts.some((a) => a.token===token))return;
    if(kind==='talk'&&(r.phase!=='talking'||id!==String(r.turn)||!r.heard||mode==='selected'&&r.models.length!==2||spec.repeat&&selected===spec.answer&&!r.replayed)||kind==='record'&&(r.phase!=='searching'||!r.observed.includes(id)||r.confirmed.includes(id)))return;
    const correct=selected===recordAnswer(kind,id),supported=mode==='selected'||(kind==='talk'?r.supported:r.helped.includes(id));
    r.attempts=[...r.attempts,{kind,id,selected,correct,mode,supported,token,at,task:'modelled-town-record-context'}].slice(-36);
    if(!correct){if(kind==='talk')r.supported=true;else if(!r.helped.includes(id))r.helped.push(id);return;}
    if(kind==='talk'){r.turn++;r.heard=false;r.models=[];r.supported=false;r.replayed=false;if(r.turn===4)r.phase='searching';}
    else {r.confirmed.push(id);if(r.confirmed.length===3)r.phase='ready';}
  }
  if(type==='report'&&r.phase==='ready')r.phase='reported';
  if(type==='skip'&&demo&&r.phase!=='reported') {
    if(!['talk','records',...TOWN_RECORDS.map((p) => `site:${p.id}`)].includes(id))return;
    if(id==='talk'||id==='records'||id?.startsWith('site:')){r.turn=4;r.heard=false;r.models=[];r.supported=false;r.replayed=false;if(r.phase!=='ready')r.phase='searching';}
    if(id==='records'){r.observed=TOWN_RECORDS.map((p) => p.id);r.confirmed=[...r.observed];r.phase='ready';}
    if(id?.startsWith('site:')){const site=id.slice(5);if(TOWN_RECORDS.some((p) => p.id===site)&&!r.observed.includes(site))r.observed.push(site);}
  }
}
