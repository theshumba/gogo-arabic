import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {freshMountainShelter,mountainShelterConversation,mountainShelterTurn,mountainShelterReadings,mountainShelterInspections,SHELTER_RETURNS,SHELTER_VARIANTS,SHELTER_ORDERS,MOUNTAIN_SHELTER_LINES,MOUNTAIN_SHELTER_DEMO_SKIPS} from './mountainShelter.js';
import {MOUNTAIN_SHELTER_SPACES as spaces} from './mountainShelterPlaces.js';
import {MOUNTAIN_SHELTER_ACTORS as actors,SHELTER_DYNAMIC_IDS,shelterBlocked} from './mountainShelterWork.js';
import {mountainShelterAvailable,canonicalMountainShelterWorkCommand} from './mountainShelterWorkCommands.js';
export function mountainShelterPeople(map,s){return [...(spaces[map]?.people||[]).filter(p=>!SHELTER_DYNAMIC_IDS.includes(p.id)),...Object.entries(s.work.actors).filter(([,a])=>a.map===map).map(([role,a])=>({id:actors[role].person,...a}))];}
export function mountainShelterCanWrite(o,s,demo=false){const t=mountainShelterTurn(s),c=mountainShelterConversation(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenMountainShelterReply=(s,text)=>mountainShelterTurn(s)?.choices.find(id=>normalizeModelReply(MOUNTAIN_SHELTER_LINES[id]?.ar)===normalizeModelReply(text))||null;
export function canonicalMountainShelterCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.mountainShelter||freshMountainShelter();
 if(!e||!o?.position||!mountainShelterAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 if(e.type==='skip')return demo&&MOUNTAIN_SHELTER_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||SHELTER_VARIANTS.includes(e.variant))&&(e.order===undefined||SHELTER_ORDERS.includes(e.order))?{type:e.type,id:e.id,variant:s.variant||e.variant||'sami-quiet',order:s.order||e.order||'cloth-first'}:null;
 if(['worker-step','worker-warp','worker-arrived','worker-work'].includes(e.type))return canonicalMountainShelterWorkCommand(state,e,demo,physical);
 // Conversation completion alone owns request, work-start and report consequences.
 if(['record-requests','reserve-supplies','start-job','check-place','correct-assignments','keep-promise','report-work'].includes(e.type))return null;
 const map=spaces[o.map],people=mountainShelterPeople(o.map,s);
 if(!map||shelterBlocked(o.map,o.position.x,o.position.y)||people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('shelterbasimcoordinator')&&SHELTER_VARIANTS.includes(e.variant)&&SHELTER_ORDERS.includes(e.order)?{type:e.type,variant:e.variant,order:e.order}:null;
 if(e.type==='meet'){
  const id=s.phase.startsWith('find-')?s.phase.slice(5):null,c=id?mountainShelterConversation({...s,phase:id+'-talk'}):null;
  return c&&o.map===c.map&&e.person===c.person&&person(c.person)?{type:e.type,person:c.person,map:o.map}:null;
 }
 const inspection=mountainShelterInspections().find(r=>r.id===e.id);
 if(['inspection-model','inspection'].includes(e.type)){
  if(!inspection||s.phase!=='inspect-'+inspection.id||o.map!==inspection.map||!object(inspection.object)||!taught(inspection.words))return null;
  return e.type==='inspection-model'?inspection.models.includes(e.line)?{type:e.type,id:inspection.id,line:e.line,map:o.map}:null:inspection.models.includes(e.selected)?{type:e.type,id:inspection.id,selected:e.selected,map:o.map}:null;
 }
 const reading=mountainShelterReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!reading||o.map!==reading.map||!object(reading.object)||!taught(reading.words))return null;
  return e.type==='reading-model'?reading.models.includes(e.line)?{type:e.type,id:reading.id,line:e.line,map:o.map}:null:reading.models.includes(e.selected)?{type:e.type,id:reading.id,selected:e.selected,map:o.map}:null;
 }
 const c=mountainShelterConversation(s),t=mountainShelterTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!mountainShelterCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenMountainShelterReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(SHELTER_RETURNS,e.id)&&person(SHELTER_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return s.phase!=='idle'&&map.objects.some(p=>p.activity==='shelter-rest'&&near(p))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='shelterstore'&&object('shelter-store-old-card')&&taught(['haja','shart'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.reported&&['work-memory','quiet-memory'].includes(e.id)&&person(e.id==='work-memory'?SHELTER_RETURNS.sami:SHELTER_RETURNS.rana)&&taught(['raha','waad'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
