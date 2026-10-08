import {freshBedouinHerds,applyBedouinHerdsEvent} from './bedouinHerds.js';
export const BEDOUIN_HERDS_DEMO_MOMENTS={
 gate:{title:'Describing the chosen group',map:'herdgate',position:{x:26,y:25,dir:'up'}},
 scribe:{title:'Comparing the two green marks',skip:'gate',person:'burhanroutescribe',map:'keeperstent',position:{x:15,y:7,dir:'up'}},
 supply:{title:'Preparing the feed and water',skip:'scribe',person:'anisfeedkeeper',map:'feedshelter',position:{x:13,y:9,dir:'up'}},
 herder:{title:'Asking Sahla to lead the group',skip:'supply',person:'sahlaherder',map:'grazingroute',position:{x:35,y:15,dir:'up'}},
 feed:{title:'Following Sahla to the feed shelter',skip:'herder',map:'feedshelter',position:{x:10,y:12,dir:'up'}},
 arrival:{title:'Inspecting the arrived group',skip:'work',map:'waterstop',position:{x:30,y:22,dir:'up'}},
 report:{title:'Reporting the group’s arrival',skip:'work',inspect:true,person:'suadwaterkeeper',map:'waterstop',position:{x:43,y:26,dir:'up'}},
 remembered:{title:'The four familiar comparisons',skip:'report',map:'keeperstent',position:{x:12,y:7,dir:'up'}},
};
// Authored story presets, with no claimed walking or learning evidence.
export function bedouinHerdsDemoMoment(id,variant,minute){
 const p=BEDOUIN_HERDS_DEMO_MOMENTS[id];
 if(!p||!['tree','rock'].includes(variant)||!Number.isSafeInteger(minute)||minute<0)return null;
 const s=freshBedouinHerds();
 if(id==='gate')applyBedouinHerdsEvent(s,{type:'start',map:'herdgate',person:'rafiherdkeeper',variant},true);
 if(p.skip)applyBedouinHerdsEvent(s,{type:'skip',id:p.skip,variant,minute},true);
 if(p.inspect)applyBedouinHerdsEvent(s,{type:'inspect',map:'waterstop',member:'herds-'+variant+'-front'},true);
 if(p.person)applyBedouinHerdsEvent(s,{type:'meet',map:p.map,person:p.person},true);
 return s;
}
