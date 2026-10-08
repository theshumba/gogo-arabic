import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fictional meeting and room alternatives; docs/complete-game/evening-market.md',review:'pending-native-review'});
export const EVENING_LINES={
 nNeed:line('مَاذَا تُرِيدُ؟','What do you want?'),nQuietWant:line('أُرِيدُ قَاعَةً هَادِئَةً.','I want a quiet hall.'),nWideWant:line('أُرِيدُ سَاحَةً وَاسِعَةً.','I want a spacious courtyard.'),
 nCount:line('كَمْ مَقْعَدًا؟','How many seats?'),nSeatEmpty:line('هَلْ هَذَا الْمَقْعَدُ فَارِغٌ؟','Is this seat empty?'),nOccupied:line('هَذَا الْمَقْعَدُ مَشْغُولٌ.','This seat is occupied.'),nEmpty:line('هَذَا الْمَقْعَدُ فَارِغٌ.','This seat is empty.'),
 nAlternative:line('أَيْنَ الْبَدِيلُ؟','Where is the alternative?'),nWhere:line('أَيْنَ اللِّقَاءُ؟','Where is the meeting?'),nStory:line('فِي غُرْفَةِ الْقِصَّةِ.','In the story room.'),nCourt:line('فِي السَّاحَةِ.','In the courtyard.'),
 nReadyHall:line('هَلْ هَذِهِ الْقَاعَةُ مُنَاسِبَةٌ؟','Is this hall suitable?'),nReadyCourt:line('هَلْ هَذِهِ السَّاحَةُ مُنَاسِبَةٌ؟','Is this courtyard suitable?'),nYes:line('نَعَمْ.','Yes.'),nNo:line('لَا.','No.'),
 nQuiet:line('الْقَاعَةُ هَادِئَةٌ.','The hall is quiet.'),nNoisy:line('السَّاحَةُ صَاخِبَةٌ.','The courtyard is noisy.'),nSpacious:line('السَّاحَةُ وَاسِعَةٌ.','The courtyard is spacious.'),nNarrow:line('الْقَاعَةُ ضَيِّقَةٌ.','The hall is narrow.'),
};
export const EVENING_GROUPS=[
 {id:'quiet',map:'inncourt',actor:'Khawla',count:2,quiet:true,room:'storyroom',members:['khawlaguest','walidguest'],words:['qaa','hadi','saha','wasi','maqad','mashghul','farigh','badil','munasib','ghurfa','qissa','num_2','num_4']},
 {id:'larger',map:'inncourt',actor:'Othman',count:4,quiet:false,room:'inncourt',members:['othmanguest','fawziguest','sundusguest','hindguest'],words:['qaa','hadi','saha','wasi','maqad','mashghul','farigh','badil','munasib','ghurfa','qissa','num_2','num_4']},
];
export const EVENING_ROOMS={coffeeroom:{name:'Coffee room',capacity:2,occupied:1,quiet:false},storyroom:{name:'Story room',capacity:4,occupied:0,quiet:true},inncourt:{name:'Inn court',capacity:4,occupied:0,quiet:false}};
export const EVENING_READING=[
 {id:'quiet',words:['qaa','hadi','saha','sakhib'],models:['nQuiet','nNoisy'],answer:'nQuiet',hint:'The first group needs the quiet story room.'},
 {id:'space',words:['saha','wasi','qaa','dayyiq'],models:['nNarrow','nSpacious'],answer:'nSpacious',hint:'The later four guests need the spacious inn court.'},
 {id:'occupied',words:['maqad','mashghul','farigh'],models:['nOccupied','nEmpty'],answer:'nOccupied',hint:'The coffee room already has a guest’s claimed seat.'},
 {id:'alternative',words:['qaa','hadi','saha','wasi'],models:['nQuietWant','nWideWant'],answer:'nWideWant',hint:'The second group requests the spacious alternative after the first booking.'},
];
export const freshEvening=()=>({phase:'idle',inspected:[],confirmed:[],reserved:[],invited:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],readings:[],readingModels:{},personal:null,discovery:false,returns:[],attempts:[]});
export const eveningOrder=s=>EVENING_GROUPS[s.invited.length]||null;
export const eveningAvailable=(s,id)=>EVENING_ROOMS[id].capacity-EVENING_ROOMS[id].occupied-s.reserved.filter(r=>r.room===id).reduce((sum,r)=>sum+EVENING_GROUPS.find(g=>g.id===r.id).count,0);
export const eveningSuitable=(s,id)=>{const g=eveningOrder(s),r=EVENING_ROOMS[id];return Boolean(g&&r&&eveningAvailable(s,id)>=g.count&&(!g.quiet||r.quiet));};
export function eveningTurn(s){const g=eveningOrder(s);if(!g)return null;return [
 {prompt:'nNeed',answer:g.quiet?'nQuietWant':'nWideWant',choices:g.quiet?['nWideWant','nQuietWant']:['nQuietWant','nWideWant'],cue:g.quiet?'The two guests need a quiet hall.':'The later four guests need a spacious courtyard.'},
 {prompt:'nCount',answer:g.quiet?'num_2':'num_4',choices:['num_2','num_4'],cue:'Count the actual members of this waiting group.'},
 {prompt:'nSeatEmpty',answer:'nOccupied',choices:['nEmpty','nOccupied'],cue:'Nashit’s coffee-room seat is already claimed.'},
 {prompt:'nAlternative',answer:'dpRepeat',choices:['dpRepeat','shukran'],repeat:'nAlternative',cue:'Ask to hear the alternative question again.'},
 {prompt:'nWhere',answer:g.quiet?'nStory':'nCourt',choices:g.quiet?['nCourt','nStory']:['nStory','nCourt'],cue:g.quiet?'The story room has four places and is quiet.':'After the first booking, only two story-room places remain; the court has four.'},
 {prompt:g.quiet?'nReadyHall':'nReadyCourt',answer:'nYes',choices:['nYes','nNo'],cue:'Confirm that the selected alternative fits this group.'},
 {prompt:'nWhere',answer:g.quiet?'nStory':'nCourt',choices:['nStory','nCourt'],cue:'Confirm the familiar destination again before reopening current help.'},
 ][s.turn]||null;}
