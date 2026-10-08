import {ANIMAL_CARE_INSPECTIONS,ANIMAL_CARE_READING,ANIMAL_CARE_TALK_WORDS,animalCareCase,writtenAnimalCareReply} from './animalCare.js';
import {ANIMAL_CARE_WORKER_STATIONS} from './animalCarePlaces.js';
import {animalCareKeeperAt,animalCareKeeperPositions,animalCareKeeperRoute} from './animalCareWork.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {NATIVE_WORDS} from './roadCurriculum.js';
import {ANIMAL_CARE_WORDS} from './animalCareCurriculum.js';

// The player room and saved worker square are authority, never payload room/arrival claims.
export function canonicalAnimalCareCommand(state,event,demo=false){
 if(!event||!demo&&(!state.opening.facts.orchardPassed||!state.oasisJourney.campaign.pages.includes('desert_marketplace')))return null;
 const o=demo?state.demo.opening:state.opening,s=state.oasisJourney.animalCare,c=animalCareCase(s),taught=ids=>demo||ids.every(id=>o.words[id]?.taughtAt);
 const map=getOpeningMap(o.map,o.facts,null,undefined,state.oasisJourney),p=o.position;
 const near=target=>{
  if(!p||openingBlocked(map,p.x,p.y))return false;
  const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};
  return Math.max(b.x-p.x,0,p.x-b.x-b.width+1)+Math.max(b.y-p.y,0,p.y-b.y-b.height+1)<=1;
 };
 const by=predicate=>[...map.interactions,...map.people].some(t=>predicate(t)&&near(t));
 const plan=()=>o.map==='keepersyard'&&by(t=>t.activity==='animal-care-plan');
 if(['keeper-step','keeper-warp'].includes(event.type)){
  const id=event.id,old=animalCareKeeperPositions(s)[id];if(!old)return null;
  let next;
  if(event.type==='keeper-step'){
   if(event.map!==old.map||!['up','down','left','right'].includes(event.dir)||Math.abs(event.x-old.x)+Math.abs(event.y-old.y)>1)return null;
   next={map:old.map,x:event.x,y:event.y,dir:event.dir};
  }else{
   const route=animalCareKeeperRoute(s,id);
   if(!route.warp||old.x!==route.x||old.y!==route.y||event.map!==route.warp.to||event.x!==route.warp.x||event.y!==route.warp.y||event.dir!==route.warp.dir)return null;
   next={map:event.map,x:event.x,y:event.y,dir:event.dir};
  }
  const region=getOpeningMap(next.map,{},null,undefined,state.oasisJourney),person=ANIMAL_CARE_WORKER_STATIONS[id].person;
  if(!region||openingBlocked(region,next.x,next.y,false)||region.people.some(n=>n.id!==person&&n.x===next.x&&n.y===next.y)||o.map===next.map&&p.x===next.x&&p.y===next.y)return null;
  return {type:'keeper-position',id,...next};
 }
 let allowed=false;
 if(['start','report'].includes(event.type))allowed=plan();
 if(event.type==='inspect')allowed=ANIMAL_CARE_INSPECTIONS.some(i=>i.id===event.id&&i.map===o.map)&&by(t=>t.inspection===event.id);
 if(['hear','help','model','replay','answer'].includes(event.type))allowed=Boolean(c&&plan()&&taught(ANIMAL_CARE_TALK_WORDS));
 if(event.type==='collect')allowed=Boolean(c&&event.id===c.id&&o.map===c.source&&animalCareKeeperAt(s,c.id,'source')&&taught(ANIMAL_CARE_TALK_WORDS)&&by(t=>t.case===c.id&&['animal-care-source','animal-care-worker'].includes(t.activity)));
 if(event.type==='work')allowed=Boolean(c&&event.id===c.id&&o.map===c.site&&animalCareKeeperAt(s,c.id,'site')&&taught(ANIMAL_CARE_TALK_WORDS)&&by(t=>t.case===c.id&&['animal-care-worker','animal-care-condition'].includes(t.activity)));
 if(event.type==='verify')allowed=Boolean(c&&event.id===c.id&&o.map===c.site&&taught(['ulahiz','maa','hawd','bab','muslah'])&&by(t=>t.case===c.id&&t.activity==='animal-care-condition'));
 if(event.type==='return')allowed=({keeper:'keepersyard',pasture:'pastureroute',stable:'animalstable',store:'animalfeedstore'})[event.id]===o.map&&by(t=>t.returnId===event.id||event.id==='keeper'&&t.activity==='animal-care-plan'||event.id==='pasture'&&['animal-care-discover','animal-care-worker','animal-care-condition'].includes(t.activity)||event.id==='stable'&&t.case==='gate'&&['animal-care-worker','animal-care-condition'].includes(t.activity));
 const r=ANIMAL_CARE_READING.find(r=>r.id===event.id);
 if(['reading-model','reading'].includes(event.type))allowed=Boolean(o.map==='keeperhome'&&r&&taught(r.words)&&by(t=>t.activity==='animal-care-reading'));
 if(event.type==='personal')allowed=o.map==='keeperhome'&&taught(['riaya','islah'])&&by(t=>t.activity==='animal-care-personal');
 if(event.type==='discover')allowed=o.map==='pastureroute'&&by(t=>t.activity==='animal-care-discover');
 if(event.type==='skip')allowed=demo;
 if(!allowed)return null;
 if(event.type==='answer')return {type:'answer',id:event.id,turn:event.turn,selected:event.mode==='written'?writtenAnimalCareReply(s,event.text,{...NATIVE_WORDS,...ANIMAL_CARE_WORDS}):event.selected,mode:event.mode,token:event.token,at:event.at};
 const keys={start:[],report:['id'],inspect:['id'],hear:['id','turn'],help:[],model:['id'],replay:[],collect:['id','supply'],work:['id','supply'],verify:['id','condition'],return:['id'],'reading-model':['id','line'],reading:['id','selected'],personal:['id'],discover:[],skip:['id']}[event.type];
 return {type:event.type,map:o.map,...Object.fromEntries(keys.map(k=>[k,event[k]]))};
}
