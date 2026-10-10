import {freshPalaceArrival,applyPalaceArrivalEvent,validatePalaceArrival,PALACE_ARRIVAL_PHASES,palaceArrivalConversation,palaceArrivalNextPerson,palaceArrivalReadings} from './palaceArrival.js';
import {PALACE_ARRIVAL_SPACES} from './palaceArrivalPlaces.js';
import {PALACE_ARRIVAL_VARIANTS} from './palaceArrivalWork.js';
// Source chapter authoring, explicitly demo-only. No normal predecessor is constructed.
export const PALACE_ARRIVAL_DEMO_MOMENTS={...Object.fromEntries(PALACE_ARRIVAL_PHASES.map(phase=>[phase,{title:phase.replaceAll('-',' '),phase}])),...Object.fromEntries(['original','amendment','library','garden'].map(id=>[id+'-reading',{title:'The '+id+' reading',phase:'reported',reading:id}])),remembered:{title:'The petition accounts remembered',phase:'reported',remembered:true}};
export function palaceArrivalDemoMoment(id,variant){
 const target=PALACE_ARRIVAL_DEMO_MOMENTS[id];if(!target||!PALACE_ARRIVAL_VARIANTS.includes(variant))return null;
 const s=freshPalaceArrival(),run=e=>{if(!applyPalaceArrivalEvent(s,e,{demo:true}))throw Error('Invalid authored Palace Arrival demo event.');};
 if(target.phase!=='idle')run({type:'start',variant});
 let guard=0;while(s.phase!==target.phase){if(++guard>30)throw Error('Invalid Palace chapter target.');
  const c=palaceArrivalConversation(s);if(c){run({type:'skip',id:c.id,variant});continue;}
  const person=palaceArrivalNextPerson(s);if(person){run({type:'meet',person});continue;}
  const skip={'inspect-files':'file-inspection','file-first':'first-registration','file-second':'second-registration'}[s.phase];if(!skip)throw Error('No authored Palace continuation.');run({type:'skip',id:skip,variant});
 }
 if(target.remembered)run({type:'skip',id:'reading',variant});
 return validatePalaceArrival(s,{demo:true});
}
export function palaceArrivalDemoPose(id,variant){
 const target=PALACE_ARRIVAL_DEMO_MOMENTS[id],s=palaceArrivalDemoMoment(id,variant);if(!target||!s)return null;
 const c=palaceArrivalConversation(s),person=c?.person||palaceArrivalNextPerson(s)||(target.remembered?'palaceArrivalSami':s.phase==='idle'?'palaceArrivalNadir':null);
 if(person){for(const [map,space]of Object.entries(PALACE_ARRIVAL_SPACES)){const p=space.people.find(p=>p.id===person);if(p)return {map,position:{x:p.x-1,y:p.y,dir:'right'}};}}
 const reading=target.reading&&palaceArrivalReadings(s).find(r=>r.id===target.reading),object=reading?.object||({'inspect-files':'palaceArrival-old-register-card','file-first':'palaceArrival-first-form-card','file-second':'palaceArrival-second-form-card'}[s.phase]);
 if(object){for(const[map,space]of Object.entries(PALACE_ARRIVAL_SPACES)){const obj=space.objects.find(o=>o.id===object),b=obj?.on&&space.objects.find(o=>o.id===obj.on);if(b)return {map,position:{x:b.x-1,y:b.y,dir:'right'}};}}
 return {map:'palaceArrivalGate',position:{x:37,y:32,dir:'right'}};
}
