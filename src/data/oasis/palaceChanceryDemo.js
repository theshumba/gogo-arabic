import {freshPalaceChancery,applyPalaceChanceryEvent,validatePalaceChancery,PALACE_CHANCERY_PHASES,palaceChanceryConversation,palaceChanceryNextPerson,palaceChanceryReadings} from './palaceChancery.js';
import {PALACE_CHANCERY_SPACES} from './palaceChanceryPlaces.js';
import {PALACE_CHANCERY_VARIANTS} from './palaceChanceryWork.js';
// Source chapter authoring, explicitly demo-only. No normal predecessor is constructed.
export const PALACE_CHANCERY_DEMO_MOMENTS={...Object.fromEntries(PALACE_CHANCERY_PHASES.map(phase=>[phase,{title:phase.replaceAll('-',' '),phase}])),...Object.fromEntries(['original','amendment','library','garden'].map(id=>[id+'-reading',{title:'The '+id+' reading',phase:'reported',reading:id}])),remembered:{title:'The letters remembered',phase:'reported',remembered:true}};
export function palaceChanceryDemoMoment(id,variant){
 const target=PALACE_CHANCERY_DEMO_MOMENTS[id];if(!target||!PALACE_CHANCERY_VARIANTS.includes(variant))return null;
 const s=freshPalaceChancery(),run=e=>{if(!applyPalaceChanceryEvent(s,e,{demo:true}))throw Error('Invalid authored Letter Chancery demo event.');};
 if(target.phase!=='idle')run({type:'start',variant});
 let guard=0;while(s.phase!==target.phase){if(++guard>30)throw Error('Invalid Palace chapter target.');
  const c=palaceChanceryConversation(s);if(c){run({type:'skip',id:c.id,variant});continue;}
  const person=palaceChanceryNextPerson(s);if(person){run({type:'meet',person});continue;}
  const skip={'first-writing':'first-writing','first-despatch':'first-despatch','second-writing':'second-writing','second-despatch':'second-despatch'}[s.phase];if(!skip)throw Error('No authored Palace continuation.');run({type:'skip',id:skip,variant});
 }
 if(target.remembered)run({type:'skip',id:'reading',variant});
 return validatePalaceChancery(s,{demo:true});
}
export function palaceChanceryDemoPose(id,variant){
 const target=PALACE_CHANCERY_DEMO_MOMENTS[id],s=palaceChanceryDemoMoment(id,variant);if(!target||!s)return null;
 const c=palaceChanceryConversation(s),person=c?.person||palaceChanceryNextPerson(s)||(target.remembered?'palaceChanceryTalal':s.phase==='idle'?'palaceChanceryMaha':null);
 if(person){for(const [map,space]of Object.entries(PALACE_CHANCERY_SPACES)){const p=space.people.find(p=>p.id===person);if(p)return {map,position:{x:p.x-1,y:p.y,dir:'right'}};}}
 const reading=target.reading&&palaceChanceryReadings(s).find(r=>r.id===target.reading),object=reading?.object||({'first-writing':'palaceChancery-letter-one-card','second-writing':'palaceChancery-letter-two-card','first-despatch':'palaceChancery-despatch-card','second-despatch':'palaceChancery-despatch-card'}[s.phase]);
 if(object){for(const[map,space]of Object.entries(PALACE_CHANCERY_SPACES)){const obj=space.objects.find(o=>o.id===object),b=obj?.on&&space.objects.find(o=>o.id===obj.on);if(b)return {map,position:{x:b.x-1,y:b.y,dir:'right'}};}}
 return {map:'palaceChanceryCourt',position:{x:35,y:28,dir:'right'}};
}
