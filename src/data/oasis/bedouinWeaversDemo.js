import {freshBedouinWeavers,applyBedouinWeaversEvent,validateBedouinWeavers} from './bedouinWeavers.js';
import {BEDOUIN_WEAVERS_STATIONS as stations} from './bedouinWeaversPlaces.js';
export const BEDOUIN_WEAVERS_DEMO_MOMENTS={
 order:{title:'Clarifying the cloth request',map:'weaverscourt',position:{x:37,y:28,dir:'up'}},
 pattern:{title:'Comparing the design and thickness',skip:'order',person:'rabiapatternkeeper',map:'weavingtent',position:{x:13,y:11,dir:'up'}},
 thread:{title:'Agreeing the thread quantity',skip:'pattern',person:'jalalthreadkeeper',map:'clothshelter',position:{x:13,y:10,dir:'up'}},
 dyer:{title:'Clarifying the dye colour',skip:'thread',person:'sundusdyer',map:'dyerslane',position:{x:27,y:22,dir:'up'}},
 weaver:{title:'Agreeing the work with Haniya',skip:'dyer',person:'haniyaweaver',map:'weaverscourt',position:{x:38,y:24,dir:'up'}},
 supplies:{title:'Following Haniya to the thread rack',skip:'weaver',production:true,map:'clothshelter',position:{x:7,y:10,dir:'up'}},
 loom:{title:'Watching the cloth take shape',skip:'work',work:'weave',map:'weaverscourt',position:{x:26,y:24,dir:'up'}},
 drying:{title:'Drying the finished cloth',skip:'work',work:'drying',map:'dyerslane',position:{x:33,y:26,dir:'up'}},
 inspection:{title:'Inspecting the dry cloth',skip:'work',work:'await-inspection',map:'dyerslane',position:{x:33,y:26,dir:'up'}},
 report:{title:'Reporting the finished request',skip:'work',person:'munimcoordinator',map:'weaverscourt',position:{x:37,y:28,dir:'up'}},
 remembered:{title:'Revisiting the material samples',skip:'report',map:'clothshelter',position:{x:10,y:14,dir:'up'}},
};
// Chapter replacement is an authored demo fixture, never evidence of walking or learning.
export function bedouinWeaversDemoMoment(id,variant,minute){
 const p=BEDOUIN_WEAVERS_DEMO_MOMENTS[id];
 if(!p||!['stripes','checks'].includes(variant)||!Number.isSafeInteger(minute)||minute<0)return null;
 const s=freshBedouinWeavers();
 if(id==='order')applyBedouinWeaversEvent(s,{type:'start',variant},true);
 if(p.skip)applyBedouinWeaversEvent(s,{type:'skip',id:p.skip,variant,minute},true);
 if(p.production)applyBedouinWeaversEvent(s,{type:'start-production',minute},true);
 if(p.work){
  const w=s.work;
  Object.assign(w,{phase:p.work,inspected:false,reported:false,maker:{...stations.weaver[p.work==='weave'?'loom':'drying']},output:p.work==='weave'?null:p.work==='drying'?'drying':'dry',progress:p.work==='weave'?4:12,dryProgress:p.work==='weave'?0:p.work==='drying'?1:4,dryMinute:p.work==='weave'?null:minute});
 }
 if(id==='report')s.work.maker={...stations.weaver.report};
 if(p.person)applyBedouinWeaversEvent(s,{type:'meet',person:p.person,map:p.map},true);
 return validateBedouinWeavers(s,{demo:true});
}