export const eveningLine=(id,words)=>EVENING_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenEveningReply=(s,text,words)=>eveningTurn(s)?.choices.find(id=>normalizeModelReply(eveningLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export function applyEveningEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&s.phase==='inspecting'&&EVENING_ROOMS[e.id]){add(s.inspected,e.id);if(s.inspected.length===3)s.phase='talking';}
 const g=eveningOrder(s),spec=eveningTurn(s);
 if(s.phase==='talking'&&g&&spec){
  if(e.type==='hear'&&e.id===g.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(20,s.repetitions+1);}
  if(e.type==='answer'&&e.id===g.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;if(!demo)s.attempts=[...s.attempts,{id:g.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-meeting-alternative'}].slice(-60);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===7){s.confirmed.push(g.id);clear(s);s.phase='choosing';}}else s.supported=true;
  }
 }
 if(e.type==='reserve'&&s.phase==='choosing'&&eveningSuitable(s,e.room)){s.reserved.push({id:g.id,room:e.room});s.phase='inviting';}
 if(e.type==='invite'&&s.phase==='inviting'&&e.id===g.id){s.invited.push(g.id);clear(s);s.phase=s.invited.length===2?'ready':'talking';}
 if(e.type==='report'&&s.phase==='ready')s.phase='reported';
 if(e.type==='return'&&s.phase==='reported'&&['court','coffee','quiet','larger'].includes(e.id))add(s.returns,e.id);
 const r=EVENING_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['green','blue'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase)){s.inspected=Object.keys(EVENING_ROOMS);s.phase='talking';}
  if(['quiet','larger'].includes(e.id)&&!s.invited.includes(e.id)){
   const n=e.id==='quiet'?1:2;s.inspected=Object.keys(EVENING_ROOMS);s.confirmed=EVENING_GROUPS.slice(0,n).map(g=>g.id);s.reserved=EVENING_GROUPS.slice(0,n).map(g=>({id:g.id,room:g.room}));s.invited=s.confirmed.slice();clear(s);s.phase=n===2?'ready':'talking';
  }
  if(e.id==='reading')s.readings=EVENING_READING.map(r=>r.id);
 }
}
export function validateEvening(v){
 if(v===undefined)return freshEvening();const fail=()=>{throw new Error('This Evening Market record is invalid. Your current game has not changed.');};
 if(!v||!['idle','inspecting','talking','choosing','inviting','ready','reported'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||['heard','supported','replayed','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>20||v.personal!==null&&!['green','blue'].includes(v.personal))fail();
 const ids=EVENING_GROUPS.map(g=>g.id),list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const inspected=list(v.inspected,Object.keys(EVENING_ROOMS)),confirmed=list(v.confirmed,ids),invited=list(v.invited,ids),readings=list(v.readings,EVENING_READING.map(r=>r.id)),returns=list(v.returns,['court','coffee','quiet','larger']);
 if(!Array.isArray(v.reserved)||v.reserved.length>2)fail();const reserved=v.reserved.map((r,i)=>{if(r?.id!==ids[i]||r.room!==EVENING_GROUPS[i].room)fail();return {id:r.id,room:r.room};});
 const before=['idle','inspecting'].includes(v.phase),done=['ready','reported'].includes(v.phase),n=invited.length;
 if(confirmed.some((id,i)=>id!==ids[i])||invited.some((id,i)=>id!==ids[i])||before&&(n||confirmed.length||reserved.length||v.turn||v.repetitions)||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===3||!before&&inspected.length!==3||!before&&!done&&n>1||v.phase==='talking'&&(confirmed.length!==n||reserved.length!==n)||v.phase==='choosing'&&(confirmed.length!==n+1||reserved.length!==n)||v.phase==='inviting'&&(confirmed.length!==n+1||reserved.length!==n+1)||done&&(n!==2||confirmed.length!==2||reserved.length!==2)||returns.length&&v.phase!=='reported')fail();
 const spec=eveningTurn({...v,invited}),models=list(v.models,spec?.choices||[]),choices=[...new Set(EVENING_GROUPS.flatMap((g,i)=>Array.from({length:7},(_,turn)=>eveningTurn({invited:ids.slice(0,i),turn}).choices).flat()))],practised=list(v.practised,choices);
 if(v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions)||before&&practised.length)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!EVENING_READING.some(r=>r.id===id)))fail();const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,EVENING_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();const tokens=new Set();const attempts=v.attempts.map(a=>{const i=ids.indexOf(a?.id),step=i<0?null:eveningTurn({invited:ids.slice(0,i),turn:a.turn});if(!step||!Number.isInteger(a.turn)||i>n||i===n&&a.turn>v.turn&&!['choosing','inviting'].includes(v.phase)||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-meeting-alternative'};});
 return {phase:v.phase,inspected,confirmed,reserved,invited,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,readings,readingModels,personal:v.personal,discovery:v.discovery,returns,attempts};
}
export function eveningObjective(map,s=freshEvening(),facts={}){
 if(!['eveningsquare','lanternlane','coffeeroom','storyroom','inncourt','guestroom'].includes(map))return null;
 if(s.phase==='idle')return 'Meet Safwan beside the meeting notices in Evening Square.';
 if(s.phase==='inspecting')return 'Check the occupied seats, quiet hall and inn court before proposing alternatives.';
 const g=eveningOrder(s);
 if(s.phase==='talking')return 'Hear '+g.actor+' at the inn court and confirm this group’s needs and alternative.';
 if(s.phase==='choosing')return 'Visit an alternative with enough unclaimed seats'+(g.quiet?' and quiet space.':'.');
 if(s.phase==='inviting')return 'Return to '+g.actor+' at the inn court and invite the group to the agreed room.';
 if(s.phase==='ready')return 'Tell Safwan both groups have reached their new meeting places.';
 return facts.eveningPassed?'The two meetings and trial are remembered. Revisit the guests or return to the Exchange.':s.readings.length<4?'Compare four supported requests and descriptions in Lantern Lane.':'Meet Safwan for the Evening Market word trial.';
}
