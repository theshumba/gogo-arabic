import {freshBedouinStories,applyBedouinStoriesEvent,validateBedouinStories} from './bedouinStories.js';
import {BEDOUIN_STORIES_STATIONS as stations} from './bedouinStoriesPlaces.js';
export const BEDOUIN_STORIES_DEMO_MOMENTS={
 plan:{title:'Recalling the completed cloth work',map:'storycircle',position:{x:32,y:30,dir:'down'}},
 storyteller:{title:'Listening to Yusra’s account',skip:'plan',person:'yusrastoryteller',map:'storytellertent',position:{x:13,y:11,dir:'up'}},
 witness:{title:'Clarifying Arwa’s account',skip:'storyteller',person:'arwawitness',map:'storyguestshelter',position:{x:13,y:11,dir:'up'}},
 recorder:{title:'Bringing the accounts together',skip:'witness',person:'burhanrecorder',map:'recordtent',position:{x:13,y:11,dir:'up'}},
 gather:{title:'Following the witnesses to the circle',skip:'recorder',gather:true,map:'storycircle',position:{x:33,y:27,dir:'up'}},
 comparison:{title:'Gently correcting the shared account',skip:'gather',person:'burhanrecorder',map:'storycircle',position:{x:34,y:25,dir:'right'}},
 record:{title:'Watching the record take shape',skip:'comparison',partial:true,map:'storycircle',position:{x:33,y:27,dir:'up'}},
 inspection:{title:'Checking the revised account',skip:'work',map:'storycircle',position:{x:33,y:24,dir:'up'}},
 report:{title:'Reporting the checked account',skip:'work',report:true,person:'husamcirclehost',map:'storycircle',position:{x:32,y:30,dir:'down'}},
 remembered:{title:'Revisiting the remembered account',skip:'report',map:'quietstorytent',position:{x:13,y:12,dir:'up'}},
 personal:{title:'Choosing what to remember',skip:'reading',personal:true,map:'recordtent',position:{x:13,y:12,dir:'up'}},
};
// Authored demo states, not earned normal answers, travels, record work or memories.
export function bedouinStoriesDemoMoment(id,variant,minute){
 const p=BEDOUIN_STORIES_DEMO_MOMENTS[id];
 if(!p||!['stripes','checks'].includes(variant)||!Number.isSafeInteger(minute)||minute<0)return null;
 const s=freshBedouinStories();
 if(id==='plan')applyBedouinStoriesEvent(s,{type:'start',variant},{demo:true});
 if(p.skip)applyBedouinStoriesEvent(s,{type:'skip',id:p.skip,variant,minute},{demo:true});
 if(p.gather)applyBedouinStoriesEvent(s,{type:'start-accounts',variant},{demo:true});
 if(p.partial)s.work.progress=1;
 if(p.report){applyBedouinStoriesEvent(s,{type:'inspect-record'},{demo:true});s.work.actors.recorder={...stations.recorder.report};}
 if(p.person)applyBedouinStoriesEvent(s,{type:'meet',person:p.person},{demo:true});
 if(p.personal)applyBedouinStoriesEvent(s,{type:'personal',id:'material'},{demo:true});
 return validateBedouinStories(s,{demo:true});
}
