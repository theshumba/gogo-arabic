import {FARM_HARVEST_INSPECTIONS,FARM_HARVEST_READING,FARM_HARVEST_TALK_WORDS,harvestConversation,harvestTurn,writtenHarvestReply} from './harvest.js';
import {FARM_HARVEST_WORDS} from './harvestCurriculum.js';
import {HARVEST_WORKER_STATIONS} from './harvestPlaces.js';
import {harvestWorkerPositions,harvestWorkerRoute,harvestWorkerAt} from './harvestWork.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {NATIVE_WORDS} from './roadCurriculum.js';

export function canonicalHarvestCommand(state,event,demo=false){
 if(!event||!demo&&(!state.opening?.facts.farmWorkshopsPassed||!state.oasisJourney.campaign?.pages.includes('desert_marketplace')))return null;
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney.harvest;
 if(!o||!s||!o.position)return null;
 const map=getOpeningMap(o.map,o.facts,null,undefined,state.oasisJourney),p=o.position;
 if(!map)return null;
 const taught=ids=>demo||ids.every(id=>o.words[id]?.taughtAt);
 const near=target=>{
  if(openingBlocked(map,p.x,p.y))return false;
  const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};
  return Math.max(b.x-p.x,0,p.x-b.x-b.width+1)+Math.max(b.y-p.y,0,p.y-b.y-b.height+1)<=1;
 };
 const by=predicate=>[...map.interactions,...map.people].some(t=>predicate(t)&&near(t));
 const plan=()=>o.map==='harvestgreen'&&by(t=>t.activity==='harvest-plan'||t.activity==='harvest-role'&&t.role==='coordinator');
 const occupied=(id,to,x,y)=>{
  const region=getOpeningMap(to,{},null,undefined,state.oasisJourney),person=HARVEST_WORKER_STATIONS[id].person;
  return !region||openingBlocked(region,x,y,false)||region.people.some(n=>n.id!==person&&n.x===x&&n.y===y)||o.map===to&&p.x===x&&p.y===y;
 };
 if(['worker-step','worker-warp'].includes(event.type)){
  if(state.time?.isPaused)return null;
  const old=harvestWorkerPositions(s)[event.role];
  if(!old||!Number.isInteger(event.x)||!Number.isInteger(event.y)||!['up','down','left','right'].includes(event.dir))return null;
  if(event.type==='worker-step'){
   if(event.map!==old.map||Math.abs(event.x-old.x)+Math.abs(event.y-old.y)>1||occupied(event.role,old.map,event.x,event.y))return null;
  }else{
   const route=harvestWorkerRoute(s,event.role),w=route.warp;
   if(!w||old.x!==route.x||old.y!==route.y||old.dir!==route.dir||event.map!==w.to||event.x!==w.x||event.y!==w.y||event.dir!==w.dir||occupied(event.role,w.to,w.x,w.y))return null;
  }
  return {type:'worker-position',role:event.role,map:event.map,x:event.x,y:event.y,dir:event.dir};
 }
 if(event.type==='prepare'){
  const minute=state.time?.totalGameMinutes;
  if(event.role!=='cook'||s.phase!=='preparing'||!harvestWorkerAt(s,'cook')||!taught(FARM_HARVEST_TALK_WORDS)||state.time?.isPaused||!Number.isSafeInteger(minute)||minute<0||event.step!==undefined&&event.step!==s.prepareProgress+1)return null;
  const last=s.preparationMinute??null;
  if(last===null||minute<last)return {type:'preparation-clock',minute};
  if(minute<=last)return null;
  return {type:'prepare',role:'cook',map:'harvestkitchen',step:s.prepareProgress+1,minute};
 }
 let allowed=false;
 const known=taught(FARM_HARVEST_TALK_WORDS),conversation=harvestConversation(s);
 if(['start','report'].includes(event.type))allowed=plan()&&(event.type==='start'||known);
 if(event.type==='inspect')allowed=FARM_HARVEST_INSPECTIONS.some(i=>i.id===event.id&&i.map===o.map)&&by(t=>t.inspection===event.id);
 if(['hear','help','model','replay','answer'].includes(event.type))allowed=Boolean(conversation&&harvestTurn(s)&&o.map===conversation.map&&known&&by(t=>t.role===conversation.role&&t.activity==='harvest-role'));
 if(event.type==='assign')allowed=known&&plan();
 if(event.type==='gather')allowed=known&&event.role==='grower'&&o.map==='harvestfieldroute'&&harvestWorkerAt(s,'grower')&&by(t=>t.activity==='harvest-source');
 if(event.type==='begin-carrier')allowed=known&&o.map==='harvestfieldroute'&&harvestWorkerAt(s,'carrier')&&by(t=>t.role==='carrier');
 const handoffs={'collect-barn':['harvestfieldroute','site','harvest-collect'],'place-barn':['harvestbarn','barn','harvest-barn'],'collect-meal':['harvestbarn','meal','harvest-meal-pickup'],'place-meal':['harvestkitchen','kitchen','harvest-preparation']};
 if(handoffs[event.type]){const[room,station,activity]=handoffs[event.type];allowed=known&&event.role==='carrier'&&o.map===room&&harvestWorkerAt(s,'carrier',station)&&by(t=>t.activity===activity);}
 if(event.type==='allocate')allowed=known&&o.map==='harvestbarn'&&harvestWorkerAt(s,'carrier','barn')&&by(t=>t.activity==='harvest-barn');
 if(event.type==='serve')allowed=known&&event.role==='cook'&&o.map==='harvestkitchen'&&harvestWorkerAt(s,'cook','serving')&&by(t=>t.activity==='harvest-serving');
 if(event.type==='check')allowed=known&&o.map==='harvestkitchen'&&by(t=>t.activity==='harvest-serving');
 if(event.type==='return')allowed=Object.hasOwn(HARVEST_WORKER_STATIONS,event.id)&&by(t=>t.role===event.id&&t.activity==='harvest-role');
 const reading=FARM_HARVEST_READING.find(r=>r.id===event.id);
 if(['reading-model','reading'].includes(event.type))allowed=Boolean(o.map==='seedlibrary'&&reading&&taught(reading.words)&&by(t=>t.activity==='harvest-reading'));
 if(event.type==='personal')allowed=o.map==='seedlibrary'&&taught(['ajma','ahmil','ujahhiz'])&&by(t=>t.activity==='harvest-personal');
 if(event.type==='discover')allowed=o.map==='camproad'&&by(t=>t.activity==='harvest-discover');
 if(event.type==='skip')allowed=demo;
 if(!allowed)return null;
 if(event.type==='answer')return {type:'answer',id:event.id,turn:event.turn,selected:event.mode==='written'?writtenHarvestReply(s,event.text,{...NATIVE_WORDS,...FARM_HARVEST_WORDS}):event.selected,mode:event.mode,token:event.token,at:event.at};
 const keys={start:[],report:[],inspect:['id'],hear:['id','turn'],help:[],model:['id'],replay:[],assign:['id','task'],gather:['role','item','quantity'],'begin-carrier':[],'collect-barn':['role','item','quantity'],'place-barn':['role','item','quantity'],allocate:['meal','reserve'],'collect-meal':['role','item','quantity'],'place-meal':['role','item','quantity'],serve:['role','item','quantity'],check:['condition'],return:['id'],'reading-model':['id','line'],reading:['id','selected'],personal:['id'],discover:[],skip:['id']}[event.type];
 if(!keys)return null;
 const canonical={type:event.type,map:o.map,...Object.fromEntries(keys.map(k=>[k,event[k]]))};
 if(event.type==='place-meal'){
  if(!Number.isSafeInteger(state.time?.totalGameMinutes)||state.time.totalGameMinutes<0)return null;
  canonical.minute=state.time.totalGameMinutes;
 }
 return canonical;
}
