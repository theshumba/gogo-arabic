import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {freshMountainArrival,mountainArrivalConversation,mountainArrivalTurn,mountainArrivalReadings,MOUNTAIN_ARRIVAL_LINES,ARRIVAL_RETURNS,MOUNTAIN_ARRIVAL_DEMO_SKIPS} from './mountainArrival.js';
import {projectMountainArrivalSpace} from './mountainArrivalProjection.js';
import {canonicalMountainArrivalWorkCommand,mountainArrivalAvailable} from './mountainArrivalWorkCommands.js';
export function mountainArrivalCanWrite(o,s,demo=false){const t=mountainArrivalTurn(s),c=mountainArrivalConversation(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenMountainArrivalReply=(s,text)=>mountainArrivalTurn(s)?.choices.find(id=>normalizeModelReply(MOUNTAIN_ARRIVAL_LINES[id]?.ar)===normalizeModelReply(text))||null;
export function canonicalMountainArrivalCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.mountainArrival||freshMountainArrival();if(!e||!o?.position||!mountainArrivalAvailable(state,demo))return null;
 if(e.type==='skip')return demo&&MOUNTAIN_ARRIVAL_DEMO_SKIPS.includes(e.id)&&(e.situation===undefined||['heat','cold'].includes(e.situation))?{type:'skip',id:e.id,situation:s.situation||e.situation||'heat'}:null;
 if(['traveller-step','traveller-warp','traveller-arrived'].includes(e.type))return ['escort','returning'].includes(s.phase)?canonicalMountainArrivalWorkCommand(state,e,demo,physical):null;
 // Dialogue owns these consequences, so callers cannot bypass a response with a work command.
 if(['start-request','clarify-request','confirm-plan','confirm-rest','receive-account','report-arrival'].includes(e.type))return null;
 const map=projectMountainArrivalSpace(o.map,s.work);if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('ridgezaynacoordinator')&&['heat','cold'].includes(e.situation)?{type:'start',situation:e.situation,map:o.map,person:'ridgezaynacoordinator'}:null;
 if(e.type==='meet'){
  const expected={'find-guest':'ridgekamaltraveller',escort:'ridgekamaltraveller','find-watch':'ridgelatifawatcher','find-guide':'ridgemahirteacher','find-coordinator':'ridgezaynacoordinator'}[s.phase];
  if(s.phase==='escort'&&s.work.phase!=='await-rest')return null;
  return expected&&e.person===expected&&person(expected)?{type:'meet',person:expected,map:o.map}:null;
 }
 const reading=mountainArrivalReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!reading||o.map!==reading.map||!object(reading.object)||!taught(reading.words))return null;
  return e.type==='reading-model'?reading.models.includes(e.line)?{type:e.type,id:reading.id,line:e.line,map:o.map}:null:reading.models.includes(e.selected)?{type:e.type,id:reading.id,selected:e.selected,map:o.map}:null;
 }
 const c=mountainArrivalConversation(s),t=mountainArrivalTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const expected={welcome:'idle',request:'idle',clarification:'await-clarification',plan:'await-confirmation',rest:'await-rest',account:'await-account',weather:'await-report',guide:'await-report',report:'await-report'}[c.id];if(s.work.phase!==expected)return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!mountainArrivalCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenMountainArrivalReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:'answer',...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(ARRIVAL_RETURNS,e.id)&&person(ARRIVAL_RETURNS[e.id])?{type:'return',id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(p=>p.activity==='ridge-arrival-rest'&&near(p))?{type:'rest',map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='lowerlookout'&&object('ridge-lookout-snow-card')&&taught(['dabab','thalj'])?{type:'discover',map:o.map}:null;
 if(e.type==='personal')return s.reported&&['rest','companionship'].includes(e.id)&&person('ridgerubaguide')&&taught(['raha','musaada'])?{type:'personal',id:e.id,map:o.map}:null;
 return null;
}
