import {freshBedouinDeparture,applyBedouinDepartureEvent,validateBedouinDeparture} from './bedouinDeparture.js';
import {BEDOUIN_DEPARTURE_LOADS as loads,BEDOUIN_DEPARTURE_COMPANION as companion} from './bedouinDeparturePlaces.js';
export const BEDOUIN_DEPARTURE_DEMO_MOMENTS={
 plan:{title:'Dividing the council load',map:'departurecircle',position:{x:33,y:28,dir:'right'}},
 companion:{title:'Finding Murad beside the benches',map:'packingroute',position:{x:17,y:22,dir:'right'}},
 brief:{title:'Clarifying the divided load',map:'packingroute',position:{x:17,y:22,dir:'right'}},
 packing:{title:'Beginning the shared loading',map:'packingroute',position:{x:17,y:22,dir:'right'}},
 carrying:{title:'Carrying the two separate bundles',map:'packingroute',position:{x:29,y:22,dir:'right'}},
 loaded:{title:'Inspecting the completed loading',map:'packingroute',position:{x:28,y:21,dir:'up'}},
 inspection:{title:'Returning to Murad after inspection',map:'packingroute',position:{x:29,y:23,dir:'right'}},
 loading:{title:'Explaining who carried each bundle',map:'packingroute',position:{x:29,y:23,dir:'right'}},
 store:{title:'Hearing the changed evening plan',map:'caravanstore',position:{x:12,y:10,dir:'right'}},
 route:{title:'Keeping the onward destination distinct',map:'maptent',position:{x:12,y:11,dir:'right'}},
 council:{title:'Keeping the promise to the council',map:'counciltent',position:{x:12,y:10,dir:'right'}},
 road:{title:'Retelling the plan to a new listener',map:'mountainroad',position:{x:30,y:27,dir:'right'}},
 remembered:{title:'Reading the revised evening account',map:'counciltent',position:{x:9,y:9,dir:'up'}},
 personal:{title:'Choosing rest or companionship',map:'counciltent',position:{x:12,y:10,dir:'right'}},
};
// Independent authored chapter fixtures. No walked path, teaching or reply is inferred.
export function bedouinDepartureDemoMoment(id,order,lastLandmark,minute){
 if(!Object.hasOwn(BEDOUIN_DEPARTURE_DEMO_MOMENTS,id)||!['blue','green'].includes(order)||!['hill','valley'].includes(lastLandmark)||!Number.isSafeInteger(minute)||minute<0)return null;
 const s=freshBedouinDeparture(),event=e=>applyBedouinDepartureEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,order,lastLandmark,minute}),meet=person=>event({type:'meet',person});
 if(id==='plan')event({type:'start',order,lastLandmark});
 else if(['companion','brief'].includes(id)){skip('plan');if(id==='brief')meet(companion.person);}
 else if(['packing','carrying','loaded'].includes(id)){
  skip('brief');
  if(id!=='packing'){
   event({type:'start-packing',order});
   const other=order==='blue'?'green':'blue',source=loads[other].source;
   s.work.workerStage=id==='carrying'?'carrying':'ready';
   s.work.loads[order]=id==='carrying'?'player':'loaded';s.work.loads[other]=id==='carrying'?'companion':'loaded';
   s.work.companion=id==='carrying'?{map:source.map,x:source.x,y:source.y+1,dir:'up'}:{...companion.report};
   if(id==='loaded')s.work.phase='await-inspection';
  }
 }else if(['inspection','loading'].includes(id)){skip('packing');if(id==='loading')meet(companion.person);}
 else if(['store','route','council','road'].includes(id)){
  skip({store:'loading',route:'store',council:'route',road:'council'}[id]);
  meet({store:'tamimstorekeeper',route:'nuhaplanner',council:'sufyanscholar',road:'hafsatraveller'}[id]);
 }else if(id==='remembered')skip('road');
 else if(id==='personal')skip('reading');
 return validateBedouinDeparture(s,{demo:true});
}
