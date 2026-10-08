import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
import {FARM_VILLAGE_LINES} from './farmVillage.js';
export const CANAL_LINES={
  "cwWhere": {
    "ar": "إِلَى أَيْنَ تُوَجِّهِينَ الْمَاءَ؟",
    "en": "Where do you direct the water?",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwNext": {
    "ar": "مَا الْخُطْوَةُ التَّالِيَةُ؟",
    "en": "What is the next step?",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwLast": {
    "ar": "مَا الْخُطْوَةُ الْأَخِيرَةُ؟",
    "en": "What is the final step?",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwPlan": {
    "ar": "مَا تَرْتِيبُ الْخُطُوَاتِ؟",
    "en": "What is the order of the steps?",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwLeft": {
    "ar": "أُوَجِّهُ الْمَاءَ إِلَى الْيَسَارِ.",
    "en": "I direct the water to the left.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwRight": {
    "ar": "أُوَجِّهُ الْمَاءَ إِلَى الْيَمِينِ.",
    "en": "I direct the water to the right.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwOpenLeft": {
    "ar": "أَفْتَحُ الْقَنَاةَ عَلَى الْيَسَارِ.",
    "en": "I open the canal on the left.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwOpenRight": {
    "ar": "أَفْتَحُ الْقَنَاةَ عَلَى الْيَمِينِ.",
    "en": "I open the canal on the right.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwCloseLeft": {
    "ar": "أُغْلِقُ الْقَنَاةَ عَلَى الْيَسَارِ.",
    "en": "I close the canal on the left.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwCloseRight": {
    "ar": "أُغْلِقُ الْقَنَاةَ عَلَى الْيَمِينِ.",
    "en": "I close the canal on the right.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwGarden": {
    "ar": "أُوَجِّهُ الْمَاءَ إِلَى حَوْضِ الْحَدِيقَةِ.",
    "en": "I direct the water to the garden basin.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwStore": {
    "ar": "أُوَجِّهُ الْمَاءَ إِلَى الْحَوْضِ عَلَى الْيَمِينِ.",
    "en": "I direct the water to the basin on the right.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwGardenInstruction": {
    "ar": "وَجِّهِي الْمَاءَ إِلَى الْيَسَارِ، ثُمَّ اِفْتَحِي الْقَنَاةَ عَلَى الْيَسَارِ.",
    "en": "Direct the water to the left, then open the canal on the left.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwStoreInstruction": {
    "ar": "أَغْلِقِي الْقَنَاةَ عَلَى الْيَسَارِ، ثُمَّ وَجِّهِي الْمَاءَ إِلَى الْيَمِينِ، ثُمَّ اِفْتَحِي الْقَنَاةَ عَلَى الْيَمِينِ.",
    "en": "Close the canal on the left, then direct the water to the right, then open the canal on the right.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwGardenPlan": {
    "ar": "أُوَجِّهُ الْمَاءَ إِلَى الْيَسَارِ، ثُمَّ أَفْتَحُ الْقَنَاةَ.",
    "en": "I direct the water to the left, then I open the canal.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwStorePlan": {
    "ar": "أُغْلِقُ الْقَنَاةَ، ثُمَّ أُوَجِّهُ الْمَاءَ إِلَى الْيَمِينِ، ثُمَّ أَفْتَحُ الْقَنَاةَ.",
    "en": "I close the canal, then I direct the water to the right, then I open the canal.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwOpenInstruction": {
    "ar": "اِفْتَحِي الْقَنَاةَ.",
    "en": "Open the canal.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwOpen": {
    "ar": "أَفْتَحُ الْقَنَاةَ.",
    "en": "I open the canal.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwCloseInstruction": {
    "ar": "أَغْلِقِي الْقَنَاةَ.",
    "en": "Close the canal.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwClose": {
    "ar": "أُغْلِقُ الْقَنَاةَ.",
    "en": "I close the canal.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwLeftInstruction": {
    "ar": "وَجِّهِي الْمَاءَ إِلَى الْيَسَارِ.",
    "en": "Direct the water to the left.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwCardLeft": {
    "ar": "الْقَنَاةُ عَلَى الْيَسَارِ.",
    "en": "The canal is on the left.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  },
  "cwCardRight": {
    "ar": "الْقَنَاةُ عَلَى الْيَمِينِ.",
    "en": "The canal is on the right.",
    "source": "original fictional two-route instruction exchange; no agronomic or historical claim",
    "review": "pending-native-review"
  }
};
export const CANAL_ORDERS=[
  {
    "id": "garden",
    "map": "canaljunction",
    "first": "cwLeft",
    "where": "cwGarden",
    "next": "cwOpenLeft",
    "last": "cwOpenLeft",
    "plan": "cwGardenPlan",
    "instruction": "cwGardenInstruction",
    "operations": [
      "redirect:left",
      "open:left"
    ],
    "destination": "watergarden"
  },
  {
    "id": "store",
    "map": "canaljunction",
    "first": "cwCloseLeft",
    "where": "cwStore",
    "next": "cwRight",
    "last": "cwOpenRight",
    "plan": "cwStorePlan",
    "instruction": "cwStoreInstruction",
    "operations": [
      "close:left",
      "redirect:right",
      "open:right"
    ],
    "destination": "pumpstore"
  }
];
export const CANAL_INSPECTIONS=["source", "selector", "left-control", "right-control", "garden-basin", "store-basin"];
export const CANAL_TALK_WORDS=['iftahi','aghliqi','wajjihi','aftah','ughliq','uwajjih','awwalan','thumma','yamin','yasar','qanaa','hawd','hadiqa','maa','tartib'];
export const CANAL_READING=[
 {id:'open',models:['cwClose','cwOpen'],answer:'cwOpen',words:['iftahi','aftah','qanaa'],hint:'Match the command to open with your own action.'},
 {id:'close',models:['cwOpen','cwClose'],answer:'cwClose',words:['aghliqi','ughliq','qanaa'],hint:'Match the command to close with your own action.'},
 {id:'left',models:['cwRight','cwLeft'],answer:'cwLeft',words:['wajjihi','uwajjih','maa','yamin','yasar'],hint:'Match the instruction to direct the water left.'},
 {id:'order',models:['cwStorePlan','cwGardenPlan'],answer:'cwStorePlan',words:['ughliq','uwajjih','aftah','thumma','tartib'],hint:'Choose the second plan: close, redirect right, then open.'},
];
export const freshCanal=()=>({phase:'idle',inspected:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],operations:[],direction:null,open:null,delivered:[],reports:[],reported:false,readings:[],readingModels:{},returns:[],personal:null,discovery:false,attempts:[]});
export const canalOrder=s=>CANAL_ORDERS[s.reports.length]||null;
export function canalTurn(s){const o=canalOrder(s);if(!o)return null;return [
 {prompt:'fvFirst',answer:o.first,choices:o.id==='garden'?['cwRight','cwLeft']:['cwCloseLeft','cwOpenRight'],cue:o.id==='garden'?'Both branches are closed. Begin by choosing the garden’s left route.':'The garden branch is still open. Close it before changing the direction.'},
 {prompt:'cwWhere',answer:o.where,choices:['cwGarden','cwStore'],cue:o.id==='garden'?'The first basin is in the water garden on the left.':'The second basin is inside the pump store on the right.'},
 {prompt:o.instruction,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:o.instruction,cue:'Ask to hear the actual ordered instruction again.'},
 {prompt:'cwNext',answer:o.next,choices:o.id==='garden'?['cwOpenRight','cwOpenLeft']:['cwRight','cwLeft'],cue:o.id==='garden'?'After choosing left, open the left branch.':'After closing left, redirect the source right.'},
 {prompt:'cwLast',answer:o.last,choices:['cwOpenLeft','cwOpenRight'],cue:o.id==='garden'?'The garden needs the open left branch.':'The final action opens the right branch to the store.'},
 {prompt:'cwPlan',answer:o.plan,choices:['cwGardenPlan','cwStorePlan'],cue:'Combine this request’s actions in their correct order.'},
 {prompt:'cwPlan',answer:o.plan,choices:['cwStorePlan','cwGardenPlan'],cue:'Confirm the same practised plan. You may write before opening current help.'},
 ][s.turn]||null;}
export const canalLine=(id,words)=>CANAL_LINES[id]||FARM_VILLAGE_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenCanalReply=(s,text,words)=>canalTurn(s)?.choices.find(id=>normalizeModelReply(canalLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export const CANAL_OPERATIONS=CANAL_ORDERS.flatMap(o=>o.operations);
export const canalNextOperation=s=>s.phase==='operating'?CANAL_OPERATIONS[s.operations.length]||null:null;
const choices=[...new Set(CANAL_ORDERS.flatMap((o,index)=>Array.from({length:7},(_,turn)=>canalTurn({reports:Array(index).fill('garden'),turn}).choices).flat()))];
export function applyCanalEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&s.phase==='inspecting'&&CANAL_INSPECTIONS.includes(e.id)){add(s.inspected,e.id);if(s.inspected.length===6)s.phase='talking';}
 const o=canalOrder(s),spec=canalTurn(s);
 if(s.phase==='talking'&&o&&spec){
  if(e.type==='hear'&&e.id===o.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===o.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:o.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-ordered-water-instruction'}].slice(-60);
   if(correct){s.turn++;clearTurn(s);if(s.turn===7){add(s.confirmed,o.id);clear(s);s.phase='operating';}}else s.supported=true;
  }
 }
 if(e.type==='operate'&&s.phase==='operating'&&e.operation===canalNextOperation(s)){
  const [action,side]=e.operation.split(':');
  if(action==='redirect'&&s.open!==null||action==='open'&&(s.open!==null||s.direction!==side)||action==='close'&&s.open!==side)return;
  if(action==='redirect')s.direction=side;else s.open=action==='open'?side:null;
  s.operations.push(e.operation);
  if(s.operations.length===(o.id==='garden'?2:5))s.phase='observing';
 }
 if(e.type==='observe'&&s.phase==='observing'&&e.id===o.id){add(s.delivered,e.id);s.phase='returning';}
 if(e.type==='report'&&s.phase==='returning'&&e.id===o.id){add(s.reports,e.id);clear(s);s.phase=s.reports.length===2?'reported':'talking';s.reported=s.phase==='reported';}
 if(e.type==='return'&&s.delivered.length&&['caretaker','selector','garden','store'].includes(e.id))add(s.returns,e.id);
 const r=CANAL_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['left','right'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase)){s.inspected=[...CANAL_INSPECTIONS];s.phase='talking';clear(s);}
  if(e.id==='garden-plan'&&!s.confirmed.includes('garden')){s.inspected=[...CANAL_INSPECTIONS];s.confirmed=['garden'];s.phase='operating';clear(s);}
  if(e.id==='garden'&&!s.reports.includes('garden')){s.inspected=[...CANAL_INSPECTIONS];s.confirmed=['garden'];s.operations=CANAL_OPERATIONS.slice(0,2);s.direction='left';s.open='left';s.delivered=['garden'];s.reports=['garden'];s.phase='talking';clear(s);}
  if(e.id==='store-plan'&&!s.confirmed.includes('store')){applyCanalEvent(s,{type:'skip',id:'garden'},true);s.confirmed=['garden','store'];s.phase='operating';clear(s);}
  if(e.id==='work'&&!s.reported){s.inspected=[...CANAL_INSPECTIONS];s.confirmed=['garden','store'];s.operations=[...CANAL_OPERATIONS];s.direction='right';s.open='right';s.delivered=['garden','store'];s.reports=['garden','store'];s.phase='reported';s.reported=true;clear(s);}
  if(e.id==='reading')s.readings=CANAL_READING.map(r=>r.id);
 }
}
function clearTurn(s){s.heard=false;s.models=[];s.supported=false;s.replayed=false;}
export function validateCanal(v){
 if(v===undefined)return freshCanal();
 const fail=()=>{throw new Error('This Canal Junction record is invalid. Your current game has not changed.');};
 const phases=['idle','inspecting','talking','operating','observing','returning','reported'];
 if(!v||!phases.includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||['heard','supported','replayed','reported','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||v.personal!==null&&!['left','right'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const inspected=list(v.inspected,CANAL_INSPECTIONS),confirmed=list(v.confirmed,['garden','store']),delivered=list(v.delivered,['garden','store']),reports=list(v.reports,['garden','store']),returns=list(v.returns,['caretaker','selector','garden','store']),readings=list(v.readings,CANAL_READING.map(r=>r.id)),practised=list(v.practised,choices);
 for(const a of [confirmed,delivered,reports])if(a.some((id,i)=>id!==['garden','store'][i]))fail();
 if(!Array.isArray(v.operations)||v.operations.length>5||v.operations.some((id,i)=>id!==CANAL_OPERATIONS[i]))fail();
 const operations=[...v.operations];let direction=null,open=null;
 for(const operation of operations){const [action,side]=operation.split(':');if(action==='redirect')direction=side;else open=action==='open'?side:null;}
 if(v.direction!==direction||v.open!==open||delivered.length>confirmed.length||reports.length>delivered.length||delivered.length>=1&&operations.length<2||delivered.length===2&&operations.length!==5||confirmed.length===0&&operations.length||confirmed.length===1&&operations.length>2||returns.length&&!delivered.length)fail();
 const before=['idle','inspecting'].includes(v.phase),spec=canalTurn(v),models=list(v.models,spec?.choices||[]);
 if(before&&(confirmed.length||operations.length||delivered.length||reports.length||v.turn||v.repetitions||practised.length)||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===6||!before&&inspected.length!==6||v.reported!==(v.phase==='reported')||v.phase==='reported'&&(confirmed.length!==2||delivered.length!==2||reports.length!==2)||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(v.phase==='talking'&&(reports.length>=2||confirmed.length!==reports.length||delivered.length!==reports.length||operations.length!==(reports.length?2:0)))fail();
 if(['operating','observing','returning'].includes(v.phase)){
  const finish=reports.length===0?2:5,start=reports.length===0?0:2;
  if(reports.length>=2||confirmed.length!==reports.length+1||operations.length<start||operations.length>finish||v.phase==='operating'&&(operations.length===finish||delivered.length!==reports.length)||v.phase==='observing'&&(operations.length!==finish||delivered.length!==reports.length)||v.phase==='returning'&&(operations.length!==finish||delivered.length!==reports.length+1))fail();
 }
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!CANAL_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,CANAL_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();
 const tokens=new Set(),attempts=v.attempts.map(a=>{
  const index=['garden','store'].indexOf(a?.id),step=index<0?null:canalTurn({reports:['garden','store'].slice(0,index),turn:a.turn});
  if(!step||!Number.isInteger(a.turn)||index>reports.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
  tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-ordered-water-instruction'};
 });
 return {phase:v.phase,inspected,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,operations,direction,open,delivered,reports,reported:v.reported,readings,readingModels,returns,personal:v.personal,discovery:v.discovery,attempts};
}
export function canalObjective(map,s=freshCanal(),facts={}){
 if(!['canaljunction','channelroute','watergarden','sluicehouse','pumpstore','caretakerhome'].includes(map))return null;
 if(s.phase==='idle')return 'Meet Hamid beside the supported plan board at Canal Junction.';
 if(s.phase==='inspecting')return 'Inspect the source, selector, both gates and the garden and store receiving basins.';
 if(s.phase==='talking')return s.reports.length?'Return to Hamid to agree the store route: close left, redirect right, then open right.':'Agree the garden route with Hamid: direct left, then open left.';
 if(s.phase==='operating')return ({'redirect:left':'Use the selector to direct the closed junction left.','open:left':'Open the left gate for the garden branch.','close:left':'Close the left gate before changing the direction.','redirect:right':'Both branches are closed. Use the selector to direct the junction right.','open:right':'Open the right gate for the store branch.'})[canalNextOperation(s)];
 if(s.phase==='observing')return s.reports.length?'Visit the receiving basin inside the pump store.':'Visit the receiving basin in the water garden.';
 if(s.phase==='returning')return 'Return to Hamid and report the basin you observed.';
 if(facts.canalPassed)return 'Both routes and the word trial are remembered. Revisit the controls and basins, or return to Farm Village.';
 return s.readings.length<4?'Compare Lubna’s four supported instruction examples in the sluice house.':'Meet Hamid for the Canal Junction word trial.';
}
