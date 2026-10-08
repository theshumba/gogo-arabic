import {freshAnimalCareKeepers,validateAnimalCareKeepers} from './animalCareWork.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';

const line=(ar,en)=>({ar,en,source:'original fictional keeper exchange; visible trough/gate conditions only, no veterinary or feeding advice',review:'pending-native-review'});
export const ANIMAL_CARE_LINES={
 acNotice:line('مَاذَا تُلَاحِظِينَ؟','What do you observe?'),
 acWaterLow:line('الْمَاءُ فِي الْحَوْضِ نَاقِصٌ.','The water in the trough is insufficient.'),
 acDoorBroken:line('الْبَابُ مَكْسُورٌ.','The gate is broken.'),
 acWhere:line('أَيْنَ هَذَا؟','Where is this?'),
 acPasture:line('فِي الْمَرْعَى.','In the pasture.'),
 acStable:line('فِي الْإِسْطَبْلِ.','In the stable.'),
 acNeed:line('مَاذَا تَطْلُبِينَ؟','What do you request?'),
 acWaterNeed:line('أَطْلُبُ الْمَاءَ لِلْحَوْضِ.','I request water for the trough.'),
 acRepairNeed:line('أَطْلُبُ إِصْلَاحَ الْبَابِ.','I request repair of the gate.'),
 acKeeperWork:line('مَاذَا سَيَفْعَلُ الرَّاعِي؟','What will the keeper do?'),
 acKeeperWater:line('أَحْمِلُ الْمَاءَ إِلَى الْحَوْضِ.','I carry water to the trough.'),
 acKeeperRepair:line('أُصْلِحُ الْبَابَ.','I repair the gate.'),
 acNext:line('مَاذَا تَفْعَلِينَ بَعْدَ ذَلِكَ؟','What do you do after that?'),
 acCheckWater:line('أُلَاحِظُ الْمَاءَ فِي الْحَوْضِ.','I observe the water in the trough.'),
 acCheckDoor:line('أُلَاحِظُ الْبَابَ.','I observe the gate.'),
 acConfirm:line('مَاذَا تُبَلِّغِينَ؟','What do you report?'),
 acReportWater:line('أُبَلِّغُ الرَّاعِيَ: الْمَاءُ فِي الْحَوْضِ نَاقِصٌ.','I report to the keeper: the water in the trough is insufficient.'),
 acReportDoor:line('أُبَلِّغُ الرَّاعِيَ: الْبَابُ مَكْسُورٌ.','I report to the keeper: the gate is broken.'),
 acShepherd:line('هَذَا رَاعٍ.','This is a herder.'),
 acPlace:line('هَذَا مَرْعًى.','This is a pasture.'),
 acTend:line('أَرْعَى الْغَنَمَ.','I tend the sheep.'),
 acCare:line('هَذِهِ رِعَايَةٌ.','This is care.'),
 acCow:line('هَذِهِ بَقَرَةٌ.','This is a cow.'),
 acRepairNoun:line('هَذَا إِصْلَاحٌ.','This is repair.'),
 acDoorRepaired:line('الْبَابُ مُصْلَحٌ.','The gate is repaired.'),
 acWaterPresent:line('الْمَاءُ فِي الْحَوْضِ.','The water is in the trough.'),
 acCardCare:line('أَخْتَارُ الرِّعَايَةَ.','I choose care.'),
 acCardRepair:line('أَخْتَارُ الْإِصْلَاحَ.','I choose repair.'),
};
export const ANIMAL_CARE_CASES=[
 {id:'water',site:'pastureroute',source:'animalfeedstore',supply:'water-jar',initial:2,observation:'acWaterLow',place:'acPasture',need:'acWaterNeed',work:'acKeeperWater',check:'acCheckWater',report:'acReportWater',result:'acWaterPresent',cue:'Water is low in the sheep trough on the pasture route.'},
 {id:'gate',site:'animalstable',source:'animalcareroom',supply:'repair-kit',initial:1,observation:'acDoorBroken',place:'acStable',need:'acRepairNeed',work:'acKeeperRepair',check:'acCheckDoor',report:'acReportDoor',result:'acDoorRepaired',cue:'The stable gate is broken. The cow remains inside its fenced space.'},
];
export const ANIMAL_CARE_INSPECTIONS=[
 {id:'sheep-trough',map:'pastureroute'}, {id:'pasture-sign',map:'pastureroute'},
 {id:'water-store',map:'animalfeedstore'}, {id:'stable-gate',map:'animalstable'},
 {id:'cow-pen',map:'animalstable'}, {id:'repair-bench',map:'animalcareroom'},
];
export const ANIMAL_CARE_TALK_WORDS=['ulahiz','uballigh','raai','maraa','hawd','maa','naqis','bab','maksur','islah','uslih'];
export const ANIMAL_CARE_READING=[
 {id:'person-place',models:['acShepherd','acPlace'],answer:'acShepherd',words:['raai','maraa'],hint:'The keeper is a person. The pasture is a place. Choose the complete person example.'},
 {id:'action-care',models:['acTend','acCare'],answer:'acTend',words:['araa','riaya','ghanam'],hint:'Compare the action “I tend” with the care noun. Choose the action.'},
 {id:'repair-action',models:['acKeeperRepair','acRepairNoun'],answer:'acKeeperRepair',words:['uslih','islah','bab'],hint:'Compare “I repair the gate” with the repair noun. Choose the action.'},
 {id:'repair-result',models:['acDoorBroken','acDoorRepaired'],answer:'acDoorRepaired',words:['bab','maksur','muslah'],hint:'The keeper has finished. Choose the complete example for the repaired gate.'},
];
export const freshAnimalCare=()=>({phase:'idle',keepers:freshAnimalCareKeepers(),inspected:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],collected:[],worked:[],verified:[],reports:[],reported:false,readings:[],readingModels:{},returns:[],personal:null,discovery:false,attempts:[]});
export const animalCareCase=s=>ANIMAL_CARE_CASES[s.reports.length]||null;
export function animalCareTurn(s){
 const c=animalCareCase(s);if(!c)return null;
 return [
  {prompt:'acNotice',answer:c.observation,choices:['acWaterLow','acDoorBroken'],cue:c.cue},
  {prompt:'acWhere',answer:c.place,choices:['acPasture','acStable'],cue:c.cue},
  {prompt:c.observation,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:c.observation,cue:'Ask to hear the actual observation again.'},
  {prompt:'acNeed',answer:c.need,choices:['acWaterNeed','acRepairNeed'],cue:'Request the response that matches the observed problem.'},
  {prompt:'acKeeperWork',answer:c.work,choices:['acKeeperWater','acKeeperRepair'],cue:'Match the keeper’s first-person response to the problem.'},
  {prompt:'acNext',answer:c.check,choices:['acCheckWater','acCheckDoor'],cue:'Say what you will check after the keeper works.'},
  {prompt:'acConfirm',answer:c.observation,choices:['acWaterLow','acDoorBroken'],cue:'Write the observation practised earlier before current answer help if you can.'},
 ][s.turn]||null;
}
export const animalCareLine=(id,words)=>ANIMAL_CARE_LINES[id]||DEPARTURE_LINES[id]||words?.[id];
export const writtenAnimalCareReply=(s,text,words)=>animalCareTurn(s)?.choices.find(id=>normalizeModelReply(animalCareLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const animalCareSupply=(s,id)=>{const c=ANIMAL_CARE_CASES.find(c=>c.id===id);return c?c.initial-(s.collected.includes(id)?1:0):0;};
export const animalCareCargo=s=>s.phase==='working'?{id:animalCareCase(s).id,supply:animalCareCase(s).supply,quantity:1}:null;
export const animalCareCondition=(s,id)=>s.worked.includes(id)?ANIMAL_CARE_CASES.find(c=>c.id===id)?.result:ANIMAL_CARE_CASES.find(c=>c.id===id)?.observation;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clearTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const clear=s=>{s.turn=0;clearTurn(s);};
export function applyAnimalCareEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='keeper-position'&&['water','gate'].includes(e.id)){s.keepers??=validateAnimalCareKeepers(undefined,s);s.keepers[e.id]={map:e.map,x:e.x,y:e.y,dir:e.dir};}
 if(e.type==='start'&&s.phase==='idle')s.phase='observing';
 if(e.type==='inspect'&&s.phase==='observing'&&ANIMAL_CARE_INSPECTIONS.some(i=>i.id===e.id&&i.map===e.map)){
  add(s.inspected,e.id);if(s.inspected.length===6){s.phase='talking';clear(s);}
 }
 const c=animalCareCase(s),spec=animalCareTurn(s);
 if(s.phase==='talking'&&c&&spec){
  if(e.type==='hear'&&e.id===c.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===c.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:c.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-observation-and-keeper-response'}].slice(-60);
   if(correct){s.turn++;clearTurn(s);if(s.turn===7){add(s.confirmed,c.id);clear(s);s.phase='dispatch';}}else s.supported=true;
  }
 }
 if(e.type==='collect'&&s.phase==='dispatch'&&e.id===c.id&&e.map===c.source&&e.supply===c.supply&&animalCareSupply(s,c.id)>0){add(s.collected,c.id);s.phase='working';}
 if(e.type==='work'&&s.phase==='working'&&e.id===c.id&&e.map===c.site&&e.supply===c.supply){add(s.worked,c.id);s.phase='checking';}
 if(e.type==='verify'&&s.phase==='checking'&&e.id===c.id&&e.map===c.site&&e.condition===c.result){add(s.verified,c.id);s.phase='returning';}
 if(e.type==='report'&&s.phase==='returning'&&e.id===c.id&&e.map==='keepersyard'){add(s.reports,c.id);clear(s);s.phase=s.reports.length===2?'reported':'talking';s.reported=s.phase==='reported';}
 if(e.type==='return'&&s.reports.length&&['keeper','pasture','stable','store'].includes(e.id))add(s.returns,e.id);
 const r=ANIMAL_CARE_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&s.reported&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['care','repair'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  const observed=()=>{s.inspected=ANIMAL_CARE_INSPECTIONS.map(i=>i.id);clear(s);};
  if(e.id==='observe'&&['idle','observing'].includes(s.phase)){observed();s.phase='talking';}
  if(e.id==='water-plan'&&!s.confirmed.includes('water')){observed();s.confirmed=['water'];s.phase='dispatch';}
  if(e.id==='water'&&!s.reports.includes('water')){observed();s.confirmed=['water'];s.collected=['water'];s.worked=['water'];s.verified=['water'];s.reports=['water'];s.phase='talking';}
  if(e.id==='gate-plan'&&!s.confirmed.includes('gate')){applyAnimalCareEvent(s,{type:'skip',id:'water'},true);observed();s.confirmed=['water','gate'];s.phase='dispatch';}
  if(e.id==='work'&&!s.reported){observed();for(const key of ['confirmed','collected','worked','verified','reports'])s[key]=['water','gate'];s.phase='reported';s.reported=true;}
  if(e.id==='reading')s.readings=ANIMAL_CARE_READING.map(r=>r.id);
 }
}
export function validateAnimalCare(v){
 if(v===undefined)return freshAnimalCare();
 const fail=()=>{throw new Error('This animal-care record is invalid. Your current game has not changed.');};
 const phases=['idle','observing','talking','dispatch','working','checking','returning','reported'];
 if(!v||!phases.includes(v.phase)||['heard','supported','replayed','reported','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||![null,'care','repair'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=ANIMAL_CARE_CASES.map(c=>c.id),prefix=a=>{const r=list(a,ids);if(r.some((id,i)=>id!==ids[i]))fail();return r;};
 const inspected=list(v.inspected,ANIMAL_CARE_INSPECTIONS.map(i=>i.id));
 const ordered=Object.fromEntries(['confirmed','collected','worked','verified','reports'].map(k=>[k,prefix(v[k])]));
 const {confirmed,collected,worked,verified,reports}=ordered,n=reports.length;
 const before=['idle','observing'].includes(v.phase),spec=animalCareTurn(v);
 const choices=[...new Set(ids.flatMap((_,i)=>Array.from({length:7},(_,turn)=>animalCareTurn({reports:ids.slice(0,i),turn}).choices).flat()))];
 const models=list(v.models,spec?.choices||[]),practised=list(v.practised,choices);
 if(before&&(Object.values(ordered).some(a=>a.length)||v.turn||v.repetitions||practised.length)||v.phase==='idle'&&inspected.length||v.phase==='observing'&&inspected.length===6||!before&&inspected.length!==6||v.reported!==(v.phase==='reported')||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 const expected={idle:[0,0,0,0,0],observing:[0,0,0,0,0],talking:[n,n,n,n,n],dispatch:[n+1,n,n,n,n],working:[n+1,n+1,n,n,n],checking:[n+1,n+1,n+1,n,n],returning:[n+1,n+1,n+1,n+1,n],reported:[2,2,2,2,2]}[v.phase];
 if(Object.values(ordered).some((a,i)=>a.length!==expected[i])||!before&&v.phase!=='reported'&&n>=2)fail();
 const readings=list(v.readings,ANIMAL_CARE_READING.map(r=>r.id)),returns=list(v.returns,['keeper','pasture','stable','store']);
 if(returns.length&&!n)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!ANIMAL_CARE_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,ANIMAL_CARE_READING.find(r=>r.id===id).models)]));
 if(Object.keys(readingModels).length&&!v.reported)fail();
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();
 const tokens=new Set(),attempts=v.attempts.map(a=>{
  const i=ids.indexOf(a?.id),step=i<0?null:animalCareTurn({reports:ids.slice(0,i),turn:a.turn});
  if(!step||!Number.isInteger(a.turn)||i>n||i===n&&v.phase==='talking'&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
  tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-observation-and-keeper-response'};
 });
 return {phase:v.phase,keepers:validateAnimalCareKeepers(v.keepers,v),inspected,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,...Object.fromEntries(Object.entries(ordered).filter(([k])=>k!=='confirmed')),reported:v.reported,readings,readingModels,returns,personal:v.personal,discovery:v.discovery,attempts};
}
export function animalCareObjective(map,s=freshAnimalCare(),facts={}){
 if(!['keepersyard','pastureroute','animalfeedstore','animalstable','animalcareroom','keeperhome'].includes(map))return null;
 if(facts.animalCarePassed)return 'The keeper remembers both checked responses. Return to the pasture or stable.';
 if(s.phase==='idle')return 'Meet the keeper in the yard, then observe the trough and stable gate.';
 if(s.phase==='observing')return 'Inspect the trough, pasture sign, water store, stable gate, cow pen and repair bench.';
 if(s.phase==='talking')return 'Report the observed problem and agree how the keeper will respond.';
 if(s.phase==='dispatch')return 'The keeper needs the matching supply before working at the reported place.';
 if(s.phase==='working')return 'Follow the keeper’s response at the reported trough or gate.';
 if(s.phase==='checking')return 'Return to the actual place and check what changed.';
 if(s.phase==='returning')return 'Tell the keeper in the yard that you checked the result.';
 return s.readings.length<4?'Compare the four complete word-family examples in the keeper’s home.':'Meet the keeper for the animal-care word trial.';
}
