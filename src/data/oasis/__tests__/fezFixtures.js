// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {FEZ_PAGES,FEZ_READINGS} from '../fez.js';
import {FEZ_TALK_WORDS} from '../fezCurriculum.js';
import {fezDemoMoment,fezDemoPose} from '../fezDemo.js';
import {FEZ_SPACES} from '../fezPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {fezNear} from '../fezCommands.js';
import {fezCommandAdapter} from '../fezIntegration.js';
export const fezCampaignShapeFixture=()=>({pages:[...FEZ_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...FEZ_PAGES]}});
export function fezFixture(phase='idle',variant='blue-first',profile='reader',demo=false){const state=fezDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(FEZ_TALK_WORDS).flat(),...FEZ_READINGS.flatMap(r=>r.words)])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {sourceOnly:true,opening:{...fezDemoPose(phase,variant),profile,words},demo:{opening:fezDemoPose(phase,variant),profile},oasisJourney:{fez:state,campaign:demo?{pages:[]}:fezCampaignShapeFixture()},time:{isPaused:false}};}
export function fezMove(root,id,demo=false){for(const[map,space]of Object.entries(FEZ_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(fezNear(root,id,demo))return;}throw new Error('No safe Fez approach');}throw new Error('Unknown Fez target');}
export const fezFire=(root,event,demo=false)=>fezCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.fez.revision},demo);
