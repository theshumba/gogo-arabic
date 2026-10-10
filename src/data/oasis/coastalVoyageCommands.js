import {coastalVoyageReturnContext} from './coastalVoyagePlaces.js';
import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {coastalDeliveriesAvailable} from './coastalDeliveriesCommands.js';
import {coastalDeliveriesStoryReady} from './coastalDeliveriesReadiness.js';
import {freshCoastalVoyage,coastalVoyageConversation,coastalVoyageTurn,coastalVoyageReadings,coastalVoyageLine,coastalVoyageMeeting,coastalVoyageWorkTarget,COASTAL_VOYAGE_RETURNS,COASTAL_VOYAGE_DEMO_SKIPS} from './coastalVoyage.js';
import {COASTAL_VOYAGE_VARIANTS,COASTAL_VOYAGE_WORK_STEPS} from './coastalVoyageWork.js';
import {projectCoastalVoyageSpace} from './coastalVoyageProjection.js';
export const coastalVoyageAvailable=(state,demo=false)=>Boolean(demo||coastalDeliveriesAvailable(state)&&state.opening?.facts?.coastalDeliveriesPassed&&state.opening?.trialHistory?.some(t=>t.district==='coastalDeliveries'&&t.status==='passed')&&coastalDeliveriesStoryReady(state.oasisJourney?.coastalDeliveries));
export function coastalVoyageCanWrite(o,s,demo=false){const c=coastalVoyageConversation(s),t=coastalVoyageTurn(s);return Boolean(t?.familiarWrite&&(demo||o?.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenCoastalVoyageReply=(s,text)=>typeof text==='string'?coastalVoyageTurn(s)?.choices.find(id=>normalizeModelReply(coastalVoyageLine(id)?.ar)===normalizeModelReply(text))||null:null;
export function canonicalCoastalVoyageCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.coastalVoyage||freshCoastalVoyage();if(!e||!o?.position||!coastalVoyageAvailable(state,demo)||state.time?.isPaused||physical.halted||!physical.player||physical.player.map!==o.map||physical.player.x!==o.position.x||physical.player.y!==o.position.y||physical.player.dir!==o.position.dir||!Object.hasOwn(physical,'playerTarget')||physical.playerTarget||!Array.isArray(physical.entityTargets))return null;
 const map=projectCoastalVoyageSpace(o.map,s.work);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.playerTarget&&physical.playerTarget.map===o.map&&(physical.playerTarget.x!==o.position.x||physical.playerTarget.y!==o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(x=>x.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;},person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('coastalVoyageZaki')&&COASTAL_VOYAGE_VARIANTS.includes(e.variant)?{type:e.type,variant:e.variant,map:o.map,person:'coastalVoyageZaki'}:null;
 const meet=coastalVoyageMeeting(s);if(e.type==='meet')return meet&&e.person===meet[1]&&o.map===meet[2]&&person(e.person)?{type:e.type,person:e.person,map:o.map}:null;
 const c=coastalVoyageConversation(s),t=coastalVoyageTurn(s),target=coastalVoyageWorkTarget(s);
 if(e.type==='skip'){
  const same=(!s.variant||!e.variant||s.variant===e.variant)&&(e.variant===undefined||COASTAL_VOYAGE_VARIANTS.includes(e.variant)),located=c?person(c.person):target?o.map===target.map&&object(target.object):s.phase==='remembered'&&(person('coastalVoyageAmin')||coastalVoyageReadings(s).some(r=>o.map===r.map&&object(r.object)));
  return demo&&same&&located&&COASTAL_VOYAGE_DEMO_SKIPS.includes(e.id)?{type:e.type,id:e.id,variant:s.variant||e.variant||'office-first'}:null;
 }
 if(e.type==='work'){
  const n=s.work.tasks.length;if(!target||e.id!==COASTAL_VOYAGE_WORK_STEPS[n]||e.revision!==s.revision||e.workRevision!==n||o.map!==target.map||!object(target.object)||!taught(target.words)||!['set-earlier-work','take-strip-work','first-stop-work','second-stop-work','mount-account-work','journey-work'].includes(s.phase)||!Object.entries(target.payload).every(([k,v])=>e[k]===v))return null;
  return {type:e.type,id:e.id,revision:s.revision,workRevision:n,map:o.map,...target.payload};
 }
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={id:c.id,turn:s.turn,revision:s.revision,map:o.map,person:c.person};
  if(e.type==='answer'){if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!coastalVoyageCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;const selected=e.mode==='written'?writtenCoastalVoyageReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;}
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=coastalVoyageReadings(s).find(x=>x.id===e.id);if(['reading-model','reading'].includes(e.type)){if(s.phase!=='remembered'||!r||o.map!==r.map||!object(r.object)||!taught(r.words))return null;const line=e.type==='reading-model'?e.line:e.selected;return r.models.includes(line)?{type:e.type,id:r.id,map:o.map,...(e.type==='reading-model'?{line}:{selected:line})}:null;}
 if(e.type==='return'){const returnContext=coastalVoyageReturnContext(e.id,s.variant);return s.phase==='remembered'&&returnContext&&person(COASTAL_VOYAGE_RETURNS[e.id])&&taught(returnContext.words)&&e.line===returnContext.line?{type:e.type,id:e.id,line:returnContext.line,map:o.map}:null;}
 if(e.type==='rest')return map.objects.some(x=>x.activity==='coastal-voyage-rest'&&near(x))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.phase==='remembered'&&object('coastalVoyage-comparison-card')&&taught(['khutta','taghyir','wijha'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.phase==='remembered'&&person('coastalVoyageSafiya')&&['ask-again','recount-route'].includes(e.id)&&taught(['mada','safar'])?{type:e.type,id:e.id,map:o.map}:null;return null;
}
