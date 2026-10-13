// Independent module definitions, not a registered game or satisfied normal predecessor.
import {freshPalaceEnding,validatePalaceEnding,palaceEndingConversation,palaceEndingContract} from './palaceEnding.js';
import {palaceEndingPrerequisites} from './palaceEndingCommands.js';
import {palaceEndingCommandResult} from './palaceEndingSave.js';
import {palaceEndingAudioBinding} from './palaceEndingAudio.js';
import {projectPalaceEndingSpace} from './palaceEndingProjection.js';
import {PALACE_ENDING_MAP,PALACE_ENDING_SPACES,PALACE_ENDING_DESK} from './palaceEndingPlaces.js';
import {coastalPlayerIntegrationPhysicalCurrent} from './coastalPlayerIntegrationActions.js';

export const palaceEndingRegistrationAvailable=(root,demo=false)=>palaceEndingPrerequisites(root,demo);
export function palaceEndingRegistrationRetainsEarlier(before,after){
 const exact=value=>JSON.stringify(value,(_key,row)=>row&&typeof row==='object'&&!Array.isArray(row)?Object.fromEntries(Object.keys(row).sort().map(key=>[key,row[key]])):row);
 for(const[key,value]of Object.entries(before))if(!['palaceEnding','campaign'].includes(key)&&exact(value)!==exact(after[key]))return false;
 for(const key of ['met','pages','arrivals'])if(exact(before.campaign[key])!==exact(after.campaign[key]))return false;
 return true;
}
export function palaceEndingRegistrationCommandAction(event,physical,{demo=false,replaceJourney}={}){
 return(dispatch,getState)=>{
  const root=getState();
  if(typeof replaceJourney!=='function'||!coastalPlayerIntegrationPhysicalCurrent(root,physical,demo)||!palaceEndingRegistrationAvailable(root,demo))return false;
  const next=palaceEndingCommandResult(root,{...event,...(['answer','assemble','take','place','skip'].includes(event?.type)?{at:Date.now()}:{})},{demo,physical});
  if(!next)return false;
  // The authored command changes only the ending leaf and its exact campaign projection.
  for(const[key,value]of Object.entries(root.oasisJourney))if(!['palaceEnding','campaign'].includes(key)&&next[key]!==value)return false;
  if(next.campaign.pages!==root.oasisJourney.campaign.pages||next.campaign.met!==root.oasisJourney.campaign.met||next.campaign.arrivals!==root.oasisJourney.campaign.arrivals)return false;
  dispatch(replaceJourney(next,{demo}));return true;
 };
}
export function palaceEndingRegistrationSpaces(earlier,journey={},demo=false){
 if(!earlier.palaceScholarRoom)throw Error('The exact registered eighth-page Scholar room is required');
 const scholar=earlier.palaceScholarRoom,doors=scholar.objects.filter(o=>o.id==='palaceScholar-ending-door');
 if(doors.length!==1||doors[0].warp?.to!==PALACE_ENDING_MAP)throw Error('The original Scholar ending doorway is required');
 const leaf=validatePalaceEnding(journey.palaceEnding||freshPalaceEnding(),{demo}),space=projectPalaceEndingSpace(PALACE_ENDING_MAP,leaf.work);
 const objects=space.objects.map(o=>{
  if(o.id==='palaceEnding-return')return{...o,requiresIntegration:false};
  if(o.id===PALACE_ENDING_DESK&&leaf.phase==='place')return{...o,activity:'palace-ending-place',coastalPlayerIntegrationMomentId:PALACE_ENDING_DESK};
  if(o.kind!=='table')return o;
  const supported=space.objects.filter(p=>p.on===o.id&&p.activity?.startsWith('palace-ending'));
  if(supported.length>1)throw Error('An Ending support must have one exact current manuscript or card');
  return supported.length?{...o,activity:supported[0].activity,coastalPlayerIntegrationMomentId:supported[0].id}:o;
 });
 return{...earlier,palaceScholarRoom:{...scholar,objects:scholar.objects.map(o=>o.id==='palaceScholar-ending-door'?{...o,requiresIntegration:false,requiresPalaceEndingSequence:true}:o)},[PALACE_ENDING_MAP]:{...space,objects}};
}
export function palaceEndingRegistrationMomentAllowed(root,moment,{demo=false}={}){
 const o=demo?root.demo?.opening:root.opening;let leaf;
 try{leaf=validatePalaceEnding(root.oasisJourney?.palaceEnding,{demo});}catch{return false;}
 const space=projectPalaceEndingSpace(o?.map,leaf.work);
 return Boolean(space&&moment?.map===o.map&&palaceEndingRegistrationAvailable(root,demo)&&[...space.people,...space.objects].some(t=>t.id===moment.id));
}
export function palaceEndingRegistrationMomentTarget(root,moment,{demo=false}={}){
 if(!palaceEndingRegistrationMomentAllowed(root,moment,{demo}))return null;
 const space=palaceEndingRegistrationSpaces({palaceScholarRoom:{objects:[{id:'palaceScholar-ending-door',warp:{to:PALACE_ENDING_MAP}}]}},root.oasisJourney,demo)[PALACE_ENDING_MAP];
 const raw=[...space.people,...space.objects].find(row=>row.id===moment.id);
 const target=[...space.people,...space.objects].find(row=>row.id===(raw.coastalPlayerIntegrationMomentId||raw.id));
 return target?{...moment,...target,map:moment.map}:null;
}
export function palaceEndingRegistrationAudioBinding(id,manifest){
 const original=palaceEndingAudioBinding(id,manifest);if(!original)return null;
 const reuse=manifest?.canonicalReuses?.[id];if(!reuse)return{...original,audioId:id};
 const clip=manifest.clips[id];
 if(reuse.ar!==clip.ar||reuse.en!==clip.en||typeof reuse.canonicalAudioId!=='string'||!reuse.canonicalAudioId||!/^[a-f0-9]{64}$/.test(reuse.sha256))return null;
 return{...original,audioId:reuse.canonicalAudioId,canonicalAudioSHA256:reuse.sha256,originalModelSource:clip.source};
}
export function palaceEndingRegistrationContinueRoute(root,action,demo=false){
 if(action!=='return-to-earlier-worlds'||!palaceEndingRegistrationAvailable(root,demo))return null;
 const o=demo?root.demo?.opening:root.opening;
 if(o?.map!==PALACE_ENDING_MAP)return null;
 let contract;try{contract=palaceEndingContract(root.oasisJourney?.palaceEnding,{demo});}catch{return null;}
 if(!contract)return null;
 const portal=PALACE_ENDING_SPACES[PALACE_ENDING_MAP].objects.find(o=>o.id==='palaceEnding-return');
 return{map:PALACE_ENDING_MAP,target:portal.id,x:portal.x,y:portal.y,to:'palaceAudienceHomeward',actualNativeWalkRequired:true};
}

import{PALACE_ENDING_DEMO_MOMENTS,palaceEndingDemoMoment}from'./palaceEndingDemo.js';import{projectPalaceEndingMap}from'./palaceEndingProjection.js';
export function palaceEndingRegistrationDemoPose(chapter){if(!PALACE_ENDING_DEMO_MOMENTS[chapter])return null;const point=chapter==='assemble'?{x:7,y:8,dir:'left'}:chapter==='take'?{x:22,y:9,dir:'up'}:chapter==='place'?{x:14,y:16,dir:'up'}:{x:12,y:18,dir:'up'};return{map:PALACE_ENDING_MAP,position:point};}
export function palaceEndingRegistrationProjectMap(map,journey,{demo=false}={}){if(map?.id!==PALACE_ENDING_MAP)return map;const leaf=validatePalaceEnding(journey.palaceEnding,{demo}),current=projectPalaceEndingMap(map,leaf.work),space=palaceEndingRegistrationSpaces({palaceScholarRoom:{objects:[{id:'palaceScholar-ending-door',warp:{to:PALACE_ENDING_MAP}}]}},journey,demo)[PALACE_ENDING_MAP],objects=new Map(space.objects.map(o=>[o.id,o]));return{...current,interactions:current.interactions.map(old=>{const object=objects.get(old.id);return object?{...old,...object,bounds:old.bounds}:old;})};}
